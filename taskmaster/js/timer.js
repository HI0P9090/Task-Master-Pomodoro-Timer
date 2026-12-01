/* ---------- TIMER ---------- */
const ringWrap = $("ring-wrap");
const progress = $("progress");
const CIRC = 2 * Math.PI * 88;          // length of the ring's outline
progress.style.strokeDasharray = CIRC;

let totalSeconds = 25 * 60;
let remaining = totalSeconds;
let endTime = 0;                        // the moment the timer should hit zero
let intervalId = null;

function setRing(fraction) {            // 1 = full ring, 0 = empty ring
  progress.style.strokeDashoffset = CIRC * (1 - fraction);
}

function showTime() {
  const m = String(Math.floor(remaining / 60)).padStart(2, "0");
  const s = String(remaining % 60).padStart(2, "0");
  $("display").textContent = m + ":" + s;
  document.title = m + ":" + s + " - TaskMaster";
}

function isRunning() { return intervalId !== null; }

function startTimer() {
  getAudio();                           // browsers only allow sound after a click, so unlock it here
  endTime = Date.now() + remaining * 1000;
  intervalId = setInterval(tick, 250);
  $("toggle").textContent = "Pause";
  $("status").textContent = "Focusing";
}

function pauseTimer() {
  clearInterval(intervalId);
  intervalId = null;
  $("toggle").textContent = "Resume";
  $("status").textContent = "Paused";
}

function tick() {
  remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
  showTime();
  setRing(remaining / totalSeconds);
  if (remaining === 0) finish();
}

function finish() {
  clearInterval(intervalId);
  intervalId = null;
  setRing(1);
  ringWrap.classList.add("done");
  $("status").textContent = "Time’s up. Take a break.";
  $("toggle").textContent = "Start";
  document.title = "Time’s up!";
  playAlarm();
  burst();
}

function resetTimer() {
  clearInterval(intervalId);
  intervalId = null;
  remaining = totalSeconds;
  ringWrap.classList.remove("done");
  showTime();
  setRing(1);
  $("toggle").textContent = "Start";
  $("status").textContent = "Ready";
}

$("toggle").addEventListener("click", function () {
  if (isRunning()) { pauseTimer(); return; }
  if (remaining === 0) resetTimer();
  startTimer();
});
$("reset").addEventListener("click", resetTimer);

const presetButtons = document.querySelectorAll(".presets button");
presetButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    presetButtons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
    totalSeconds = Number(btn.dataset.min) * 60;
    resetTimer();
  });
});
