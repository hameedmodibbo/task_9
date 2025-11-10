// Drum Beating Machine JS (Updated)

const pads = document.querySelectorAll('.pad');
const playBtn = document.getElementById('play');
const stopBtn = document.getElementById('stop');
const bpmSlider = document.getElementById('bpm');
const bpmLabel = document.getElementById('bpmValue');

let bpm = 120;
let interval = null;

// Map keys to sounds
const sounds = {
  Q: 'kick.wav',
  W: 'snare.wav',
  E: 'hihat.wav',
  A: 'tom.wav',
  S: 'clap.wav',
  D: 'crash.wav',
  Z: 'perc.wav',
  X: 'rim.wav',
  C: 'openhat.wav'
};

// Load and play sound safely
function playSound(key) {
  const file = sounds[key.toUpperCase()];
  if (!file) return;

  const audio = new Audio(`samples/${file}`);

  audio.addEventListener('error', (e) => {
    console.error(`Error loading sound: ${file}`, e);
    alert(`⚠️ Missing or unsupported audio file: ${file}`);
  });

  audio.play().catch((err) => {
    console.error(`Playback error: ${file}`, err);
  });
}

// Handle key press
document.addEventListener('keydown', (e) => {
  const key = e.key.toUpperCase();
  const pad = document.querySelector(`[data-key="${key}"]`);
  if (pad) {
    pad.classList.add('active');
    playSound(key);
    setTimeout(() => pad.classList.remove('active'), 150);
  }
});

// Handle pad click
pads.forEach(pad => {
  pad.addEventListener('click', () => {
    const key = pad.getAttribute('data-key');
    playSound(key);
  });
});

// BPM control
bpmSlider.addEventListener('input', () => {
  bpm = bpmSlider.value;
  bpmLabel.textContent = bpm;
  if (interval) startBeat(); // Restart with new BPM
});

// Start beat loop
function startBeat() {
  if (interval) clearInterval(interval);
  const beatInterval = (60 / bpm) * 1000;
  interval = setInterval(() => {
    playSound('Q'); // Example: only kick loops (customize)
  }, beatInterval);
}

// Stop beat
function stopBeat() {
  clearInterval(interval);
  interval = null;
}

// Buttons
playBtn.addEventListener('click', startBeat);
stopBtn.addEventListener('click', stopBeat);