// AirPressureSystem.js - Clamped air pressure resource management

export class AirPressureSystem {
  constructor(initialPressure = 24, minPressure = 0, maxPressure = 100) {
    this.minPressure = minPressure;
    this.maxPressure = maxPressure;
    this.pressure = this._clamp(initialPressure);
  }

  _clamp(value) {
    if (typeof value !== 'number' || Number.isNaN(value)) {
      return this.minPressure;
    }
    return Math.max(this.minPressure, Math.min(this.maxPressure, value));
  }

  addPressure(amount) {
    if (typeof amount !== 'number' || Number.isNaN(amount) || amount <= 0) {
      return this.pressure;
    }
    this.pressure = this._clamp(this.pressure + amount);
    return this.pressure;
  }

  consumePressure(amount) {
    if (typeof amount !== 'number' || Number.isNaN(amount) || amount <= 0) {
      return false;
    }
    if (this.pressure < amount) {
      return false;
    }
    this.pressure = this._clamp(this.pressure - amount);
    return true;
  }

  update(dt, forgeHearth) {
    // Gradual system bleed & hearth supply consumption
    const bleed = dt * 2.5;
    this.pressure = this._clamp(this.pressure - bleed);

    if (forgeHearth && this.pressure > 0) {
      const supply = Math.min(this.pressure, dt * 1.5);
      this.pressure = this._clamp(this.pressure - supply);
    }
  }

  getDisplayValue() {
    return Math.round(this.pressure);
  }

  reset(initialPressure = 24) {
    this.pressure = this._clamp(initialPressure);
  }
}
