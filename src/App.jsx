import React, { useEffect, useRef, useState } from "react";

const lyrics = [
  { text: "Parabéns pra você, com violão a acompanhar", duration: 2600 },
  { text: "No balanço do ukulele, ficou fácil celebrar", duration: 2500 },
  { text: "Skate riscando a rua, vento bom pra combinar", duration: 2600 },
  { text: "Seu aniversário chegou e o rolê vai começar", duration: 3000 },
  { text: "Vai sorrindo pela pista, deixa o dia te levar", duration: 2800 },
  { text: "Hoje a festa é de boa, mas ninguém vai parar", duration: 3200 },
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
  G5: 783.99,
};

const melody = [
  ["G4", 0.42],
  ["G4", 0.42],
  ["A4", 0.85],
  ["G4", 0.85],
  ["C5", 0.85],
  ["Bb4", 1.28],
  ["G4", 0.42],
  ["G4", 0.42],
  ["A4", 0.85],
  ["G4", 0.85],
  ["D4", 0.85],
  ["C5", 1.28],
  ["G4", 0.42],
  ["G4", 0.42],
  ["G5", 0.85],
  ["E4", 0.85],
  ["C5", 0.85],
  ["Bb4", 0.85],
  ["A4", 1.28],
  ["F4", 0.42],
  ["F4", 0.42],
  ["E4", 0.85],
  ["C5", 0.85],
  ["D4", 0.85],
  ["C5", 1.28],
].map(([name, beats]) => [noteNames[name], beats]);

const drumPattern = [
  [90, 0.16],
  [0, 0.1],
  [140, 0.12],
  [0, 0.08],
  [90, 0.16],
  [0, 0.1],
  [180, 0.12],
  [0, 0.08],
];

const confettiColors = ["#ffd166", "#ff9f43", "#fff0d4", "#7bdff2"];

function App() {
  const [line, setLine] = useState("Clique em começar para puxar o som.");
  const [isPlaying, setIsPlaying] = useState(false);
  const canvasRef = useRef(null);
  const audioContextRef = useRef(null);
  const masterGainRef = useRef(null);
  const stopRequestedRef = useRef(false);
  const animationFrameRef = useRef(null);
  const timeoutsRef = useRef([]);
  const confettiPiecesRef = useRef([]);

  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        return;
      }

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      if (confettiPiecesRef.current.length > 0) {
        confettiPiecesRef.current = createConfettiPieces(canvas.width, canvas.height);
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      stopExperience();
    };
  }, []);

  const createTimeout = (callback, delay) => {
    const id = window.setTimeout(callback, delay);
    timeoutsRef.current.push(id);
    return id;
  };

  const wait = (ms) =>
    new Promise((resolve) => {
      createTimeout(resolve, ms);
    });

  const clearPendingTimeouts = () => {
    timeoutsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
    timeoutsRef.current = [];
  };

  const createConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    confettiPiecesRef.current = createConfettiPieces(canvas.width, canvas.height);
  };

  const drawConfetti = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettiPiecesRef.current.forEach((piece) => {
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

    animationFrameRef.current = window.requestAnimationFrame(drawConfetti);
  };

  const schedulePluck = (startTime, frequency, duration, spread, panValue) => {
    const audioContext = audioContextRef.current;
    const masterGain = masterGainRef.current;
    if (!audioContext || !masterGain) {
      return;
    }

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
  };

  const scheduleKick = (startTime, frequency, duration, gainValue) => {
    const audioContext = audioContextRef.current;
    const masterGain = masterGainRef.current;
    if (!audioContext || !masterGain) {
      return;
    }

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
  };

  const playMelody = () => {
    const audioContext = audioContextRef.current;
    if (!audioContext) {
      return 0;
    }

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
  };

  const loopLyrics = async () => {
    while (!stopRequestedRef.current) {
      for (const lyric of lyrics) {
        if (stopRequestedRef.current) {
          return;
        }
        setLine(lyric.text);
        await wait(lyric.duration);
      }
    }
  };

  const stopExperience = () => {
    stopRequestedRef.current = true;
    clearPendingTimeouts();

    if (animationFrameRef.current) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    const audioContext = audioContextRef.current;
    if (audioContext && audioContext.state !== "closed") {
      void audioContext.close();
    }

    audioContextRef.current = null;
    masterGainRef.current = null;
    setLine("Clique em começar para puxar o som.");
    setIsPlaying(false);
  };

  const startExperience = async () => {
    if (isPlaying) {
      return;
    }

    stopRequestedRef.current = false;
    setIsPlaying(true);

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const audioContext = new AudioContextClass();
    audioContextRef.current = audioContext;
    await audioContext.resume();

    const masterGain = audioContext.createGain();
    masterGain.gain.setValueAtTime(1, audioContext.currentTime);
    masterGain.connect(audioContext.destination);
    masterGainRef.current = masterGain;

    createConfetti();
    drawConfetti();
    void loopLyrics();

    const scheduleNextLoop = () => {
      if (stopRequestedRef.current || !audioContextRef.current) {
        return;
      }
      const duration = playMelody();
      createTimeout(scheduleNextLoop, Math.max(0, duration - 120));
    };

    scheduleNextLoop();
  };

  return (
    <>
      <canvas ref={canvasRef} id="confete" aria-hidden="true" />

      <div className="scene" aria-hidden="true">
        <div className="guitar guitar-left">
          <div className="guitar-neck" />
          <div className="guitar-body">
            <div className="guitar-hole" />
            <div className="guitar-bridge" />
            <span className="guitar-string string-1" />
            <span className="guitar-string string-2" />
            <span className="guitar-string string-3" />
            <span className="guitar-string string-4" />
          </div>
        </div>

        <div className="skate-track skate-track-one">
          <div className="skate">
            <div className="deck" />
            <div className="truck truck-left" />
            <div className="truck truck-right" />
            <div className="wheel wheel-left" />
            <div className="wheel wheel-right" />
          </div>
        </div>

        <div className="skate-track skate-track-two">
          <div className="skate alt">
            <div className="deck" />
            <div className="truck truck-left" />
            <div className="truck truck-right" />
            <div className="wheel wheel-left" />
            <div className="wheel wheel-right" />
          </div>
        </div>
      </div>

      <main className="hero">
        <section className="panel">
          <p className="kicker">Violão, Ukulele e Skate</p>
          <h1>Parabéns pra você, em ritmo de rolê</h1>
          <p className="lead">
            Um aniversário com clima de rua, cordas leves, manobras e festa tocando em loop
            no navegador.
          </p>

          <div className="scoreboard" aria-live="polite">
            <span className="score-label">Verso da vez</span>
            <p id="linha-musica">{line}</p>
          </div>

          <div className="actions">
            <button id="play-btn" type="button" onClick={startExperience} disabled={isPlaying}>
              Começar homenagem
            </button>
            <button id="stop-btn" type="button" onClick={stopExperience} disabled={!isPlaying}>
              Parar
            </button>
          </div>
        </section>
      </main>
    </>
  );
}

function createConfettiPieces(width, height) {
  return Array.from({ length: 140 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height - height,
    size: 5 + Math.random() * 8,
    speedY: 1.5 + Math.random() * 3.5,
    speedX: -1 + Math.random() * 2,
    tilt: Math.random() * Math.PI,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
  }));
}

export default App;
