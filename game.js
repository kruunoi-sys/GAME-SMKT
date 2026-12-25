"use strict";

const $ = (id) => document.getElementById(id);
const paths = {
  shield: '<path d="M12 22s7-3 7-9V5l-7-3-7 3v8c0 6 7 9 7 9Z"/><path d="m9 12 2 2 4-4"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  gamepad: '<rect x="3" y="6" width="18" height="12" rx="5"/><path d="M7 12h5m-2.5-2.5v5m5.5-1.5h.01M17 10h.01"/>',
  user: '<circle cx="12" cy="8" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  home: '<path d="m3 11 9-8 9 8M5 10v10h14V10m-9 10v-6h4v6"/>',
  play: '<path d="m8 5 12 7-12 7V5Z" fill="currentColor" stroke="none"/>',
  right: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  cross: '<path d="m6 6 12 12M18 6 6 18"/>',
  music: '<path d="M9 18V5l11-2v13M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="16" rx="3" ry="2.5"/>',
  "music-off": '<path d="m3 3 18 18M9 18v-9m1-4 10-2v11M15 8l5-1"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><path d="M18 18.3c-.3.1-.7.2-1 .2-1.7 0-3-1.1-3-2.5 0-.3.1-.6.2-.9"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3h.01"/>',
  book: '<path d="M12 6c-3-3-7-3-9-2v14c3-1 6-1 9 2 3-3 6-3 9-2V4c-2-1-6-1-9 2Zm0 0v14"/>',
  test: '<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1" fill="currentColor" stroke="none"/><path d="M10 10a2 2 0 1 1 3 1.7c-.7.4-1 1-1 1.8m0 3h.01"/>',
  pause: '<path d="M9 5v14m6-14v14" stroke-width="3"/>',
  exit: '<path d="M11 4H4v16h7m-1-8h11m-4-4 4 4-4 4"/>',
  star: '<path d="m12 3 2.7 5.7 6.3 1-4.5 4.4 1 6.3-5.5-3-5.5 3 1-6.3L3 9.7l6.3-1L12 3Z"/>',
  zap: '<path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z"/>',
  trophy: '<path d="M8 3h8v7a4 4 0 0 1-8 0V3Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 3v6m-4 1h8"/>',
  heart: '<path d="M20 12c5-6-3-11-8-5-5-6-13-1-8 5l8 8 8-8Z"/>',
  chat: '<path d="M4 4h16v12H9l-5 4V4Zm4 5h8m-8 3h5"/>',
  alert: '<path d="M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3l8-14ZM12 9v5m0 3h.01"/>'
};

function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
}

document.querySelectorAll("[data-icon]").forEach((element) => {
  element.innerHTML = icon(element.dataset.icon);
});

const hazards = [
  { title: "ความรุนแรงทางกาย", short: "ถอยห่างและขอความช่วยเหลือ", icon: "shield", tone: "#a43554", tint: "#fae8ed", tip: "เมื่อเห็นการผลัก ตี หรือทะเลาะ ให้ถอยไปอยู่ในที่ปลอดภัยและรีบบอกครู อย่าเข้าไปแยกหรือโต้ตอบด้วยตัวเอง" },
  { title: "การกลั่นแกล้ง", short: "รับฟังและไม่ร่วมล้อเลียน", icon: "chat", tone: "#6b4a98", tint: "#f0e8fa", tip: "หากเห็นเพื่อนถูกล้อหรือถูกกีดกันซ้ำ ๆ ให้รับฟังเพื่อน ไม่ร่วมล้อ และชวนเพื่อนไปบอกครูหรือผู้ใหญ่ที่ไว้ใจ" },
  { title: "การละเลยทอดทิ้ง", short: "สังเกตและชวนผู้ใหญ่มาช่วย", icon: "heart", tone: "#287657", tint: "#e1f4e8", tip: "ถ้าเพื่อนบอกว่าขาดอาหาร การดูแล หรือไม่มีผู้ใหญ่มารับเป็นประจำ ให้รับฟังโดยไม่ตำหนิและบอกครูเป็นการส่วนตัว" },
  { title: "อุบัติเหตุในโรงเรียน", short: "ระวังพื้นลื่นและทางเดิน", icon: "alert", tone: "#956011", tint: "#f9f0d9", tip: "เดินอย่างระวัง โดยเฉพาะบนบันไดและบริเวณพื้นเปียก ถ้าเห็นจุดเสี่ยง ให้เตือนเพื่อนและแจ้งครูหรือเจ้าหน้าที่" }
];

const goodItems = [
  ["โล่หยุดความรุนแรง", "🛡️"], ["การ์ดให้กำลังใจ", "💌"],
  ["อาหารแบ่งปัน", "🍱"], ["ป้ายเตือนพื้นลื่น", "🚧"],
  ["ชุดปฐมพยาบาล", "🩹"], ["ทางเดินปลอดภัย", "👣"]
];
const badItems = [
  ["การผลักเพื่อน", "💢"], ["ข้อความล้อเลียน", "🗯️"],
  ["เพื่อนขาดการดูแล", "🥺"], ["แอ่งน้ำพื้นลื่น", "💦"],
  ["กระเป๋าขวางทาง", "🎒"]
];

const stages = [
  { name: "โรงเรียนยามกลางวัน", theme: "day", questions: [
    { prompt: "ถ้าเห็นเพื่อนกำลังทะเลาะและผลักกัน ควรทำอย่างไร?",
      choices: ["เข้าไปแยกเพื่อนทันที", "ถอยไปอยู่ในที่ปลอดภัยแล้วแจ้งครู", "ยืนถ่ายคลิปไว้ส่งให้เพื่อน"], answer: 1,
      tip: "อยู่ห่างจากเหตุและเรียกครูให้เข้ามาช่วย" },
    { prompt: "ถ้าเห็นพื้นทางเดินเปียกและลื่น ควรทำอย่างไร?",
      choices: ["เตือนเพื่อนและแจ้งครูหรือเจ้าหน้าที่", "วิ่งข้ามให้เร็วที่สุด", "ชวนเพื่อนลองไถลบนพื้น"], answer: 0,
      tip: "การเตือนคนใกล้ ๆ และแจ้งผู้ดูแลช่วยป้องกันการลื่นล้ม" }
  ] },
  { name: "โรงเรียนยามเย็น", theme: "sunset", questions: [
    { prompt: "เพื่อนบอกว่าไม่มีอาหารกลางวันหลายวันติดกัน เราช่วยอย่างไรได้บ้าง?",
      choices: ["บอกเพื่อนให้เก็บเรื่องนี้ไว้คนเดียว", "โพสต์เล่าเรื่องของเพื่อนให้ทุกคนรู้", "รับฟังแล้วบอกครูเป็นการส่วนตัว"], answer: 2,
      tip: "ครูสามารถหาทางช่วยได้ และการคุยเป็นส่วนตัวช่วยรักษาความเป็นส่วนตัวของเพื่อน" },
    { prompt: "ถ้าเห็นเพื่อนถูกล้อชื่อซ้ำ ๆ ควรทำอย่างไร?",
      choices: ["ร่วมเล่นมุกให้ทุกคนขำ", "รับฟังเพื่อนและชวนไปบอกครู", "บอกให้เพื่อนทนไปก่อน"], answer: 1,
      tip: "อยู่ข้างเพื่อนและบอกผู้ใหญ่ที่ไว้ใจ การล้อซ้ำ ๆ อาจทำให้เพื่อนรู้สึกไม่ปลอดภัย" }
  ] },
  { name: "โรงเรียนยามกลางคืน", theme: "night", questions: [
    { prompt: "ถ้าเห็นกระเป๋าขวางทางเดินที่มีแสงสลัว ควรทำอย่างไร?",
      choices: ["เตือนเพื่อนให้เดินระวังและแจ้งผู้ดูแล", "ชวนเพื่อนแข่งกระโดดข้าม", "วิ่งผ่านไปโดยไม่บอกใคร"], answer: 0,
      tip: "เตือนคนรอบข้างและแจ้งผู้ดูแลให้จัดทางเดินให้ปลอดภัย" },
    { prompt: "หลังเลิกเรียน เพื่อนยังไม่มีคนมารับและรู้สึกกังวล ควรทำอย่างไร?",
      choices: ["ชวนเพื่อนเดินออกไปตามหาคนรับ", "บอกให้เพื่อนอยู่ตามลำพังต่อ", "ชวนเพื่อนไปหาครูเวรในจุดที่ปลอดภัย"], answer: 2,
      tip: "ครูเวรช่วยประสานกับผู้ปกครองได้ ระหว่างรอให้เพื่อนอยู่กับผู้ใหญ่ที่ไว้ใจ" }
  ] }
];

const difficulties = {
  easy: { label: "ง่าย", delay: 1.55, flight: 3.4, risk: .23, pairs: 0 },
  normal: { label: "ปานกลาง", delay: 1.12, flight: 2.55, risk: .34, pairs: .19 },
  hard: { label: "ยาก", delay: .76, flight: 1.8, risk: .47, pairs: .62 }
};

const stageSeconds = 60;
const quizTimes = [16, 39];
const moveSpeed = .72;
const strideDistance = moveSpeed * .9;
const strideFrames = ["0% 0%", "50% 0%", "100% 0%", "0% 100%", "50% 100%", "100% 100%"];
const dropStart = -.13;
const dropTravel = .95;
const heldArrows = new Set();
const storageKey = "wat-samakkhi-safety-top10-v1";
const musicKey = "wat-samakkhi-safety-music";
const music = { home: $("music-home"), play: $("music-play") };
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let lastSpark = { x: 0, y: 0, time: -Infinity };
let screen = "home";
let game = null;
let frame = 0;
let previousTime = null;
let mode = "home";
let beforeExit = "running";
let reactionTimer;
let fireworksFrame = 0;
let name = "";
let difficulty = "easy";
let memoryRanking = [];
let activeMusic = null;
let musicEnabled = true;
let musicNeedsGesture = false;
try {
  musicEnabled = localStorage.getItem(musicKey) !== "off";
} catch { /* Music remains available when private storage is blocked. */ }

function updateMusicButton() {
  const enabled = musicEnabled && !musicNeedsGesture;
  $("music-toggle").setAttribute("aria-pressed", String(enabled));
  $("music-label").textContent = enabled ? "ปิดเพลง" : "เปิดเพลง";
  $("music-icon").innerHTML = icon(enabled ? "music" : "music-off");
}

function syncMusic() {
  const track = music[screen] ?? null;
  if (track !== activeMusic) {
    activeMusic?.pause();
    if (track) track.currentTime = 0;
    activeMusic = track;
  }
  if (track && (!musicEnabled || document.hidden || mode === "paused" || mode === "exit")) {
    track.pause();
  } else if (track) {
    track.volume = screen === "home" ? .36 : mode === "quiz" ? .17 : .28;
    if (track.paused) {
      track.play().then(() => {
        if (track !== activeMusic || !musicEnabled) return;
        musicNeedsGesture = false;
        updateMusicButton();
      }).catch((error) => {
        if (track !== activeMusic || !musicEnabled || error.name !== "NotAllowedError") return;
        musicNeedsGesture = true;
        updateMusicButton();
      });
    }
  }
  updateMusicButton();
}

function showScreen(target) {
  if (target !== "result" && fireworksFrame) stopResultFireworks();
  screen = target;
  for (const id of ["home", "play", "result"]) $(id).hidden = id !== target;
  $("music-toggle").hidden = target === "result";
  syncMusic();
  window.scrollTo(0, 0);
}

function setMode(target, panel = target) {
  mode = target;
  const overlay = $("overlay");
  const panels = ["countdown", "quiz", "paused", "exit-confirm"];
  overlay.hidden = !panels.includes(panel);
  for (const id of panels) $(id).hidden = id !== panel;
  $("arena").classList.toggle("frozen", mode !== "running" && mode !== "ending");
  if (!canMove()) heldArrows.clear();
  $("pause").disabled = mode === "ending";
  $("exit").disabled = mode === "ending";
  if (panel === "quiz") {
    const next = $("quiz-next");
    const focus = next.hidden ? $("answers").querySelector("button") : next;
    focus?.focus({ preventScroll: true });
  }
  if (panel === "paused") $("resume").focus({ preventScroll: true });
  if (panel === "exit-confirm") $("cancel-exit").focus({ preventScroll: true });
  syncMusic();
}

function startGame() {
  cancelAnimationFrame(frame);
  game = { stage: 0, score: 0, energy: 5, items: [], right: 0, misses: 0 };
  mode = "countdown";
  showScreen("play");
  startStage();
  previousTime = null;
  frame = requestAnimationFrame(tick);
}

function startStage() {
  game.elapsed = 0;
  game.count = 3;
  game.spawnIn = .24;
  game.quiz = 0;
  game.quizDrop = null;
  game.x = .5;
  game.targetX = .5;
  game.items = [];
  $("items").replaceChildren();
  $("quiz-drops").replaceChildren();
  $("feedback").textContent = "";
  $("pickup-effects").replaceChildren();
  $("foot-dust").replaceChildren();
  $("score-flights").replaceChildren();
  const stage = stages[game.stage];
  $("play").dataset.theme = stage.theme;
  $("arena").className = "arena " + stage.theme;
  $("stage-index").textContent = "ด่าน " + (game.stage + 1) + " / " + stages.length;
  $("stage-title").textContent = stage.name;
  $("countdown-stage").textContent = stage.name;
  $("stage-wash").hidden = game.stage === 0;
  $("hud-name").textContent = name;
  updateHud();
  drawRunner();
  clearTimeout(reactionTimer);
  $("bot").className = "bot run";
  renderCountdown();
  setMode("countdown");
}

function renderCountdown() {
  const value = $("countdown-value");
  const remaining = String(Math.ceil(game.count));
  if (value.textContent !== remaining) value.textContent = remaining;
}

function updateHud() {
  $("score").textContent = game.score.toLocaleString("th-TH");
  updateTimer();
  $("energy").setAttribute("aria-valuenow", game.energy);
  const low = game.energy === 1;
  $("power").classList.toggle("energy-low", low);
  const label = low ? "เหลือ 1 ช่อง" : game.energy + "/5";
  if ($("energy-label").textContent !== label) $("energy-label").textContent = label;
  Array.from($("energy").children, (bar, index) => bar.classList.toggle("empty", index >= game.energy));
}

function updateTimer() {
  const remaining = Math.ceil(Math.max(0, stageSeconds - game.elapsed));
  if ($("timer").dataset.remaining === String(remaining)) return;
  $("timer").dataset.remaining = remaining;
  $("timer").textContent = Math.floor(remaining / 60) + ":" + String(remaining % 60).padStart(2, "0");
  $("timer").classList.toggle("urgent", remaining <= 10);
}

function drawRunner(delta = 0) {
  const runner = $("runner");
  const wasMoving = runner.classList.contains("moving");
  runner.style.left = game.x * 100 + "%";
  runner.classList.toggle("moving", delta !== 0);
  if (!delta) {
    game.stride = 0;
    return;
  }
  runner.classList.toggle("facing-left", delta < 0);
  const nextStride = game.stride + Math.abs(delta) / strideDistance;
  if (mode === "running" && (!wasMoving || Math.floor(nextStride * 2) !== Math.floor(game.stride * 2))) {
    leaveFootDust(runner, Math.sign(delta));
  }
  game.stride = nextStride % 1;
  const position = game.stride * strideFrames.length;
  const current = Math.floor(position);
  const progress = position - current;
  const blend = Math.max(0, (progress - .42) / .58);
  runner.style.setProperty("--run-current", strideFrames[current]);
  runner.style.setProperty("--run-next", strideFrames[(current + 1) % strideFrames.length]);
  runner.style.setProperty("--run-mix", blend * blend * (3 - 2 * blend));
  runner.style.setProperty("--run-lift", -Math.sin(game.stride * 4 * Math.PI) * 2.4 + "px");
}

function leaveFootDust(runner, direction) {
  if (motionPreference.matches) return;
  const puff = document.createElement("span");
  puff.className = "dust-puff";
  puff.style.left = game.x * 100 + "%";
  puff.style.setProperty("--foot-height", runner.offsetHeight * .39 + "px");
  puff.style.setProperty("--dust-direction", String(-direction));
  puff.innerHTML = "<i></i><i></i><i></i>";
  puff.addEventListener("animationend", (event) => {
    if (event.target === puff) puff.remove();
  });
  $("foot-dust").append(puff);
}

function canMove() {
  return game && (mode === "running" || mode === "countdown");
}

function moveTo(x) {
  if (canMove()) game.targetX = Math.min(1, Math.max(0, x));
}

function advanceRunner(dt) {
  const direction = Number(heldArrows.has("ArrowRight")) - Number(heldArrows.has("ArrowLeft"));
  const step = moveSpeed * dt;
  const target = direction ? (direction + 1) / 2 : game.targetX;
  const delta = Math.min(step, Math.max(-step, target - game.x));
  game.x += delta;
  drawRunner(delta);
  if (direction) game.targetX = game.x;
}

function pointerTarget(event) {
  const area = $("drop-area").getBoundingClientRect();
  moveTo((event.clientX - area.left) / area.width);
}

function leavePointerSpark(event) {
  if (event.pointerType !== "mouse" || motionPreference.matches || !event.target.closest(".site, #info")) return;
  const { clientX: x, clientY: y, timeStamp: time } = event;
  const distance = Math.hypot(x - lastSpark.x, y - lastSpark.y);
  if (time - lastSpark.time < 24 || (distance < 7 && time - lastSpark.time < 180)) return;
  const info = $("info");
  if (info.open) {
    const box = info.getBoundingClientRect();
    if (x < box.left || x > box.right || y < box.top || y > box.bottom) return;
  }
  const sparkle = document.createElement("i");
  sparkle.style.left = x + "px";
  sparkle.style.top = y + "px";
  sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
  $(info.open ? "dialog-trail" : "game-trail").append(sparkle);
  lastSpark = { x, y, time };
}

function spawn(x, bad, distance) {
  const options = bad ? badItems : goodItems;
  const [label, emoji] = options[Math.floor(Math.random() * options.length)];
  const item = createDrop("items", bad ? "item bad" : "item", x, distance);
  item.element.innerHTML = '<span class="drop-symbol emoji" aria-hidden="true">' + emoji +
    '</span><span class="drop-label"><b>' + (bad ? "−5" : "+10") + '</b><span>' + label + '</span></span>';
  game.items.push({ ...item, label, bad });
}

function createDrop(container, classes, x, distance) {
  const element = document.createElement("div");
  element.className = "falling-drop " + classes;
  element.style.left = x * 100 + "%";
  const drop = { element, x, distance };
  drawDrop(drop);
  $(container).append(element);
  return drop;
}

function advanceQuizDrop(dt, catcher) {
  if (game.quiz >= quizTimes.length || game.elapsed < quizTimes[game.quiz]) return;
  if (!game.quizDrop) {
    const drop = createDrop("quiz-drops", "quiz-drop", .13 + Math.random() * .74, 0);
    drop.element.innerHTML = '<span class="drop-symbol">' + icon("test") +
      '</span><span class="drop-label">ข้อสอบ ' + (game.quiz + 1) + ' / ' + quizTimes.length + '</span>';
    game.quizDrop = drop;
  }
  const drop = game.quizDrop;
  const step = dt / 2.4;
  if (touchesRobot(drop, step, catcher) || drop.distance + step >= 1.28) {
    drop.element.remove();
    game.quizDrop = null;
    openQuiz();
    return;
  }
  drop.distance += step;
  drawDrop(drop);
}

function spawnWave(settings) {
  const x = Math.random();
  const bad = Math.random() < settings.risk;
  spawn(x, bad, 0);
  if (Math.random() < settings.pairs) {
    const otherX = (x + .18 + Math.random() * .64) % 1;
    spawn(otherX, !bad || (difficulty === "hard" && Math.random() < .22), -.12);
  }
}

function drawDrop(drop) {
  drop.element.style.top = (dropStart + drop.distance * dropTravel) * 100 + "%";
}

function catchArea(previousX) {
  const field = $("drop-area").getBoundingClientRect();
  const { left, top, width, height } = $("runner").getBoundingClientRect();
  return {
    shiftX: (game.x - previousX) * field.width,
    fallPixels: dropTravel * field.height,
    // The sprite includes transparent padding. Use separate hitboxes for the head and body.
    boxes: [
      { left: left + width * .20, right: left + width * .80, top: top + height * .06, bottom: top + height * .50 },
      { left: left + width * .25, right: left + width * .75, top: top + height * .46, bottom: top + height * .98 }
    ]
  };
}

function overlapTimes(start, movement, low, high) {
  if (movement === 0) return start >= low && start <= high ? [0, 1] : [1, 0];
  const first = (low - start) / movement;
  const second = (high - start) / movement;
  return [Math.min(first, second), Math.max(first, second)];
}

function touchesRobot(drop, step, catcher) {
  // The emoji or quiz symbol can be caught. Its caption is outside the collision area.
  const symbol = drop.element.firstElementChild.getBoundingClientRect();
  return catcher.boxes.some((box) => {
    const horizontal = overlapTimes(symbol.left + catcher.shiftX, -catcher.shiftX, box.left - symbol.width, box.right);
    const vertical = overlapTimes(symbol.top, step * catcher.fallPixels, box.top - symbol.height, box.bottom);
    return Math.max(0, horizontal[0], vertical[0]) <= Math.min(1, horizontal[1], vertical[1]);
  });
}

function scoring(delta, label, life = false) {
  game.score += delta;
  if (life) game.energy -= 1;
  updateHud();
  if (mode !== "quiz") react(delta, label);
}

function react(delta, label) {
  const bot = $("bot");
  const positive = delta > 0;
  bot.className = "bot " + (positive ? "happy" : "sad");
  clearTimeout(reactionTimer);
  reactionTimer = setTimeout(() => { bot.className = "bot run"; }, 980);

  const amount = (positive ? "+" : "−") + Math.abs(delta);
  $("feedback").textContent = amount + " คะแนน · " + label;
  sendScoreToHud(amount, positive);
}

function sendScoreToHud(amount, positive) {
  if (motionPreference.matches) return;
  const score = $("score");
  const layer = $("score-flights");
  const field = layer.getBoundingClientRect();
  const runner = $("runner").getBoundingClientRect();
  const target = score.getBoundingClientRect();
  const startX = runner.left + runner.width / 2 - field.left;
  const startY = runner.top + runner.height * .26 - field.top;
  const endX = target.left + target.width / 2 - field.left;
  const endY = target.top + target.height / 2 - field.top;
  const bendX = Math.min(field.width - 18, startX + 70);
  const bendY = startY + (endY - startY) * .62;
  const flight = document.createElement("span");
  flight.className = positive ? "score-flight" : "score-flight bad";
  const chip = document.createElement("span");
  chip.textContent = amount;
  flight.append(chip);
  flight.style.offsetPath = 'path("M' + startX + ',' + startY + ' Q' + bendX + ',' + bendY + ' ' + endX + ',' + endY + '")';
  flight.addEventListener("animationend", (event) => {
    if (event.target !== flight) return;
    flight.remove();
    score.animate([
      { transform: "scale(1.22)", color: positive ? "#16724b" : "#ae3153" },
      { transform: "scale(1)", color: "var(--ink)" }
    ], { duration: 310, easing: "ease-out" });
  });
  layer.append(flight);
}

function showPickupBurst(bad) {
  const burst = document.createElement("span");
  burst.className = bad ? "pickup-burst bad" : "pickup-burst";
  const radius = $("runner").offsetWidth;
  const count = 12;
  for (let index = 0; index < count; index++) {
    const spark = document.createElement("i");
    spark.className = "pickup-spark";
    const angle = index / count * Math.PI * 2;
    const distance = radius * (index % 2 === 0 ? .67 : .54);
    spark.style.setProperty("--dx", Math.cos(angle) * distance + "px");
    spark.style.setProperty("--dy", Math.sin(angle) * distance + "px");
    burst.append(spark);
  }
  burst.addEventListener("animationend", (event) => {
    if (event.target === burst) burst.remove();
  });
  $("pickup-effects").append(burst);
}

function advanceGame(dt, previousX = game.x) {
  game.elapsed = Math.min(stageSeconds, game.elapsed + dt);
  updateTimer();
  const settings = difficulties[difficulty];
  game.spawnIn -= dt;
  const flight = settings.flight * (1 - game.stage * .075);
  if (game.spawnIn <= 0 && game.elapsed + flight < stageSeconds) {
    spawnWave(settings);
    game.spawnIn += settings.delay * (1 - game.stage * .065);
  }

  const catcher = catchArea(previousX);
  const step = dt / flight;
  const activeItems = [];
  for (const item of game.items) {
    if (game.energy > 0 && touchesRobot(item, step, catcher)) {
      item.element.remove();
      scoring(item.bad ? -5 : 10, item.label, item.bad);
      showPickupBurst(item.bad);
      continue;
    }
    item.distance += step;
    if (item.distance >= 1.28) {
      item.element.remove();
      continue;
    }
    activeItems.push(item);
  }
  game.items = activeItems;
  activeItems.forEach(drawDrop);
  if (game.energy === 0) {
    game.endRemaining = 1.03;
    setMode("ending");
    return;
  }

  advanceQuizDrop(dt, catcher);
  if (mode === "quiz") return;

  if (game.elapsed >= stageSeconds) {
    if (game.stage + 1 === stages.length) finish(true);
    else {
      game.stage += 1;
      startStage();
    }
  }
}

function tick(now) {
  const dt = previousTime === null ? 0 : Math.min(.08, (now - previousTime) / 1000);
  previousTime = now;
  const previousX = game?.x;
  if (canMove()) advanceRunner(dt);
  if (mode === "countdown") {
    game.count -= dt;
    if (game.count <= 0) setMode("running");
    else renderCountdown();
  } else if (mode === "running") {
    advanceGame(dt, previousX);
  } else if (mode === "ending") {
    game.endRemaining -= dt;
    if (game.endRemaining <= 0) finish(false);
  }
  if (screen === "play") frame = requestAnimationFrame(tick);
}

function openQuiz() {
  const question = stages[game.stage].questions[game.quiz];
  $("quiz-number").textContent = "คำถามที่ " + (game.quiz + 1) + " / " + quizTimes.length;
  $("quiz-question").textContent = question.prompt;
  $("quiz-feedback").hidden = true;
  $("quiz-next").hidden = true;
  const choices = $("answers");
  choices.replaceChildren();
  question.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.innerHTML = '<span class="answer-key" aria-hidden="true"></span><span class="answer-text"></span><span class="answer-status" aria-hidden="true">' + icon("right") + '</span>';
    button.querySelector(".answer-key").textContent = "กขค"[index];
    button.querySelector(".answer-text").textContent = choice;
    button.addEventListener("click", () => {
      if (mode !== "quiz" || button.disabled) return;
      const correct = index === question.answer;
      game.right += Number(correct);
      game.misses += Number(!correct);
      scoring(correct ? 20 : -10, correct ? "ตอบถูก" : "ตอบผิด");
      for (const option of choices.children) option.disabled = true;
      const rightAnswer = choices.children[question.answer];
      rightAnswer.classList.add("valid");
      rightAnswer.querySelector(".answer-status").innerHTML = icon("check");
      if (!correct) {
        button.classList.add("invalid");
        button.querySelector(".answer-status").innerHTML = icon("cross");
      }
      const feedback = $("quiz-feedback");
      feedback.classList.toggle("is-wrong", !correct);
      $("quiz-outcome-icon").innerHTML = icon(correct ? "check" : "cross");
      $("quiz-outcome").textContent = correct ? "ตอบถูก!" : "ตอบผิด";
      $("quiz-explanation").textContent = question.tip;
      $("quiz-points").textContent = correct ? "+20 คะแนน" : "−10 คะแนน";
      feedback.hidden = false;
      $("quiz-next").hidden = false;
      $("quiz-next").focus({ preventScroll: true });
      $("quiz").scrollTop = $("quiz").scrollHeight;
    });
    choices.append(button);
  });
  setMode("quiz");
  $("quiz").scrollTop = 0;
}

function resumeFromQuiz() {
  if (mode !== "quiz" || $("quiz-next").hidden) return;
  const correct = $("answers").querySelector(".invalid") === null;
  game.quiz += 1;
  setMode("running");
  react(correct ? 20 : -10, correct ? "ตอบถูก" : "ตอบผิด");
  $("pause").focus({ preventScroll: true });
}

function pause() {
  if (mode === "paused") {
    setMode(game.count > 0 ? "countdown" : "running");
    $("pause").focus({ preventScroll: true });
  } else if (mode === "running" || mode === "countdown") {
    setMode("paused");
  }
}

function requestExit() {
  if (!["running", "countdown", "paused", "quiz"].includes(mode)) return;
  beforeExit = mode;
  setMode("exit", "exit-confirm");
}

function goHome() {
  cancelAnimationFrame(frame);
  heldArrows.clear();
  mode = "home";
  game = null;
  showScreen("home");
}

function finish(completed) {
  mode = "result";
  $("result").classList.toggle("result-complete", completed);
  $("result-icon").innerHTML = icon(completed ? "trophy" : "zap");
  $("result-title").textContent = completed ? "ภารกิจสำเร็จ!" : "พลังงานหมดแล้ว";
  const answered = game.right + game.misses;
  $("result-caption").textContent = completed
    ? "ทุกการตัดสินใจของคุณช่วยให้โรงเรียนปลอดภัยขึ้น"
    : "สังเกตไอเทมเสี่ยง แล้วลองอีกครั้ง";
  $("result-name").textContent = name;
  $("result-score").textContent = game.score.toLocaleString("th-TH");
  $("result-stages").textContent = (completed ? stages.length : game.stage) + " / " + stages.length;
  $("result-answers").textContent = answered ? game.right + " / " + answered : "—";
  saveRanking(completed);
  showScreen("result");
  if (completed) celebrateResult();
}

function stopResultFireworks() {
  cancelAnimationFrame(fireworksFrame);
  fireworksFrame = 0;
  $("result-fireworks").hidden = true;
}

function celebrateResult() {
  stopResultFireworks();
  if (motionPreference.matches) return;
  const canvas = $("result-fireworks");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.hidden = false;
  const { width, height } = canvas.getBoundingClientRect();
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.scale(ratio, ratio);
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";

  const bursts = [
    { time: .28, x: .61, y: .30, color: "#77ffbd" },
    { time: .61, x: .88, y: .24, color: "#ffd788" },
    { time: .94, x: .47, y: .23, color: "#bda6ff" },
    { time: 1.26, x: .77, y: .41, color: "#8adeff" },
    { time: 1.66, x: .93, y: .35, color: "#ffb9dc" }
  ];
  const sparks = [];
  let next = 0;
  const start = performance.now();
  let last = start;

  function paint(now) {
    const elapsed = (now - start) / 1000;
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    if (elapsed >= 3.15 || screen !== "result" || motionPreference.matches) {
      stopResultFireworks();
      return;
    }
    ctx.clearRect(0, 0, width, height);
    while (next < bursts.length && elapsed >= bursts[next].time) {
      const burst = bursts[next++];
      for (let index = 0; index < 37; index++) {
        const angle = index / 37 * Math.PI * 2 + Math.random() * .14;
        const speed = height * (.18 + Math.random() * .25);
        const life = .55 + Math.random() * .73;
        sparks.push({
          x: burst.x * width, y: burst.y * height, life, remaining: life,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          color: index % 6 === 0 ? "#fff4d5" : burst.color, size: 1 + Math.random() * 1.6
        });
      }
    }
    for (let index = next; index < bursts.length; index++) {
      const burst = bursts[index];
      const remaining = burst.time - elapsed;
      if (remaining > .24) break;
      const x = burst.x * width;
      const y = burst.y * height + height * remaining * 1.7;
      ctx.beginPath();
      ctx.moveTo(x + 3, y + 12);
      ctx.lineTo(x, y);
      ctx.globalAlpha = .72;
      ctx.strokeStyle = burst.color;
      ctx.shadowColor = burst.color;
      ctx.shadowBlur = 8;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    for (let index = sparks.length - 1; index >= 0; index--) {
      const spark = sparks[index];
      spark.remaining -= dt;
      if (spark.remaining <= 0) {
        sparks.splice(index, 1);
        continue;
      }
      spark.x += spark.vx * dt;
      spark.y += spark.vy * dt;
      spark.vx *= Math.exp(-dt * 1.8);
      spark.vy = spark.vy * Math.exp(-dt * 1.8) + height * .29 * dt;
      const fade = spark.remaining / spark.life;
      ctx.beginPath();
      ctx.moveTo(spark.x, spark.y);
      ctx.lineTo(spark.x - spark.vx * .054, spark.y - spark.vy * .054);
      ctx.globalAlpha = fade * (.73 + .27 * Math.cos(elapsed * 31 + index));
      ctx.strokeStyle = spark.color;
      ctx.shadowColor = spark.color;
      ctx.shadowBlur = 7;
      ctx.lineWidth = spark.size;
      ctx.stroke();
    }
    fireworksFrame = requestAnimationFrame(paint);
  }
  fireworksFrame = requestAnimationFrame(paint);
}

function saveRanking(completed) {
  let ranking = memoryRanking;
  let local = true;
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(raw)) ranking = raw.filter((entry) => entry &&
      typeof entry.name === "string" && Number.isFinite(entry.score) && Object.hasOwn(difficulties, entry.level));
  } catch {
    local = false;
  }
  const current = { name, score: game.score, level: difficulty, completed };
  ranking = [...ranking, current]
    .sort((a, b) => b.score - a.score || Number(b.completed) - Number(a.completed))
    .slice(0, 10);
  memoryRanking = ranking;
  try {
    localStorage.setItem(storageKey, JSON.stringify(ranking));
  } catch {
    local = false;
  }
  $("ranking-note").textContent = local ? "บันทึกไว้ในเบราว์เซอร์นี้" : "เบราว์เซอร์นี้บันทึกคะแนนไม่ได้ จึงแสดงสถิติของหน้านี้";
  const table = $("ranking");
  table.replaceChildren();
  ranking.forEach((entry, index) => {
    const row = table.insertRow();
    const badge = document.createElement("span");
    badge.className = "rank-badge";
    badge.textContent = String(index + 1);
    row.insertCell().append(badge);
    const player = row.insertCell();
    const playerName = document.createElement("strong");
    playerName.textContent = entry.name;
    const level = document.createElement("small");
    level.textContent = difficulties[entry.level].label;
    player.append(playerName, level);
    if (entry === current) {
      row.classList.add("current-rank");
      const tag = document.createElement("span");
      tag.className = "rank-tag";
      tag.textContent = "รอบนี้";
      player.append(tag);
    }
    row.insertCell().textContent = entry.score.toLocaleString("th-TH");
  });
}

function showInfo(type, index) {
  const learning = type === "learn";
  const dialog = $("info");
  dialog.dataset.view = type;
  $("info-icon").innerHTML = icon(learning ? "book" : "gamepad");
  $("info-title").textContent = learning ? "สาระความรู้เรื่อง 4 ภัย" : "วิธีเล่น";
  $("help-content").hidden = learning;
  $("learn-content").hidden = !learning;
  $("info-all").hidden = !learning || index === undefined;
  if (learning) {
    const topics = index === undefined ? hazards : [hazards[index]];
    $("learn-content").classList.toggle("single-topic", topics.length === 1);
    $("learn-content").innerHTML = topics.map((hazard) =>
      '<article class="learn-card" style="--tone:' + hazard.tone + ';--tint:' + hazard.tint + '">' +
      '<div class="learn-heading"><span class="hazard-icon" data-icon="' + hazard.icon + '">' + icon(hazard.icon) +
      '</span><h3>' + hazard.title + '</h3></div><p>' + hazard.tip + '</p></article>').join("");
  }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

$("hazard-cards").innerHTML = hazards.map((hazard, index) =>
  '<button type="button" class="hazard-card" data-hazard="' + index + '" style="--tone:' + hazard.tone + ';--tint:' + hazard.tint + '">' +
  '<span class="hazard-icon" data-icon="' + hazard.icon + '">' + icon(hazard.icon) + '</span><span><strong>' + hazard.title +
  '</strong><small>' + hazard.short + '</small></span><i>' + icon("right") + '</i></button>').join("");

document.querySelectorAll("[data-hazard]").forEach((button) => button.addEventListener("click", () => showInfo("learn", Number(button.dataset.hazard))));
document.querySelectorAll("[data-dialog]").forEach((button) => button.addEventListener("click", () => showInfo(button.dataset.dialog)));
for (const id of ["close-info", "info-done"]) $(id).addEventListener("click", () => $("info").close());
$("info").addEventListener("close", () => $("dialog-trail").replaceChildren());
$("info-all").addEventListener("click", () => {
  showInfo("learn");
  $("close-info").focus({ preventScroll: true });
});
$("setup").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("player");
  name = input.value.trim();
  if (!name) {
    input.setCustomValidity("กรุณาพิมพ์ชื่อผู้เล่น");
    input.reportValidity();
    return;
  }
  difficulty = new FormData(event.currentTarget).get("level");
  startGame();
});
$("player").addEventListener("input", (event) => event.currentTarget.setCustomValidity(""));
$("arena").addEventListener("pointerdown", (event) => {
  if (!canMove() || !event.isPrimary || event.button !== 0) return;
  $("arena").setPointerCapture(event.pointerId);
  pointerTarget(event);
});
$("arena").addEventListener("pointermove", (event) => {
  if (canMove() && $("arena").hasPointerCapture(event.pointerId)) pointerTarget(event);
});
document.addEventListener("pointermove", leavePointerSpark, { passive: true });
$("stage-wash").addEventListener("animationend", (event) => {
  if (event.animationName === "stage-wash") event.currentTarget.hidden = true;
});
$("left").addEventListener("click", () => { if (canMove()) moveTo(game.targetX - .15); });
$("right").addEventListener("click", () => { if (canMove()) moveTo(game.targetX + .15); });
$("pause").addEventListener("click", pause);
$("resume").addEventListener("click", pause);
$("exit").addEventListener("click", requestExit);
$("cancel-exit").addEventListener("click", () => {
  setMode(beforeExit);
  if (beforeExit !== "paused" && beforeExit !== "quiz") $("exit").focus({ preventScroll: true });
});
$("confirm-exit").addEventListener("click", goHome);
$("home-again").addEventListener("click", goHome);
$("restart").addEventListener("click", startGame);
$("quiz-next").addEventListener("click", resumeFromQuiz);
$("brand").addEventListener("click", () => screen === "play" ? requestExit() : goHome());
$("music-toggle").addEventListener("click", () => {
  musicEnabled = !musicEnabled || musicNeedsGesture;
  musicNeedsGesture = false;
  try {
    localStorage.setItem(musicKey, musicEnabled ? "on" : "off");
  } catch { /* The current music preference still works. */ }
  syncMusic();
});
document.addEventListener("click", (event) => {
  const control = event.target.closest("button:enabled, input[type=radio]:enabled");
  if (!control || !control.closest(".site, #info")) return;
  const tap = $("button-tap");
  tap.volume = .54;
  tap.playbackRate = control.classList.contains("primary") ? 1.1 : 1;
  if (tap.currentTime > 0) tap.currentTime = 0;
  tap.play().catch(() => {});
}, true);
document.addEventListener("click", (event) => {
  if (musicEnabled && activeMusic?.paused && event.target.closest(".site, #info") &&
      !event.target.closest("#music-toggle")) syncMusic();
});
document.addEventListener("keydown", (event) => {
  if (screen !== "play" || !game) return;
  if (event.code === "ArrowLeft" || event.code === "ArrowRight") {
    if (!canMove() || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    heldArrows.add(event.code);
  } else if (event.code === "KeyP" || event.code === "Escape") {
    if (!event.repeat) pause();
  }
});
document.addEventListener("keyup", (event) => heldArrows.delete(event.code));
window.addEventListener("blur", () => heldArrows.clear());
document.addEventListener("visibilitychange", () => {
  previousTime = null;
  if (document.hidden && ["running", "countdown"].includes(mode)) pause();
  syncMusic();
});
syncMusic();
