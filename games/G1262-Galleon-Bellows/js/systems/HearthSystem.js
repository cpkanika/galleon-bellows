// HearthSystem.js - Linked forge hearth temperature & target range management

export class HearthSystem {
  constructor(hearths = [], targetMin = 0.55, targetMax = 0.85) {
    this.hearths = hearths;
    this.targetMin = targetMin;
    this.targetMax = targetMax;
    this.coolingRate = 0.035; // per second when air supply stops
    this.warmingRate = 0.045; // per second when air is supplied
  }

  supplyBurst(boost = 0.14) {
    for (const hearth of this.hearths) {
      hearth.temperature = Math.min(1, hearth.temperature + boost);
    }
  }

  update(dt, airPressureSystem) {
    const hasAir = airPressureSystem && airPressureSystem.pressure > 0;

    for (const hearth of this.hearths) {
      if (hasAir) {
        const consumed = airPressureSystem.consumePressure(dt * 1.2);
        if (consumed) {
          hearth.temperature = Math.min(1, hearth.temperature + this.warmingRate * dt);
        } else {
          hearth.temperature = Math.max(0.1, hearth.temperature - this.coolingRate * dt);
        }
      } else {
        hearth.temperature = Math.max(0.1, hearth.temperature - this.coolingRate * dt);
      }
    }
  }

  areAllHearthsInRange() {
    if (this.hearths.length === 0) return false;
    return this.hearths.every(
      (h) => h.temperature >= this.targetMin && h.temperature <= this.targetMax
    );
  }

  getAverageTemperature() {
    if (this.hearths.length === 0) return 0;
    const sum = this.hearths.reduce((acc, h) => acc + h.temperature, 0);
    return sum / this.hearths.length;
  }
}
