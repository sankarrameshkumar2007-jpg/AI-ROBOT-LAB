/**
 * Cute Futuristic 2D Training Robot
 * Supports idle animation, smooth movement (WASD/Arrows or click-to-move),
 * dynamic facial expressions, and visual reactions (bounce, hover, pat/click).
 */
class TrainingRobot {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.radius = 30;
    this.baseSpeed = 260;
    this.speed = this.baseSpeed;

    // Training progress, stage & learning ability
    this.level = 1;
    this.xp = 0;
    this.xpToNextLevel = 30;
    this.learningAbility = 100;
    this.stageName = "Perception & Basics";

    // Animation state
    this.time = 0;
    this.tilt = 0;
    this.scaleX = 1;
    this.scaleY = 1;
    this.learningGlowTimer = 0;
    this.shakeTimer = 0;

    // Expression: "idle" | "happy" | "surprised" | "excited"
    this.expression = "idle";
    this.expressionTimer = 0;
    this.blinkTimer = 2.5;
    this.isBlinking = false;

    // Click-to-move target (null when inactive)
    this.target = null;

    // Visual reaction particles & ripples
    this.particles = [];
    this.ripples = [];
  }

  setExpression(name, duration = 1.2) {
    this.expression = name;
    this.expressionTimer = duration;
  }

  reactCorrect(leveledUp = false) {
    this.setExpression("excited", 1.6);
    this.learningGlowTimer = leveledUp ? 1.8 : 1.2;
    this.scaleX = 1.22;
    this.scaleY = 0.8;
    this.vy = -110;
    this.ripples.push({
      x: this.x,
      y: this.y,
      r: this.radius,
      alpha: 0.95,
      color: leveledUp ? "#22c55e" : "#22d3ee",
    });

    const count = leveledUp ? 18 : 12;
    for (let i = 0; i < count; i += 1) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.25;
      const spd = 70 + Math.random() * 85;
      this.particles.push({
        x: this.x,
        y: this.y - 6,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 45,
        life: 0.8 + Math.random() * 0.4,
        maxLife: 1.2,
        size: 3 + Math.random() * 3.5,
        color: leveledUp ? (i % 2 === 0 ? "#22c55e" : "#facc15") : (i % 2 === 0 ? "#22d3ee" : "#4ade80"),
      });
    }
  }

  reactIncorrect() {
    this.setExpression("surprised", 1.0);
    this.shakeTimer = 0.45;
    this.scaleX = 0.88;
    this.scaleY = 1.14;
    this.ripples.push({ x: this.x, y: this.y, r: this.radius * 0.85, alpha: 0.85, color: "#ef4444" });

    for (let i = 0; i < 8; i += 1) {
      const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.3;
      const spd = 50 + Math.random() * 55;
      this.particles.push({
        x: this.x,
        y: this.y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: 0.5 + Math.random() * 0.25,
        maxLife: 0.75,
        size: 2.5 + Math.random() * 2.5,
        color: i % 2 === 0 ? "#ef4444" : "#f59e0b",
      });
    }
  }

  gainTrainingXP(amount = 10) {
    this.xp += amount;
    let leveledUp = false;

    while (this.xp >= this.xpToNextLevel) {
      this.xp -= this.xpToNextLevel;
      this.level += 1;
      this.xpToNextLevel = 30 + (this.level - 1) * 10;
      this.learningAbility += 15;
      this.speed = this.baseSpeed + (this.level - 1) * 20;
      if (this.level === 2) this.stageName = "Pattern Recognition";
      else if (this.level === 3) this.stageName = "Neural Reasoning";
      else if (this.level >= 4) this.stageName = "Autonomous Mastery";
      leveledUp = true;
    }

    this.reactCorrect(leveledUp);
    return leveledUp;
  }

  reactPat() {
    this.setExpression("excited", 1.5);
    this.scaleX = 1.2;
    this.scaleY = 0.82;
    this.ripples.push({ x: this.x, y: this.y, r: this.radius, alpha: 0.9, color: "#22d3ee" });
    for (let i = 0; i < 10; i += 1) {
      const a = (Math.PI * 2 * i) / 10 + Math.random() * 0.3;
      const spd = 65 + Math.random() * 75;
      this.particles.push({
        x: this.x,
        y: this.y - 10,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 35,
        life: 0.7 + Math.random() * 0.35,
        maxLife: 1.0,
        size: 3 + Math.random() * 3,
        color: i % 2 === 0 ? "#22d3ee" : "#f472b6",
      });
    }
  }

  reactBounce() {
    this.setExpression("surprised", 0.7);
    this.scaleX = 0.84;
    this.scaleY = 1.18;
    this.ripples.push({ x: this.x, y: this.y, r: this.radius * 0.8, alpha: 0.7, color: "#f59e0b" });
  }

  setTarget(tx, ty) {
    this.target = { x: tx, y: ty };
    this.setExpression("happy", 0.8);
  }

  isPointInside(px, py) {
    return Math.hypot(px - this.x, py - this.y) <= this.radius + 14;
  }

  update(dt, bounds, keys) {
    this.time += dt;

    // Keyboard input direction
    let ix = 0;
    let iy = 0;
    if (keys["ArrowLeft"] || keys["KeyA"]) ix -= 1;
    if (keys["ArrowRight"] || keys["KeyD"]) ix += 1;
    if (keys["ArrowUp"] || keys["KeyW"]) iy -= 1;
    if (keys["ArrowDown"] || keys["KeyS"]) iy += 1;

    if (ix !== 0 || iy !== 0) {
      const len = Math.hypot(ix, iy);
      ix /= len;
      iy /= len;
      this.target = null; // Manual input overrides click-to-move
      this.vx += (ix * this.speed - this.vx) * Math.min(1, dt * 8);
      this.vy += (iy * this.speed - this.vy) * Math.min(1, dt * 8);
      if (this.expression === "idle") {
        this.setExpression("happy", 0.25);
      }
    } else if (this.target) {
      const dx = this.target.x - this.x;
      const dy = this.target.y - this.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 10) {
        this.vx += ((dx / dist) * this.speed - this.vx) * Math.min(1, dt * 6);
        this.vy += ((dy / dist) * this.speed - this.vy) * Math.min(1, dt * 6);
      } else {
        this.target = null;
        this.setExpression("happy", 0.9);
      }
    } else {
      // Smooth deceleration
      this.vx *= Math.pow(0.05, dt);
      this.vy *= Math.pow(0.05, dt);
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Wall bounds with cute bounce reaction
    const floorMargin = 62;
    const pad = this.radius + 12;
    if (this.x < pad) {
      this.x = pad;
      this.vx = Math.abs(this.vx) * 0.7;
      this.reactBounce();
    } else if (this.x > bounds.width - pad) {
      this.x = bounds.width - pad;
      this.vx = -Math.abs(this.vx) * 0.7;
      this.reactBounce();
    }
    if (this.y < pad + 40) {
      this.y = pad + 40;
      this.vy = Math.abs(this.vy) * 0.7;
      this.reactBounce();
    } else if (this.y > bounds.height - floorMargin) {
      this.y = bounds.height - floorMargin;
      this.vy = -Math.abs(this.vy) * 0.7;
      this.reactBounce();
    }

    // Smooth tilt & squash-stretch recovery
    const targetTilt = Math.max(-0.22, Math.min(0.22, this.vx / 900));
    this.tilt += (targetTilt - this.tilt) * Math.min(1, dt * 10);
    this.scaleX += (1 - this.scaleX) * Math.min(1, dt * 9);
    this.scaleY += (1 - this.scaleY) * Math.min(1, dt * 9);

    // Blinking
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0) {
      this.isBlinking = !this.isBlinking;
      this.blinkTimer = this.isBlinking ? 0.14 : 2.2 + Math.random() * 2.4;
    }

    // Expression & reaction timers
    if (this.learningGlowTimer > 0) this.learningGlowTimer = Math.max(0, this.learningGlowTimer - dt);
    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);
    if (this.expressionTimer > 0) {
      this.expressionTimer -= dt;
      if (this.expressionTimer <= 0) {
        this.expression = "idle";
      }
    }

    // Update particles
    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 90 * dt;
      }
    }

    // Update ripples
    for (let i = this.ripples.length - 1; i >= 0; i -= 1) {
      const rp = this.ripples[i];
      rp.r += 110 * dt;
      rp.alpha -= 1.4 * dt;
      if (rp.alpha <= 0) this.ripples.splice(i, 1);
    }
  }

  draw(ctx) {
    // Draw target marker if moving to click point
    if (this.target) {
      ctx.save();
      ctx.strokeStyle = "rgba(34, 211, 238, 0.55)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(this.target.x, this.target.y, 10 + Math.sin(this.time * 8) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Draw reaction ripples
    this.ripples.forEach((rp) => {
      ctx.save();
      ctx.strokeStyle = rp.color;
      ctx.globalAlpha = Math.max(0, rp.alpha);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Idle hover bob + shake on incorrect answer
    const bobY = Math.sin(this.time * 3.2) * 5;
    const shakeX = this.shakeTimer > 0 ? Math.sin(this.time * 55) * 5 * (this.shakeTimer / 0.45) : 0;
    const armWave = Math.sin(this.time * 4) * 0.2;

    // Orbiting learning energy ring when absorbing a correct AI concept
    if (this.learningGlowTimer > 0) {
      ctx.save();
      ctx.translate(this.x + shakeX, this.y + bobY);
      ctx.strokeStyle = "rgba(34, 211, 238, 0.75)";
      ctx.shadowColor = "#22d3ee";
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([10, 8]);
      ctx.rotate(this.time * 4.5);
      ctx.beginPath();
      ctx.arc(0, 0, this.radius + 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(this.x + shakeX, this.y + bobY);
    ctx.rotate(this.tilt);
    ctx.scale(this.scaleX, this.scaleY);

    // Thruster flame glow underneath
    const thrust = 12 + Math.sin(this.time * 24) * 4 + Math.hypot(this.vx, this.vy) * 0.04;
    const glow = ctx.createRadialGradient(0, 30, 2, 0, 30 + thrust * 0.5, thrust + 10);
    glow.addColorStop(0, "rgba(103, 232, 249, 0.95)");
    glow.addColorStop(0.5, "rgba(34, 211, 238, 0.45)");
    glow.addColorStop(1, "rgba(34, 211, 238, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.ellipse(0, 34, 14, thrust, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stubby cute side arms
    [-1, 1].forEach((side) => {
      ctx.save();
      ctx.translate(side * 30, 4);
      ctx.rotate(side * (this.expression === "excited" ? -0.9 : 0.25 + armWave));
      ctx.fillStyle = "#dbeafe";
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(side === -1 ? -10 : 0, -5, 10, 18, 5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Antenna
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.lineTo(0, -44);
    ctx.stroke();

    const orbColor = this.expression === "excited" ? "#f472b6" : this.expression === "surprised" ? "#f59e0b" : "#22d3ee";
    ctx.fillStyle = orbColor;
    ctx.shadowColor = orbColor;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(0, -46, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Rounded futuristic body
    ctx.fillStyle = "#e8f1ff";
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(-28, -28, 56, 54, 22);
    ctx.fill();
    ctx.stroke();

    // Visor screen
    ctx.fillStyle = "#08142b";
    ctx.strokeStyle = "rgba(34, 211, 238, 0.55)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-21, -18, 42, 28, 12);
    ctx.fill();
    ctx.stroke();

    // Facial expressions
    ctx.fillStyle = orbColor;
    ctx.strokeStyle = orbColor;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";

    if (this.isBlinking && this.expression === "idle") {
      // Closed blink lines
      ctx.beginPath();
      ctx.moveTo(-13, -4);
      ctx.lineTo(-5, -4);
      ctx.moveTo(5, -4);
      ctx.lineTo(13, -4);
      ctx.stroke();
    } else if (this.expression === "happy" || this.expression === "excited") {
      // Cute smiling arched eyes ^ ^
      ctx.beginPath();
      ctx.arc(-9, -2, 5, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(9, -2, 5, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();

      // Rosy blush cheeks
      ctx.fillStyle = "rgba(244, 114, 182, 0.55)";
      ctx.beginPath();
      ctx.ellipse(-14, 4, 3.5, 2, 0, 0, Math.PI * 2);
      ctx.ellipse(14, 4, 3.5, 2, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.expression === "surprised") {
      // Wide O-eyes
      ctx.beginPath();
      ctx.arc(-9, -4, 4.5, 0, Math.PI * 2);
      ctx.arc(9, -4, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 4, 2.5, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // Friendly glowing round eyes
      ctx.beginPath();
      ctx.roundRect(-12, -9, 6, 10, 3);
      ctx.roundRect(6, -9, 6, 10, 3);
      ctx.fill();
    }

    // Chest LED indicator
    ctx.fillStyle = this.expression === "excited" ? "#f472b6" : "#22c55e";
    ctx.beginPath();
    ctx.arc(0, 18, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Draw particles
    this.particles.forEach((p) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }
}
