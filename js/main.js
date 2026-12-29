/**
 * AI Robot Lab - Main Entry Point
 * Initializes the GameEngine, lab grid, sample robot entity, and UI controls.
 */
(function () {
  const canvas = document.getElementById("labCanvas");
  const fpsDisplay = document.getElementById("fpsDisplay");
  const timeDisplay = document.getElementById("timeDisplay");
  const stateDisplay = document.getElementById("stateDisplay");
  const statusDot = document.getElementById("statusDot");
  const toggleRunBtn = document.getElementById("toggleRunBtn");
  const resetBtn = document.getElementById("resetBtn");
  const toggleGridBtn = document.getElementById("toggleGridBtn");

  let showGrid = true;

  // Simple starter robot to verify the simulation loop
  const createRobot = () => ({
    x: 480,
    y: 270,
    radius: 22,
    speedX: 120,
    speedY: 85,
    angle: 0,
  });

  let robot = createRobot();

  function drawGrid(ctx, width, height, step = 40) {
    ctx.save();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.1)";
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

  function drawRobot(ctx, r) {
    ctx.save();
    ctx.translate(r.x, r.y);
    ctx.rotate(r.angle);

    // Body
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, r.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Direction visor / sensor
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(r.radius * 0.52, 0, 5, 0, Math.PI * 2);
    ctx.fill();

    // Antenna glow
    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(-6, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function updateHUD({ fps, elapsedTime, running }) {
    fpsDisplay.textContent = fps;
    timeDisplay.textContent = `${elapsedTime.toFixed(1)}s`;
    stateDisplay.textContent = running ? "Running" : "Paused";
    toggleRunBtn.textContent = running ? "Pause" : "Resume";
    statusDot.classList.toggle("paused", !running);
  }

  const engine = new GameEngine(canvas, {
    width: 960,
    height: 540,
    onUpdate(dt) {
      robot.x += robot.speedX * dt;
      robot.y += robot.speedY * dt;

      // Bounce off lab walls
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
      if (showGrid) {
        drawGrid(ctx, width, height);
      }
      drawRobot(ctx, robot);
    },
    onStats: updateHUD,
  });

  // UI Event Listeners
  toggleRunBtn.addEventListener("click", () => {
    const isRunning = engine.toggle();
    updateHUD({
      fps: engine.fps,
      elapsedTime: engine.elapsedTime,
      running: isRunning,
    });
  });

  resetBtn.addEventListener("click", () => {
    robot = createRobot();
    engine.reset();
    if (!engine.running) {
      engine.clear();
      if (showGrid) drawGrid(engine.ctx, engine.width, engine.height);
      drawRobot(engine.ctx, robot);
    }
  });

  toggleGridBtn.addEventListener("click", () => {
    showGrid = !showGrid;
    toggleGridBtn.textContent = showGrid ? "Hide Grid" : "Show Grid";
    if (!engine.running) {
      engine.clear();
      if (showGrid) drawGrid(engine.ctx, engine.width, engine.height);
      drawRobot(engine.ctx, robot);
    }
  });

  // Initialize and start the engine
  engine.start();
})();
