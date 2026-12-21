// Teaching simulation for the LQG lateral-control demo.
// Linear dynamic bicycle model in path-error coordinates (Rajamani, Vehicle Dynamics and Control, ch. 3),
// a first-order steering actuator with a rate limit, noisy measurements, and two controllers that share
// the same LQR feedback gain:
//   baseline  : 4-state Kalman filter, curvature treated as an unknown disturbance, feedback only
//   augmented : 5-state Kalman filter that also estimates road curvature, plus curvature feedforward
// Vehicle parameters are generic mid-size SUV values, not identified from the research car.

export let BASE_QN = 5e-3;
export function setBaseQn(v) { BASE_QN = v; }
export let KAPPA_QN = 4e-4;
export function setKappaQn(v) { KAPPA_QN = v; }

export const P = {
  m: 1700, Iz: 2800, lf: 1.3, lr: 1.4, Cf: 80000, Cr: 80000,
  vx: 10,            // m/s
  dt: 0.005,         // s, integration step
  tau: 0.15,         // s, steering actuator lag
  rate: 0.7,         // rad/s, road-wheel steering rate limit
  sigY: 0.03,        // m, lateral-offset measurement noise
  sigPsi: 0.004,     // rad, heading-error measurement noise
  ctrlDt: 0.02       // s, controller / filter period (50 Hz)
};

// ---------- small dense linear algebra ----------
const zeros = (r, c) => Array.from({ length: r }, () => new Array(c).fill(0));
const eye = (n) => { const I = zeros(n, n); for (let i = 0; i < n; i += 1) I[i][i] = 1; return I; };
const T = (A) => A[0].map((_, j) => A.map((row) => row[j]));
const mul = (A, B) => A.map((row) => B[0].map((_, j) => row.reduce((s, v, k) => s + v * B[k][j], 0)));
const add = (A, B) => A.map((row, i) => row.map((v, j) => v + B[i][j]));
const sub = (A, B) => A.map((row, i) => row.map((v, j) => v - B[i][j]));
const scale = (A, s) => A.map((row) => row.map((v) => v * s));
function inv(A) {
  const n = A.length;
  const M = A.map((row, i) => [...row, ...eye(n)[i]]);
  for (let c = 0; c < n; c += 1) {
    let p = c;
    for (let r = c + 1; r < n; r += 1) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    const d = M[c][c];
    for (let j = 0; j < 2 * n; j += 1) M[c][j] /= d;
    for (let r = 0; r < n; r += 1) {
      if (r === c) continue;
      const f = M[r][c];
      for (let j = 0; j < 2 * n; j += 1) M[r][j] -= f * M[c][j];
    }
  }
  return M.map((row) => row.slice(n));
}
function expm(A, dt) { // Taylor series, fine for these small, well-scaled matrices
  const n = A.length;
  let term = eye(n);
  let sum = eye(n);
  for (let k = 1; k < 18; k += 1) {
    term = scale(mul(term, scale(A, dt)), 1 / k);
    sum = add(sum, term);
  }
  return sum;
}

// ---------- model ----------
export function continuousModel(p = P) {
  const { m, Iz, lf, lr, Cf, Cr, vx } = p;
  const A = [
    [0, 1, 0, 0],
    [0, -(2 * Cf + 2 * Cr) / (m * vx), (2 * Cf + 2 * Cr) / m, (-2 * Cf * lf + 2 * Cr * lr) / (m * vx)],
    [0, 0, 0, 1],
    [0, -(2 * Cf * lf - 2 * Cr * lr) / (Iz * vx), (2 * Cf * lf - 2 * Cr * lr) / Iz, -(2 * Cf * lf * lf + 2 * Cr * lr * lr) / (Iz * vx)]
  ];
  const B1 = [[0], [2 * Cf / m], [0], [2 * Cf * lf / Iz]];
  // Disturbance from road curvature: input is kappa, scaled by vx (desired yaw rate = vx * kappa)
  const B2 = [[0], [(-(2 * Cf * lf - 2 * Cr * lr) / (m * vx) - vx) * vx], [0], [(-(2 * Cf * lf * lf + 2 * Cr * lr * lr) / (Iz * vx)) * vx]];
  return { A, B1, B2 };
}

function discretize(A, B, dt) {
  // Zero-order hold via the augmented matrix exponential
  const n = A.length;
  const mcols = B[0].length;
  const M = zeros(n + mcols, n + mcols);
  for (let i = 0; i < n; i += 1) {
    for (let j = 0; j < n; j += 1) M[i][j] = A[i][j];
    for (let j = 0; j < mcols; j += 1) M[i][n + j] = B[i][j];
  }
  const E = expm(M, dt);
  return { Ad: E.slice(0, n).map((r) => r.slice(0, n)), Bd: E.slice(0, n).map((r) => r.slice(n)) };
}

function dlqr(Ad, Bd, Q, R) {
  let S = Q;
  for (let k = 0; k < 4000; k += 1) {
    const BtS = mul(T(Bd), S);
    const G = inv(add(R, mul(BtS, Bd)));
    const K = mul(G, mul(BtS, Ad));
    const next = add(Q, mul(T(Ad), mul(S, sub(Ad, mul(Bd, K)))));
    S = next;
  }
  const BtS = mul(T(Bd), S);
  return mul(inv(add(R, mul(BtS, Bd))), mul(BtS, Ad)); // 1x4
}

// Gaussian noise
function randn() {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

// ---------- controllers + filters ----------
export function buildDesign(p = P, q = [4, 0.5, 4, 0.5], r = 4) {
  const { A, B1, B2 } = continuousModel(p);
  const c = discretize(A, [[B1[0][0], B2[0][0]], [B1[1][0], B2[1][0]], [B1[2][0], B2[2][0]], [B1[3][0], B2[3][0]]], p.ctrlDt);
  const Ad = c.Ad;
  const Bd = c.Bd.map((row) => [row[0]]);
  const Ed = c.Bd.map((row) => [row[1]]);
  const Q = [[q[0], 0, 0, 0], [0, q[1], 0, 0], [0, 0, q[2], 0], [0, 0, 0, q[3]]];
  const K = dlqr(Ad, Bd, Q, [[r]]);

  // Feedforward gain g: steady state on a constant curve with e1 = 0.
  // Unknowns [e1d, e2, e2d, delta_ff] with e1 = 0 and kappa = 1:  A x + B1 (-K x + dff) + B2 = 0
  const Acl = sub(A, mul(B1, K));
  const M = [0, 1, 2, 3].map((i) => [Acl[i][1], Acl[i][2], Acl[i][3], B1[i][0]]);
  const rhs = [0, 1, 2, 3].map((i) => [-B2[i][0]]);
  const sol = mul(inv(M), rhs);
  const g = sol[3][0];

  return { A, B1, B2, Ad, Bd, Ed, K: K[0], g };
}

export function makeFilter(design, augmented, p = P) {
  const n = augmented ? 5 : 4;
  let F = zeros(n, n);
  for (let i = 0; i < 4; i += 1) for (let j = 0; j < 4; j += 1) F[i][j] = design.Ad[i][j];
  if (augmented) {
    for (let i = 0; i < 4; i += 1) F[i][4] = design.Ed[i][0];
    F[4][4] = 1; // curvature: random walk
  }
  const G = zeros(n, 1);
  for (let i = 0; i < 4; i += 1) G[i][0] = design.Bd[i][0];
  const H = zeros(2, n);
  H[0][0] = 1;
  H[1][2] = 1;
  const Qn = zeros(n, n);
  Qn[0][0] = 1e-5; Qn[1][1] = 1e-3; Qn[2][2] = 1e-6; Qn[3][3] = 1e-3;
  // Baseline: curvature changes show up as unexplained motion, so it needs more process noise there
  if (!augmented) { Qn[1][1] = BASE_QN; Qn[3][3] = BASE_QN; }
  if (augmented) Qn[4][4] = KAPPA_QN;
  const Rn = [[p.sigY * p.sigY, 0], [0, p.sigPsi * p.sigPsi]];
  return { x: zeros(n, 1), Pm: scale(eye(n), 0.01), F, G, H, Qn, Rn, n, augmented };
}

function kfStep(f, u, z) {
  const xp = add(mul(f.F, f.x), scale(f.G, u));
  const Pp = add(mul(f.F, mul(f.Pm, T(f.F))), f.Qn);
  const S = add(mul(f.H, mul(Pp, T(f.H))), f.Rn);
  const Kk = mul(mul(Pp, T(f.H)), inv(S));
  const y = sub(z, mul(f.H, xp));
  f.x = add(xp, mul(Kk, y));
  f.Pm = mul(sub(eye(f.n), mul(Kk, f.H)), Pp);
}

// ---------- road ----------
// Straight, then an arc of `turnDeg` degrees with radius R, then straight. Curvature steps at both ends,
// as on a tight urban corner, which is where the baseline is weakest.
export function makeRoad(R, turnDeg = 90, lead = 25, tail = 45) {
  const arc = (turnDeg * Math.PI) / 180 * R;
  const total = lead + arc + tail;
  const sign = 1; // left turn
  const kappa = (s) => (s >= lead && s < lead + arc ? sign / R : 0);
  // centreline pose at arclength s
  const pose = (s) => {
    if (s < lead) return { x: 0, y: s, h: Math.PI / 2 };
    if (s < lead + arc) {
      const a = (s - lead) / R;
      return { x: -R + R * Math.cos(a), y: lead + R * Math.sin(a), h: Math.PI / 2 + a };
    }
    const a = arc / R;
    const ex = -R + R * Math.cos(a);
    const ey = lead + R * Math.sin(a);
    const h = Math.PI / 2 + a;
    const d = s - lead - arc;
    return { x: ex + d * Math.cos(h), y: ey + d * Math.sin(h), h };
  };
  return { R, lead, arc, tail, total, kappa, pose };
}

// ---------- one run ----------
// Truth is integrated with the continuous model at p.dt; controllers run at p.ctrlDt.
export function createRun(R, augmented, design, p = P) {
  const road = makeRoad(R);
  const f = makeFilter(design, augmented, p);
  const st = { x: [0, 0, 0, 0], delta: 0, cmd: 0, s: 0, t: 0, nextCtrl: 0, log: [] };
  const { A, B1, B2 } = design;

  function deriv(x, delta, kappa) {
    return [0, 1, 2, 3].map((i) => A[i].reduce((s, a, j) => s + a * x[j], 0) + B1[i][0] * delta + B2[i][0] * kappa);
  }

  function control() {
    const z = [[st.x[0] + p.sigY * randn()], [st.x[2] + p.sigPsi * randn()]];
    kfStep(f, st.delta, z);
    const xh = f.x;
    let u = -(design.K[0] * xh[0][0] + design.K[1] * xh[1][0] + design.K[2] * xh[2][0] + design.K[3] * xh[3][0]);
    if (augmented) u += design.g * xh[4][0];
    st.cmd = Math.max(-0.6, Math.min(0.6, u));
  }

  function step() {
    if (st.t >= st.nextCtrl - 1e-9) { control(); st.nextCtrl += p.ctrlDt; }
    // actuator: first-order lag with rate limit
    let dd = (st.cmd - st.delta) / p.tau;
    dd = Math.max(-p.rate, Math.min(p.rate, dd));
    st.delta += dd * p.dt;
    const k = road.kappa(st.s);
    // RK2
    const k1 = deriv(st.x, st.delta, k);
    const mid = st.x.map((v, i) => v + 0.5 * p.dt * k1[i]);
    const k2 = deriv(mid, st.delta, k);
    st.x = st.x.map((v, i) => v + p.dt * k2[i]);
    st.s += p.vx * p.dt;
    st.t += p.dt;
  }

  return { road, st, step, filter: f, augmented };
}

// Run a whole lap headless and summarise; used for tuning and for the numbers shown beside the plots.
export function simulateLap(R, augmented, design, p = P, sampleDt = 0.05) {
  const run = createRun(R, augmented, design, p);
  const out = [];
  let nextSample = 0;
  while (run.st.s < run.road.total) {
    run.step();
    if (run.st.t >= nextSample) {
      out.push({ t: run.st.t, s: run.st.s, e1: run.st.x[0], delta: run.st.delta, kappa: run.road.kappa(run.st.s) });
      nextSample += sampleDt;
    }
  }
  return { road: run.road, out };
}

export function summarise(trace, road) {
  const exitS = road.lead + road.arc;
  let maxErr = 0;
  let rms = 0;
  let n = 0;
  let maxRate = 0;
  let postReversals = 0;
  let lastSign = 0;
  for (let i = 1; i < trace.length; i += 1) {
    const a = trace[i];
    maxErr = Math.max(maxErr, Math.abs(a.e1));
    rms += a.e1 * a.e1;
    n += 1;
    const rate = Math.abs(a.delta - trace[i - 1].delta) / (a.t - trace[i - 1].t);
    maxRate = Math.max(maxRate, rate);
    if (a.s > exitS && a.s < exitS + 30) {
      const d = a.delta - trace[i - 1].delta;
      const sgn = Math.abs(d) < 1e-4 ? 0 : Math.sign(d);
      if (sgn !== 0 && lastSign !== 0 && sgn !== lastSign) postReversals += 1;
      if (sgn !== 0) lastSign = sgn;
    }
  }
  return { maxErr, rmsErr: Math.sqrt(rms / Math.max(1, n)), maxRate, postReversals };
}
