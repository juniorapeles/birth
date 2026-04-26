const playButton = document.getElementById("play-btn");
const stopButton = document.getElementById("stop-btn");
const lineElement = document.getElementById("linha-musica");
const canvas = document.getElementById("confete");
const ctx = canvas.getContext("2d");

const lyrics = [
  { text: "Parabéns pra você, com violão a acompanhar", duration: 2600 },
  { text: "No balanço do ukulele, ficou fácil celebrar", duration: 2500 },
  { text: "Skate riscando a rua, vento bom pra combinar", duration: 2600 },
  { text: "Seu aniversário chegou e o rolê vai começar", duration: 3000 },
  { text: "Vai sorrindo pela pista, deixa o dia te levar", duration: 2800 },
  { text: "Hoje a festa é de boa, mas ninguém vai parar", duration: 3200 }
];

const noteNames = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  G5: 783.99
};

const melody = [
  ["G4", 0.42], ["G4", 0.42], ["A4", 0.85], ["G4", 0.85], ["C5", 0.85], ["Bb4", 1.28],
  ["G4", 0.42], ["G4", 0.42], ["A4", 0.85], ["G4", 0.85], ["D4", 0.85], ["C5", 1.28],
  ["G4", 0.42], ["G4", 0.42], ["G5", 0.85], ["E4", 0.85], ["C5", 0.85], ["Bb4", 0.85], ["A4", 1.28],
  ["F4", 0.42], ["F4", 0.42], ["E4", 0.85], ["C5", 0.85], ["D4", 0.85], ["C5", 1.28]
].map(([name, beats]) => [noteNames[name], beats]);

const drumPattern = [
  [90, 0.16], [0, 0.1], [140, 0.12], [0, 0.08],
  [90, 0.16], [0, 0.1], [180, 0.12], [0, 0.08]
];

let audioContext;
let stopRequested = false;
let activeTimeouts = [];
let confettiPieces = [];
let animationFrame = null;
let masterGain;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createConfetti() {
  const colors = ["#ffd166", "#ff9f43", "#fff0d4", "#7bdff2"];
  confettiPieces = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    size: 5 + Math.random() * 8,
    speedY: 1.5 + Math.random() * 3.5,
    speedX: -1 + Math.random() * 2,
    tilt: Math.random() * Math.PI,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiPieces.forEach((piece) => {
    piece.y += piece.speedY;
    piece.x += piece.speedX;
    piece.tilt += 0.08;

    if (piece.y > canvas.height + 20) {
      piece.y = -20;
      piece.x = Math.random() * canvas.width;
    }

    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(Math.sin(piece.tilt));
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.6);
    ctx.restore();
  });

  animationFrame = requestAnimationFrame(drawConfetti);
}

function wait(ms) {
  return new Promise((resolve) => {
    const timeout = window.setTimeout(resolve, ms);
    activeTimeouts.push(timeout);
  });
}

function schedulePluck(startTime, frequency, duration, spread, panValue) {
  const oscillator = audioContext.createOscillator();
  const sparkle = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  const filter = audioContext.createBiquadFilter();
  const panNode = audioContext.createStereoPanner();

  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(frequency, startTime);
  sparkle.type = "sine";
  sparkle.frequency.setValueAtTime(frequency * spread, startTime);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2200, startTime);
  filter.Q.setValueAtTime(1.2, startTime);

  panNode.pan.setValueAtTime(panValue, startTime);

  gainNode.gain.setValueAtTime(0.0001, startTime);
  gainNode.gain.exponentialRampToValueAtTime(0.36, startTime + 0.012);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(filter);
  sparkle.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(panNode);
  panNode.connect(masterGain);

  oscillator.start(startTime);
  sparkle.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
  sparkle.stop(startTime + duration + 0.05);
}

function scheduleKick(startTime, frequency, duration, gainValue) {
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startTime);
  oscillator.frequency.exponentialRampToValueAtTime(55, startTime + duration);

  gainNode.gain.setValueAtTime(gainValue, startTime);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(gainNode);
  gainNode.connect(masterGain);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
}

function playMelody() {
  const beatSeconds = 0.42;
  let time = audioContext.currentTime + 0.05;

  melody.forEach(([frequency, beats]) => {
    const duration = beats * beatSeconds;
    schedulePluck(time, frequency, duration, 2.01, -0.24);
    schedulePluck(time + 0.025, frequency / 2, duration * 0.92, 1.5, 0.24);
    time += duration;
  });

  let drumTime = audioContext.currentTime + 0.05;
  while (drumTime < time) {
    drumPattern.forEach(([frequency, beats]) => {
      const duration = beats * beatSeconds;
      if (drumTime >= time) {
        return;
      }
      if (frequency) {
        scheduleKick(drumTime, frequency, duration, 0.1);
      }
      drumTime += duration;
    });
  }

  return (time - audioContext.currentTime) * 1000;
}

async function loopLyrics() {
  while (!stopRequested) {
    for (const line of lyrics) {
      if (stopRequested) {
        return;
      }
      lineElement.textContent = line.text;
      await wait(line.duration);
    }
  }
}

function clearPendingTimeouts() {
  activeTimeouts.forEach((timeout) => window.clearTimeout(timeout));
  activeTimeouts = [];
}

function stopExperience() {
  stopRequested = true;
  clearPendingTimeouts();
  if (audioContext && audioContext.state !== "closed") {
    audioContext.close();
  }
  audioContext = null;
  masterGain = null;
  cancelAnimationFrame(animationFrame);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  lineElement.textContent = "Clique em começar para puxar o som.";
  playButton.disabled = false;
  stopButton.disabled = true;
}

async function startExperience() {
  if (playButton.disabled) {
    return;
  }

  stopRequested = false;
  playButton.disabled = true;
  stopButton.disabled = false;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  audioContext = new AudioContextClass();
  await audioContext.resume();

  masterGain = audioContext.createGain();
  masterGain.gain.setValueAtTime(1, audioContext.currentTime);
  masterGain.connect(audioContext.destination);

  createConfetti();
  drawConfetti();
  loopLyrics();

  const scheduleNextLoop = () => {
    if (stopRequested || !audioContext) {
      return;
    }
    const duration = playMelody();
    const loopTimeout = window.setTimeout(scheduleNextLoop, Math.max(0, duration - 120));
    activeTimeouts.push(loopTimeout);
  };

  scheduleNextLoop();
}

resizeCanvas();
window.addEventListener("resize", () => {
  resizeCanvas();
  if (confettiPieces.length) {
    createConfetti();
  }
});

playButton.addEventListener("click", startExperience);
stopButton.addEventListener("click", stopExperience);
