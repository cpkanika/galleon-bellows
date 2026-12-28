// AirBladder.js - Expandable underwater air bladder with brass valve

export class AirBladder {
  constructor(x, y, width = 90, height = 64, pressure = 0.6) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.pressure = pressure; // 0.0 to 1.0
    this.pulsePhase = 0;
    this.isSelected = false;
  }

  containsPoint(px, py) {
    const dx = (px - this.x) / (this.width * 0.6);
    const dy = (py - this.y) / (this.height * 0.6);
    return dx * dx + dy * dy <= 1;
  }

  activate() {
    this.pressure = this.pressure >= 0.95 ? 0.3 : Math.min(1, this.pressure + 0.2);
  }

  update(dt) {
    this.pulsePhase += dt * 2.5;
  }

  draw(ctx) {
    const scale = 0.82 + this.pressure * 0.25 + Math.sin(this.pulsePhase) * 0.02;
    const w = this.width * scale;
    const h = this.height * scale;
    const cx = this.x;
    const cy = this.y;

    ctx.save();

    // Bladder body
    const grad = ctx.createRadialGradient(cx - w * 0.15, cy - h * 0.15, 6, cx, cy, w * 0.65);
    grad.addColorStop(0, '#7c9eb2');
    grad.addColorStop(0.6, '#3f5a6b');
    grad.addColorStop(1, '#22333d');

    ctx.fillStyle = grad;
    ctx.strokeStyle = '#b08046';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ribbed bands
    ctx.strokeStyle = 'rgba(22, 34, 41, 0.65)';
    ctx.lineWidth = 2;
    for (const offset of [-0.22, 0, 0.22]) {
      ctx.beginPath();
      ctx.ellipse(cx + w * offset, cy, w * 0.08, h * 0.45, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Brass top valve
    ctx.fillStyle = '#b08046';
    ctx.fillRect(cx - 10, cy - h / 2 - 8, 20, 10);
    ctx.strokeStyle = '#e0b370';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx - 10, cy - h / 2 - 8, 20, 10);

    if (this.isSelected) {
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, w / 2 + 8, h / 2 + 8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }
}
