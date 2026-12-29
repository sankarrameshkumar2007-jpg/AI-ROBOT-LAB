/**
 * AI Robot Lab - Main Entry Point
 * Handles the futuristic 2D animated robotics main menu and active simulation.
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

  const controlsBar = document.getElementById("controlsBar");
  const toggleRunBtn = document.getElementById("toggleRunBtn");
  const resetBtn = document.getElementById("resetBtn");
  const toggleGridBtn = document.getElementById("toggleGridBtn");
  const menuBtn = document.getElementById("menuBtn");

  // App modes: "menu" | "playing"
  let mode = "menu";
  let showGrid = true;

  // Floating circuit nodes for the animated 2D robotics background
  const nodes = Array.from({ length: 28 }, () => ({
    x: Math.random() * 960,
    y: Math.random() * 540,
    vx: (Math.random() - 0.5) * 34,
    vy: (Math.random() - 0.5) * 34,
    size: 1.8 + Math.random() * 2.2,
  }));

  // Background patrolling 2D mini-drones
  const drones = [
    { x: 140, y: 120, speed: 52, dir: 1, phase: 0 },
    { x: 820, y: 420, speed: 44, dir: -1, phase: 1.8 },
  ];

  // Player / lab starter robot
  const createRobot = () => ({
    x: 480,
    y: 270,
    radius: 22,
    speedX: 125,
    speedY: 85,
    angle: 0,
  });

  let robot = createRobot();

  function drawGrid(ctx, width, height, step = 40, alpha = 0.1) {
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
    const a1 = -Math.PI / 2 + Math.sin(time * 0.8) * 0.25 * flip;
    const a2 = a1 + Math.sin(time * 1.15 + 1) * 0.45 * flip;
    const len1 = 105;
    const len2 = 85;

    const j1x = baseX + Math.cos(a1) * len1;
    const j1y = baseY + Math.sin(a1) * len1;
    const j2x = j1x + Math.cos(a2) * len2;
    const j2y = j1y + Math.sin(a2) * len2;

    ctx.save();
    ctx.strokeStyle = "rgba(34, 211, 238, 0.35)";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";

    // Lower arm
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.lineTo(j1x, j1y);
    ctx.stroke();

    // Upper arm
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(j1x, j1y);
    ctx.lineTo(j2x, j2y);
    ctx.stroke();

    // Joints
    [
      [baseX, baseY, 14],
      [j1x, j1y, 9],
      [j2x, j2y, 6],
    ].forEach(([jx, jy, r]) => {
      ctx.fillStyle = "#0b1730";
      ctx.strokeStyle = "rgba(34, 211, 238, 0.7)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(jx, jy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Glow at gripper tip
    ctx.fillStyle = "rgba(34, 211, 238, 0.8)";
    ctx.beginPath();
    ctx.arc(j2x, j2y, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawDrone(ctx, drone, time) {
    const hoverY = drone.y + Math.sin(time * 3 + drone.phase) * 8;
    ctx.save();
    ctx.translate(drone.x, hoverY);

    // Scanner cone
    ctx.fillStyle = "rgba(34, 211, 238, 0.08)";
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.lineTo(-26, 60);
    ctx.lineTo(26, 60);
    ctx.closePath();
    ctx.fill();

    // Drone body
    ctx.fillStyle = "#10203e";
    ctx.strokeStyle = "rgba(34, 211, 238, 0.85)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-22, -8, 44, 16, 8);
    ctx.fill();
    ctx.stroke();

    // Eye sensor
    ctx.fillStyle = "#22d3ee";
    ctx.beginPath();
    ctx.arc(drone.dir * 8, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawMenuBackground(ctx, width, height, time) {
    // Deep lab backdrop
    const bg = ctx.createRadialGradient(width / 2, height / 2, 40, width / 2, height / 2, width * 0.65);
    bg.addColorStop(0, "#0e1d3d");
    bg.addColorStop(1, "#050916");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    drawGrid(ctx, width, height, 48, 0.09);

    // Horizontal scanner sweep line
    const scanY = (time * 90) % height;
    const scanGrad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 4);
    scanGrad.addColorStop(0, "rgba(34, 211, 238, 0)");
    scanGrad.addColorStop(1, "rgba(34, 211, 238, 0.22)");
    ctx.fillStyle = scanGrad;
    ctx.fillRect(0, scanY - 40, width, 44);

    // Circuit network nodes & links
    ctx.save();
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 130) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(56, 189, 248, 0.7)";
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Articulated 2D robotic arms framing the lab
    drawRoboticArm(ctx, 110, height, time, 1);
    drawRoboticArm(ctx, width - 110, height, time + 1.2, -1);

    // Patrolling 2D drones
    drones.forEach((d) => drawDrone(ctx, d, time));
  }

  function drawRobot(ctx, r) {
    ctx.save();
    ctx.translate(r.x, r.y);
    ctx.rotate(r.angle);

    // Soft glow
    ctx.shadowColor = "rgba(34, 211, 238, 0.45)";
    ctx.shadowBlur = 14;

    // Body
    ctx.fillStyle = "#162647";
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, r.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;

    // Direction visor
    ctx.fillStyle = "#22d3ee";
    ctx.beginPath();
    ctx.arc(r.radius * 0.52, 0, 5, 0, Math.PI * 2);
    ctx.fill();

    // Status LED
    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(-6, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function updateHUD({ fps, elapsedTime, running }) {
    fpsDisplay.textContent = fps;
    timeDisplay.textContent = `${elapsedTime.toFixed(1)}s`;

    statusDot.classList.remove("running", "paused");
    if (mode === "menu") {
      stateDisplay.textContent = "Menu";
    } else if (running) {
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
      if (d.x < 60) {
        d.x = 60;
        d.dir = 1;
      } else if (d.x > width - 60) {
        d.x = width - 60;
        d.dir = -1;
      }
    });
  }

  const engine = new GameEngine(canvas, {
    width: 960,
    height: 540,
    onUpdate(dt) {
      if (mode === "menu") {
        updateBackground(dt, engine.width, engine.height);
        return;
      }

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
    },
    onRender(ctx, width, height) {
      if (mode === "menu") {
        drawMenuBackground(ctx, width, height, engine.elapsedTime);
        return;
      }

      if (showGrid) {
        drawGrid(ctx, width, height, 40, 0.12);
      }
      drawRobot(ctx, robot);
    },
    onStats: updateHUD,
  });

  function showMenu() {
    mode = "menu";
    mainMenu.classList.remove("hidden");
    instructionsModal.classList.add("hidden");
    controlsBar.classList.add("disabled");
    if (!engine.running) engine.start();
    updateHUD({ fps: engine.fps, elapsedTime: engine.elapsedTime, running: engine.running });
  }

  function startGame() {
    mode = "playing";
    robot = createRobot();
    engine.reset();
    mainMenu.classList.add("hidden");
    instructionsModal.classList.add("hidden");
    controlsBar.classList.remove("disabled");
    if (!engine.running) engine.start();
    updateHUD({ fps: engine.fps, elapsedTime: engine.elapsedTime, running: engine.running });
  }

  // Menu buttons
  playBtn.addEventListener("click", startGame);
  instructionsBtn.addEventListener("click", () => {
    mainMenu.classList.add("hidden");
    instructionsModal.classList.remove("hidden");
  });
  closeInstructionsBtn.addEventListener("click", () => {
    instructionsModal.classList.add("hidden");
    mainMenu.classList.remove("hidden");
  });

  // In-game controls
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
      engine.clear();
      if (showGrid) drawGrid(engine.ctx, engine.width, engine.height, 40, 0.12);
      drawRobot(engine.ctx, robot);
    }
  });

  toggleGridBtn.addEventListener("click", () => {
    showGrid = !showGrid;
    toggleGridBtn.textContent = showGrid ? "Hide Grid" : "Show Grid";
    if (mode === "playing" && !engine.running) {
      engine.clear();
      if (showGrid) drawGrid(engine.ctx, engine.width, engine.height, 40, 0.12);
      drawRobot(engine.ctx, robot);
    }
  });

  menuBtn.addEventListener("click", showMenu);

  // Spacebar shortcut to pause/resume during gameplay
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space" && mode === "playing") {
      e.preventDefault();
      const isRunning = engine.toggle();
      updateHUD({ fps: engine.fps, elapsedTime: engine.elapsedTime, running: isRunning });
    }
  });

  // Start in Main Menu mode
  controlsBar.classList.add("disabled");
  engine.start();
})();
