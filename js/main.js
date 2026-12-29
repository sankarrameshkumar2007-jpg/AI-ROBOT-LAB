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

  const hudBar = document.getElementById("hudBar");
  const controlsBar = document.getElementById("controlsBar");
  const toggleRunBtn = document.getElementById("toggleRunBtn");
  const resetBtn = document.getElementById("resetBtn");
  const toggleGridBtn = document.getElementById("toggleGridBtn");
  const menuBtn = document.getElementById("menuBtn");

  let mode = "menu"; // "menu" | "playing"
  let showGrid = true;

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

  // Starter autonomous 2D robot
  const createRobot = () => ({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    radius: 24,
    speedX: 145,
    speedY: 100,
    angle: 0,
  });

  let robot = createRobot();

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

  function drawLabBackdrop(ctx, width, height, time) {
    const bg = ctx.createRadialGradient(width / 2, height / 2, 60, width / 2, height / 2, Math.max(width, height) * 0.65);
    bg.addColorStop(0, "#0f2044");
    bg.addColorStop(1, "#050916");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    if (showGrid || mode === "menu") {
      drawGrid(ctx, width, height, 48, mode === "menu" ? 0.085 : 0.11);
    }

    // Horizontal scanner sweep
    const scanY = (time * 95) % height;
    const scanGrad = ctx.createLinearGradient(0, scanY - 46, 0, scanY + 4);
    scanGrad.addColorStop(0, "rgba(34, 211, 238, 0)");
    scanGrad.addColorStop(1, "rgba(34, 211, 238, 0.18)");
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
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 145) * 0.2})`;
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

    if (mode === "menu") {
      drawRoboticArm(ctx, Math.max(90, width * 0.12), height, time, 1);
      drawRoboticArm(ctx, Math.min(width - 90, width * 0.88), height, time + 1.4, -1);
      drones.forEach((d) => drawDrone(ctx, d, time));
    }
  }

  function drawRobot(ctx, r) {
    ctx.save();
    ctx.translate(r.x, r.y);
    ctx.rotate(r.angle);

    ctx.shadowColor = "rgba(34, 211, 238, 0.5)";
    ctx.shadowBlur = 16;

    ctx.fillStyle = "#162647";
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, r.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;

    ctx.fillStyle = "#22d3ee";
    ctx.beginPath();
    ctx.arc(r.radius * 0.52, 0, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(-6, 0, 3.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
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
        robot.x += robot.speedX * dt;
        robot.y += robot.speedY * dt;

        if (robot.x - robot.radius < 0) {
          robot.x = robot.radius;
          robot.speedX = Math.abs(robot.speedX);
        } else if (robot.x + robot.radius > engine.width) {
          robot.x = engine.width - robot.radius;
          robot.speedX = -Math.abs(robot.speedX);
        }

        if (robot.y - robot.radius < 0) {
          robot.y = robot.radius;
          robot.speedY = Math.abs(robot.speedY);
        } else if (robot.y + robot.radius > engine.height) {
          robot.y = engine.height - robot.radius;
          robot.speedY = -Math.abs(robot.speedY);
        }

        robot.angle = Math.atan2(robot.speedY, robot.speedX);
        timeDisplay.textContent = `${engine.elapsedTime.toFixed(1)}s`;
      }
    },
    onRender(ctx, width, height) {
      drawLabBackdrop(ctx, width, height, engine.elapsedTime);
      if (mode === "playing") {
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

  function showMenu() {
    mode = "menu";
    mainMenu.classList.remove("hidden");
    instructionsModal.classList.add("hidden");
    hudBar.classList.add("hidden");
    controlsBar.classList.add("hidden");
    if (!engine.running) engine.start();
  }

  function startGame() {
    mode = "playing";
    robot = createRobot();
    engine.reset();
    mainMenu.classList.add("hidden");
    instructionsModal.classList.add("hidden");
    hudBar.classList.remove("hidden");
    controlsBar.classList.remove("hidden");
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

  toggleRunBtn.addEventListener("click", () => {
    if (mode !== "playing") return;
    const isRunning = engine.toggle();
    updateHUD({ fps: engine.fps, elapsedTime: engine.elapsedTime, running: isRunning });
  });

  resetBtn.addEventListener("click", () => {
    if (mode !== "playing") return;
    robot = createRobot();
    engine.reset();
    if (!engine.running) {
      drawLabBackdrop(engine.ctx, engine.width, engine.height, engine.elapsedTime);
      drawRobot(engine.ctx, robot);
    }
  });

  toggleGridBtn.addEventListener("click", () => {
    showGrid = !showGrid;
    toggleGridBtn.textContent = showGrid ? "Hide Grid" : "Show Grid";
    if (!engine.running) {
      drawLabBackdrop(engine.ctx, engine.width, engine.height, engine.elapsedTime);
      if (mode === "playing") drawRobot(engine.ctx, robot);
    }
  });

  menuBtn.addEventListener("click", showMenu);

  window.addEventListener("keydown", (e) => {
    if (e.code === "Space" && mode === "playing") {
      e.preventDefault();
      const isRunning = engine.toggle();
      updateHUD({ fps: engine.fps, elapsedTime: engine.elapsedTime, running: isRunning });
    }
  });

  engine.start();
})();
