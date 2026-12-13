// ==========================================
// 1. LIVING TWINKLING & SHOOTING STARS SKY
// ==========================================
const starCanvas = document.getElementById("star-canvas");
const ctx = starCanvas.getContext("2d");

let stars = [];
let shootingStars = [];

function resizeCanvas() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
}

function initStars() {
  stars = [];
  for (let i = 0; i < 120; i++) {
    stars.push({
      x: Math.random() * starCanvas.width,
      y: Math.random() * starCanvas.height,
      r: Math.random() * 1.6 + 0.4,
      speed: Math.random() * 0.15 + 0.03,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.03 + 0.01
    });
  }
}

function spawnShootingStar() {
  shootingStars.push({
    x: Math.random() * starCanvas.width * 0.8,
    y: Math.random() * starCanvas.height * 0.35,
    vx: 9 + Math.random() * 5,
    vy: 4 + Math.random() * 3,
    length: 90 + Math.random() * 60,
    alpha: 1
  });
}

function animateSky() {
  ctx.clearRect(0, 0, starCanvas.width, starCanvas.height);

  // Twinkling drifting stars
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    s.phase += s.twinkleSpeed;
    s.y -= s.speed;
    if (s.y < 0) s.y = starCanvas.height;

    const opacity = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(224, 242, 254, " + opacity + ")";
    ctx.fill();
  }

  // Occasional shooting stars
  if (Math.random() < 0.008 && shootingStars.length < 2) {
    spawnShootingStar();
  }

  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const st = shootingStars[i];
    const grad = ctx.createLinearGradient(
      st.x,
      st.y,
      st.x - st.vx * 8,
      st.y - st.vy * 8
    );
    grad.addColorStop(0, "rgba(248, 250, 252, " + st.alpha + ")");
    grad.addColorStop(1, "rgba(147, 197, 253, 0)");

    ctx.beginPath();
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.moveTo(st.x, st.y);
    ctx.lineTo(st.x - st.vx * 8, st.y - st.vy * 8);
    ctx.stroke();

    st.x += st.vx;
    st.y += st.vy;
    st.alpha -= 0.018;

    if (st.alpha <= 0) {
      shootingStars.splice(i, 1);
    }
  }

  requestAnimationFrame(animateSky);
}

window.addEventListener("resize", function () {
  resizeCanvas();
  initStars();
});

resizeCanvas();
initStars();
animateSky();

// ==========================================
// 2. TAROT, SOUNDTRACK, CONSTELLATIONS & JOURNAL
// ==========================================
const drawBtn = document.getElementById("draw-btn");
const pickHint = document.getElementById("pick-hint");
const fanSpread = document.getElementById("fan-spread");
const revealStage = document.getElementById("reveal-stage");
const tarotCard = document.getElementById("tarot-card");
const journalBox = document.getElementById("journal-box");

const cardNumeral = document.getElementById("card-numeral");
const cardImage = document.getElementById("card-image");
const cardName = document.getElementById("card-name");
const cardTheme = document.getElementById("card-theme");
const cardMeaning = document.getElementById("card-meaning");
const playlistSong = document.getElementById("playlist-song");
const listenBtn = document.getElementById("listen-btn");

const constellationSvg = document.getElementById("constellation-svg");
const constellationName = document.getElementById("constellation-name");
const constellationMyth = document.getElementById("constellation-myth");
const constellationMeaning = document.getElementById("constellation-meaning");

const reflectionPrompt = document.getElementById("reflection-prompt");
const moodSelect = document.getElementById("mood-select");
const journalInput = document.getElementById("journal-input");
const saveJournalBtn = document.getElementById("save-journal-btn");
const saveStatus = document.getElementById("save-status");
const journalList = document.getElementById("journal-list");

let currentCardName = "Daily Reflection";

cardImage.onerror = function () {
  cardImage.style.display = "none";
};

const RANK_NUMBERS = {
  ace: "01",
  two: "02",
  three: "03",
  four: "04",
  five: "05",
  six: "06",
  seven: "07",
  eight: "08",
  nine: "09",
  ten: "10",
  page: "11",
  knight: "12",
  queen: "13",
  king: "14"
};

const CONSTELLATIONS = [
  {
    name: "Aquarius - The Water Bearer",
    myth: "Aquarius pours celestial waters across the sky, symbolizing emotional renewal, clarity, and wisdom shared freely.",
    meaning: "Hope, clear perspective, and letting emotions flow instead of staying stuck.",
    stars: [[35, 55], [72, 40], [105, 68], [140, 50], [164, 86], [116, 120], [82, 148], [146, 150]],
    lines: [[0,1], [1,2], [2,3], [3,4], [2,5], [5,6], [5,7]]
  },
  {
    name: "Pisces - The Celestial Fish",
    myth: "Bound by a silver thread in cosmic rivers, Pisces turned deep sensitivity into a quiet compass through dark waters.",
    meaning: "Intuition, empathy, and trusting subtle feelings beneath the surface.",
    stars: [[35, 120], [60, 82], [52, 42], [80, 36], [96, 98], [138, 112], [168, 92], [158, 134]],
    lines: [[0,1], [1,2], [2,3], [3,1], [0,4], [4,5], [5,6], [6,7], [7,5]]
  },
  {
    name: "Leo - The Celestial Lion",
    myth: "Anchored by the blazing star Regulus, Leo honors heart-led courage, creative fire, and standing tall in your warmth.",
    meaning: "Confidence, playful expression, and fearless creative energy.",
    stars: [[44, 122], [52, 78], [76, 48], [104, 58], [112, 104], [162, 98], [132, 136]],
    lines: [[0,1], [1,2], [2,3], [1,4], [4,0], [4,6], [6,5], [5,4]]
  },
  {
    name: "Orion - The Night Watcher",
    myth: "One of the brightest winter landmarks in the sky, Orion guided night travelers looking for steady direction.",
    meaning: "Solitude, inner stillness, and orienting yourself by your own truth.",
    stars: [[52, 42], [145, 48], [82, 92], [100, 95], [118, 98], [58, 152], [148, 150]],
    lines: [[0,2], [1,4], [2,3], [3,4], [2,5], [4,6], [5,6], [0,1]]
  },
  {
    name: "Taurus - The Earthly Guardian",
    myth: "Home to the glowing star Aldebaran and the Pleiades cluster, Taurus celebrates patience, craft, and natural beauty.",
    meaning: "Grounding, creative nourishment, and steady long-term growth.",
    stars: [[42, 46], [85, 82], [108, 94], [130, 74], [164, 50], [64, 138], [124, 146]],
    lines: [[0,1], [1,2], [2,3], [3,4], [1,5], [2,6]]
  },
  {
    name: "Gemini - The Celestial Twins",
    myth: "Castor and Pollux shine side-by-side in the night sky, celebrating curiosity, honest dialogue, and connection.",
    meaning: "Alignment between mind and heart, curiosity, and meaningful choices.",
    stars: [[64, 36], [132, 42], [74, 82], [124, 88], [56, 142], [96, 138], [144, 146]],
    lines: [[0,1], [0,2], [1,3], [2,4], [2,5], [3,6], [2,3]]
  },
  {
    name: "Cassiopeia - The Star Queen",
    myth: "Shining in a crisp celestial W near the northern pole, Cassiopeia never sets below northern horizons.",
    meaning: "Quiet sovereignty, self-respect, and steady inner knowing.",
    stars: [[32, 65], [68, 118], [102, 74], [138, 120], [170, 56]],
    lines: [[0,1], [1,2], [2,3], [3,4]]
  },
  {
    name: "Lyra - The Celestial Harp",
    myth: "Representing Orpheus's harp placed among the stars, Lyra echoes music that can calm storms and awaken memory.",
    meaning: "Creative expression, healing through sound, and emotional resonance.",
    stars: [[100, 32], [78, 66], [120, 68], [72, 128], [116, 134], [96, 152]],
    lines: [[0,1], [0,2], [1,2], [1,3], [2,4], [3,5], [4,5]]
  }
];

const SUIT_PROMPTS = {
  WANDS: "Where is your creative energy asking to grow without fear of perfection?",
  CUPS: "What emotion needs a gentle, judgment-free listening ear today?",
  SWORDS: "What quiet truth becomes clear when you pause the mental noise?",
  PENTACLES: "What small, steady habit can bring you more calm and grounding today?"
};

function getPromptForCard(card) {
  if (card.name === "The Star") return "What future possibility are you ready to trust?";
  if (card.name === "The Moon") return "What quiet truth is your intuition whispering beneath the noise?";
  if (card.name === "The Sun") return "Where in your life can you let yourself shine without shrinking?";
  if (SUIT_PROMPTS[card.numeral]) return SUIT_PROMPTS[card.numeral];
  return 'How does "' + card.theme + '" show up in your life right now?';
}

function getConstellationForCard(card) {
  const byName = {
    "The Star": CONSTELLATIONS[0],
    "The Moon": CONSTELLATIONS[1],
    "The Sun": CONSTELLATIONS[2],
    "The Hermit": CONSTELLATIONS[3],
    "The Empress": CONSTELLATIONS[4],
    "The Lovers": CONSTELLATIONS[5],
    "The High Priestess": CONSTELLATIONS[6],
    "The Magician": CONSTELLATIONS[7],
    "The Fool": CONSTELLATIONS[7],
    "The World": CONSTELLATIONS[0]
  };

  if (byName[card.name]) return byName[card.name];
  if (card.numeral === "WANDS") return CONSTELLATIONS[2];
  if (card.numeral === "CUPS") return CONSTELLATIONS[1];
  if (card.numeral === "SWORDS") return CONSTELLATIONS[5];
  if (card.numeral === "PENTACLES") return CONSTELLATIONS[4];

  return CONSTELLATIONS[card.name.length % CONSTELLATIONS.length];
}

function renderConstellation(c) {
  const linesHtml = c.lines.map(function (pair) {
    const a = c.stars[pair[0]];
    const b = c.stars[pair[1]];
    return '<line class="constellation-line" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="rgba(186,230,253,0.55)" stroke-width="1.4"/>';
  }).join("");

  const starsHtml = c.stars.map(function (s, idx) {
    return '<circle class="constellation-star" style="animation-delay:' + (idx * 0.25) + 's" cx="' + s[0] + '" cy="' + s[1] + '" r="7" fill="rgba(147,197,253,0.22)"/>' +
           '<circle class="constellation-star" style="animation-delay:' + (idx * 0.25) + 's" cx="' + s[0] + '" cy="' + s[1] + '" r="3" fill="#f8fafc"/>';
  }).join("");

  constellationSvg.innerHTML = linesHtml + starsHtml;
  constellationName.textContent = c.name;
  constellationMyth.textContent = c.myth;
  constellationMeaning.textContent = c.meaning;
}

function findCardImage(card) {
  if (typeof cardFiles === "undefined") return card.image;

  const isMinor = ["WANDS", "CUPS", "SWORDS", "PENTACLES"].includes(card.numeral);

  if (isMinor) {
    const suit = card.numeral.toLowerCase();
    const rankWord = card.name.split(" ")[0].toLowerCase();
    const num = RANK_NUMBERS[rankWord];

    const match = cardFiles.find(function (fileName) {
      const cleanFile = fileName.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (!cleanFile.includes(suit)) return false;
      if (num && cleanFile.includes(suit + num)) return true;
      if (["ace", "page", "knight", "queen", "king"].includes(rankWord) && cleanFile.includes(rankWord)) {
        return true;
      }
      if (rankWord === "page" && cleanFile.includes("knave")) return true;
      return false;
    });

    return match ? "rider waid/" + match : card.image;
  }

  const cleanSlug = card.name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const match = cardFiles.find(function (fileName) {
    const cleanFile = fileName.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (cleanSlug === "judgement" && cleanFile.includes("judgment")) return true;
    return cleanFile.includes(cleanSlug);
  });

  return match ? "rider waid/" + match : card.image;
}

function getShuffledDeck() {
  const copy = deck.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function revealChosenCard(card) {
  currentCardName = card.name;
  const parts = card.meaning.split("🎵");
  const cleanMeaning = parts[0].trim();
  let songTitle = parts[1] ? parts[1].trim() : "Cosmic Ambient";
  songTitle = songTitle.replace("â€”", "-").replace("—", "-");

  cardNumeral.textContent = card.numeral;
  cardImage.style.display = "block";
  cardImage.src = findCardImage(card);
  cardName.textContent = card.name;
  cardTheme.textContent = card.theme;
  cardMeaning.textContent = cleanMeaning;

  playlistSong.textContent = songTitle;
  listenBtn.href = "https://open.spotify.com/search/" + encodeURIComponent(songTitle);

  renderConstellation(getConstellationForCard(card));
  reflectionPrompt.textContent = '"' + getPromptForCard(card) + '"';

  // Smooth fade-out of the fan before gliding in the reveal stage
  fanSpread.classList.add("is-fading");

  setTimeout(function () {
    fanSpread.classList.add("is-hidden");
    fanSpread.classList.remove("is-fading");
    pickHint.textContent = "click above anytime to shuffle and spread a new deck";
    revealStage.classList.remove("is-hidden");
    journalBox.classList.remove("is-hidden");

    setTimeout(function () {
      tarotCard.classList.add("is-flipped");
    }, 80);
  }, 280);
}

function createSpread() {
  const shuffled = getShuffledDeck();
  const totalInFan = 19;
  const center = (totalInFan - 1) / 2;

  tarotCard.classList.remove("is-flipped");
  revealStage.classList.add("is-hidden");
  journalBox.classList.add("is-hidden");
  fanSpread.classList.remove("is-hidden", "is-fading");
  pickHint.textContent = "hover over the spread and trust your intuition to pick a card";
  fanSpread.innerHTML = "";

  for (let i = 0; i < totalInFan; i++) {
    const cardData = shuffled[i];
    const offset = i - center;
    const angle = offset * 3.5;
    const drop = Math.abs(offset) * Math.abs(offset) * 0.95;

    const miniCard = document.createElement("div");
    miniCard.className = "fan-card";
    miniCard.style.transform = "translateY(" + drop + "px) rotate(" + angle + "deg)";
    miniCard.style.animationDelay = (i * 0.025) + "s";
    miniCard.style.zIndex = i;

    miniCard.innerHTML =
      '<div class="fan-card-inner"><div class="fan-rosette">✦</div></div>';

    miniCard.addEventListener("mouseenter", function () {
      miniCard.style.transform =
        "translateY(" + (drop - 26) + "px) rotate(" + angle + "deg) scale(1.08)";
    });

    miniCard.addEventListener("mouseleave", function () {
      miniCard.style.transform =
        "translateY(" + drop + "px) rotate(" + angle + "deg)";
    });

    miniCard.addEventListener("click", function () {
      revealChosenCard(cardData);
    });

    fanSpread.appendChild(miniCard);
  }
}

// Journal Local Storage
const JOURNAL_KEY = "nyx_journal_v1";

function loadJournal() {
  try {
    const saved = localStorage.getItem(JOURNAL_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
}

function renderJournal() {
  const entries = loadJournal();
  if (entries.length === 0) {
    journalList.innerHTML = "";
    return;
  }
  journalList.innerHTML = entries.slice(0, 6).map(function (e) {
    const dateText = new Date(e.date).toLocaleDateString();
    return '<div class="journal-entry">' +
      '<div class="journal-entry-meta">' + e.card + ' - ' + e.mood + ' - ' + dateText + '</div>' +
      '<p class="constellation-copy">' + e.text + '</p>' +
    '</div>';
  }).join("");
}

saveJournalBtn.addEventListener("click", function () {
  const text = journalInput.value.trim();
  if (!text) return;

  const entries = loadJournal();
  entries.unshift({
    date: new Date().toISOString(),
    card: currentCardName,
    mood: moodSelect.value,
    text: text
  });

  localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
  journalInput.value = "";
  saveStatus.textContent = "Saved to your NYX Journal!";
  setTimeout(function () {
    saveStatus.textContent = "Saved privately in your browser";
  }, 2500);

  renderJournal();
});

drawBtn.addEventListener("click", createSpread);

renderJournal();
createSpread();