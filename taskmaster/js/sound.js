/*SOUND (Web Audio API: no audio files)*/
let soundOn = true;
let audioCtx = null;

function getAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

// Plays one note: frequency (Hz), delay and length (seconds), volume (0 to 1)
function tone(freq, delay, length, volume, type) {
  if (!soundOn) return;
  const ctx = getAudio();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t = ctx.currentTime + delay;
  osc.type = type || "sine";
  osc.frequency.value = freq;
  // Fade in and out quickly so the note doesn't "click"
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

function playAlarm() {
  for (let round = 0; round < 3; round++) {
    [880, 1109, 1319, 1760].forEach(function (freq, i) {
      tone(freq, round * 1.1 + i * 0.15, 0.4, 0.25, "triangle");
    });
  }
}
function playAdd()   { tone(660, 0, 0.12, 0.12); tone(880, 0.07, 0.14, 0.12); }
function playCheck() { tone(784, 0, 0.1, 0.12);  tone(1175, 0.06, 0.18, 0.12); }
function playDelete() { tone(220, 0, 0.15, 0.12); }

$("sound").addEventListener("click", function () {
  soundOn = !soundOn;
  $("sound").setAttribute("aria-pressed", String(soundOn));
  $("sound").textContent = soundOn ? "Sound on" : "Sound off";
  if (soundOn) playAdd();
});
