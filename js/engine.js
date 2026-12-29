/**
 * Core Game Engine for AI Robot Lab
 * Manages the HTML5 Canvas, requestAnimationFrame loop, delta time, and FPS.
 */
class GameEngine {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");

    this.width = options.width || 960;
    this.height = options.height || 540;
    this.onUpdate = options.onUpdate || (() => {});
    this.onRender = options.onRender || (() => {});
    this.onStats = options.onStats || (() => {});

    this.running = false;
    this.rafId = null;
    this.lastTimestamp = 0;
    this.elapsedTime = 0;

    // FPS tracking
    this.frameCount = 0;
    this.fpsTimer = 0;
    this.fps = 0;

    this.setupCanvas();
  }

  setupCanvas() {
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.lastTimestamp = performance.now();
    this.rafId = requestAnimationFrame((ts) => this.loop(ts));
  }

  pause() {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.emitStats();
  }

  toggle() {
    if (this.running) {
      this.pause();
    } else {
      this.start();
    }
    return this.running;
  }

  reset() {
    this.elapsedTime = 0;
    this.frameCount = 0;
    this.fpsTimer = 0;
    this.emitStats();
  }

  clear() {
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  loop(timestamp) {
    if (!this.running) return;

    // Delta time in seconds (clamped to 0.05s to keep simulation stable)
    const rawDt = (timestamp - this.lastTimestamp) / 1000;
    const dt = Math.min(Math.max(rawDt, 0), 0.05);
    this.lastTimestamp = timestamp;
    this.elapsedTime += dt;

    // Update FPS once every 0.5 seconds
    this.frameCount += 1;
    this.fpsTimer += dt;
    if (this.fpsTimer >= 0.5) {
      this.fps = Math.round(this.frameCount / this.fpsTimer);
      this.frameCount = 0;
      this.fpsTimer = 0;
      this.emitStats();
    }

    // Run simulation update and render
    this.onUpdate(dt, this.elapsedTime);
    this.clear();
    this.onRender(this.ctx, this.width, this.height);

    this.rafId = requestAnimationFrame((ts) => this.loop(ts));
  }

  emitStats() {
    this.onStats({
      fps: this.fps,
      elapsedTime: this.elapsedTime,
      running: this.running,
    });
  }
}
