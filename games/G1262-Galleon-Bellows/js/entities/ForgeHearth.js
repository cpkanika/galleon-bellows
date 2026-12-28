// ForgeHearth.js - Linked forge hearth with real-time visual temperature feedback

export class ForgeHearth {
  constructor(x, y, width = 88, height = 84, temperature = 0.7) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.temperature = temperature; // 0.0 to 1.0
    this.flickerPhase = 0;
    this.embers = Array.from({ length: 6 }, (_, i) => ({
      offsetX: ((i % 3) - 1) * 10,
      progress: i / 6,
    }));
  }

  getTemperatureState() {
    if (this.temperature < 0.4) return 'cold';
    if (this.temperature > 0.85) return 'overheating';
    return 'normal';
  }

  update(dt) {
    const speed = 3 + this.temperature * 6;
    this.flickerPhase += dt * speed;

    for (const ember of this.embers) {
      ember.progress = (ember.progress + dt * (0.4 + this.temperature * 0.9)) % 1;
    }
  }

  draw(ctx) {
    const left = this.x - this.width / 2;
    const top = this.y - this.height / 2;
    const state = this.getTemperatureState();
    const glow = 0.75 + Math.sin(this.flickerPhase) * 0.15;

    ctx.save();

    // Critical warning outer pulse for extreme cold or overheating
    if (state === 'overheating' || this.temperature < 0.25) {
      const pulse = 0.4 + Math.abs(Math.sin(this.flickerPhase * 1.4)) * 0.6;
      ctx.strokeStyle =
        state === 'overheating'
          ? `rgba(230, 57, 70, ${pulse})`
          : `rgba(72, 202, 228, ${pulse})`;
      ctx.lineWidth = 4;
      ctx.strokeRect(left - 4, top - 4, this.width + 8, this.height + 8);
    }

    // Iron & brick furnace housing
    ctx.fillStyle = '#252f36';
    ctx.strokeStyle = state === 'overheating' ? '#e63946' : '#6b4c28';
    ctx.lineWidth = 2.5;
    ctx.fillRect(left, top, this.width, this.height);
    ctx.strokeRect(left, top, this.width, this.height);

    // Chimney pipe
    ctx.fillStyle = '#3f525e';
    ctx.fillRect(this.x - 12, top - 22, 24, 22);
    ctx.strokeRect(this.x - 12, top - 22, 24, 22);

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
      fireW * 0.75
    );

    if (state === 'cold') {
      fireGrad.addColorStop(0, `rgba(144, 224, 239, ${0.5 * glow})`);
      fireGrad.addColorStop(0.6, 'rgba(0, 119, 182, 0.55)');
      fireGrad.addColorStop(1, '#10212b');
    } else if (state === 'overheating') {
      fireGrad.addColorStop(0, `rgba(255, 255, 255, ${glow})`);
      fireGrad.addColorStop(0.45, `rgba(255, 107, 53, ${glow})`);
      fireGrad.addColorStop(1, '#6a040f');
    } else {
      fireGrad.addColorStop(0, `rgba(255, 209, 102, ${glow})`);
      fireGrad.addColorStop(0.55, `rgba(255, 107, 53, ${0.85 * this.temperature + 0.15})`);
      fireGrad.addColorStop(1, '#3b150c');
    }

    ctx.fillStyle = fireGrad;
    ctx.fillRect(fireX, fireY, fireW, fireH);

    // Animated rising embers
    if (this.temperature > 0.2) {
      for (const ember of this.embers) {
        const ex = this.x + ember.offsetX + Math.sin(this.flickerPhase + ember.progress * 6) * 4;
        const ey = fireY + fireH - ember.progress * (fireH + 10);
        const alpha = (1 - ember.progress) * this.temperature;
        ctx.fillStyle =
          state === 'overheating'
            ? `rgba(255, 230, 150, ${alpha})`
            : `rgba(255, 150, 60, ${alpha})`;
        ctx.beginPath();
        ctx.arc(ex, ey, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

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

    // Per-hearth temperature bar & label above chimney
    const barW = this.width * 0.85;
    const barH = 7;
    const barX = this.x - barW / 2;
    const barY = top - 38;

    ctx.fillStyle = '#0d1114';
    ctx.fillRect(barX, barY, barW, barH);
    ctx.fillStyle =
      state === 'cold' ? '#48cae4' : state === 'overheating' ? '#e63946' : '#f7b801';
    ctx.fillRect(barX, barY, barW * this.temperature, barH);
    ctx.strokeStyle = '#b08046';
    ctx.lineWidth = 1;
    ctx.strokeRect(barX, barY, barW, barH);

    // Numeric °C & critical warning text
    const tempC = Math.round(this.temperature * 100);
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle =
      state === 'cold' ? '#90e0ef' : state === 'overheating' ? '#ff6b6b' : '#f4ebd9';
    const label =
      state === 'overheating'
        ? `${tempC}°C OVERHEAT!`
        : state === 'cold' && this.temperature < 0.25
          ? `${tempC}°C COLD!`
          : `${tempC}°C`;
    ctx.fillText(label, this.x, barY - 5);

    ctx.restore();
  }
}
