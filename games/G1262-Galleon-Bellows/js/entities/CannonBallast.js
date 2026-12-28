// CannonBallast.js - Moving cannon ballast obstacle with bounded rail & proximity warnings

export class CannonBallast {
  constructor(x, y, railWidth = 340, speed = 65, playableWidth = 960) {
    this.radius = 18;
    const margin = this.radius + 24;
    this.railWidth = Math.min(railWidth, playableWidth - margin * 2);
    this.originX = Math.max(
      this.railWidth / 2 + margin,
      Math.min(playableWidth - this.railWidth / 2 - margin, x)
    );
    this.x = this.originX;
    this.y = y;
    this.speed = speed;
    this.direction = 1;
    this.isWarning = false;
    this.warningPulse = 0;
    this.warningDistance = 165;
  }

  update(dt, importantObjects = []) {
    this.x += this.speed * this.direction * dt;
    const halfRail = this.railWidth / 2 - this.radius;

    if (this.x >= this.originX + halfRail) {
      this.x = this.originX + halfRail;
      this.direction = -1;
    } else if (this.x <= this.originX - halfRail) {
      this.x = this.originX - halfRail;
      this.direction = 1;
    }

    // Check proximity to important objects
    this.isWarning = importantObjects.some((obj) => {
      const dx = obj.x - this.x;
      const dy = obj.y - this.y;
      return Math.hypot(dx, dy) < this.warningDistance;
    });

    if (this.isWarning) {
      this.warningPulse += dt * 8;
    }
  }

  draw(ctx) {
    ctx.save();

    // Iron rail with end-stops
    const railLeft = this.originX - this.railWidth / 2;
    const railRight = this.originX + this.railWidth / 2;
    const railY = this.y + this.radius + 4;

    ctx.strokeStyle = '#5c717d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(railLeft, railY);
    ctx.lineTo(railRight, railY);
    ctx.stroke();

    ctx.fillStyle = '#b08046';
    ctx.fillRect(railLeft - 3, railY - 6, 6, 12);
    ctx.fillRect(railRight - 3, railY - 6, 6, 12);

    // Proximity warning ring
    if (this.isWarning) {
      const alpha = 0.45 + Math.abs(Math.sin(this.warningPulse)) * 0.5;
      ctx.strokeStyle = `rgba(230, 57, 70, ${alpha})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius + 8, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Heavy iron cannonball ballast
    const grad = ctx.createRadialGradient(
      this.x - 5,
      this.y - 5,
      3,
      this.x,
      this.y,
      this.radius
    );
    grad.addColorStop(0, '#6e7f8a');
    grad.addColorStop(0.6, '#2f3b42');
    grad.addColorStop(1, '#141a1e');

    ctx.fillStyle = grad;
    ctx.strokeStyle = this.isWarning ? '#e63946' : '#b08046';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }
}
