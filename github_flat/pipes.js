/*
 * pipes.js devre dışı bırakıldı. İstendiğinde yeniden etkinleştirilebilir.
 */
(function () {
  "use strict";
  window.PipesEngine = {
    isRunning() { return false; },
    cyclePalette() { return "blue"; },
    reset() {},
    getProtectedArea() { return { left: 0, top: 0, right: 0, bottom: 0 }; }
  };
})();
(function () {
  "use strict";

  const canvas = document.getElementById("pipes-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const PHOTO = {
    width: 1672,
    height: 940,
    // Kadın + mavi odak çerçevesi + güvenlik payı (kaynak görsel koordinatları).
    protected: { left: 900, top: 112, right: 1255, bottom: 725 }
  };

  const PALETTES = {
    blue: ["#5b8cff", "#7aa2ff"],
    violet: ["#9a86ff", "#7c5cff"],
    ice: ["#9abaff", "#719aff"]
  };
  const PALETTE_ORDER = ["blue", "violet", "ice"];

  // 0=right, 1=down, 2=left, 3=up
  const DX = [1, 0, -1, 0];
  const DY = [0, 1, 0, -1];
  const GLYPHS = {
    "0-0": "━", "2-2": "━", "1-1": "┃", "3-3": "┃",
    "0-1": "┓", "3-2": "┓", "0-3": "┛", "1-2": "┛",
    "2-1": "┏", "3-0": "┏", "2-3": "┗", "1-0": "┗"
  };

  const CELL_W = 16;
  const CELL_H = 22;
  const TURN_PROB = 0.19;
  const TICK_MS = 72;
  const MAX_STEPS = 1800;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let dpr = 1;
  let pipes = [];
  let totalSteps = 0;
  let paletteName = "blue";
  let running = !reducedMotion;
  let lastTick = 0;
  let protectedRect = { left: 0, top: 0, right: 0, bottom: 0 };

  function pickColor() {
    const list = PALETTES[paletteName] || PALETTES.blue;
    return list[Math.floor(Math.random() * list.length)];
  }

  function updateProtectedRect() {
    const scale = Math.max(width / PHOTO.width, height / PHOTO.height);
    const positionX = width <= 760 ? 0.60 : 0.50;
    const positionY = 0.50;
    const renderedWidth = PHOTO.width * scale;
    const renderedHeight = PHOTO.height * scale;
    const offsetX = (width - renderedWidth) * positionX;
    const offsetY = (height - renderedHeight) * positionY;
    const safety = Math.max(22, Math.min(42, CELL_W * 2));

    protectedRect = {
      left: PHOTO.protected.left * scale + offsetX - safety,
      top: PHOTO.protected.top * scale + offsetY - safety,
      right: PHOTO.protected.right * scale + offsetX + safety,
      bottom: PHOTO.protected.bottom * scale + offsetY + safety
    };
  }

  function isCellSafe(x, y) {
    if (x < 0 || y < 0 || x >= cols || y >= rows) return false;

    const left = x * CELL_W;
    const top = y * CELL_H;
    const right = left + CELL_W;
    const bottom = top + CELL_H;
    const overlapsSubject = right > protectedRect.left &&
      left < protectedRect.right &&
      bottom > protectedRect.top &&
      top < protectedRect.bottom;

    return !overlapsSubject;
  }

  function randomSafeCell() {
    // Random denemeler hızlıdır; çok dar ekranlarda tarama yedeği de bulunur.
    for (let i = 0; i < 700; i++) {
      const x = Math.floor(Math.random() * cols);
      const y = Math.floor(Math.random() * rows);
      if (isCellSafe(x, y)) return { x, y };
    }

    const safeCells = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (isCellSafe(x, y)) safeCells.push({ x, y });
      }
    }
    if (!safeCells.length) return null;
    return safeCells[Math.floor(Math.random() * safeCells.length)];
  }

  function createPipe() {
    const cell = randomSafeCell();
    if (!cell) return null;
    return {
      x: cell.x,
      y: cell.y,
      dir: Math.floor(Math.random() * 4),
      color: pickColor(),
      life: 55 + Math.floor(Math.random() * 105)
    };
  }

  function pipeCount() {
    // Mobil ekranda daha az çizgi: fotoğrafın öznesine nefes alanı bırakır.
    return Math.max(2, Math.min(10, Math.floor(width / 190)));
  }

  function clearScreen() {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    totalSteps = 0;
  }

  function drawCell(x, y, glyph, color) {
    // Son güvenlik kontrolü: hiçbir koşulda koruma alanına çizim yapılmaz.
    if (!isCellSafe(x, y)) return;
    const px = x * CELL_W;
    const py = y * CELL_H;
    ctx.clearRect(px, py, CELL_W, CELL_H);
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = color;
    ctx.fillText(glyph, px + CELL_W / 2, py + CELL_H / 2 + 1);
    ctx.globalAlpha = 1;
  }

  function chooseNextDirection(pipe) {
    const straight = pipe.dir;
    const turnLeft = (pipe.dir + 3) % 4;
    const turnRight = (pipe.dir + 1) % 4;
    const reverse = (pipe.dir + 2) % 4;
    const preferred = Math.random() < TURN_PROB
      ? (Math.random() < 0.5 ? turnLeft : turnRight)
      : straight;

    const order = [preferred, straight, turnLeft, turnRight, reverse];
    const seen = new Set();
    const available = [];

    for (const dir of order) {
      if (seen.has(dir)) continue;
      seen.add(dir);
      const nx = pipe.x + DX[dir];
      const ny = pipe.y + DY[dir];
      if (isCellSafe(nx, ny)) available.push(dir);
    }

    if (!available.length) return null;
    if (available.includes(preferred)) return preferred;
    return available[Math.floor(Math.random() * available.length)];
  }

  function stepPipes(allowFade = true) {
    if (allowFade && totalSteps % 7 === 0) {
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.055)";
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    for (let i = 0; i < pipes.length; i++) {
      let pipe = pipes[i];
      if (!pipe || !isCellSafe(pipe.x, pipe.y)) {
        pipes[i] = createPipe();
        continue;
      }

      const nextDir = chooseNextDirection(pipe);
      if (nextDir === null) {
        pipes[i] = createPipe();
        continue;
      }

      const glyph = GLYPHS[`${pipe.dir}-${nextDir}`] || (nextDir % 2 ? "┃" : "━");
      drawCell(pipe.x, pipe.y, glyph, pipe.color);
      totalSteps++;

      const nextX = pipe.x + DX[nextDir];
      const nextY = pipe.y + DY[nextDir];
      pipe.x = nextX;
      pipe.y = nextY;
      pipe.dir = nextDir;
      pipe.life--;

      if (!isCellSafe(pipe.x, pipe.y) || pipe.life <= 0) {
        pipes[i] = createPipe();
      }
    }

    if (totalSteps > MAX_STEPS) {
      // Ekranı komple silip sıfırdan başlatmak yerine, yumuşak bir fade-out ile boru havuzunu tazeliyoruz (ani durup silinme yok)
      pipes = pipes.map(pipe => createPipe()).filter(Boolean);
      totalSteps = 0;
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.max(12, Math.floor(width / CELL_W));
    rows = Math.max(12, Math.floor(height / CELL_H));
    ctx.font = `500 ${CELL_H}px "JetBrains Mono", "IBM Plex Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    updateProtectedRect();
    clearScreen();
    pipes = Array.from({ length: pipeCount() }, createPipe).filter(Boolean);
    for (let i = 0; i < 36; i++) stepPipes(false);
  }

  function loop(now) {
    if (running && now - lastTick >= TICK_MS) {
      lastTick = now;
      stepPipes(true);
    }
    requestAnimationFrame(loop);
  }

  window.PipesEngine = {
    isRunning() {
      return running;
    },
    cyclePalette() {
      const next = (PALETTE_ORDER.indexOf(paletteName) + 1) % PALETTE_ORDER.length;
      paletteName = PALETTE_ORDER[next];
      pipes.forEach(pipe => { if (pipe) pipe.color = pickColor(); });
      return paletteName;
    },
    reset() {
      pipes = Array.from({ length: pipeCount() }, createPipe).filter(Boolean);
    },
    getProtectedArea() {
      return { ...protectedRect };
    }
  };

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 140);
  });

  resize();
  requestAnimationFrame(loop);
})();
