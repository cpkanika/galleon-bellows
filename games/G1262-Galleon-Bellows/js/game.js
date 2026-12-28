// G1262: Galleon Bellows - Main Game Entry Point

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

let lastTime = 0;

function update(dt) {
  // Placeholder for game state updates (systems & entities)
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Placeholder ocean horizon & title prompt
  ctx.fillStyle = '#0a2240';
  ctx.fillRect(0, canvas.height * 0.65, canvas.width, canvas.height * 0.35);

  ctx.fillStyle = '#f4f1de';
  ctx.font = 'bold 28px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('G1262: Galleon Bellows', canvas.width / 2, canvas.height / 2 - 16);

  ctx.font = '16px system-ui, sans-serif';
  ctx.fillStyle = '#e0a96d';
  ctx.fillText('Project skeleton initialized. Ready for development.', canvas.width / 2, canvas.height / 2 + 18);
}

function gameLoop(timestamp) {
  const dt = (timestamp - lastTime) / 1000;
  lastTime = timestamp;

  update(dt);
  render();

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
