// Conveyor.js - Mechanical conveyor belt with animated slats

export class Conveyor {
  constructor(x, y, width = 220, height = 26, speed = 45) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.speed = speed;
    this.offset = 0;
  }

  update(dt) {
    this.offset = (this.offset + this.speed * dt) % 24;
  }

  draw(ctx) {
    const left = this.x - this.width / 2;
    const top = this.y - this.height / 2;
    const r = this.height / 2;

    ctx.save();

    // Belt body
    ctx.fillStyle = '#252f36';
    ctx.strokeStyle = '#b08046';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(left, top, this.width, this.height, r);
    ctx.fill();
    ctx.stroke();

    // Moving slats
    ctx.strokeStyle = '#5c717d';
    ctx.lineWidth = 2;
    for (let sx = left + 16 + this.offset; sx < left + this.width - 12; sx += 24) {
      ctx.beginPath();
      ctx.moveTo(sx, top + 4);
      ctx.lineTo(sx, top + this.height - 4);
      ctx.stroke();
    }

    // End brass rollers
    for (const rx of [left + r, left + this.width - r]) {
      ctx.fillStyle = '#b08046';
      ctx.beginPath();
      ctx.arc(rx, this.y, r - 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}
