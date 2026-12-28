// CannonBallast.js - Moving cannon ballast weight on an iron rail

export class CannonBallast {
  constructor(x, y, railWidth = 180, speed = 55) {
    this.originX = x;
    this.x = x;
    this.y = y;
    this.railWidth = railWidth;
    this.speed = speed;
    this.direction = 1;
    this.radius = 18;
  }

  update(dt) {
    this.x += this.speed * this.direction * dt;
    const halfRail = this.railWidth / 2 - this.radius;
    if (this.x > this.originX + halfRail) {
      this.x = this.originX + halfRail;
      this.direction = -1;
    } else if (this.x < this.originX - halfRail) {
      this.x = this.originX - halfRail;
      this.direction = 1;
    }
  }

  draw(ctx) {
    ctx.save();

    // Iron rail
    ctx.strokeStyle = '#5c717d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(this.originX - this.railWidth / 2, this.y + this.radius + 4);
    ctx.lineTo(this.originX + this.railWidth / 2, this.y + this.radius + 4);
    ctx.stroke();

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
    ctx.strokeStyle = '#b08046';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }
}
