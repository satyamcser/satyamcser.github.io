// Slowly drifting contour lines behind the text below the hero, like a terrain or cost map.
// Drawn with marching squares on a smooth noise field; faint, paused when the tab is hidden.
(function () {
  const canvas = document.getElementById("contour-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Small value-noise in 3D (x, y, time).
  const perm = new Uint8Array(512);
  const base = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i -= 1) {
    const j = Math.floor(((Math.sin(i * 91.7) + 1) / 2) * (i + 1)) % (i + 1);
    [base[i], base[j]] = [base[j], base[i]];
  }
  for (let i = 0; i < 512; i += 1) perm[i] = base[i & 255];
  const fade = (t) => t * t * (3 - 2 * t);
  const hash = (x, y, z) => perm[(perm[(perm[x & 255] + y) & 255] + z) & 255] / 255;
  function noise(x, y, z) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = fade(x - xi), yf = fade(y - yi), zf = fade(z - zi);
    const l = (a, b, t) => a + (b - a) * t;
    const c = (dz) => l(
      l(hash(xi, yi, zi + dz), hash(xi + 1, yi, zi + dz), xf),
      l(hash(xi, yi + 1, zi + dz), hash(xi + 1, yi + 1, zi + dz), xf), yf);
    return l(c(0), c(1), zf);
  }
  const field = (x, y, t) => 0.65 * noise(x, y, t) + 0.35 * noise(x * 2.1 + 7, y * 2.1 + 3, t * 1.3);

  let w = 0, h = 0, cell = 26, cols = 0, rows = 0, vals = new Float32Array(0);
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = w < 700 ? 30 : 26;
    cols = Math.ceil(w / cell) + 1;
    rows = Math.ceil(h / cell) + 1;
    vals = new Float32Array(cols * rows);
  }

  const LEVELS = [0.3, 0.38, 0.46, 0.54, 0.62, 0.7];
  function draw(time) {
    const t = time * 0.035;
    const drift = window.scrollY * 0.0009;
    const scale = 1 / 260;
    for (let j = 0; j < rows; j += 1) {
      for (let i = 0; i < cols; i += 1) {
        vals[j * cols + i] = field(i * cell * scale, j * cell * scale + drift, t);
      }
    }
    ctx.clearRect(0, 0, w, h);
    LEVELS.forEach((lv, k) => {
      ctx.beginPath();
      for (let j = 0; j < rows - 1; j += 1) {
        for (let i = 0; i < cols - 1; i += 1) {
          const a = vals[j * cols + i], b = vals[j * cols + i + 1];
          const c = vals[(j + 1) * cols + i + 1], d = vals[(j + 1) * cols + i];
          const idx = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (d > lv ? 1 : 0);
          if (idx === 0 || idx === 15) continue;
          const x = i * cell, y = j * cell;
          const top = [x + cell * (lv - a) / (b - a), y];
          const right = [x + cell, y + cell * (lv - b) / (c - b)];
          const bottom = [x + cell * (lv - d) / (c - d), y + cell];
          const left = [x, y + cell * (lv - a) / (d - a)];
          const seg = (p, q) => { ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); };
          switch (idx) {
            case 1: case 14: seg(left, bottom); break;
            case 2: case 13: seg(bottom, right); break;
            case 3: case 12: seg(left, right); break;
            case 4: case 11: seg(top, right); break;
            case 5: seg(left, top); seg(bottom, right); break;
            case 6: case 9: seg(top, bottom); break;
            case 7: case 8: seg(left, top); break;
            case 10: seg(left, bottom); seg(top, right); break;
          }
        }
      }
      ctx.strokeStyle = k % 2 ? "rgba(15, 118, 110, 0.15)" : "rgba(15, 118, 110, 0.26)";
      ctx.lineWidth = k % 2 ? 0.8 : 1.1;
      ctx.stroke();
    });
  }

  function visibility() {
    const v = Math.max(0, Math.min(1, (window.scrollY - h * 0.45) / (h * 0.5)));
    canvas.style.opacity = String(v);
    return v;
  }

  resize();
  window.addEventListener("resize", () => { resize(); draw(performance.now() / 1000); });
  window.addEventListener("scroll", visibility, { passive: true });
  visibility();

  if (reduce) {
    draw(0);
    return;
  }
  let last = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    if (document.hidden || now - last < 40 || visibility() === 0) return;
    last = now;
    draw(now / 1000);
  }
  requestAnimationFrame(loop);
})();
