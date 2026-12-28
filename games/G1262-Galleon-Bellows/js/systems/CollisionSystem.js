// CollisionSystem.js - 2D circle/rect collision detection & response

export class CollisionSystem {
  circleRectIntersects(cx, cy, cr, rx, ry, rw, rh) {
    const closestX = Math.max(rx, Math.min(cx, rx + rw));
    const closestY = Math.max(ry, Math.min(cy, ry + rh));
    const dx = cx - closestX;
    const dy = cy - closestY;
    return dx * dx + dy * dy <= cr * cr;
  }

  circleCircleIntersects(ax, ay, ar, bx, by, br) {
    const dx = ax - bx;
    const dy = ay - by;
    const minDist = ar + br;
    return dx * dx + dy * dy <= minDist * minDist;
  }

  checkBallastConveyor(cannonBallast, conveyor) {
    const top = conveyor.y - conveyor.height / 2;
    let hit = false;

    for (const item of conveyor.items) {
      const ix = conveyor.x + item.relX - item.size / 2;
      const iy = top - item.size - 1;
      if (
        this.circleRectIntersects(
          cannonBallast.x,
          cannonBallast.y,
          cannonBallast.radius,
          ix,
          iy,
          item.size,
          item.size
        )
      ) {
        hit = true;
        // Nudge cargo item away from ballast to prevent overlap
        const push = cannonBallast.x < conveyor.x + item.relX ? 12 : -12;
        const halfSpan = conveyor.width / 2 - 22;
        item.relX = Math.max(-halfSpan, Math.min(halfSpan, item.relX + push));
      }
    }

    return hit;
  }
}
