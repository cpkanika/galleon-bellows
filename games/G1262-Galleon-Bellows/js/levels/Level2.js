// Level2.js - High-Pressure Challenge: Abyssal Forge

export class Level2 {
  constructor() {
    this.name = 'Level 2: Abyssal Forge';
    this.timeLimit = 45;
    this.timeRemaining = this.timeLimit;
    this.holdTargetSeconds = 12;
    this.holdProgress = 0;
    this.status = 'playing'; // 'playing' | 'won' | 'lost'
    this.loseReason = '';
  }

  update(dt, hearthSystem) {
    if (this.status !== 'playing') return null;

    this.timeRemaining = Math.max(0, this.timeRemaining - dt);

    // Check critical hearth failure
    const anyCritical = hearthSystem.hearths.some(
      (h) => h.temperature <= 0.12 || h.temperature >= 0.98
    );
    if (anyCritical) {
      this.status = 'lost';
      this.loseReason = 'Hearth reached critical temperature!';
      return 'lost';
    }

    // Check win condition: hold both hearths in range
    if (hearthSystem.areAllHearthsInRange()) {
      this.holdProgress = Math.min(this.holdTargetSeconds, this.holdProgress + dt);
      if (this.holdProgress >= this.holdTargetSeconds) {
        this.status = 'won';
        return 'won';
      }
    } else {
      this.holdProgress = Math.max(0, this.holdProgress - dt * 0.5);
    }

    // Check countdown expiration
    if (this.timeRemaining <= 0) {
      this.status = 'lost';
      this.loseReason = 'Time expired before hearths stabilized!';
      return 'lost';
    }

    return null;
  }

  drawOverlay(ctx, width) {
    ctx.save();

    // Challenge banner
    ctx.fillStyle = 'rgba(11, 25, 44, 0.85)';
    ctx.strokeStyle = this.status === 'lost' ? '#e63946' : '#b08046';
    ctx.lineWidth = 1.5;
    ctx.fillRect(140, 56, width - 280, 34);
    ctx.strokeRect(140, 56, width - 280, 34);

    let text = 'Keep both hearths between 55°C and 85°C before time runs out!';
    if (this.status === 'won') {
      text = 'Level 2 Complete! Abyssal Forge mastered!';
    } else if (this.status === 'lost') {
      text = `Defeat: ${this.loseReason} Press R or Restart.`;
    }

    ctx.fillStyle =
      this.status === 'won' ? '#ffd166' : this.status === 'lost' ? '#ff6b6b' : '#f4ebd9';
    ctx.font = '600 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(text, width / 2, 78);

    // Hold progress bar
    const barW = 240;
    const barH = 10;
    const barX = width / 2 - barW / 2;
    const barY = 98;
    const ratio = this.holdProgress / this.holdTargetSeconds;

    ctx.fillStyle = '#0d1114';
    ctx.fillRect(barX, barY, barW, barH);
    ctx.fillStyle = this.status === 'won' ? '#ffd166' : '#52b788';
    ctx.fillRect(barX, barY, barW * ratio, barH);
    ctx.strokeStyle = '#b08046';
    ctx.strokeRect(barX, barY, barW, barH);

    ctx.restore();
  }

  reset() {
    this.timeRemaining = this.timeLimit;
    this.holdProgress = 0;
    this.status = 'playing';
    this.loseReason = '';
  }
}
