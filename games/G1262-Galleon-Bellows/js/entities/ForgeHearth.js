// ForgeHearth.js - Linked forge hearth with glowing embers

export class ForgeHearth {
  constructor(x, y, width = 96, height = 84, temperature = 0.7) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.temperature = temperature; // 0.0 to 1.0
    this.flickerPhase = 0;
  }

  update(dt) {
    this.flickerPhase += dt * 6;
  }

  draw(ctx) {
    const left = this.x - this.width / 2;
    const top = this.y - this.height / 2;
    const glow = 0.75 + Math.sin(this.flickerPhase) * 0.15;

    ctx.save();

    // Iron & brick furnace housing
    ctx.fillStyle = '#252f36';
    ctx.strokeStyle = '#6b4c28';
    ctx.lineWidth = 2.5;
    ctx.fillRect(left, top, this.width, this.height);
    ctx.strokeRect(left, top, this.width, this.height);

    // Chimney pipe
    ctx.fillStyle = '#3f525e';
    ctx.fillRect(this.x - 14, top - 24, 28, 24);
    ctx.strokeRect(this.x - 14, top - 24, 28, 24);

    // Glowing firebox arch
    const fireW = this.width * 0.56;
    const fireH = this.height * 0.48;
    const fireX = this.x - fireW / 2;
    const fireY = this.y - fireH / 2 + 8;

    const fireGrad = ctx.createRadialGradient(
      this.x,
      fireY + fireH * 0.6,
      4,
      this.x,
      fireY + fireH * 0.5,
      fireW * 0.7
    );
    fireGrad.addColorStop(0, `rgba(255, 209, 102, ${glow})`);
    fireGrad.addColorStop(0.55, `rgba(255, 107, 53, ${0.85 * this.temperature + 0.15})`);
    fireGrad.addColorStop(1, '#3b150c');

    ctx.fillStyle = fireGrad;
    ctx.fillRect(fireX, fireY, fireW, fireH);

    // Iron grate bars
    ctx.strokeStyle = '#141c21';
    ctx.lineWidth = 3;
    for (let i = 1; i <= 3; i++) {
      const bx = fireX + (fireW / 4) * i;
      ctx.beginPath();
      ctx.moveTo(bx, fireY);
      ctx.lineTo(bx, fireY + fireH);
      ctx.stroke();
    }

    ctx.restore();
  }
}
