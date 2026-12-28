// Conveyor.js - Mechanical conveyor belt with forward/reverse movement and cargo

export class Conveyor {
  constructor(x, y, width = 220, height = 26, speed = 48) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.speed = speed;
    this.direction = 1; // 1 = forward (right), -1 = reverse (left)
    this.offset = 0;
    this.reversalFlash = 0;

    // Cargo items riding on the conveyor
    this.items = [
      { relX: -this.width * 0.25, size: 14 },
      { relX: this.width * 0.15, size: 14 },
    ];
  }

  reverse() {
    this.direction *= -1;
    this.reversalFlash = 0.65;
  }

  update(dt) {
    this.reversalFlash = Math.max(0, this.reversalFlash - dt);
    const step = this.speed * this.direction * dt;
    this.offset = (((this.offset + step) % 24) + 24) % 24;

    const halfSpan = this.width / 2 - 22;
    for (const item of this.items) {
      item.relX += step;
      if (item.relX > halfSpan) item.relX = -halfSpan;
      if (item.relX < -halfSpan) item.relX = halfSpan;
    }
  }

  draw(ctx) {
    const left = this.x - this.width / 2;
    const top = this.y - this.height / 2;
    const r = this.height / 2;

    ctx.save();

    // Belt body
    ctx.fillStyle = '#252f36';
    ctx.strokeStyle = this.reversalFlash > 0 ? '#ffd166' : '#b08046';
    ctx.lineWidth = this.reversalFlash > 0 ? 3.5 : 2;
    ctx.beginPath();
    ctx.roundRect(left, top, this.width, this.height, r);
    ctx.fill();
    ctx.stroke();

    if (this.reversalFlash > 0) {
      ctx.fillStyle = '#ffd166';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('REVERSED!', this.x, top - 22);
    }

    // Moving slats
    ctx.strokeStyle = '#5c717d';
    ctx.lineWidth = 2;
    for (let sx = left + 16 + this.offset; sx < left + this.width - 12; sx += 24) {
      ctx.beginPath();
      ctx.moveTo(sx, top + 4);
      ctx.lineTo(sx, top + this.height - 4);
      ctx.stroke();
    }

    // Direction chevron indicator
    ctx.fillStyle = '#e0b370';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(this.direction === 1 ? '>>>' : '<<<', this.x, this.y + 4);

    // End brass rollers
    for (const rx of [left + r, left + this.width - r]) {
      ctx.fillStyle = '#b08046';
      ctx.beginPath();
      ctx.arc(rx, this.y, r - 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Cargo items riding on top of the belt
    for (const item of this.items) {
      const ix = this.x + item.relX;
      const iy = top - item.size / 2 - 1;
      ctx.fillStyle = '#6b4c28';
      ctx.strokeStyle = '#e0b370';
      ctx.lineWidth = 1.5;
      ctx.fillRect(ix - item.size / 2, iy - item.size / 2, item.size, item.size);
      ctx.strokeRect(ix - item.size / 2, iy - item.size / 2, item.size, item.size);
    }

    ctx.restore();
  }
}
