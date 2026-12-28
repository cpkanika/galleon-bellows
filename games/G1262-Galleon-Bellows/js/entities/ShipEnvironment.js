// ShipEnvironment.js - Sunken galleon wooden ribs, portholes, and brass pipes

export class ShipEnvironment {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.portholes = [
      { x: 160, y: 110, r: 30 },
      { x: 480, y: 95, r: 34 },
      { x: 800, y: 110, r: 30 },
    ];
  }

  draw(ctx) {
    ctx.save();

    // Wooden hull ribs in background
    ctx.fillStyle = 'rgba(44, 26, 18, 0.55)';
    for (let x = 60; x < this.width; x += 150) {
      ctx.fillRect(x, 0, 22, this.height);
    }

    // Upper & lower deck beams
    ctx.fillStyle = '#2c1a12';
    ctx.strokeStyle = '#6b4c28';
    ctx.lineWidth = 2;
    ctx.fillRect(0, 0, this.width, 24);
    ctx.strokeRect(0, 0, this.width, 24);

    ctx.fillRect(0, this.height - 28, this.width, 28);
    ctx.strokeRect(0, this.height - 28, this.width, 28);

    // Portholes looking out into the abyss
    for (const p of this.portholes) {
      ctx.fillStyle = '#0e3a4c';
      ctx.strokeStyle = '#b08046';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Overhead brass air pipe
    ctx.fillStyle = '#3f525e';
    ctx.strokeStyle = '#b08046';
    ctx.lineWidth = 1.5;
    ctx.fillRect(40, 38, this.width - 80, 10);
    ctx.strokeRect(40, 38, this.width - 80, 10);

    ctx.restore();
  }
}
