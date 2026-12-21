// Background below the hero: a bird's-eye view of a road network, like a planner's BEV.
// Vehicles drive along the lanes; the "ego" vehicles (teal) show a fan of candidate
// trajectories each frame and follow the one the planner selects, including lane changes.
(function () {
  const canvas = document.getElementById("bev-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const TEAL = "15, 118, 110";
  const INK = "24, 33, 43";
  let w = 0, h = 0, R = 420, LANE = 13;
  let cars = [];

  // Seeded random so the layout is stable between visits.
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = w < 700 ? 300 : 420;
    seed = 7;
    cars = [];
    const n = w < 700 ? 14 : 30;
    for (let i = 0; i < n; i += 1) {
      const horizontal = rand() < 0.55;
      const dir = rand() < 0.5 ? 1 : -1;
      // lanes: two per direction, right-hand traffic
      const lane = dir * (rand() < 0.5 ? 1 : 2);
      cars.push({
        horizontal,
        dir,
        road: Math.floor(rand() * 4),
        s: rand() * 4000,
        lane,
        offset: lane * LANE - Math.sign(lane) * LANE * 0.5,
        speed: 38 + rand() * 30,
        ego: i % 2 === 0,
        nextDecision: rand() * 3
      });
    }
  }

  function roadLines(scroll) {
    const oy = -(scroll * 0.35) % R;
    ctx.lineWidth = 1;
    // road edges
    ctx.strokeStyle = `rgba(${INK}, 0.15)`;
    ctx.beginPath();
    for (let y = oy - R; y < h + R; y += R) {
      [-2.2, 2.2].forEach((k) => { ctx.moveTo(0, y + k * LANE); ctx.lineTo(w, y + k * LANE); });
    }
    for (let x = R * 0.6; x < w + R; x += R) {
      [-2.2, 2.2].forEach((k) => { ctx.moveTo(x + k * LANE, 0); ctx.lineTo(x + k * LANE, h); });
    }
    ctx.stroke();
    // centre lines (solid) and lane dividers (dashed)
    ctx.strokeStyle = `rgba(${INK}, 0.2)`;
    ctx.beginPath();
    for (let y = oy - R; y < h + R; y += R) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    for (let x = R * 0.6; x < w + R; x += R) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    ctx.stroke();
    ctx.setLineDash([6, 9]);
    ctx.strokeStyle = `rgba(${INK}, 0.15)`;
    ctx.beginPath();
    for (let y = oy - R; y < h + R; y += R) {
      [-1.1, 1.1].forEach((k) => { ctx.moveTo(0, y + k * LANE); ctx.lineTo(w, y + k * LANE); });
    }
    for (let x = R * 0.6; x < w + R; x += R) {
      [-1.1, 1.1].forEach((k) => { ctx.moveTo(x + k * LANE, 0); ctx.lineTo(x + k * LANE, h); });
    }
    ctx.stroke();
    ctx.setLineDash([]);
    return oy;
  }

  function carPose(c, oy) {
    const span = c.horizontal ? w + 200 : h + 200;
    const along = ((c.s % span) + span) % span - 100;
    const p = c.dir > 0 ? along : span - 200 - along;
    if (c.horizontal) return { x: p, y: oy + c.road * R + c.offset, a: c.dir > 0 ? 0 : Math.PI };
    return { x: R * 0.6 + c.road * R + c.offset, y: p, a: c.dir > 0 ? Math.PI / 2 : -Math.PI / 2 };
  }

  function drawCar(pose, ego) {
    ctx.save();
    ctx.translate(pose.x, pose.y);
    ctx.rotate(pose.a);
    ctx.fillStyle = ego ? `rgba(${TEAL}, 0.75)` : `rgba(${INK}, 0.32)`;
    ctx.fillRect(-10, -5, 20, 10);
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.fillRect(2, -3.5, 4, 7); // windscreen
    ctx.restore();
  }

  // Candidate trajectories in the car frame: keep lane, or shift by one lane either way.
  function drawFan(c, pose, time) {
    ctx.save();
    ctx.translate(pose.x, pose.y);
    ctx.rotate(pose.a);
    const side = c.horizontal ? 1 : -1; // lateral axis sign in car frame
    const targets = [-2, -1, -0.5, 0, 0.5, 1, 2];
    const chosen = Math.max(-2 * LANE, Math.min(2 * LANE, (c.targetOffset - c.offset) * side * c.dir));
    const path = (dy) => { ctx.beginPath(); ctx.moveTo(10, 0); ctx.bezierCurveTo(45, 0, 60, dy, 105, dy); ctx.stroke(); };
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgba(${TEAL}, 0.16)`;
    targets.forEach((k) => path(k * LANE));
    // the selected trajectory
    ctx.lineWidth = 1.7;
    ctx.strokeStyle = `rgba(${TEAL}, 0.75)`;
    path(chosen);
    ctx.fillStyle = `rgba(${TEAL}, 0.75)`;
    ctx.beginPath(); ctx.arc(105, chosen, 2.2, 0, Math.PI * 2); ctx.fill();
    // perception range ring
    ctx.strokeStyle = `rgba(${TEAL}, ${0.12 + 0.06 * Math.sin(time * 2)})`;
    ctx.beginPath(); ctx.arc(0, 0, 46, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  function step(dt) {
    cars.forEach((c) => {
      c.s += c.speed * dt;
      if (c.targetOffset === undefined) c.targetOffset = c.offset;
      c.nextDecision -= dt;
      if (c.ego && c.nextDecision <= 0) {
        // planner picks the other lane in the same direction
        c.lane = c.lane === c.dir ? 2 * c.dir : c.dir;
        c.targetOffset = c.lane * LANE - Math.sign(c.lane) * LANE * 0.5;
        c.nextDecision = 3 + rand() * 3;
      }
      c.offset += (c.targetOffset - c.offset) * Math.min(1, dt * 1.2);
    });
  }

  function draw(time) {
    ctx.clearRect(0, 0, w, h);
    const oy = roadLines(window.scrollY);
    cars.forEach((c) => {
      const pose = carPose(c, oy);
      if (c.ego) drawFan(c, pose, time);
      drawCar(pose, c.ego);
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
  if (reduce) { step(0); draw(0); return; }

  let last = performance.now();
  let lastDraw = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (document.hidden || visibility() === 0) return;
    step(dt);
    if (now - lastDraw < 33) return;
    lastDraw = now;
    draw(now / 1000);
  }
  requestAnimationFrame(loop);
})();
