// G1262: Galleon Bellows - Canvas 2D Rendering System

const LOGICAL_WIDTH = 960;
const LOGICAL_HEIGHT = 540;

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

let lastTimestamp = 0;
let elapsedTime = 0;

// Ambient underwater bubbles to verify smooth animation
const bubbles = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 57) % LOGICAL_WIDTH,
  y: (i * 43) % LOGICAL_HEIGHT,
  radius: 2 + (i % 4),
  speed: 18 + (i % 5) * 8,
  drift: (i % 3) - 1,
}));

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = LOGICAL_WIDTH * dpr;
  canvas.height = LOGICAL_HEIGHT * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function update(dt) {
  elapsedTime += dt;

  for (const b of bubbles) {
    b.y -= b.speed * dt;
    b.x += Math.sin(elapsedTime + b.y * 0.02) * 8 * dt + b.drift * 4 * dt;

    if (b.y < -b.radius) {
      b.y = LOGICAL_HEIGHT + b.radius;
    }
    if (b.x < 0) b.x = LOGICAL_WIDTH;
    if (b.x > LOGICAL_WIDTH) b.x = 0;
  }
}

function render() {
  ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  // Subtle underwater depth gradient
  const bg = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
  bg.addColorStop(0, '#0c2b3d');
  bg.addColorStop(0.65, '#071b29');
  bg.addColorStop(1, '#04101a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  // Ambient rising bubbles
  ctx.strokeStyle = 'rgba(157, 180, 192, 0.45)';
  ctx.fillStyle = 'rgba(157, 180, 192, 0.12)';
  ctx.lineWidth = 1.2;
  for (const b of bubbles) {
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Title & readiness indicator
  ctx.fillStyle = '#e0b370';
  ctx.font = 'bold 28px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('G1262: Galleon Bellows', LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 - 14);

  ctx.fillStyle = '#9db4c0';
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillText(
    'Canvas 2D rendering system active — Press Start when gameplay is ready',
    LOGICAL_WIDTH / 2,
    LOGICAL_HEIGHT / 2 + 18
  );
}

function gameLoop(timestamp) {
  if (!lastTimestamp) {
    lastTimestamp = timestamp;
  }

  // Clamp dt to avoid huge jumps when tab is inactive
  const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
  lastTimestamp = timestamp;

  update(dt);
  render();

  requestAnimationFrame(gameLoop);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
requestAnimationFrame(gameLoop);
