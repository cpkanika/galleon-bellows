// InputHandler.js - Mouse & keyboard input with repeat-prevention

export class InputHandler {
  constructor(canvas, logicalWidth, logicalHeight, callbacks) {
    this.canvas = canvas;
    this.logicalWidth = logicalWidth;
    this.logicalHeight = logicalHeight;
    this.callbacks = callbacks;
    this.lastActionTime = 0;
    this.cooldownMs = 140;

    this._onMouseDown = this._onMouseDown.bind(this);
    this._onKeyDown = this._onKeyDown.bind(this);

    this.canvas.addEventListener('mousedown', this._onMouseDown);
    window.addEventListener('keydown', this._onKeyDown);
  }

  _canAct() {
    const now = performance.now();
    if (now - this.lastActionTime < this.cooldownMs) return false;
    this.lastActionTime = now;
    return true;
  }

  _onMouseDown(e) {
    if (e.button !== 0 || !this._canAct()) return;
    const rect = this.canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * this.logicalWidth;
    const y = ((e.clientY - rect.top) / rect.height) * this.logicalHeight;
    this.callbacks.onCanvasClick?.(x, y);
  }

  _onKeyDown(e) {
    if (e.repeat) return; // Prevent held-key repeat

    const key = e.key.toLowerCase();
    if (key === ' ' || key === 'enter') {
      e.preventDefault();
      if (this._canAct()) this.callbacks.onActivateSelected?.();
    } else if (key === 'arrowright' || key === 'd' || key === 'tab') {
      e.preventDefault();
      this.callbacks.onSelectNext?.(1);
    } else if (key === 'arrowleft' || key === 'a') {
      e.preventDefault();
      this.callbacks.onSelectNext?.(-1);
    } else if (key === 'p') {
      this.callbacks.onTogglePause?.();
    } else if (key === 'r') {
      this.callbacks.onRestart?.();
    }
  }

  destroy() {
    this.canvas.removeEventListener('mousedown', this._onMouseDown);
    window.removeEventListener('keydown', this._onKeyDown);
  }
}
