/**
 * AI Robot Lab - Single-Screen 2D Entry Point
 * Full-viewport animated 2D AI research laboratory with menu & gameplay modes.
 */
(function () {
  const canvas = document.getElementById("labCanvas");
  const fpsDisplay = document.getElementById("fpsDisplay");
  const timeDisplay = document.getElementById("timeDisplay");
  const stateDisplay = document.getElementById("stateDisplay");
  const statusDot = document.getElementById("statusDot");

  const mainMenu = document.getElementById("mainMenu");
  const instructionsModal = document.getElementById("instructionsModal");
  const playBtn = document.getElementById("playBtn");
  const instructionsBtn = document.getElementById("instructionsBtn");
  const closeInstructionsBtn = document.getElementById("closeInstructionsBtn");
  const levelCompleteModal = document.getElementById("levelCompleteModal");
  const completeSummary = document.getElementById("completeSummary");
  const continueLevel2Btn = document.getElementById("continueLevel2Btn");
  const completeMenuBtn = document.getElementById("completeMenuBtn");

  const victoryModal = document.getElementById("victoryModal");
  const victorySummary = document.getElementById("victorySummary");
  const victoryRestartBtn = document.getElementById("victoryRestartBtn");
  const victoryMenuBtn = document.getElementById("victoryMenuBtn");
  const gameOverModal = document.getElementById("gameOverModal");
  const gameOverSummary = document.getElementById("gameOverSummary");
  const gameOverRestartBtn = document.getElementById("gameOverRestartBtn");
  const gameOverMenuBtn = document.getElementById("gameOverMenuBtn");

  const hudBar = document.getElementById("hudBar");
  const levelDisplay = document.getElementById("levelDisplay");
  const stageDisplay = document.getElementById("stageDisplay");
  const abilityDisplay = document.getElementById("abilityDisplay");
  const xpFill = document.getElementById("xpFill");
  const questionNumDisplay = document.getElementById("questionNumDisplay");
  const scoreDisplay = document.getElementById("scoreDisplay");
  const correctDisplay = document.getElementById("correctDisplay");
  const livesDisplay = document.getElementById("livesDisplay");
  const challengePanel = document.getElementById("challengePanel");
  const questionLabel = challengePanel.querySelector(".question-label");
  const questionText = document.getElementById("questionText");
  const feedbackText = document.getElementById("feedbackText");
  const cardsGrid = document.getElementById("cardsGrid");
  const controlsBar = document.getElementById("controlsBar");
  const toggleRunBtn = document.getElementById("toggleRunBtn");
  const nextQuestionBtn = document.getElementById("nextQuestionBtn");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const resetBtn = document.getElementById("resetBtn");
  const toggleGridBtn = document.getElementById("toggleGridBtn");
  const menuBtn = document.getElementById("menuBtn");

  const sound = new SoundManager();

  let mode = "menu"; // "menu" | "playing"
  let showGrid = true;
  let score = 0;
  let correctCount = 0;
  let lives = 3;
  let questionNumber = 0;
  let level1Completed = false;
  let questionTimeLeft = 0;
  let currentConcept = null;
  let roundLocked = false;
  let nextRoundTimer = null;

  // Circuit network nodes for animated robotics background
  const nodes = Array.from({ length: 36 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 38,
    vy: (Math.random() - 0.5) * 38,
    size: 1.8 + Math.random() * 2.4,
  }));

  // Patrolling 2D lab drones
  const drones = [
    { x: 180, y: 120, speed: 58, dir: 1, phase: 0 },
    { x: Math.max(240, window.innerWidth - 180), y: Math.max(200, window.innerHeight - 130), speed: 48, dir: -1, phase: 2.1 },
  ];

  // Cute futuristic training robot
  let robot = new TrainingRobot(window.innerWidth / 2, window.innerHeight / 2);
  const keys = {};
  let collisionCooldown = 0;

  // Level 2+ moving lab blockers / obstacles
  const createObstacles = (width, height) => [
    { x: width * 0.25, y: height * 0.62, w: 72, h: 22, vx: 115, vy: 0, phase: 0 },
    { x: width * 0.72, y: height * 0.74, w: 72, h: 22, vx: -130, vy: 0, phase: 1.5 },
    { x: width * 0.5, y: height * 0.58, r: 18, vx: 95, vy: 65, isOrb: true },
  ];
  let obstacles = createObstacles(window.innerWidth, window.innerHeight);

  function drawGrid(ctx, width, height, step = 44, alpha = 0.09) {
    ctx.save();
    ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
    ctx.lineWidth = 1;
    for (let x = step; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = step; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawRoboticArm(ctx, baseX, baseY, time, flip = 1) {
    const a1 = -Math.PI / 2 + Math.sin(time * 0.75) * 0.28 * flip;
    const a2 = a1 + Math.sin(time * 1.1 + 1) * 0.45 * flip;
    const len1 = Math.min(130, baseY * 0.26);
    const len2 = Math.min(100, baseY * 0.2);

    const j1x = baseX + Math.cos(a1) * len1;
    const j1y = baseY + Math.sin(a1) * len1;
    const j2x = j1x + Math.cos(a2) * len2;
    const j2y = j1y + Math.sin(a2) * len2;

    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(34, 211, 238, 0.34)";
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.lineTo(j1x, j1y);
    ctx.stroke();

    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(j1x, j1y);
    ctx.lineTo(j2x, j2y);
    ctx.stroke();

    [
      [baseX, baseY, 16],
      [j1x, j1y, 10],
      [j2x, j2y, 7],
    ].forEach(([jx, jy, r]) => {
      ctx.fillStyle = "#0b1730";
      ctx.strokeStyle = "rgba(34, 211, 238, 0.75)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(jx, jy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    ctx.fillStyle = "#22d3ee";
    ctx.beginPath();
    ctx.arc(j2x, j2y, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawDrone(ctx, drone, time) {
    const hoverY = drone.y + Math.sin(time * 2.8 + drone.phase) * 9;
    ctx.save();
    ctx.translate(drone.x, hoverY);

    // Scanner beam
    ctx.fillStyle = "rgba(34, 211, 238, 0.08)";
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.lineTo(-30, 72);
    ctx.lineTo(30, 72);
    ctx.closePath();
    ctx.fill();

    // Body
    ctx.fillStyle = "#10203e";
    ctx.strokeStyle = "rgba(34, 211, 238, 0.85)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-24, -9, 48, 18, 9);
    ctx.fill();
    ctx.stroke();

    // Eye sensor
    ctx.fillStyle = "#22d3ee";
    ctx.beginPath();
    ctx.arc(drone.dir * 9, 0, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCircuitBoardPanels(ctx, width, height, time) {
    const pulse = (time * 0.65) % 1;
    const panels = [
      { x: 24, y: height * 0.34, w: 120, h: 110 },
      { x: width - 144, y: height * 0.34, w: 120, h: 110 },
    ];

    panels.forEach((p, idx) => {
      ctx.save();
      ctx.fillStyle = "rgba(8, 22, 42, 0.85)";
      ctx.strokeStyle = "rgba(34, 211, 238, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 8);
      ctx.fill();
      ctx.stroke();

      // PCB traces
      const traces = [
        [[p.x + 14, p.y + 22], [p.x + 56, p.y + 22], [p.x + 76, p.y + 42], [p.x + p.w - 14, p.y + 42]],
        [[p.x + 14, p.y + 56], [p.x + 42, p.y + 56], [p.x + 62, p.y + 76], [p.x + p.w - 14, p.y + 76]],
        [[p.x + 20, p.y + 90], [p.x + 86, p.y + 90], [p.x + p.w - 16, p.y + 62]],
      ];

      traces.forEach((pts, tIdx) => {
        ctx.strokeStyle = "rgba(34, 211, 238, 0.32)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        pts.forEach(([tx, ty], i) => (i === 0 ? ctx.moveTo(tx, ty) : ctx.lineTo(tx, ty)));
        ctx.stroke();

        // Glowing solder pads
        const last = pts[pts.length - 1];
        ctx.fillStyle = "rgba(34, 211, 238, 0.85)";
        ctx.beginPath();
        ctx.arc(pts[0][0], pts[0][1], 3, 0, Math.PI * 2);
        ctx.arc(last[0], last[1], 3, 0, Math.PI * 2);
        ctx.fill();

        // Animated data pulse along trace
        const t = (pulse + tIdx * 0.3 + idx * 0.2) % 1;
        const seg = Math.min(pts.length - 2, Math.floor(t * (pts.length - 1)));
        const localT = t * (pts.length - 1) - seg;
        const px = pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * localT;
        const py = pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * localT;
        ctx.fillStyle = "#67e8f9";
        ctx.shadowColor = "#22d3ee";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(px, py, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      ctx.restore();
    });
  }

  function drawDigitalScreens(ctx, width, time) {
    // Left wall holographic screen (waveform graph)
    const sx1 = Math.max(24, width * 0.04);
    const sy1 = 36;
    const sw = 180;
    const sh = 92;

    ctx.save();
    ctx.fillStyle = "rgba(7, 20, 42, 0.8)";
    ctx.strokeStyle = "rgba(34, 211, 238, 0.55)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(sx1, sy1, sw, sh, 8);
    ctx.fill();
    ctx.stroke();

    // Live sine waveform
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 12; x < sw - 12; x += 4) {
      const y = sy1 + sh * 0.52 + Math.sin(x * 0.09 + time * 4) * 16 + Math.cos(x * 0.04 - time * 2) * 6;
      if (x === 12) ctx.moveTo(sx1 + x, y);
      else ctx.lineTo(sx1 + x, y);
    }
    ctx.stroke();

    ctx.fillStyle = "rgba(148, 226, 255, 0.75)";
    ctx.font = "600 10px 'Segoe UI', sans-serif";
    ctx.fillText("NEURAL WAVE MONITOR", sx1 + 12, sy1 + 16);

    // Right wall holographic screen (status bars + mini radar)
    const sx2 = width - sw - sx1;
    ctx.fillStyle = "rgba(7, 20, 42, 0.8)";
    ctx.strokeStyle = "rgba(34, 211, 238, 0.55)";
    ctx.beginPath();
    ctx.roundRect(sx2, sy1, sw, sh, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(148, 226, 255, 0.75)";
    ctx.fillText("SYSTEM DIAGNOSTICS", sx2 + 12, sy1 + 16);

    for (let i = 0; i < 4; i += 1) {
      const barW = 48 + Math.sin(time * 2.2 + i * 1.4) * 28;
      ctx.fillStyle = "rgba(34, 211, 238, 0.16)";
      ctx.fillRect(sx2 + 12, sy1 + 28 + i * 14, 86, 7);
      ctx.fillStyle = i === 2 ? "#22c55e" : "#22d3ee";
      ctx.fillRect(sx2 + 12, sy1 + 28 + i * 14, barW, 7);
    }

    // Mini rotating radar
    const rx = sx2 + sw - 38;
    const ry = sy1 + 54;
    ctx.strokeStyle = "rgba(34, 211, 238, 0.45)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(rx, ry, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx, ry, 12, 0, Math.PI * 2);
    ctx.stroke();

    const sweep = time * 2.5;
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + Math.cos(sweep) * 24, ry + Math.sin(sweep) * 24);
    ctx.stroke();

    ctx.restore();
  }

  function drawComputerWorkstation(ctx, x, floorY, time, flip = 1) {
    ctx.save();
    // Desk surface
    ctx.fillStyle = "#111e38";
    ctx.strokeStyle = "rgba(56, 189, 248, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.fillRect(x, floorY - 52, 130, 10);
    ctx.strokeRect(x, floorY - 52, 130, 10);

    // Desk legs
    ctx.fillStyle = "#0b1428";
    ctx.fillRect(x + 12, floorY - 42, 8, 42);
    ctx.fillRect(x + 110, floorY - 42, 8, 42);

    // Dual glowing monitors
    [16, 68].forEach((mx, i) => {
      ctx.fillStyle = "#071a33";
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(x + mx, floorY - 94, 46, 32, 3);
      ctx.fill();
      ctx.stroke();

      // Stand
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(x + mx + 19, floorY - 62, 8, 10);

      // Blinking code lines inside monitor
      ctx.fillStyle = i === 0 ? "rgba(34, 211, 238, 0.7)" : "rgba(34, 197, 94, 0.7)";
      for (let l = 0; l < 3; l += 1) {
        const lw = 14 + ((Math.sin(time * 3 + l + i) + 1) * 10);
        ctx.fillRect(x + mx + 6, floorY - 86 + l * 8, lw, 3);
      }
    });

    // Server tower next to desk
    const sx = flip === 1 ? x - 34 : x + 138;
    ctx.fillStyle = "#0c1730";
    ctx.strokeStyle = "rgba(34, 211, 238, 0.35)";
    ctx.fillRect(sx, floorY - 86, 26, 86);
    ctx.strokeRect(sx, floorY - 86, 26, 86);

    for (let i = 0; i < 6; i += 1) {
      const on = Math.sin(time * 5 + i * 1.9 + flip) > 0;
      ctx.fillStyle = on ? (i % 3 === 0 ? "#22c55e" : "#22d3ee") : "rgba(34, 211, 238, 0.15)";
      ctx.fillRect(sx + 6, floorY - 76 + i * 12, 14, 4);
    }

    ctx.restore();
  }

  function drawOverheadLights(ctx, width) {
    ctx.save();
    const count = 4;
    const spacing = width / (count + 1);
    for (let i = 1; i <= count; i += 1) {
      const lx = spacing * i;
      ctx.fillStyle = "rgba(34, 211, 238, 0.55)";
      ctx.fillRect(lx - 42, 0, 84, 5);
      const glow = ctx.createLinearGradient(lx, 5, lx, 110);
      glow.addColorStop(0, "rgba(34, 211, 238, 0.14)");
      glow.addColorStop(1, "rgba(34, 211, 238, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.moveTo(lx - 42, 5);
      ctx.lineTo(lx + 42, 5);
      ctx.lineTo(lx + 86, 110);
      ctx.lineTo(lx - 86, 110);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawLabBackdrop(ctx, width, height, time) {
    const bg = ctx.createRadialGradient(width / 2, height / 2, 60, width / 2, height / 2, Math.max(width, height) * 0.65);
    bg.addColorStop(0, "#0f2044");
    bg.addColorStop(1, "#050916");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    if (showGrid || mode === "menu") {
      drawGrid(ctx, width, height, 48, mode === "menu" ? 0.085 : 0.11);
    }

    // Overhead futuristic lab lights
    drawOverheadLights(ctx, width);

    // Wall-mounted digital screens & glowing circuit boards
    drawDigitalScreens(ctx, width, time);
    drawCircuitBoardPanels(ctx, width, height, time);

    // Subtle lab floor line
    const floorY = height - 26;
    ctx.save();
    ctx.fillStyle = "rgba(8, 16, 36, 0.9)";
    ctx.fillRect(0, floorY, width, 26);
    ctx.strokeStyle = "rgba(34, 211, 238, 0.4)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    ctx.lineTo(width, floorY);
    ctx.stroke();
    ctx.restore();

    // Horizontal scanner sweep
    const scanY = (time * 95) % height;
    const scanGrad = ctx.createLinearGradient(0, scanY - 46, 0, scanY + 4);
    scanGrad.addColorStop(0, "rgba(34, 211, 238, 0)");
    scanGrad.addColorStop(1, "rgba(34, 211, 238, 0.14)");
    ctx.fillStyle = scanGrad;
    ctx.fillRect(0, scanY - 46, width, 50);

    // Floating circuit network
    ctx.save();
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 145) {
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 145) * 0.18})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(56, 189, 248, 0.65)";
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Computers & server towers along the lab floor
    if (width > 720) {
      drawComputerWorkstation(ctx, Math.max(54, width * 0.06), floorY, time, 1);
      drawComputerWorkstation(ctx, width - Math.max(184, width * 0.06 + 130), floorY, time + 1.2, -1);
    }

    if (mode === "menu") {
      drawRoboticArm(ctx, Math.max(120, width * 0.24), floorY, time, 1);
      drawRoboticArm(ctx, Math.min(width - 120, width * 0.76), floorY, time + 1.4, -1);
      drones.forEach((d) => drawDrone(ctx, d, time));
    }
  }

  function updateObstacles(dt, width, height, time) {
    obstacles.forEach((ob) => {
      if (ob.isOrb) {
        ob.x += ob.vx * dt;
        ob.y += ob.vy * dt;
        if (ob.x - ob.r < 40 || ob.x + ob.r > width - 40) ob.vx *= -1;
        if (ob.y - ob.r < 190 || ob.y + ob.r > height - 68) ob.vy *= -1;
      } else {
        ob.x += ob.vx * dt;
        ob.y += Math.sin(time * 2.2 + ob.phase) * 28 * dt;
        if (ob.x < 40) {
          ob.x = 40;
          ob.vx = Math.abs(ob.vx);
        } else if (ob.x + ob.w > width - 40) {
          ob.x = width - 40 - ob.w;
          ob.vx = -Math.abs(ob.vx);
        }
      }
    });
  }

  function checkObstacleCollisions() {
    if (collisionCooldown > 0) return;
    for (const ob of obstacles) {
      let hit = false;
      if (ob.isOrb) {
        const dx = robot.x - ob.x;
        const dy = robot.y - ob.y;
        const dist = Math.hypot(dx, dy);
        if (dist < robot.radius + ob.r) {
          hit = true;
          const nx = dx / (dist || 1);
          const ny = dy / (dist || 1);
          robot.vx = nx * 180;
          robot.vy = ny * 180;
        }
      } else {
        const cx = Math.max(ob.x, Math.min(robot.x, ob.x + ob.w));
        const cy = Math.max(ob.y, Math.min(robot.y, ob.y + ob.h));
        const dx = robot.x - cx;
        const dy = robot.y - cy;
        if (Math.hypot(dx, dy) < robot.radius) {
          hit = true;
          robot.vy = robot.y < ob.y + ob.h / 2 ? -170 : 170;
        }
      }
      if (hit) {
        collisionCooldown = 0.85;
        robot.reactIncorrect();
        break;
      }
    }
  }

  function drawObstacles(ctx) {
    obstacles.forEach((ob) => {
      ctx.save();
      if (ob.isOrb) {
        ctx.fillStyle = "rgba(239, 68, 68, 0.25)";
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 2.5;
        ctx.shadowColor = "#ef4444";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(ob.x, ob.y, ob.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = "rgba(245, 158, 11, 0.22)";
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 2;
        ctx.shadowColor = "#f59e0b";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.roundRect(ob.x, ob.y, ob.w, ob.h, 8);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  function drawRobot(ctx, r) {
    r.draw(ctx);
  }

  function updateTrainingHUD() {
    levelDisplay.textContent = robot.level;
    stageDisplay.textContent = robot.stageName;
    abilityDisplay.textContent = `${robot.learningAbility}%`;
    const pct = Math.min(100, Math.round((robot.xp / robot.xpToNextLevel) * 100));
    xpFill.style.width = `${pct}%`;
  }

  function updateHUD({ fps, elapsedTime, running }) {
    fpsDisplay.textContent = fps;
    timeDisplay.textContent = `${elapsedTime.toFixed(1)}s`;
    statusDot.classList.remove("running", "paused");
    if (running) {
      stateDisplay.textContent = "Running";
      statusDot.classList.add("running");
    } else {
      stateDisplay.textContent = "Paused";
      statusDot.classList.add("paused");
    }
    toggleRunBtn.textContent = running ? "Pause" : "Resume";
  }

  function updateBackground(dt, width, height) {
    nodes.forEach((n) => {
      n.x += n.vx * dt;
      n.y += n.vy * dt;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
    });
    drones.forEach((d) => {
      d.x += d.speed * d.dir * dt;
      if (d.x < 70) {
        d.x = 70;
        d.dir = 1;
      } else if (d.x > width - 70) {
        d.x = width - 70;
        d.dir = -1;
      }
    });
  }

  const engine = new GameEngine(canvas, {
    width: window.innerWidth,
    height: window.innerHeight,
    onUpdate(dt) {
      updateBackground(dt, engine.width, engine.height);

      if (mode === "playing") {
        if (collisionCooldown > 0) collisionCooldown = Math.max(0, collisionCooldown - dt);
        robot.update(dt, { width: engine.width, height: engine.height }, keys);
        if (robot.level >= 2) {
          updateObstacles(dt, engine.width, engine.height, engine.elapsedTime);
          checkObstacleCollisions();

          if (!roundLocked && levelCompleteModal.classList.contains("hidden")) {
            questionTimeLeft = Math.max(0, questionTimeLeft - dt);
            timeDisplay.textContent = `${questionTimeLeft.toFixed(1)}s`;
            timeDisplay.classList.toggle("timer-warn", questionTimeLeft <= 6 && questionTimeLeft > 3);
            timeDisplay.classList.toggle("timer-danger", questionTimeLeft <= 3);

            if (questionTimeLeft <= 0) {
              roundLocked = true;
              sound.playWrong();
              feedbackText.className = "feedback-text wrong";
              robot.reactIncorrect();
              Array.from(cardsGrid.children).forEach((btn) => {
                btn.disabled = true;
              });
              if (!loseLife("Time's up!")) {
                nextRoundTimer = setTimeout(loadQuestion, 1200);
              }
            }
          }
        } else {
          timeDisplay.textContent = `${engine.elapsedTime.toFixed(1)}s`;
        }
      }
    },
    onRender(ctx, width, height) {
      drawLabBackdrop(ctx, width, height, engine.elapsedTime);
      if (mode === "playing") {
        if (robot.level >= 2) {
          drawObstacles(ctx);
        }
        drawRobot(ctx, robot);
      }
    },
    onStats: updateHUD,
  });

  function handleResize() {
    engine.width = window.innerWidth;
    engine.height = window.innerHeight;
    engine.setupCanvas();
    drones[1].y = Math.max(200, engine.height - 130);
    if (!engine.running) {
      drawLabBackdrop(engine.ctx, engine.width, engine.height, engine.elapsedTime);
      if (mode === "playing") drawRobot(engine.ctx, robot);
    }
  }

  window.addEventListener("resize", handleResize);

  function triggerVictory() {
    roundLocked = true;
    sound.playVictory();
    victorySummary.textContent = `You trained your AI robot to Autonomous Mastery (Level ${robot.level}, ${robot.learningAbility}% Learning) with ${correctCount} correct answers and a final score of ${score}!`;
    victoryModal.classList.remove("hidden");
  }

  function triggerGameOver() {
    roundLocked = true;
    sound.playGameOver();
    gameOverSummary.textContent = `Your robot ran out of shields at Level ${robot.level} (${robot.stageName}). Final Score: ${score} (${correctCount} correct).`;
    gameOverModal.classList.remove("hidden");
  }

  function loseLife(reasonText) {
    lives = Math.max(0, lives - 1);
    livesDisplay.textContent = lives;
    if (lives <= 0) {
      triggerGameOver();
      return true;
    }
    feedbackText.textContent = `${reasonText} (${lives} shield${lives === 1 ? "" : "s"} left)`;
    return false;
  }

  function loadQuestion() {
    if (nextRoundTimer) {
      clearTimeout(nextRoundTimer);
      nextRoundTimer = null;
    }
    roundLocked = false;
    questionNumber += 1;
    questionNumDisplay.textContent = questionNumber;
    feedbackText.textContent = "";
    feedbackText.className = "feedback-text";

    // Level 2+ uses a tighter countdown timer per question
    if (robot.level >= 2) {
      questionTimeLeft = Math.max(10, 17 - robot.level * 2);
      timeDisplay.textContent = `${questionTimeLeft.toFixed(1)}s`;
    } else {
      questionTimeLeft = 0;
      timeDisplay.classList.remove("timer-warn", "timer-danger");
    }

    const q = AIQuestionBank.getRandomByLevel(robot.level, currentConcept ? currentConcept.id : null);
    currentConcept = q;
    questionLabel.textContent =
      robot.level === 1
        ? "LEVEL 1 · BEGINNER TRAINING LAB"
        : `LEVEL ${robot.level} · ADVANCED AI LAB`;

    // Shuffle options while tracking the correct answer
    const indexedOptions = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    indexedOptions.sort(() => Math.random() - 0.5);

    questionText.textContent = `[${q.category}] ${q.question}`;
    cardsGrid.innerHTML = "";

    indexedOptions.forEach((opt, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "concept-card";
      card.innerHTML = `
        <div class="card-meta">
          <span>Option ${String.fromCharCode(65 + i)}</span>
          <span class="card-difficulty">${q.category}</span>
        </div>
        <div class="card-title">${opt.text}</div>
      `;

      card.addEventListener("click", () => {
        if (roundLocked || mode !== "playing") return;

        if (opt.isCorrect) {
          roundLocked = true;
          card.classList.add("correct");
          correctCount += 1;
          const leveledUp = robot.gainTrainingXP(10);
          const pointsEarned = leveledUp ? 35 : 10;
          score += pointsEarned;
          scoreDisplay.textContent = score;
          correctDisplay.textContent = correctCount;
          updateTrainingHUD();

          if (leveledUp) {
            sound.playLevelUp();
          } else {
            sound.playCorrect();
          }

          feedbackText.textContent = leveledUp
            ? `STAGE UNLOCKED! ${robot.stageName} (Level ${robot.level} · +${pointsEarned} pts). ${q.explanation}`
            : `Correct! +10 pts & +10 Training XP. ${q.explanation}`;
          feedbackText.className = "feedback-text correct";

          Array.from(cardsGrid.children).forEach((btn) => {
            btn.disabled = true;
          });

          nextRoundTimer = setTimeout(() => {
            if (robot.level >= 4) {
              triggerVictory();
            } else if (robot.level >= 2 && !level1Completed) {
              level1Completed = true;
              completeSummary.textContent = `You answered ${correctCount} questions correctly (Score: ${score}) and trained your robot to Level ${robot.level} (${robot.learningAbility}% Learning Ability)!`;
              levelCompleteModal.classList.remove("hidden");
            } else {
              loadQuestion();
            }
          }, 1700);
        } else {
          card.classList.add("wrong");
          card.disabled = true;
          sound.playWrong();
          robot.reactIncorrect();
          feedbackText.className = "feedback-text wrong";
          if (robot.level >= 2) {
            questionTimeLeft = Math.max(0, questionTimeLeft - 2);
            loseLife("Not quite! -2s penalty");
          } else {
            feedbackText.textContent = "Not quite! Try another option.";
          }
        }
      });

      cardsGrid.appendChild(card);
    });
  }

  function showMenu() {
    mode = "menu";
    sound.playClick();
    sound.stopMusic();
    if (nextRoundTimer) {
      clearTimeout(nextRoundTimer);
      nextRoundTimer = null;
    }
    mainMenu.classList.remove("hidden");
    instructionsModal.classList.add("hidden");
    levelCompleteModal.classList.add("hidden");
    victoryModal.classList.add("hidden");
    gameOverModal.classList.add("hidden");
    hudBar.classList.add("hidden");
    challengePanel.classList.add("hidden");
    controlsBar.classList.add("hidden");
    if (!engine.running) engine.start();
  }

  function startGame() {
    mode = "playing";
    sound.playClick();
    sound.startMusic();
    score = 0;
    correctCount = 0;
    lives = 3;
    questionNumber = 0;
    level1Completed = false;
    scoreDisplay.textContent = score;
    correctDisplay.textContent = correctCount;
    livesDisplay.textContent = lives;
    questionNumDisplay.textContent = 1;
    robot = new TrainingRobot(engine.width / 2, engine.height * 0.65);
    robot.setExpression("happy", 1.2);
    obstacles = createObstacles(engine.width, engine.height);
    collisionCooldown = 0;
    updateTrainingHUD();
    engine.reset();
    mainMenu.classList.add("hidden");
    instructionsModal.classList.add("hidden");
    levelCompleteModal.classList.add("hidden");
    victoryModal.classList.add("hidden");
    gameOverModal.classList.add("hidden");
    hudBar.classList.remove("hidden");
    challengePanel.classList.remove("hidden");
    controlsBar.classList.remove("hidden");
    loadQuestion();
    if (!engine.running) engine.start();
    updateHUD({ fps: engine.fps, elapsedTime: engine.elapsedTime, running: engine.running });
  }

  playBtn.addEventListener("click", startGame);
  instructionsBtn.addEventListener("click", () => {
    mainMenu.classList.add("hidden");
    instructionsModal.classList.remove("hidden");
  });
  closeInstructionsBtn.addEventListener("click", () => {
    instructionsModal.classList.add("hidden");
    mainMenu.classList.remove("hidden");
  });

  continueLevel2Btn.addEventListener("click", () => {
    levelCompleteModal.classList.add("hidden");
    loadQuestion();
  });

  completeMenuBtn.addEventListener("click", showMenu);

  toggleRunBtn.addEventListener("click", () => {
    if (mode !== "playing") return;
    const isRunning = engine.toggle();
    updateHUD({ fps: engine.fps, elapsedTime: engine.elapsedTime, running: isRunning });
  });

  victoryRestartBtn.addEventListener("click", startGame);
  victoryMenuBtn.addEventListener("click", showMenu);
  gameOverRestartBtn.addEventListener("click", startGame);
  gameOverMenuBtn.addEventListener("click", showMenu);

  soundToggleBtn.addEventListener("click", () => {
    const isMuted = sound.toggleMute();
    soundToggleBtn.textContent = isMuted ? "Sound: Off" : "Sound: On";
    if (!isMuted) sound.playClick();
  });

  resetBtn.addEventListener("click", startGame);

  toggleGridBtn.addEventListener("click", () => {
    showGrid = !showGrid;
    toggleGridBtn.textContent = showGrid ? "Hide Grid" : "Show Grid";
    if (!engine.running) {
      drawLabBackdrop(engine.ctx, engine.width, engine.height, engine.elapsedTime);
      if (mode === "playing") drawRobot(engine.ctx, robot);
    }
  });

  nextQuestionBtn.addEventListener("click", () => {
    if (mode === "playing") loadQuestion();
  });

  menuBtn.addEventListener("click", showMenu);

  window.addEventListener("keydown", (e) => {
    keys[e.code] = true;
    if (e.code === "Space" && mode === "playing") {
      e.preventDefault();
      const isRunning = engine.toggle();
      updateHUD({ fps: engine.fps, elapsedTime: engine.elapsedTime, running: isRunning });
    }
  });

  window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
  });

  canvas.addEventListener("click", (e) => {
    if (mode !== "playing") return;
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    if (robot.isPointInside(cx, cy)) {
      robot.reactPat();
    } else {
      robot.setTarget(cx, cy);
    }
  });

  engine.start();
})();
