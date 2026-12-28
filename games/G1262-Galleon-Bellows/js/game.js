// G1262: Galleon Bellows - Canvas 2D Rendering System & Entity Showcase

import { ShipEnvironment } from './entities/ShipEnvironment.js';
import { AirBladder } from './entities/AirBladder.js';
import { RiggingBellows } from './entities/RiggingBellows.js';
import { ForgeHearth } from './entities/ForgeHearth.js';
import { Conveyor } from './entities/Conveyor.js';
import { CannonBallast } from './entities/CannonBallast.js';
import { InputHandler } from './systems/InputHandler.js';
import { AirPressureSystem } from './systems/AirPressureSystem.js';
import { HearthSystem } from './systems/HearthSystem.js';
import { CollisionSystem } from './systems/CollisionSystem.js';
import { Level1 } from './levels/Level1.js';
import { Level2 } from './levels/Level2.js';

const LOGICAL_WIDTH = 960;
const LOGICAL_HEIGHT = 540;

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

let lastTimestamp = 0;
let elapsedTime = 0;
let gameState = 'start'; // 'start' | 'playing' | 'paused' | 'level_complete' | 'won' | 'lost'
let score = 0;
let bellowsActivationCount = 0;

const airPressureSystem = new AirPressureSystem(24, 0, 100);
const collisionSystem = new CollisionSystem();
const level1 = new Level1();
const level2 = new Level2();
let currentLevel = level1;
let levelTransitionTimer = 0;

const pressureDisplay = document.getElementById('pressure-display');
const hearthTempBar = document.getElementById('hearth-temp-bar');
const hearthTempDisplay = document.getElementById('hearth-temp-display');
const scoreDisplay = document.getElementById('score-display');
const timerDisplay = document.getElementById('timer-display');
const levelDisplay = document.getElementById('level-display');
const bellowsCountDisplay = document.getElementById('bellows-count-display');
const conveyorDirDisplay = document.getElementById('conveyor-dir-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const restartBtn = document.getElementById('restart-btn');

// Ambient underwater bubbles
const bubbles = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 57) % LOGICAL_WIDTH,
  y: (i * 43) % LOGICAL_HEIGHT,
  radius: 2 + (i % 4),
  speed: 18 + (i % 5) * 8,
  drift: (i % 3) - 1,
}));

// Main game objects
const shipEnv = new ShipEnvironment(LOGICAL_WIDTH, LOGICAL_HEIGHT);
const airBladder = new AirBladder(160, 250, 96, 68, 0.7);
const riggingBellows = new RiggingBellows(340, 250, 116, 74);
const forgeHearthLeft = new ForgeHearth(510, 250, 88, 84, 0.72);
const forgeHearthRight = new ForgeHearth(615, 250, 88, 84, 0.65);
const conveyor = new Conveyor(795, 275, 195, 26, 48);
const cannonBallast = new CannonBallast(480, 415, 340, 65);

const hearthSystem = new HearthSystem([forgeHearthLeft, forgeHearthRight], 0.55, 0.85);

const dynamicEntities = [
  airBladder,
  riggingBellows,
  forgeHearthLeft,
  forgeHearthRight,
  conveyor,
  cannonBallast,
];

const interactiveEntities = [airBladder, riggingBellows];
let selectedIndex = 0;
interactiveEntities[selectedIndex].isSelected = true;

function selectEntity(index) {
  interactiveEntities.forEach((entity, i) => {
    entity.isSelected = i === index;
  });
  selectedIndex = index;
}

function activateEntity(entity) {
  if (gameState !== 'playing') return;

  if (entity === riggingBellows) {
    const generatedPsi = riggingBellows.activate(airBladder, null);
    if (generatedPsi > 0) {
      airPressureSystem.addPressure(generatedPsi);
      hearthSystem.supplyBurst(0.14);
      level1.onBellowsPumped();
      score += 10;
      bellowsActivationCount += 1;
      if (bellowsActivationCount % 3 === 0) {
        conveyor.reverse();
      }
    }
  } else {
    entity.activate();
    level1.onBladderActivated();
  }
}

function syncHud() {
  if (levelDisplay) levelDisplay.textContent = currentLevel.name;
  if (scoreDisplay) scoreDisplay.textContent = `${score}`;
  if (timerDisplay) {
    const displaySeconds =
      currentLevel === level2 ? Math.ceil(level2.timeRemaining) : Math.floor(elapsedTime);
    const mins = String(Math.floor(displaySeconds / 60)).padStart(2, '0');
    const secs = String(displaySeconds % 60)).padStart(2, '0');
    timerDisplay.textContent = `${mins}:${secs}`;
  }
  if (pressureDisplay) {
    pressureDisplay.textContent = `${airPressureSystem.getDisplayValue()} PSI`;
  }
  const tempPercent = Math.round(hearthSystem.getAverageTemperature() * 100);
  if (hearthTempBar) {
    hearthTempBar.style.width = `${tempPercent}%`;
  }
  if (hearthTempDisplay) {
    const tL = Math.round(forgeHearthLeft.temperature * 100);
    const tR = Math.round(forgeHearthRight.temperature * 100);
    hearthTempDisplay.textContent = `${tL}°C / ${tR}°C`;
  }
  if (bellowsCountDisplay) {
    bellowsCountDisplay.textContent = `${bellowsActivationCount}`;
  }
  if (conveyorDirDisplay) {
    conveyorDirDisplay.textContent = conveyor.direction === 1 ? 'Forward >>>' : 'Reverse <<<';
  }
}

function startGame() {
  if (gameState === 'start') {
    gameState = 'playing';
    if (pauseBtn) pauseBtn.textContent = 'Pause';
    syncHud();
  }
}

function togglePause() {
  if (gameState === 'playing') {
    gameState = 'paused';
    if (pauseBtn) pauseBtn.textContent = 'Resume';
  } else if (gameState === 'paused') {
    gameState = 'playing';
    if (pauseBtn) pauseBtn.textContent = 'Pause';
  }
}

function startLevel2() {
  currentLevel = level2;
  gameState = 'playing';
  level2.reset();
  airPressureSystem.reset(20);
  airBladder.pressure = 0.65;
  forgeHearthLeft.temperature = 0.48;
  forgeHearthRight.temperature = 0.45;
  cannonBallast.speed = 95;
  hearthSystem.coolingRate = 0.048;
  syncHud();
}

function restartGame() {
  elapsedTime = 0;
  score = 0;
  bellowsActivationCount = 0;
  levelTransitionTimer = 0;
  conveyor.direction = 1;
  cannonBallast.speed = 65;
  cannonBallast.x = cannonBallast.originX;
  cannonBallast.direction = 1;
  hearthSystem.coolingRate = 0.035;
  airPressureSystem.reset(24);
  airBladder.pressure = 0.7;
  forgeHearthLeft.temperature = 0.62;
  forgeHearthRight.temperature = 0.58;
  level1.reset();
  level2.reset();
  currentLevel = level1;
  gameState = 'playing';
  if (pauseBtn) pauseBtn.textContent = 'Pause';
  syncHud();
}

startBtn?.addEventListener('click', startGame);
pauseBtn?.addEventListener('click', togglePause);
restartBtn?.addEventListener('click', restartGame);

new InputHandler(canvas, LOGICAL_WIDTH, LOGICAL_HEIGHT, {
  onCanvasClick(x, y) {
    if (gameState === 'start') startGame();
    if (gameState !== 'playing') return;
    const clickedIndex = interactiveEntities.findIndex((entity) => entity.containsPoint(x, y));
    if (clickedIndex !== -1) {
      selectEntity(clickedIndex);
      activateEntity(interactiveEntities[clickedIndex]);
    }
  },
  onSelectNext(step) {
    const next = (selectedIndex + step + interactiveEntities.length) % interactiveEntities.length;
    selectEntity(next);
  },
  onActivateSelected() {
    if (gameState === 'start') startGame();
    if (gameState === 'playing') {
      activateEntity(interactiveEntities[selectedIndex]);
    }
  },
  onTogglePause: togglePause,
  onRestart: restartGame,
});

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = LOGICAL_WIDTH * dpr;
  canvas.height = LOGICAL_HEIGHT * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function update(dt) {
  if (gameState !== 'playing' && gameState !== 'level_complete') return;

  if (gameState === 'level_complete') {
    levelTransitionTimer -= dt;
    if (levelTransitionTimer <= 0) {
      startLevel2();
    }
    return;
  }

  elapsedTime += dt;

  for (const b of bubbles) {
    b.y -= b.speed * dt;
    b.x += Math.sin(elapsedTime + b.y * 0.02) * 8 * dt + b.drift * 4 * dt;
    if (b.y < -b.radius) b.y = LOGICAL_HEIGHT + b.radius;
    if (b.x < 0) b.x = LOGICAL_WIDTH;
    if (b.x > LOGICAL_WIDTH) b.x = 0;
  }

  for (const entity of dynamicEntities) {
    if (entity === cannonBallast) {
      entity.update(dt, [airBladder, riggingBellows, forgeHearthLeft, forgeHearthRight]);
    } else {
      entity.update(dt);
    }
  }

  // Update air pressure, collisions & linked hearth temperatures
  collisionSystem.checkBallastConveyor(cannonBallast, conveyor);
  airPressureSystem.update(dt, null);
  hearthSystem.update(dt, airPressureSystem);

  // Update current level & handle Level 1 -> Level 2 transition
  if (currentLevel === level1) {
    const justCompleted = level1.update(dt, hearthSystem);
    if (justCompleted) {
      score += 250;
      gameState = 'level_complete';
      levelTransitionTimer = 1.5;
    }
  } else {
    const result = level2.update(dt, hearthSystem);
    if (result === 'won') {
      score += 500;
      gameState = 'won';
    } else if (result === 'lost') {
      gameState = 'lost';
    }
  }

  // Sync HUD telemetry
  syncHud();
}

function render() {
  ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  // Underwater depth gradient
  const bg = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
  bg.addColorStop(0, '#0c2b3d');
  bg.addColorStop(0.65, '#071b29');
  bg.addColorStop(1, '#04101a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  // Ship interior & portholes
  shipEnv.draw(ctx);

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

  // Draw all main game objects
  for (const entity of dynamicEntities) {
    entity.draw(ctx);
  }

  // Draw active level overlay & completion progress
  currentLevel.drawOverlay(ctx, LOGICAL_WIDTH);

  // Draw bellows-to-conveyor reversal counter
  const cycleCount = bellowsActivationCount % 3;
  ctx.fillStyle = '#9db4c0';
  ctx.font = '600 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Conveyor Reversal: ${cycleCount} / 3 pumps`, conveyor.x, conveyor.y + 34);

  drawStateOverlay();
}

function drawStateOverlay() {
  if (gameState === 'playing') return;

  ctx.save();
  ctx.fillStyle = 'rgba(4, 16, 26, 0.72)';
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e0b370';
  ctx.font = 'bold 32px system-ui, sans-serif';

  let title = '';
  let subtitle = '';
  if (gameState === 'start') {
    title = 'G1262: Galleon Bellows';
    subtitle = 'Click Start or press Space to enter the sunken galleon';
  } else if (gameState === 'paused') {
    title = 'PAUSED';
    subtitle = 'Press P or click Resume to continue';
  } else if (gameState === 'level_complete') {
    title = 'Level 1 Complete!';
    subtitle = 'Advancing to Level 2: Abyssal Forge...';
  } else if (gameState === 'won') {
    title = 'VICTORY!';
    subtitle = `Final Score: ${score} — Press R or Restart to play again`;
  } else if (gameState === 'lost') {
    title = 'DEFEAT';
    subtitle = `${level2.loseReason} (Score: ${score}) — Press R or Restart`;
  }

  ctx.fillText(title, LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 - 14);
  ctx.fillStyle = '#f4ebd9';
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillText(subtitle, LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 + 22);
  ctx.restore();
}

function gameLoop(timestamp) {
  if (!lastTimestamp) {
    lastTimestamp = timestamp;
  }

  const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
  lastTimestamp = timestamp;

  update(dt);
  render();

  requestAnimationFrame(gameLoop);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
syncHud();
requestAnimationFrame(gameLoop);
