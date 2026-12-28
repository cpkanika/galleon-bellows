// RiggingBellows.js - Rigging-ballast bellows mechanism

export class RiggingBellows {
  constructor(x, y, width = 110, height = 70) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.compression = 0.25; // 0 (open) to 1 (compressed)
    this.pumpPhase = 0;
    this.isSelected = false;
    this.manualPumpBoost = 0;
    this.insufficientFlash = 0;
  }

  containsPoint(px, py) {
    return (
      px >= this.x - this.width / 2 &&
      px <= this.x + this.width / 2 &&
      py >= this.y - this.height / 2 &&
      py <= this.y + this.height / 2
    );
  }

  activate(airBladder, forgeHearth) {
    if (airBladder && airBladder.pressure < 0.25) {
      this.insufficientFlash = 0.4;
      return 0; // Insufficient air in bladder
    }
    if (airBladder) {
      airBladder.pressure = Math.max(0, airBladder.pressure - 0.25);
    }
    if (forgeHearth) {
      forgeHearth.temperature = Math.min(1, forgeHearth.temperature + 0.18);
    }
    this.manualPumpBoost = 0.55;
    return 18; // Generated PSI
  }

  update(dt) {
    this.pumpPhase += dt * 2;
    this.manualPumpBoost = Math.max(0, this.manualPumpBoost - dt * 1.8);
    this.insufficientFlash = Math.max(0, this.insufficientFlash - dt);
    this.compression = Math.min(
      1,
      0.25 + (Math.sin(this.pumpPhase) * 0.5 + 0.5) * 0.25 + this.manualPumpBoost
    );
  }

  draw(ctx) {
    const spread = this.height * (1 - this.compression * 0.45);
    const leftX = this.x - this.width / 2;
    const rightX = this.x + this.width / 2;

    ctx.save();

    // Pleated leather folds
    ctx.fillStyle = '#4a2e20';
    ctx.strokeStyle = '#1b100b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(leftX + 12, this.y - spread / 2);
    ctx.lineTo(rightX - 18, this.y - 10);
    ctx.lineTo(rightX - 18, this.y + 10);
    ctx.lineTo(leftX + 12, this.y + spread / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Top & bottom wooden paddles
    ctx.fillStyle = '#6b3e26';
    ctx.strokeStyle = '#e0b370';
    ctx.lineWidth = 1.5;
    ctx.fillRect(leftX, this.y - spread / 2 - 8, this.width * 0.72, 10);
    ctx.strokeRect(leftX, this.y - spread / 2 - 8, this.width * 0.72, 10);

    ctx.fillRect(leftX, this.y + spread / 2 - 2, this.width * 0.72, 10);
    ctx.strokeRect(leftX, this.y + spread / 2 - 2, this.width * 0.72, 10);

    // Brass nozzle
    ctx.fillStyle = '#b08046';
    ctx.fillRect(rightX - 18, this.y - 7, 22, 14);
    ctx.strokeRect(rightX - 18, this.y - 7, 22, 14);

    if (this.isSelected) {
      ctx.strokeStyle = this.insufficientFlash > 0 ? '#e63946' : '#ffd166';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(leftX - 6, this.y - this.height / 2 - 10, this.width + 12, this.height + 20);
    }

    ctx.restore();
  }
}
