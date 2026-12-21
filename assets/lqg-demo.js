// Interactive "LQG on a curve" demo for the LQG project card.
// Top-down three.js view of two simulated cars (baseline vs augmented LQG) on the same corner,
// with steering-angle and lateral-error plots underneath. Simulation lives in lqg-sim.js.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { P, buildDesign, simulateLap, summarise } from "./lqg-sim.js?v=12";

const root = document.getElementById("lqg-demo");
if (root) init(root);

function css(name, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

function init(el) {
  const view = el.querySelector(".lqg-view");
  const steerCv = el.querySelector(".lqg-steer");
  const errCv = el.querySelector(".lqg-err");
  const slider = el.querySelector("#lqg-radius");
  const radiusOut = el.querySelector("#lqg-radius-out");
  const replay = el.querySelector("#lqg-replay");
  const stats = el.querySelector(".lqg-stats");

  const COL = { base: "#c2410c", aug: "#0f766e", road: "#d4d8dd", text: css("--text", "#18212b"), muted: css("--muted-2", "#6b7280") };
  const EXAG = 8; // lateral error drawn 8x larger so centimetres are visible at road scale
  const design = buildDesign();

  // ---------- three.js view ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  view.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
  let roadGroup = new THREE.Group();
  scene.add(roadGroup);

  const mkCar = (color) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 4.4), new THREE.MeshBasicMaterial({ color }));
    const nose = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }));
    nose.position.y = 1.7;
    nose.position.z = 0.01;
    g.add(body, nose);
    g.position.z = 0.3;
    scene.add(g);
    return g;
  };
  const cars = { base: mkCar(COL.base), aug: mkCar(COL.aug) };
  const trails = {};
  for (const k of ["base", "aug"]) {
    const geo = new THREE.BufferGeometry();
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: COL[k], linewidth: 2 }));
    line.position.z = 0.2;
    scene.add(line);
    trails[k] = { geo, line, pts: null };
  }

  let sim = null;
  let playT = 0;
  let last = 0;
  let visible = false;

  function buildRoad(road) {
    scene.remove(roadGroup);
    roadGroup = new THREE.Group();
    const half = 3.6;
    const left = [];
    const right = [];
    const centre = [];
    for (let s = 0; s <= road.total; s += 0.5) {
      const p = road.pose(s);
      const nx = -Math.sin(p.h);
      const ny = Math.cos(p.h);
      left.push(new THREE.Vector3(p.x + nx * half, p.y + ny * half, 0));
      right.push(new THREE.Vector3(p.x - nx * half, p.y - ny * half, 0));
      centre.push(new THREE.Vector3(p.x, p.y, 0.05));
    }
    // asphalt strip
    const verts = [];
    for (let i = 0; i < left.length - 1; i += 1) {
      verts.push(left[i], right[i], left[i + 1], right[i], right[i + 1], left[i + 1]);
    }
    const g = new THREE.BufferGeometry().setFromPoints(verts);
    roadGroup.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xeef0f2, side: THREE.DoubleSide })));
    const edge = new THREE.LineBasicMaterial({ color: 0xb8bec6 });
    roadGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(left), edge));
    roadGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(right), edge));
    const dash = new THREE.LineDashedMaterial({ color: 0x9aa3ad, dashSize: 1.2, gapSize: 1.2 });
    const cl = new THREE.Line(new THREE.BufferGeometry().setFromPoints(centre), dash);
    cl.computeLineDistances();
    roadGroup.add(cl);
    // curve entry / exit ticks
    for (const s of [road.lead, road.lead + road.arc]) {
      const p = road.pose(s);
      const nx = -Math.sin(p.h);
      const ny = Math.cos(p.h);
      const pts = [new THREE.Vector3(p.x + nx * (half + 1.5), p.y + ny * (half + 1.5), 0.05), new THREE.Vector3(p.x - nx * (half + 1.5), p.y - ny * (half + 1.5), 0.05)];
      roadGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x64748b })));
    }
    scene.add(roadGroup);
  }

  function worldPoint(road, s, e1) {
    const p = road.pose(Math.min(s, road.total));
    const nx = -Math.sin(p.h);
    const ny = Math.cos(p.h);
    return { x: p.x + nx * e1 * EXAG, y: p.y + ny * e1 * EXAG, h: p.h };
  }

  function fitCamera(road) {
    let minX = Infinity; let maxX = -Infinity; let minY = Infinity; let maxY = -Infinity;
    for (let s = 0; s <= road.total; s += 1) {
      const p = road.pose(s);
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
    }
    const pad = 7;
    minX -= pad; maxX += pad; minY -= pad; maxY += pad;
    const w = view.clientWidth;
    const h = view.clientHeight;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    let cw = maxX - minX;
    let ch = maxY - minY;
    if (cw / ch > aspect) ch = cw / aspect; else cw = ch * aspect;
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    camera.left = cx - cw / 2; camera.right = cx + cw / 2; camera.top = cy + ch / 2; camera.bottom = cy - ch / 2;
    camera.updateProjectionMatrix();
  }

  function run() {
    const R = Number(slider.value);
    radiusOut.textContent = `${R} m`;
    const base = simulateLap(R, false, design, P, 0.02);
    const aug = simulateLap(R, true, design, P, 0.02);
    sim = { road: base.road, base: base.out, aug: aug.out, sBase: summarise(base.out, base.road), sAug: summarise(aug.out, aug.road) };
    buildRoad(sim.road);
    fitCamera(sim.road);
    for (const k of ["base", "aug"]) {
      trails[k].pts = sim[k].map((o) => { const w = worldPoint(sim.road, o.s, o.e1); return new THREE.Vector3(w.x, w.y, 0); });
      trails[k].geo.setFromPoints(trails[k].pts);
      trails[k].geo.setDrawRange(0, 1);
    }
    const ex = sim.road.lead + sim.road.arc;
    const post = (tr) => Math.max(...tr.filter((o) => o.s > ex + 3 && o.s < ex + 30).map((o) => Math.abs(o.e1)));
    const cm = (v) => `${(v * 100).toFixed(1)} cm`;
    stats.innerHTML =
      `<span><b style="color:${COL.base}">Baseline</b> RMS error ${cm(sim.sBase.rmsErr)}, post-turn peak ${cm(post(sim.base))}</span>` +
      `<span><b style="color:${COL.aug}">Augmented</b> RMS error ${cm(sim.sAug.rmsErr)}, post-turn peak ${cm(post(sim.aug))}</span>`;
    playT = 0;
  }

  // ---------- 2D plots ----------
  function drawPlot(cv, key, label, unit, scaleFn) {
    const dpr = Math.min(window.devicePixelRatio, 2);
    const w = cv.clientWidth;
    const h = cv.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (!sim) return;
    const road = sim.road;
    const L = 46; const Rm = 8; const Tm = 18; const B = 20;
    const vals = [...sim.base, ...sim.aug].map((o) => scaleFn(o[key]));
    let lim = Math.max(...vals.map(Math.abs)) * 1.1 || 1;
    const X = (s) => L + (s / road.total) * (w - L - Rm);
    const Y = (v) => Tm + (1 - (v + lim) / (2 * lim)) * (h - Tm - B);
    // curve region
    ctx.fillStyle = "rgba(100,116,139,0.08)";
    ctx.fillRect(X(road.lead), Tm, X(road.lead + road.arc) - X(road.lead), h - Tm - B);
    ctx.strokeStyle = "rgba(24,33,43,0.15)";
    ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(w - Rm, Y(0)); ctx.stroke();
    ctx.fillStyle = COL.muted;
    ctx.font = "12px 'Times New Roman', Times, serif";
    ctx.fillText(`${label} (${unit})`, L, 12);
    ctx.fillText(`${lim.toFixed(lim < 1 ? 2 : 1)}`, 4, Y(lim) + 4);
    ctx.fillText(`${(-lim).toFixed(lim < 1 ? 2 : 1)}`, 4, Y(-lim));
    ctx.fillText("curve", X(road.lead) + 4, h - 6);
    ctx.fillText("distance along road", w - Rm - 112, h - 6);
    const tNow = playT;
    for (const k of ["base", "aug"]) {
      ctx.strokeStyle = COL[k];
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      let started = false;
      for (const o of sim[k]) {
        if (o.t > tNow) break;
        const x = X(o.s); const y = Y(scaleFn(o[key]));
        if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (visible && sim) {
      const end = Math.max(sim.base[sim.base.length - 1].t, sim.aug[sim.aug.length - 1].t);
      playT = Math.min(end, playT + dt);
      for (const k of ["base", "aug"]) {
        const tr = sim[k];
        let i = tr.findIndex((o) => o.t >= playT);
        if (i < 0) i = tr.length - 1;
        const o = tr[i];
        const wp = worldPoint(sim.road, o.s, o.e1);
        cars[k].position.set(wp.x, wp.y, 0.3);
        cars[k].rotation.z = wp.h - Math.PI / 2;
        trails[k].geo.setDrawRange(0, i + 1);
      }
      renderer.render(scene, camera);
      drawPlot(steerCv, "delta", "Road-wheel steering angle", "deg", (v) => (v * 180) / Math.PI);
      drawPlot(errCv, "e1", "Lateral error", "cm", (v) => v * 100);
      if (playT >= end) setTimeout(() => { if (playT >= end) playT = 0; }, 1500);
    }
    requestAnimationFrame(frame);
  }

  slider.addEventListener("input", () => { radiusOut.textContent = `${slider.value} m`; });
  slider.addEventListener("change", run);
  replay.addEventListener("click", run);
  window.addEventListener("resize", () => { if (sim) fitCamera(sim.road); });
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && !sim) run(); }, { threshold: 0 }).observe(el);
  requestAnimationFrame(frame);
}
