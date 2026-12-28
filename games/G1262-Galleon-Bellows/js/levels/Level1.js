// Level1.js - Tutorial Room: Calm Harbor

export class Level1 {
  constructor() {
    this.name = 'Level 1: Calm Harbor';
    this.holdTargetSeconds = 8;
    this.holdProgress = 0;
    this.completed = false;
    this.hasRefilledBladder = false;
    this.hasPumpedBellows = false;
  }

  onBladderActivated() {
    this.hasRefilledBladder = true;
  }

  onBellowsPumped() {
    this.hasPumpedBellows = true;
  }

  update(dt, hearthSystem) {
    if (this.completed) return false;

    if (hearthSystem.areAllHearthsInRange()) {
      this.holdProgress = Math.min(this.holdTargetSeconds, this.holdProgress + dt);
      if (this.holdProgress >= this.holdTargetSeconds) {
        this.completed = true;
        return true; // Newly completed
      }
    } else {
      this.holdProgress = Math.max(0, this.holdProgress - dt * 0.4);
    }
    return false;
  }

  getTutorialHint() {
    if (this.completed) {
      return 'Level 1 Complete! Both hearths stabilized.';
    }
    if (!this.hasRefilledBladder) {
      return 'Step 1: Click the Air Bladder (left) or press Space to intake air.';
    }
    if (!this.hasPumpedBellows) {
      return 'Step 2: Select & pump the Rigging Bellows to compress air into the hearths.';
    }
    return 'Step 3: Keep both hearths between 55°C and 85°C to complete the tutorial!';
  }

  drawOverlay(ctx, width) {
    ctx.save();

    // Tutorial hint banner
    ctx.fillStyle = 'rgba(11, 25, 44, 0.82)';
    ctx.strokeStyle = '#b08046';
    ctx.lineWidth = 1.5;
    ctx.fillRect(140, 56, width - 280, 34);
    ctx.strokeRect(140, 56, width - 280, 34);

    ctx.fillStyle = this.completed ? '#ffd166' : '#f4ebd9';
    ctx.font = '600 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(this.getTutorialHint(), width / 2, 78);

    // Completion hold progress bar
    const barW = 240;
    const barH = 10;
    const barX = width / 2 - barW / 2;
    const barY = 98;
    const ratio = this.holdProgress / this.holdTargetSeconds;

    ctx.fillStyle = '#0d1114';
    ctx.fillRect(barX, barY, barW, barH);
    ctx.fillStyle = this.completed ? '#ffd166' : '#52b788';
    ctx.fillRect(barX, barY, barW * ratio, barH);
    ctx.strokeStyle = '#b08046';
    ctx.strokeRect(barX, barY, barW, barH);

    ctx.restore();
  }

  reset() {
    this.holdProgress = 0;
    this.completed = false;
    this.hasRefilledBladder = false;
    this.hasPumpedBellows = false;
  }
}
