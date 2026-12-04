/* =========================================================
   ✏️  EDIT YOUR MESSAGES HERE
   ========================================================= */
const MESSAGE = {
  heading: "For My Dearest",
  greeting: "My Dearest,",
  sentences: [
    "I wanted to give you flowers that would never fade, so I made these bloom just for you.",
    "Every rose here holds a thank you, for the way you make ordinary days feel gentle and bright.",
    "Every tulip holds a wish that you are always as happy as you have made me.",
    "I love your laugh, your kind heart, and the little things you do without even noticing.",
    "When the world feels loud, thinking of you is my favourite quiet place.",
    "If I could choose again, in any season and any lifetime, I would still choose you."
  ],
  signature: "Forever yours,\nSomeone who adores you ♡",
  secret: "Here is my secret: you were never just a part of my story. You are my favourite page of it, and I hope we keep writing it together."
};

/* =========================================================
   Page elements
   ========================================================= */
const $ = (id) => document.getElementById(id);
const bouquet = $("bouquet");
const envelope = $("envelope");
const openBtn = $("openBtn");
const letter = $("letter");
const letterText = $("letterText");
const signature = $("signature");
const secret = $("secret");
const secretBtn = $("secretBtn");
const skipBtn = $("skipBtn");
const musicBtn = $("musicBtn");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   1. The bouquet (drawn with SVG)
   ========================================================= */

// A ring of petals that unfold one after another
function ring(count, path, fill, delay, turn = 0) {
  let out = "";
  for (let i = 0; i < count; i++) {
    const angle = (360 / count) * i + turn;
    out += `<g transform="rotate(${angle})"><path class="petal-open" style="animation-delay:${delay + i * 0.05}s"
              d="${path}" fill="${fill}" stroke="#fff" stroke-opacity=".55" stroke-width="1"/></g>`;
  }
  return out;
}

function rose(color, delay) {
  const [dark, mid, light] = color;
  const petal = "M0 0 C-30 -8 -38 -42 -18 -52 C-8 -58 -3 -50 0 -48 C3 -50 8 -58 18 -52 C38 -42 30 -8 0 0Z";
  const inner = "M0 0 C-20 -4 -26 -28 -12 -36 C-2 -41 12 -39 16 -30 C23 -15 12 -3 0 0Z";
  return ring(6, petal, light, delay) +
         ring(5, inner, mid, delay + 0.3, 30) +
         `<g class="petal-open" style="animation-delay:${delay + 0.6}s">
            <circle r="21" fill="${mid}"/>
            <path d="M-17 2 C-17 -19 17 -21 17 0 C16 15 -10 17 -11 1 C-11 -11 10 -12 9 1 C8 8 -3 8 -3 1"
                  fill="none" stroke="${dark}" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M-23 4 C-14 27 16 26 23 2 C12 17 -12 18 -23 4Z" fill="${light}"/>
          </g>`;
}

function tulip(color, delay) {
  const [dark, mid, light] = color;
  const open = `class="petal-open" style="animation-delay:${delay}s"`;
  return `<g ${open}>
      <path d="M0 30 C-30 24 -38 -10 -27 -40 C-12 -30 -3 -12 0 30Z" fill="${mid}"/>
      <path d="M0 30 C30 24 38 -10 27 -40 C12 -30 3 -12 0 30Z" fill="${mid}"/>
      <path d="M0 30 C-17 10 -18 -28 0 -48 C18 -28 17 10 0 30Z" fill="${dark}"/>
      <path d="M0 31 C-27 30 -31 4 -24 -17 C-4 -8 4 10 0 31Z" fill="${light}"/>
      <path d="M0 31 C27 30 31 4 24 -17 C4 -8 -4 10 0 31Z" fill="${light}" opacity=".85"/>
    </g>`;
}

// Small five-petal blossom
function daisy(fill, delay) {
  return ring(5, "M0 0 C-12 -5 -11 -19 0 -18 C11 -19 12 -5 0 0Z", fill, delay) +
         `<circle class="petal-open" style="animation-delay:${delay + 0.4}s" r="4.5" fill="#f7c96b"/>`;
}

// A sprig of lavender
function lavender(delay) {
  let out = "";
  for (let i = 0; i < 9; i++) {
    const side = i % 2 ? 7 : -7;
    const size = 5 + i * 0.4;
    out += `<ellipse class="petal-open" style="animation-delay:${delay + i * 0.08}s"
              cx="${i === 0 ? 0 : side}" cy="${-36 + i * 9}" rx="${size * 0.7}" ry="${size}"
              fill="${i % 3 ? "#b9a3e3" : "#9f86d1"}" transform="rotate(${side * 3} ${side} ${-36 + i * 9})"/>`;
  }
  return out;
}

function leaf(x, y, angle, scale, delay) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">
      <g class="bloom" style="animation-delay:${delay}s">
        <path d="M0 0 C-26 -22 -24 -66 0 -92 C24 -66 26 -22 0 0Z" fill="#9dbf9f"/>
        <path d="M0 -4 L0 -78" stroke="#d6e8d3" stroke-width="2" fill="none"/>
      </g></g>`;
}

// Each flower: where it sits, how big it is and when it blooms
function place(x, y, scale, delay, art) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
            <g class="bloom" style="animation-delay:${delay}s">${art}</g>
          </g>`;
}

function drawBouquet() {
  const PINK = ["#c14b75", "#e8809f", "#f7b2c6"];
  const BLUSH = ["#d9768f", "#f3b0bd", "#fcd5dc"];
  const CREAM = ["#d9a273", "#f6d9bd", "#fff0e0"];
  const LILAC = ["#8e6cc0", "#b79ce0", "#d8c8f2"];

  // [x, y, scale, type, color]
  const flowers = [
    [300,  85, 1.0,  "tulip", PINK],
    [212, 112, 0.9,  "tulip", LILAC],
    [392, 108, 0.9,  "tulip", BLUSH],
    [130, 205, 0.85, "tulip", BLUSH],
    [472, 200, 0.85, "tulip", PINK],
    [258, 170, 1.05, "rose",  CREAM],
    [358, 180, 1.1,  "rose",  PINK],
    [176, 226, 1.1,  "rose",  LILAC],
    [424, 258, 1.05, "rose",  BLUSH],
    [296, 252, 1.35, "rose",  BLUSH],
    [210, 308, 1.05, "rose",  PINK],
    [370, 322, 1.1,  "rose",  CREAM],
    [138, 295, 0.85, "rose",  CREAM],
    [288, 344, 0.9,  "rose",  LILAC]
  ];
  const sprigs = [[158, 135, -32], [446, 135, 32], [96, 262, -62], [508, 264, 62], [256, 78, -10], [350, 76, 12]];
  const blossoms = [
    [226, 215], [330, 125], [358, 258], [234, 268], [458, 312], [100, 335], [500, 328],
    [300, 305], [168, 168], [432, 170], [322, 365], [248, 352], [420, 350], [182, 355]
  ];

  const stem = (x, y, i) =>
    `<path class="stem" pathLength="1" style="animation-delay:${i * 0.07}s"
       d="M${300 + (x - 300) * 0.08} 540 Q300 ${y + 150} ${x} ${y}"/>`;

  let leaves = "";
  [[262, 400, -78, 1.5], [338, 400, 78, 1.5], [230, 340, -55, 1.35], [372, 340, 55, 1.35],
   [200, 250, -48, 1.2], [400, 250, 48, 1.2], [270, 200, -18, 1.25], [335, 200, 20, 1.25],
   [280, 420, -112, 1.1], [320, 420, 112, 1.1],
   [190, 300, -72, 1.4], [410, 300, 72, 1.4], [195, 190, -42, 1.2], [405, 190, 42, 1.2]]
    .forEach(([x, y, a, s], i) => { leaves += leaf(x, y, a, s, 0.5 + i * 0.1); });

  let stems = flowers.map(([x, y], i) => stem(x, y, i)).join("") +
              sprigs.map(([x, y], i) => stem(x, y, i + 5)).join("");

  let heads = "";
  sprigs.forEach(([x, y, angle], i) => {
    heads += `<g transform="translate(${x} ${y}) rotate(${angle})">
                <g class="bloom" style="animation-delay:${1 + i * 0.12}s">${lavender(1.2)}</g></g>`;
  });
  flowers.forEach(([x, y, s, type, color], i) => {
    const delay = 1.1 + i * 0.16;
    const art = type === "rose" ? rose(color, delay) : tulip(color, delay);
    heads += place(x, y, s, delay, art);
  });
  blossoms.forEach(([x, y], i) => {
    const fill = ["#ffffff", "#e4d8fa", "#fff3d9"][i % 3];
    const delay = 2.4 + i * 0.1;
    heads += place(x, y, 0.85, delay, daisy(fill, delay));
  });

  // Tiny "baby's breath" dots
  let dots = "";
  [[190, 80], [172, 96], [415, 76], [436, 92], [78, 215], [66, 238], [528, 220], [540, 244],
   [256, 125], [374, 142], [112, 160], [492, 156], [138, 354], [466, 356]]
    .forEach(([x, y], i) => {
      dots += `<g class="fade-in" style="animation-delay:${2.8 + i * 0.1}s">
        <path d="M${x} ${y} Q${(x + 300) / 2} ${y + 40} 300 470" stroke="#a9c4a6" stroke-width="1" fill="none" opacity=".5"/>
        <circle cx="${x}" cy="${y}" r="5" fill="#fff"/><circle cx="${x + 11}" cy="${y + 7}" r="3.5" fill="#fff"/>
        <circle cx="${x - 8}" cy="${y + 10}" r="3" fill="#fdeaf1"/></g>`;
    });

  // Paper wrap and ribbon bow
  const wrap = `<g class="fade-in" style="animation-delay:.3s">
      <path d="M118 345 Q215 420 300 405 L338 600 L266 600Z" fill="#e6dbf8"/>
      <path d="M482 345 Q385 420 300 405 L262 600 L334 600Z" fill="#d9cdf3"/>
      <path d="M170 385 Q250 455 355 440 L325 598 L275 598Z" fill="#fff6ea"/>
      <path d="M430 385 Q370 440 300 470 L284 598 L325 598Z" fill="#fbe9dc" opacity=".9"/>
      <g fill="#e688a8">
        <path d="M300 482 C250 440 222 495 262 505 C280 508 292 494 300 482Z"/>
        <path d="M300 482 C350 440 378 495 338 505 C320 508 308 494 300 482Z"/>
        <path d="M295 486 Q272 528 250 560 L270 556 L276 574 Q290 525 304 490Z"/>
        <path d="M305 486 Q328 528 350 560 L330 556 L324 574 Q310 525 296 490Z"/>
        <ellipse cx="300" cy="484" rx="13" ry="11" fill="#c9628a"/>
      </g></g>`;

  bouquet.innerHTML =
    `<g class="sway">${leaves}${stems}${dots}<g class="flower-glow">${heads}</g>${wrap}</g>`;
}

/* =========================================================
   2. Sky: petals, hearts and sparkling stars (canvas)
   ========================================================= */
const canvas = $("sky");
const ctx = canvas.getContext("2d");
let width, height;
let petals = [], stars = [], bursts = [];
const random = (min, max) => Math.random() * (max - min) + min;

function resizeSky() {
  const ratio = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const small = width < 600;
  petals = Array.from({ length: small ? 14 : 28 }, () => newPetal(random(0, height)));
  stars = Array.from({ length: small ? 25 : 55 }, () => ({
    x: random(0, width), y: random(0, height), r: random(2, 5), phase: random(0, 6.3)
  }));
}

function newPetal(y = -20) {
  const isHeart = Math.random() < 0.25;
  return {
    x: random(0, width), y,
    size: random(6, 12),
    speed: random(0.3, 0.9),
    angle: random(0, 6.3),
    spin: random(-0.015, 0.015),
    isHeart,
    color: ["#f6b3c8", "#fbd0dc", "#cfc0f0", "#ee93b0"][Math.floor(random(0, 4))]
  };
}

function drawHeart(x, y, s, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.9);
  ctx.bezierCurveTo(-s * 1.5, -s * 0.1, -s * 0.7, -s * 1.2, 0, -s * 0.35);
  ctx.bezierCurveTo(s * 0.7, -s * 1.2, s * 1.5, -s * 0.1, 0, s * 0.9);
  ctx.fill();
  ctx.restore();
}

function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  ctx.scale(1, Math.abs(Math.sin(p.angle * 1.7)) * 0.6 + 0.4); // tumbling effect
  ctx.globalAlpha = 0.8;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.moveTo(0, -p.size);
  ctx.bezierCurveTo(p.size, -p.size * 0.5, p.size * 0.6, p.size, 0, p.size);
  ctx.bezierCurveTo(-p.size * 0.6, p.size, -p.size, -p.size * 0.5, 0, -p.size);
  ctx.fill();
  ctx.restore();
}

function animateSky(time) {
  ctx.clearRect(0, 0, width, height);

  stars.forEach((s) => {
    const twinkle = (Math.sin(time / 700 + s.phase) + 1) / 2;
    const r = s.r * (0.5 + twinkle * 0.5);
    ctx.globalAlpha = twinkle * 0.9;
    ctx.fillStyle = "#fff";
    ctx.shadowColor = "#f2a9c6";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y - r);
    ctx.quadraticCurveTo(s.x, s.y, s.x + r, s.y);
    ctx.quadraticCurveTo(s.x, s.y, s.x, s.y + r);
    ctx.quadraticCurveTo(s.x, s.y, s.x - r, s.y);
    ctx.quadraticCurveTo(s.x, s.y, s.x, s.y - r);
    ctx.fill();
    ctx.shadowBlur = 0;
  });

  petals.forEach((p, i) => {
    p.y += p.isHeart ? -p.speed * 0.7 : p.speed; // hearts float up, petals fall
    p.x += Math.sin(time / 1400 + i) * 0.5;
    p.angle += p.spin;
    if (p.y > height + 20) p.y = -20;
    if (p.y < -30) p.y = height + 20;
    if (p.isHeart) drawHeart(p.x, p.y, p.size * 0.8, p.color, 0.45);
    else drawPetal(p);
  });

  // Hearts that burst out when the letter opens
  bursts = bursts.filter((h) => h.life > 0);
  bursts.forEach((h) => {
    h.x += h.vx;
    h.y += h.vy;
    h.vy -= 0.015;
    h.vx *= 0.98;
    h.life -= 0.008;
    drawHeart(h.x, h.y, h.size, h.color, Math.max(h.life, 0));
  });

  ctx.globalAlpha = 1;
  if (!reduceMotion) requestAnimationFrame(animateSky);
}

function burstHearts(x, y, count = 60) {
  if (reduceMotion) return;
  for (let i = 0; i < count; i++) {
    bursts.push({
      x, y,
      vx: random(-5, 5),
      vy: random(-5, 2),
      size: random(6, 16),
      life: random(0.7, 1.2),
      color: ["#e5608a", "#f48fb1", "#b79ce0", "#ffc2d4"][i % 4]
    });
  }
}

function burstFrom(element, count) {
  const box = element.getBoundingClientRect();
  burstHearts(box.left + box.width / 2, box.top + box.height / 2, count);
}

/* =========================================================
   3. Envelope, typing and buttons
   ========================================================= */
let timers = [];        // so Replay can cancel anything still running
let isOpening = false;

const wait = (fn, ms) => timers.push(setTimeout(fn, ms));
const stopTimers = () => { timers.forEach(clearTimeout); timers = []; };
const scrollToEl = (el) => el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });

function openLetter() {
  // Already opened: just scroll back down to the letter
  if (!letter.hidden) { scrollToEl(letter); return; }
  if (isOpening) return;
  isOpening = true;

  envelope.classList.add("open");
  burstFrom(envelope, 70);

  wait(() => {
    letter.hidden = false;
    openBtn.textContent = "Read My Letter";
    scrollToEl(letter);
    wait(typeLetter, 900);
  }, 1900);
}

// Types one sentence at a time, one letter at a time
function typeLetter() {
  let s = 0;
  function nextSentence() {
    if (s >= MESSAGE.sentences.length) { finishLetter(); return; }
    const p = document.createElement("p");
    p.className = "typing";
    letterText.appendChild(p);
    const chars = Array.from(MESSAGE.sentences[s]);
    let c = 0;
    (function typeChar() {
      p.textContent += chars[c++];
      if (c < chars.length) wait(typeChar, reduceMotion ? 0 : 38);
      else {
        p.classList.remove("typing");
        s++;
        wait(nextSentence, 500);
      }
    })();
  }
  nextSentence();
}

function finishLetter() {
  signature.classList.add("show");
  skipBtn.hidden = true;
}

function showWholeLetter() {
  stopTimers();
  letterText.innerHTML = "";
  MESSAGE.sentences.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterText.appendChild(p);
  });
  finishLetter();
}

function toggleSecret() {
  const show = secret.hidden;
  secret.hidden = !show;
  secretBtn.setAttribute("aria-expanded", show);
  secretBtn.textContent = show ? "Hide the Secret" : "Reveal a Secret ♡";
  if (show) {
    burstFrom(secretBtn, 40);
    secret.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }
}

// Puts everything back to the start and blooms the flowers again
function replay() {
  stopTimers();
  isOpening = false;
  bursts = [];
  envelope.classList.remove("open");
  letter.hidden = true;
  secret.hidden = true;
  secretBtn.setAttribute("aria-expanded", "false");
  secretBtn.textContent = "Reveal a Secret ♡";
  openBtn.textContent = "Open My Heart";
  letterText.innerHTML = "";
  signature.classList.remove("show");
  skipBtn.hidden = false;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  drawBouquet(); // new elements restart the CSS animations
}

/* =========================================================
   4. Music: a soft music box made with the Web Audio API
      (no audio file needed, and it never autoplays)
   ========================================================= */
let audio = null;
let musicTimer = null;
let step = 0;
let playing = false;

// Four gentle chords: C, Am, F, G (frequencies in Hz)
const CHORDS = [
  [261.63, 329.63, 392.00, 523.25],
  [220.00, 261.63, 329.63, 440.00],
  [174.61, 220.00, 261.63, 349.23],
  [196.00, 246.94, 293.66, 392.00]
];
const PATTERN = [0, 1, 2, 3, 2, 1, 2, 1];

function playNote(freq, length, volume) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const now = audio.currentTime;
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(now);
  osc.stop(now + length);
}

function playStep() {
  const chord = CHORDS[Math.floor(step / PATTERN.length) % CHORDS.length];
  const index = step % PATTERN.length;
  playNote(chord[PATTERN[index]] * 2, 1.6, 0.08);
  if (index === 0) playNote(chord[0] / 2, 3, 0.07);
  step++;
}

function toggleMusic() {
  playing = !playing;
  if (playing) {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    playStep();
    musicTimer = setInterval(playStep, 420);
  } else {
    clearInterval(musicTimer);
    audio.suspend();
  }
  musicBtn.textContent = playing ? "❚❚ Pause music" : "♫ Play music";
  musicBtn.setAttribute("aria-pressed", playing);
}

/* =========================================================
   5. Start everything
   ========================================================= */
$("heading").textContent = MESSAGE.heading;
$("greeting").textContent = MESSAGE.greeting;
signature.textContent = MESSAGE.signature;
$("secretText").textContent = MESSAGE.secret;
$("letterFull").textContent = MESSAGE.sentences.join(" ");
$("today").textContent = new Date().toLocaleDateString("en-US",
  { year: "numeric", month: "long", day: "numeric" });

envelope.addEventListener("click", openLetter);
openBtn.addEventListener("click", openLetter);
skipBtn.addEventListener("click", showWholeLetter);
secretBtn.addEventListener("click", toggleSecret);
musicBtn.addEventListener("click", toggleMusic);
$("replayBtn").addEventListener("click", replay);
$("backBtn").addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
window.addEventListener("resize", () => {
  // Phones fire resize when the address bar moves, so only react to width changes
  if (window.innerWidth !== width) resizeSky();
  else { height = window.innerHeight; }
});

drawBouquet();
resizeSky();
requestAnimationFrame(animateSky);