(function () {
  const A = document.createElement("link").relList;
  if (A && A.supports && A.supports("modulepreload")) return;
  for (const g of document.querySelectorAll('link[rel="modulepreload"]')) q(g);
  new MutationObserver((g) => {
    for (const M of g)
      if (M.type === "childList")
        for (const B of M.addedNodes)
          B.tagName === "LINK" && B.rel === "modulepreload" && q(B);
  }).observe(document, { childList: !0, subtree: !0 });
  function V(g) {
    const M = {};
    return (
      g.integrity && (M.integrity = g.integrity),
      g.referrerPolicy && (M.referrerPolicy = g.referrerPolicy),
      g.crossOrigin === "use-credentials"
        ? (M.credentials = "include")
        : g.crossOrigin === "anonymous"
          ? (M.credentials = "omit")
          : (M.credentials = "same-origin"),
      M
    );
  }
  function q(g) {
    if (g.ep) return;
    g.ep = !0;
    const M = V(g);
    fetch(g.href, M);
  }
})();
function rI() {
  return {
    blocks: 0,
    distance: 0,
    deepest: 0,
    jumps: 0,
    trees: 0,
    freight: 0,
    tomatoes: 0,
    drinks: 0,
    helmets: 0,
    ladders: 0,
  };
}
function Ui(E, A, V) {
  const q = rI();
  (q.blocks = A), (q.deepest = V);
  for (const g of Object.keys(q)) {
    const M = E?.[g];
    typeof M == "number" &&
      Number.isFinite(M) &&
      M >= 0 &&
      (g === "distance" || Number.isSafeInteger(M)) &&
      (q[g] = M);
  }
  return q;
}
const Yq = 100,
  yI = 0,
  hi = 0,
  LI = (E) => E * 1.6,
  GB = 10,
  KQ = { heat: 26, arc: 36 },
  UB = 0.5,
  eI = (E) => 4 + 2 * E,
  WI = (E) => 3 + 2 * E,
  EC = (E, A) => E * (1 + 0.25 * A),
  eB = (E, A) => [1, 0.6, 0.4][E] * (A ? 0.75 : 1),
  nI = (E) => (E ? GB : 0),
  si = 1,
  Xq = 4,
  SQ = 110;
function NI(E, A, V) {
  if (V < (E.minPenetration ?? 0)) return 1 / 0;
  const q = A - Math.max(0, (E.toughness ?? 0) - V);
  return q > 0 ? Math.ceil(E.hp / q) : 1 / 0;
}
const Y = 16,
  kQ = 16 * Y, // 16 blocks per second before the Verksta fitting.
  rungEpsilon = 1e-7,
  vE = 96,
  lM = 40,
  t = 12,
  YA = 1 / 120,
  YV = 6,
  uq = 26,
  Gq = (E, A, V) => Math.min(V, Math.max(E, A)),
  LM = {
    speed: 150,
    accel: 300,
    brake: 390,
    air: 55,
    jump: 336,
    gravity: 780,
    delay: 150,
    cut: 1180,
    thrust: !1,
    damage: !1,
  },
  OI = {
    ...LM,
    speed: 165,
    accel: 210,
    brake: 260,
    air: 40,
    jump: 346,
    gravity: 850,
  },
  lQ = 6,
  OA = 1,
  CA = 2,
  VV = 3,
  bV = 4,
  lq = 5,
  IV = 6,
  HA = 7,
  mA = 8,
  iV = 9,
  RA = 11,
  oA = 12,
  VA = 13,
  rq = 15,
  yq = 16,
  Lq = 17,
  qE = 18,
  PV = 19,
  Bq = 20,
  iE = 26,
  mq = 27,
  AV = 28,
  JV = 29,
  CE = 30,
  WB = 31,
  ng = 32,
  zV = 33,
  NV = 34,
  Rq = 35,
  Fq = 36,
  jV = 45,
  _V = 46,
  vV = 47,
  lV = 48,
  mV = 49,
  RV = 50,
  fq = 51,
  Kq = 52, // Keep old filter stacks in place as individual drinks.
  eq = 53,
  dq = 54,
  COAL = 55,
  CHARCOAL = 56,
  IRON = 57,
  IRON_INGOT = 58,
  DENSE_IRON = 59,
  RUBBLE = 61,
  BELLSTONE = 62,
  HATCH = 66,
  SILVER = 67,
  CONTACTS = 68,
  SENSOR = 69,
  DENSE_WOLFRAM = 70,
  VIOLET_CORE = 71,
  RETURN_CASE = 72,
  RETURN_HATCH = 73,
  FREIGHT_CASE = 74,
  ICE = 77,
  FROST_CASE = 78,
  FROST_CASING = 79,
  XV = {
    pump: 63,
    pipe: 64,
    valve: 65,
    brace: 60,
    wall: 37,
    window: 38,
    lantern: 39,
    hearth: 40,
    walkway: 41,
    shelf: 42,
    tube: 43,
    terminal: 44,
  },
  gC = Object.keys(XV);
function IE(E) {
  return Object.hasOwn(XV, E);
}
const mM = (E) => gC.find((A) => XV[A] === E),
  Wq = {
    dirt: mA,
    sand: JV,
    gravel: AV,
    clay: mq,
    stone: zV,
    glass: NV,
    brick: Rq,
    paver: Fq,
    ...XV,
  },
  MC = Object.keys(Wq);
function Yg(E) {
  return Object.hasOwn(Wq, E);
}
const nB = (E) => MC.find((A) => Wq[A] === E),
  OV = {
    pump: "Pump",
    pipe: "Pipe",
    valve: "Valve",
    brace: "Iron brace",
    dirt: "Dirt",
    sand: "Sand",
    gravel: "Gravel",
    clay: "Clay",
    stone: "Stone",
    glass: "Glass",
    brick: "Brick",
    paver: "Paver",
    wall: "Brick wall",
    window: "Framed window",
    lantern: "Mine lantern",
    hearth: "Brick hearth",
    walkway: "Paved walkway",
    shelf: "Wooden shelf",
    tube: "Glass tube",
    terminal: "Pneumatic terminal",
  },
  yE = new Map([
    [ICE, { name: "Ice", hp: 3, color: "#84e3ff" }],
    [FROST_CASING, { name: "Casing", hp: 6, minPenetration: 30, color: "#e29750", drop: VA }],
    [FROST_CASE, { name: "Blasting case", hp: 4, minPenetration: 20, color: "#ffd85f" }],
    ...["Ladder case", "Seismic case", "Checkpoint case"].map((name, id) =>
      [FREIGHT_CASE + id, { name, hp: 4, minPenetration: 20, color: "#ff963d" }]),
    [RETURN_CASE, { name: "LIVE-D casing", hp: 6, minPenetration: 30, color: "#9286ac", drop: VA }],
    [RETURN_HATCH, { name: "Service hatch", hp: 3, minPenetration: 30, color: "#ffbb5e", drop: VA }],
    [HATCH, { name: "Pressure hatch", color: "#ecad4c", hp: Infinity }],
    [BELLSTONE, { name: "Bellstone", color: "#5ea8b3", hp: Infinity }],
    [RUBBLE, { name: "Rubble", hp: 2, color: "#92869b", drop: zV }],
    [mq, { name: "Red clay", hp: 2, color: "#b55a42", drop: mq }],
    [AV, { name: "River gravel", hp: 2, color: "#8e8179", drop: AV }],
    [JV, { name: "Sand", hp: 1, color: "#d7aa69", drop: JV }],
    [CE, { name: "Ancient root", hp: 2, color: "#986134", drop: oA }],
    [WB, { name: "Peat", hp: 1, color: "#796442", drop: oA }],
    [ng, { name: "Boulder", hp: Xq, color: "#71667a", drop: zV }],
    [NV, { name: OV.glass, hp: 1, color: "#88e5e9", drop: NV }],
    [Rq, { name: OV.brick, hp: 2, color: "#e07852", drop: Rq }],
    [Fq, { name: OV.paver, hp: 3, color: "#98a8bb", drop: Fq }],
    [zV, { name: OV.stone, hp: Xq, color: "#91a5bd", drop: zV }],
  ]),
  UV = new Map([
    [SILVER, { name: "Silver", color: "#deeaff", hp: 9, minPenetration: 10 }],
    [IRON, { name: "Iron", color: "#ee9a70", hp: 6, minPenetration: 10 }],
    [
      DENSE_IRON,
      { name: "Dense iron", color: "#ffc7a6", hp: 9, minPenetration: 20 },
    ],
    [COAL, { name: "Coal", color: "#95afce", hp: 3 }],
    [iE, { name: "Coil shell", color: "#ffe0aa", hp: 3 }],
    [rq, { name: "Sulphur", color: "#ffe753", hp: 6 }],
    [yq, { name: "Wolfram", color: "#acc9f7", hp: 10, minPenetration: 10 }],
    [
      DENSE_WOLFRAM,
      { name: "Dense wolfram", color: "#d4d7fe", hp: 12, minPenetration: 20 },
    ],
    [
      VIOLET_CORE,
      { name: "Violet core", color: "#e99aff", hp: 1, minPenetration: 30 },
    ],
    [Lq, { name: "Malachite", color: "#4af4ab", hp: 8 }],
    [qE, { name: "Fluorite", color: "#e4a0ff", hp: 11 }],
    [CA, { name: "Copper", color: "#ffa267", hp: 8 }],
    [RA, { name: "Wood", color: "#ffc080", hp: 1 }],
    [oA, { name: "Biomass", color: "#a5ed63", hp: 1 }],
    [VA, { name: "Scrap", color: "#e5c4aa", hp: 3 }],
    [VV, { name: "Azurite", color: "#6af6ff", hp: 9 }],
    [HA, { name: "Gold", color: "#ffde46", hp: 10 }],
  ]);
function ai(E) {
  return E
    ? E === iV || E === lq || E === bV
      ? { hp: 1 / 0 }
      : E === mA
        ? { hp: 1 }
        : E === IV
          ? { hp: 6 }
          : (UV.get(E) ?? yE.get(E) ?? { hp: Xq })
    : { hp: 0 };
}
function zI(E, A = 1) {
  return Math.max(Xq, Math.ceil((E.delay * A + E.cut * A) / (YA * 1e3)));
}
function BC(E, A = 1) {
  return Xq / (zI(E, A) * YA);
}
function HI(E, A) {
  const V = Math.floor(E / (A * YA));
  return ((E * V - (A * YA * V * (V + 1)) / 2) * YA) / Y;
}
function Ki() {
  const E = Array.from({ length: lM }, () => Array(vE).fill(0));
  function A(V, q, g, M, B = OA) {
    for (let Q = q; Q < q + M; Q++) E[Q].fill(B, V, V + g);
  }
  A(0, t, vE, lM - t),
    A(0, 12, 6, 1, lq),
    A(14, 12, 3, 7, 0),
    A(19, 12, 2, 7, 0),
    A(21, 11, 11, 1),
    A(24, 8, 7, 3),
    A(27, 14, 4, 8, 0),
    A(32, 9, 10, 1, bV),
    A(32, 12, 10, 2, 0),
    A(37, 13, 1, 1),
    A(43, 10, 6, 2),
    A(49, 12, 4, 13, 0),
    A(54, 10, 4, 2),
    A(59, 9, 3, 3),
    A(63, 7, 9, 5),
    A(4, 20, 19, 6, 0),
    A(11, 18, 8, 6, 0),
    A(20, 23, 2, 3),
    A(25, 21, 32, 7, 0),
    A(34, 24, 3, 4),
    A(41, 26, 4, 2),
    A(54, 25, 3, 3),
    A(58, 18, 8, 14, 0),
    A(57, 18, 1, 15, bV),
    A(66, 18, 1, 15, bV),
    A(58, 32, 8, 1, bV),
    A(10, 31, 34, 5, 0),
    A(0, 38, vE, 2, bV);
  for (let V = 13; V < 38; V++)
    for (let q = 0; q < vE; q++)
      E[V][q] === OA && (q * 39 + V * 61 + q * V * 3) % 23 < 2
        ? (E[V][q] = (q + 2 * V) % 8 === 0 ? HA : (q + V) % 3 ? CA : VV)
        : E[V][q] === OA &&
          (q * 17 + V * 31 + q * V) % 37 === 0 &&
          (E[V][q] = IV);
  for (const [V, q, g] of [
    [7, 14, CA],
    [8, 13, IV],
    [8, 14, HA],
    [10, 15, IV],
    [11, 15, IV],
    [18, 15, HA],
    [24, 11, IV],
    [26, 10, HA],
    [34, 24, IV],
    [41, 26, HA],
    [12, 16, VV],
    [17, 13, VV],
    [23, 12, CA],
    [25, 9, CA],
    [26, 9, CA],
    [26, 13, VV],
    [5, 17, VV],
    [9, 17, CA],
  ])
    E[q][V] = g;
  return E;
}
class Si {
  tiles;
  constructor(A = Ki()) {
    this.tiles = A;
  }
  get selectedFill() {
    return "dirt";
  }
  get dirt() {
    return this.collected.get(mA) ?? 0;
  }
  get planks() {
    return this.collected.get(jV) ?? 0;
  }
  set planks(A) {
    this.collected.set(jV, A);
  }
  get kits() {
    return this.collected.get(_V) ?? 0;
  }
  set kits(A) {
    this.collected.set(_V, A);
  }
  ladders = new Set();
  placedSolids = new Set();
  climbing = !1;
  upHeld = !1;
  climbingX = 0;
  dirtSpeed = 0;
  collect(A, V, q) {
    return this.collected.set(A, (this.collected.get(A) ?? 0) + 1), !0;
  }
  canCut(A, V) {
    return !0;
  }
  cutFinished(A, V) {}
  lastStep;
  stair(A, V, q) {
    return this.isStair(A, V, q);
  }
  isStair(A, V, q) {
    const g = A + q;
    return (
      (!!this.blocked(g, V - 1) && !this.blocked(g, V - 2)) ||
      (this.lastStep?.dir === q &&
        this.lastStep.x === A - q &&
        this.lastStep.y === V + 1)
    );
  }
  onLadder(A, V) {
    return this.ladders.has(V * this.cols + A);
  }
  ladderBelow(A) {
    const V = Math.floor(A / Y);
    for (let q = Math.floor((this.x - YV) / Y); q * Y < this.x + YV; q++)
      if (this.onLadder(q, V)) return q;
    return -1;
  }
  bridgeBelow(A) {
    const V = Math.floor(A / Y);
    for (let q = Math.floor((this.x - YV) / Y); q * Y < this.x + YV; q++)
      if (this.tile(q, V) === iV) return !0;
    return !1;
  }
  supported() {
    return (
      this.solid(this.x, this.y + 0.01) ||
      (this.y % Y === 0 &&
        (this.ladderBelow(this.y) >= 0 || this.bridgeBelow(this.y)))
    );
  }
  jumpSpeed(A) {
    return A.jump;
  }
  canBuild(A, V, q = !1, g = !1) {
    return !0;
  }
  reachError(x, y) {
    return Math.hypot(
      (x + 0.5) * Y - this.x,
      (y + 0.5) * Y - (this.y - uq / 2),
    ) >
      5 * Y
      ? "Move within 5 blocks."
      : "";
  }
  spaceError(A, V, q = !1, g = !1, { extension } = {}) {
    if (!Number.isInteger(A) || !Number.isInteger(V) || this.tile(A, V))
      return "Choose an empty space.";
    if (!extension) {
      const error = this.reachError(A, V);
      if (error) return error;
    }
    if (!this.canBuild(A, V, q, g)) return "Keep this space clear.";
    return !g && this.onLadder(A, V) ? "A ladder is already here." : "";
  }
  ladderError(x, y, { extension, stock = this.kits } = {}) {
    const error = this.spaceError(x, y, false, false, { extension });
    if (error || stock > 0) return error;
    return "Make ladder kits at the bench or in Field crafting.";
  }
  targetError(A, V, q = !1) {
    return q ? this.ladderError(A, V) : this.fillError(this.selectedFill, A, V);
  }
  fillError(tool, A, V, options = {}) {
    const g = this.spaceError(A, V, false, false, options);
    if (g) return g;
    const M = Wq[tool],
      B = OV[tool];
    return (options.stock ?? this.collected.get(M))
      ? this.x + YV > A * Y &&
        this.x - YV < (A + 1) * Y &&
        this.y > V * Y &&
        this.y - uq < (V + 1) * Y
        ? B + " would overlap you. Aim one tile farther."
        : ""
      : M === mA
        ? "Dig soil to collect dirt."
        : "No " + B.toLowerCase() + " left.";
  }
  installRung(x, y) {
    this.kits--;
    this.lifetime.ladders++;
    this.ladders.add(y * this.cols + x);
    this.dig = null;
  }
  installFill(tool, x, y) {
    const id = Wq[tool];
    this.tiles[y][x] = id;
    if (this.stage === "done") this.placedSolids.add(y * this.cols + x);
    this.collected.set(id, this.collected.get(id) - 1);
    this.dig = null;
  }
  build(A, V, q = !1) {
    if (this.targetError(A, V, q)) return !1;
    if (q) this.installRung(A, V);
    else this.installFill(this.selectedFill, A, V);
    return !0;
  }
  x = 8.5 * Y;
  y = t * Y;
  vx = 0;
  vy = 0;
  facing = 1;
  grounded = !0;
  get climbSpeed() {
    return kQ;
  }
  get jumpCount() {
    return 1;
  }
  extraJumps = 0;
  grace = 0;
  buffer = 0;
  jet = !1;
  step = 0;
  squash = 0;
  dig = null;
  seam;
  lifetime = rI();
  mined = 0;
  collected = new Map([[mA, lQ]]);
  damage = 0;
  events = [];
  get cols() {
    return this.tiles[0].length;
  }
  get rows() {
    return this.tiles.length;
  }
  tile(A, V) {
    return A < 0 || A >= this.cols || V >= this.rows || V < 0
      ? bV
      : this.tiles[V][A];
  }
  blocked(A, V) {
    const q = this.tile(A, V);
    return q !== 0 && q !== iV;
  }
  solid(A, V) {
    for (let q = Math.floor((V - uq) / Y); q * Y < V; q++)
      for (let g = Math.floor((A - YV) / Y); g * Y < A + YV; g++)
        if (this.blocked(g, q)) return !0;
    return !1;
  }
  event(A, V = 1, q = this.x, g = this.y) {
    this.events.push({ type: A, x: q, y: g, force: V });
  }
  impact(A, V) {
    A <= V || this.recordDamage(Math.ceil((A - V) / 2));
  }
  recordDamage(A) {
    (this.damage += A),
      this.events.push({ type: "impact", damage: A, x: this.x, y: this.y });
  }
  tick(A, V) {
    this.events.length = 0;
    if (this.seam && ((!A.dir && !A.down && !A.up) || A.pressed || A.jump ||
        ++this.seam.age > seamWindow))
      this.seam = undefined;
    const q = this.x,
      g = this.y,
      { dir: M, down: B, up: Q } = A,
      C = Math.floor((this.y - 0.01) / Y),
      I =
        (this.grounded || this.climbing) && this.y % Y === 0
          ? this.ladderBelow(this.y)
          : -1,
      o = this.climbing ? this.climbingX : I >= 0 ? I : Math.floor(this.x / Y),
      i =
        this.onLadder(o, C) || this.onLadder(o, Math.floor((this.y - uq) / Y)),
      h = i || I >= 0 || this.climbing,
      w = Math.floor(this.x / Y),
      D = this.y / Y - 3,
      G =
        !!Q &&
        !M &&
        !B &&
        !A.jump &&
        !A.pressed &&
        !h &&
        this.grounded &&
        this.y % Y === 0 &&
        this.blocked(w, this.y / Y) &&
        this.blocked(w, D),
      U = A.jump || (!!Q && !h),
      a = Math.floor((this.x + M * (YV + 4)) / Y),
      s =
        this.grounded &&
        M &&
        this.blocked(a, this.y / Y - 1) &&
        !this.blocked(a, this.y / Y - 2) &&
        !this.blocked(a, this.y / Y - 3) &&
        !this.solid(this.x, this.y - Y),
      S = A.pressed || (!!Q && !this.upHeld && !h && !s && !G);
    // A rung supplies motion only while attached. Leave it at rest or jump normally.
    if (this.climbing) this.vy = 0;
    if (
      ((this.upHeld = !!Q),
      (this.buffer = S ? 0.12 : this.buffer - YA),
      (this.grounded || this.climbing) &&
        (this.extraJumps = this.jumpCount - 1),
      (this.grace = this.grounded || this.climbing ? 0.092 : this.grace - YA),
      (this.squash = Math.max(0, this.squash - YA * 8)),
      (this.climbing =
        !M &&
        !A.jump &&
        !A.pressed &&
        ((i && (!!Q || B || this.climbing)) || (I >= 0 && B))),
      this.climbing)
    ) {
      (this.climbingX = o),
        (this.grace = 0.092),
        (this.vx = 0),
        (this.vy = (+!!B - +!!Q) * this.climbSpeed),
        this.vy < 0 &&
          this.y + this.vy * YA <= C * Y + rungEpsilon &&
          !this.onLadder(o, C - 1) &&
          ((this.y = C * Y), (this.vy = 0), (this.climbing = !1));
      const m = this.x + Gq((o + 0.5) * Y - this.x, -1, 1);
      this.solid(m, this.y) || (this.x = m);
    } else
      this.buffer > 0 &&
        (this.grace > 0 || this.extraJumps > 0) &&
        (this.grace <= 0 && this.extraJumps--,
        (this.vy = -this.jumpSpeed(V)),
        (this.grace = this.buffer = 0),
        (this.grounded = !1),
        this.event("jump"),
        this.lifetime.jumps++);
    !this.climbing &&
      !U &&
      this.vy < 0 &&
      (this.vy = Math.min(0, this.vy + V.gravity * YA * 2)),
      (this.jet = V.thrust && U && !this.grounded && this.vy >= -SQ),
      this.jet
        ? ((this.vy = Math.max(-SQ, this.vy - LI(V.gravity) * YA)),
          this.event("jet"))
        : this.climbing || (this.vy = Math.min(480, this.vy + V.gravity * YA)),
      M && (this.facing = M);
    const K = M * V.speed,
      p =
        (M ? (this.vx * M < 0 ? V.brake : V.accel) : V.brake) *
        YA *
        (this.grounded ? 1 : M ? V.air / 100 : 0.28);
    this.vx += Gq(K - this.vx, -p, p);
    const R = this.x + this.vx * YA;
    let j = this.solid(R, this.y);
    const T = Math.floor((R + M * YV) / Y),
      x = this.y / Y - 1;
    (!this.grounded || (M && M !== this.lastStep?.dir)) &&
      (this.lastStep = void 0),
      j &&
        this.grounded &&
        M &&
        this.vx * M > 0 &&
        (Q || this.stair(T, x, M)) &&
        !this.solid(R, this.y - Y) &&
        !this.solid(this.x, this.y - Y) &&
        ((this.lastStep = { x: T, y: x, dir: M }), (this.y -= Y), (j = !1));
    const L = j && this.vx * M > 0;
    (!L || this.dirtSpeed * M <= 0) && (this.dirtSpeed = 0),
      L && !this.dirtSpeed && (this.dirtSpeed = this.vx),
      j
        ? ((this.x =
            this.vx > 0
              ? Math.floor((R + YV) / Y) * Y - YV
              : Math.ceil((R - YV) / Y) * Y + YV),
          V.damage && this.impact(Math.abs(this.vx), 120),
          (this.vx = 0))
        : (this.x = R);
    const H = this.grounded;
    let P = this.y + this.vy * YA;
    // Fractional ladder steps can finish just shy of a tile boundary.
    // Count exact foot contact on this tick, without advancing through the floor.
    if (this.climbing) {
      const rung = Math.round(P / Y) * Y;
      if (Math.abs(P - rung) < rungEpsilon) P = rung;
    }
    if (((this.grounded = !1), this.vy < 0 && this.solid(this.x, P))) {
      for (const m of [-1, 1, -2, 2])
        if (!this.solid(this.x + m, this.y) && !this.solid(this.x + m, P)) {
          this.x += m;
          break;
        }
    }
    if (
      ((!this.climbing &&
        this.vy > 0 &&
        this.y <= Math.floor(P / Y) * Y &&
        (this.ladderBelow(P) >= 0 || (!B && this.bridgeBelow(P)))) ||
      this.solid(this.x, this.climbing && this.vy > 0 ? P + rungEpsilon : P)
        ? (this.vy > 0
            ? ((this.y = Math.floor(P / Y) * Y),
              (this.grounded = !0),
              !H &&
                !this.climbing &&
                this.vy > 65 &&
                ((this.squash = Math.min(1, this.vy / 230)),
                this.event("land", this.squash),
                V.damage && this.impact(this.vy, Math.max(275, V.jump + 14))))
            : (this.vy < 0 && !this.climbing && this.lifetime.helmets++,
              (this.y = Math.ceil((P - uq) / Y) * Y + uq)),
          (this.vy = 0))
        : (this.y = P),
      this.climbing &&
        !this.vy &&
        (this.grounded = this.solid(this.x, this.y + 0.01)),
      this.grounded &&
        (this.step += Math.min(17, Math.abs(this.vx) * 0.13) * YA),
      this.climbing)
    )
      this.dig = null;
    else if (G && this.grounded && !this.vx && Math.floor(this.x / Y) === w)
      this.excavate(w, D, 0, V, !0);
    else if (this.grounded && B && !M && !this.vx) {
      const m = Math.floor(this.x / Y),
        c = this.y / Y,
        Z = m * Y + Y / 2,
        r = this.x + Gq(Z - this.x, -0.8, 0.8);
      this.solid(r, this.y) || (this.x = r), this.excavate(m, c, 0, V);
    } else
      this.grounded && L
        ? this.excavate(
            Math.floor((this.x + M * (YV + 1)) / Y),
            this.y / Y - 1,
            M,
            V,
          )
        : (this.dig = null);
    (this.lifetime.distance += Math.hypot(this.x - q, this.y - g) / Y),
      (this.lifetime.deepest = Math.max(
        this.lifetime.deepest,
        Math.round(this.y / Y) - t,
      ));
  }
  get damagePerHit() {
    return si;
  }
  get drillPenetration() {
    return 0;
  }
  blockAt(A, V) {
    return ai(this.tile(A, V));
  }
  hitsAt(A, V) {
    return NI(this.blockAt(A, V), this.damagePerHit, this.drillPenetration);
  }
  excavate(A, V, q, g, M = !1) {
    const B = q ? [V, V - 1] : [V];
    if (
      B.every((a) => !this.tile(A, a)) ||
      B.some((a) => this.tile(A, a) && !this.canCut(A, a))
    ) {
      if (B.some(row => this.tile(A, row))) this.seam = undefined;
      this.dig = null;
      return;
    }
    if (
      !this.dig ||
      this.dig.x !== A ||
      this.dig.y !== V ||
      this.dig.dir !== q
    ) {
      const a = Math.max(...B.map((s) => this.hitsAt(A, s)));
      const seam = seamFace(this, A, B, a);
      this.seam = undefined;
      this.dig = {
        seam,
        x: A,
        y: V,
        dir: q,
        upwards: M,
        elapsed: 0,
        engaged: !1,
        blocked: !Number.isFinite(a),
        hits: a,
        landed: 0,
        soil: B.every((s) => !this.tile(A, s) || this.tile(A, s) === mA),
      };
    }
    const Q = this.dig;
    if (Q.blocked) return;
    Q.elapsed++;
    const C = zI(g),
      I = Q.hits < Xq ? 0 : g.delay / (YA * 1e3);
    Q.engaged = Q.elapsed >= I;
    if (Q.seam && !Q.landed) Q.seam.rate = seamRate(BC(g), Q.seam.level);
    const o = Q.soil ? C * 0.065 : C / Xq,
      i = Q.hits * o,
      h = Q.hits === 1 ? o : Math.max(o, Math.min(I, i - Q.hits + 1)),
      level = Q.seam?.level ?? 0,
      // Keep the original first impact. Schedule subsequent impacts from
      // that same origin so fractional tick intervals never accumulate drift.
      w = !Q.landed ? h : level
        ? h + Q.landed / (YA * Q.seam.rate)
        : h + ((i - h) * Q.landed) / (Q.hits - 1);
    if (Q.elapsed + 1e-9 < w) return;
    Q.landed++;
    const D = A * Y + 8 - q,
      G = V * Y + (M ? Y - 2 : q ? 4 : 2),
      U = Q.landed === Q.hits;
    if (
      (this.events.push({
        type: U ? "cut" : "chip",
        level,
        x: D,
        y: G,
        dir: q,
        upwards: M,
        force: Q.hits < Xq ? 0.55 : 1,
      }),
      U)
    ) {
      const a = new Map();
      for (const s of B) {
        const S = this.tiles[s][A];
        if (!S) continue;
        this.mined++, this.lifetime.blocks++;
        const K =
          S === VIOLET_CORE || S === DENSE_WOLFRAM
            ? yq
            : S === DENSE_IRON
              ? IRON
              : (yE.get(S)?.drop ?? (S === OA || S === IV ? zV : S));
        if (nB(K) || UV.has(K))
          for (
            let l = 0;
            l <
            (S === VIOLET_CORE
              ? 3
              : S === WB || S === DENSE_IRON || S === DENSE_WOLFRAM
                ? 2
                : 1);
            l++
          )
            this.collect(K, A, s) && UV.has(K) && a.set(K, (a.get(K) ?? 0) + 1);
        this.placedSolids.delete(s * this.cols + A);
        if (S === ICE) releaseIce(this, A, s, "break", true);
        else this.tiles[s][A] = 0;
        if (S === RETURN_HATCH) deployServiceLadder(this, A, s);
        if (freightCase(S)) openFreightCase(this, A, s, S);
        if (S === FROST_CASE) openFrostCase(this, A, s);
      }
      if (Q.seam) {
        Q.seam.total += a.get(Q.seam.ore) ?? 0;
        this.seam = Q.seam;
      }
      q && Q.hits < Xq && (this.vx = this.dirtSpeed),
        (this.dirtSpeed = 0),
        this.cutFinished(A, V),
        a.size && this.events.push({ type: "reward", loot: a, x: D, y: G }),
        (this.dig = null);
    }
  }
}
const PA = 10,
  Aq = 14,
  Gg = 21,
  Sq = 22,
  pE = 23,
  eM = 24,
  wE = 25,
  LE = [
    { id: Gg, name: "Wolfram plate", ore: yq, w: 2, h: 1, stack: 4, price: 82 },
    { id: Sq, name: "Rubber seal", ore: rq, w: 1, h: 1, stack: 6, price: 44 },
    { id: pE, name: "Copper coil", ore: Lq, w: 1, h: 1, stack: 4, price: 62 },
    {
      id: eM,
      name: "Ceramic sleeve",
      ore: qE,
      w: 1,
      h: 1,
      stack: 4,
      price: 128,
    },
  ],
  uI = [
    { input: zV, product: AV },
    { input: AV, product: JV },
  ],
  HM = (E) => uI.find((A) => A.input === E)?.product,
  WM = [
    { id: NV, name: OV.glass, inputs: [JV], w: 1, h: 1, stack: 12, price: 10 },
    { id: Rq, name: OV.brick, inputs: [mq], w: 1, h: 1, stack: 12, price: 9 },
    { id: Fq, name: OV.paver, inputs: [AV], w: 1, h: 1, stack: 12, price: 8 },
  ],
  dC = (E) => WM.some((A) => A.id === E),
  PC = (E) => LE.some((A) => A.id === E),
  Ng = {
    heat: {
      name: "Heat baffle",
      flavor: "The paint goes first. That’s your cue.",
      effect: "Halves damage from steam vents.",
      parts: [
        [Gg, 2],
        [Sq, 1],
      ],
    },
    arc: {
      name: "Insulated harness",
      flavor: "Tested on a volunteer. Twice.",
      effect: "Halves damage from electrical arcs.",
      parts: [
        [pE, 2],
        [eM, 1],
      ],
    },
  },
  RM = Object.keys(Ng),
  mQ = (E, A = 1) => ({ tag: "ore", product: E, count: A }),
  xq = [
    {
      ...mQ(CONTACTS, 2),
      id: SILVER,
      name: "Silver",
      w: 1,
      h: 1,
      stack: 3,
      price: 23,
    },
    { id: CONTACTS, name: "Silver contacts", w: 1, h: 1, stack: 4, price: 56 },
    {
      ...mQ(IRON_INGOT, 2),
      id: IRON,
      name: "Iron",
      w: 1,
      h: 1,
      stack: 4,
      price: 9,
    },
    { id: IRON_INGOT, name: "Iron ingot", w: 2, h: 1, stack: 3, price: 26 },
    { id: COAL, name: "Coal", w: 1, h: 1, stack: 12, price: 4 },
    { id: CHARCOAL, name: "Charcoal", w: 1, h: 1, stack: 6, price: 3 },
    { id: mA, name: OV.dirt, w: 1, h: 1, stack: 400, price: 1, lot: 10 },
    ...WM,
    ...LE,
    { id: rq, name: "Sulphur", w: 1, h: 1, stack: 6, price: 24 },
    { id: yq, name: "Wolfram", w: 2, h: 1, stack: 3, price: 65 },
    { id: Lq, name: "Malachite", w: 1, h: 1, stack: 4, price: 46 },
    { id: qE, name: "Fluorite", w: 2, h: 2, stack: 2, price: 105 },
    { id: iE, name: "Coil shell", w: 1, h: 1, stack: 3, price: 36 },
    { id: Aq, name: "Tomato", w: 1, h: 1, stack: 6, price: 8 },
    { ...mQ(wE), id: HA, name: "Gold", w: 2, h: 1, stack: 2, price: 60 },
    { id: RA, name: "Wood", w: 3, h: 1, stack: 80, price: 4 },
    { id: oA, name: "Biomass", w: 1, h: 1, stack: 8, price: 5 },
    { id: VA, name: "Scrap", w: 1, h: 1, stack: 20, price: 8 },
    { ...mQ(PA, 2), id: CA, name: "Copper", w: 1, h: 1, stack: 4, price: 12 },
    { id: VV, name: "Azurite", w: 2, h: 2, stack: 1, price: 42 },
    { id: wE, name: "Gold ingot", w: 2, h: 1, stack: 3, price: 80 },
    { id: PA, name: "Copper ingot", w: 2, h: 1, stack: 3, price: 34 },
  ];
function freightValue(item, count) {
  return Math.floor(count / (item.lot ?? 1)) * item.price;
}
function freightRate(item) {
  return item.price + " ¤ " + (item.lot ? "per " + item.lot : "each");
}
function ki(E) {
  const A = xq.find((q) => q.id === E);
  if (A && "tag" in A && A.tag === "ore") return A;
  const V = LE.find((q) => q.ore === E);
  if (V) return mQ(V.id);
}
function qM(E) {
  const A = WM.find((V) => V.inputs.some((q) => q === E));
  return A ? { product: A.id, count: 1 } : ki(E);
}
const Vg = (E) => xq.some((A) => A.id === E),
  dI = [...new Set(xq.flatMap((E) => ("tag" in E ? [E.product] : [])))],
  RQ = (E) => dI.includes(E),
  QC = [
    { id: SENSOR, name: "Vibration sensor", w: 1, h: 1, stack: 1, price: 0 },
    { id: dq, name: "Tomato seeds", w: 1, h: 1, stack: 1, price: 0 },
    { id: Kq, name: "Drinking water", w: 1, h: 1, stack: 8, price: 0 },
    { id: eq, name: "Seismic charge", w: 1, h: 1, stack: 8, price: 0 },
    { id: _V, name: "Ladder kit", w: 1, h: 2, stack: 24, price: 0 },
    { id: vV, name: "Checkpoint kit", w: 1, h: 1, stack: 8, price: 0 },
    { id: lV, name: "Folding bench", w: 1, h: 1, stack: 1, price: 0 },
    { id: mV, name: "Empty bucket", w: 1, h: 1, stack: 1, price: 0 },
    { id: RV, name: "Water bucket", w: 1, h: 1, stack: 1, price: 0 },
    { id: fq, name: "Grow bed", w: 1, h: 1, stack: 3, price: 0 },
    { id: jV, name: "Planks", w: 1, h: 1, stack: 48, price: 0 },
    ...MC.filter((E) => !Vg(Wq[E])).map((E) => ({
      id: Wq[E],
      name: OV[E],
      w: 1,
      h: E === "brace" ? 2 : 1,
      stack: IE(E) ? 12 : 99,
      price: 0,
    })),
  ],
  CC = [...xq, ...QC],
  FQ = (E) => CC.some((A) => A.id === E);
function $(E) {
  const A = CC.find((V) => V.id === E);
  if (!A) throw Error("Unknown cargo");
  return A;
}
function qg(E) {
  return $(E).h > $(E).w;
}
function hB(E, A) {
  return $(E).w === $(E).h || A === qg(E);
}
function hV(E) {
  const { w: A, h: V } = $(E.id);
  return E.turned ? { w: V, h: A } : { w: A, h: V };
}
class $q {
  cols;
  slots;
  used = new Set();
  height;
  pieces = [];
  masks = [];
  constructor(A, V = 6, q) {
    (this.cols = V), (this.slots = q), (this.height = A);
  }
  get rows() {
    return this.height();
  }
  get capacity() {
    return this.slots?.size ?? this.cols * this.rows;
  }
  get items() {
    return this.pieces;
  }
  get occupied() {
    return this.pieces.reduce((A, V) => {
      const q = $(V.id);
      return A + q.w * q.h;
    }, 0);
  }
  get size() {
    return this.pieces.length;
  }
  get(A) {
    return this.pieces.reduce((V, q) => V + (q.id === A ? q.count : 0), 0);
  }
  mark(A, V) {
    const { w: q, h: g } = hV(A),
      M = ((1 << q) - 1) << A.x;
    if (this.slots || this.cols > 32) {
      for (let B = A.y; B < A.y + g; B++)
        for (let Q = A.x; Q < A.x + q; Q++) {
          const C = B * this.cols + Q;
          V ? this.used.add(C) : this.used.delete(C);
        }
      return;
    }
    for (let B = A.y; B < A.y + g; B++)
      this.masks[B] = V ? this.masks[B] | M : this.masks[B] & ~M;
  }
  open(A, V, q, g) {
    if (
      !Number.isInteger(A) ||
      !Number.isInteger(V) ||
      A < 0 ||
      V < 0 ||
      A + q > this.cols ||
      V + g > this.rows
    )
      return !1;
    if (this.slots || this.cols > 32) {
      for (let B = V; B < V + g; B++)
        for (let Q = A; Q < A + q; Q++) {
          const C = B * this.cols + Q;
          if ((this.slots && !this.slots.has(C)) || this.used.has(C)) return !1;
        }
      return !0;
    }
    const M = ((1 << q) - 1) << A;
    for (let B = V; B < V + g; B++) if (this.masks[B] & M) return !1;
    return !0;
  }
  find(A) {
    const { w: V, h: q } = $(A);
    for (let g = 0; g < this.rows; g++)
      for (let M = 0; M < this.cols; M++) {
        if (this.open(M, g, V, q))
          return { id: A, x: M, y: g, turned: !1, count: 0 };
        if (V !== q && this.open(M, g, q, V))
          return { id: A, x: M, y: g, turned: !0, count: 0 };
      }
  }
  canAdd(A) {
    const { stack: V } = $(A);
    return this.pieces.some((q) => q.id === A && q.count < V) || !!this.find(A);
  }
  add(A, V = 1) {
    if (!Number.isInteger(V) || V < 0) throw Error("Invalid quantity");
    const { stack: q } = $(A);
    let g = V;
    for (; g > 0; ) {
      let M = this.pieces.find((Q) => Q.id === A && Q.count < q);
      if (!M) {
        if (((M = this.find(A)), !M)) break;
        this.pieces.push(M), this.mark(M, !0);
      }
      const B = Math.min(g, q - M.count);
      (M.count += B), (g -= B);
    }
    return V - g;
  }
  receiveTarget(A, { x: V, y: q }, g) {
    const { w: M, h: B, stack: Q } = $(A),
      C = this.pieces.find((I) => {
        if (I.id !== A || I.count === Q) return !1;
        const o = hV(I);
        return V >= I.x && V < I.x + o.w && q >= I.y && q < I.y + o.h;
      });
    if (C) return C;
    for (const I of g === void 0 ? [!1, !0] : [g]) {
      const o = I ? B : M,
        i = I ? M : B;
      for (let h = 0; h < i; h++)
        for (let w = 0; w < o; w++)
          if (this.open(V - w, q - h, o, i))
            return { id: A, x: V - w, y: q - h, turned: I, count: 0 };
    }
    if (!this.slots)
      return (
        this.pieces.find((I) => I.id === A && I.count < Q) ??
        (g === void 0 ? this.find(A) : void 0)
      );
  }
  receive(A, V, q, g) {
    if (!q || !Number.isInteger(V) || V <= 0) return this.add(A, V);
    const M = this.receiveTarget(A, q, g);
    if (!M) return 0;
    M.count || (this.pieces.push(M), this.mark(M, !0));
    const B = Math.min($(A).stack - M.count, V);
    return (M.count += B), B + this.add(A, V - B);
  }
  set(A, V) {
    if (!Number.isInteger(V) || V < 0) throw Error("Invalid quantity");
    let q = this.get(A) - V;
    if (q < 0) {
      const g = this.pieces.map((B) => ({ ...B })),
        M = -q - this.add(A, -q);
      if (M && (!this.sort() || this.add(A, M) !== M))
        throw (this.restore(g), Error("Cargo does not fit"));
    }
    for (let g = this.pieces.length - 1; g >= 0 && q > 0; g--) {
      const M = this.pieces[g];
      if (M.id !== A) continue;
      const B = Math.min(M.count, q);
      (M.count -= B), (q -= B), M.count || this.takeStack(g);
    }
  }
  distribute(A, V, q, g, M) {
    const B = this.pieces[A];
    if (
      !B ||
      !Number.isSafeInteger(M) ||
      M <= 0 ||
      M > B.count ||
      !Number.isInteger(V) ||
      !Number.isInteger(q)
    )
      return 0;
    const Q = this.pieces.find((C) => {
      const I = hV(C);
      return V >= C.x && V < C.x + I.w && q >= C.y && q < C.y + I.h;
    });
    if (Q) {
      if (
        Q === B ||
        Q.id !== B.id ||
        ((M = Math.min(M, $(B.id).stack - Q.count)), !M)
      )
        return 0;
      Q.count += M;
    } else {
      const C = { id: B.id, x: V, y: q, turned: g, count: M },
        { w: I, h: o } = hV(C);
      if (!this.open(V, q, I, o)) return 0;
      this.pieces.push(C), this.mark(C, !0);
    }
    return this.consume(A, M), M;
  }
  consume(A, V) {
    const q = this.pieces[A];
    return !q || !Number.isInteger(V) || V <= 0 || q.count < V
      ? !1
      : (V === q.count ? this.takeStack(A) : (q.count -= V), !0);
  }
  takeStack(A) {
    const V = this.pieces[A];
    if (V) return this.mark(V, !1), this.pieces.splice(A, 1), V;
  }
  delete(A) {
    this.set(A, 0);
  }
  clear() {
    (this.pieces = []), this.used.clear(), (this.masks = []);
  }
  fabricate(A, V, q, g, returns = []) {
    const M = new $q(() => this.rows, this.cols, this.slots);
    M.restore([...this.items]);
    for (const [B, Q] of A) {
      if (!Number.isSafeInteger(Q) || Q < 1 || Q > M.get(B)) return !1;
      M.set(B, M.get(B) - Q);
    }
    if (g) {
      for (const { id: B } of [...M.items, ...g.items])
        if (M.get(B) !== g.get(B)) return !1;
      M.restore([...g.items]);
    }
    if (V === void 0) {
      if (q !== 0) return !1;
    } else if (!Number.isSafeInteger(q) || q < 1 || M.add(V, q) !== q)
      return !1;
    for (const [id, count] of returns)
      if (
        !Number.isSafeInteger(count) ||
        count < 1 ||
        M.add(id, count) !== count
      )
        return false;
    return this.restore([...M.items]), !0;
  }
  canMove(A, V, q, g) {
    const M = this.pieces[A];
    if (!M) return !1;
    const { w: B, h: Q } = hV({ id: M.id, turned: g });
    this.mark(M, !1);
    const C = this.open(V, q, B, Q);
    return this.mark(M, !0), C;
  }
  move(A, V, q, g) {
    if (!this.canMove(A, V, q, g)) return !1;
    const M = this.pieces[A];
    return (
      this.mark(M, !1),
      Object.assign(M, { x: V, y: q, turned: g }),
      this.mark(M, !0),
      !0
    );
  }
  sort() {
    if (this.slots) return !1;
    const A = [...CC].sort((q, g) => g.w * g.h - q.w * q.h),
      V = { id: VV, x: this.cols - 2, y: this.rows - 2, count: 1, turned: !1 };
    for (const q of this.capacity - this.occupied >= 4 ? [!0, !1] : [!1]) {
      const g = new $q(this.height, this.cols, this.slots);
      if (
        (q && g.mark(V, !0),
        !A.some((M) => {
          const B = this.get(M.id);
          return g.add(M.id, B) !== B;
        }))
      )
        return (
          q && g.mark(V, !1),
          (this.pieces = g.pieces),
          (this.masks = g.masks),
          (this.used = g.used),
          !0
        );
    }
    return !1;
  }
  restore(A) {
    if (!Array.isArray(A) || A.length > this.capacity)
      throw Error("Invalid cargo");
    const V = new $q(this.height, this.cols, this.slots);
    for (const { id: q, count: g, x: M, y: B, turned: Q } of A) {
      const { w: C, h: I } = hV({ id: q, turned: Q });
      if (
        typeof Q != "boolean" ||
        !Number.isInteger(g) ||
        g <= 0 ||
        g > $(q).stack ||
        !V.open(M, B, C, I)
      )
        throw Error("Invalid cargo");
      const o = { id: q, x: M, y: B, turned: Q, count: g };
      V.mark(o, !0), V.pieces.push(o);
    }
    (this.pieces = V.pieces), (this.masks = V.masks), (this.used = V.used);
  }
}
function LA(E) {
  return (A) => (
    (E = (Math.imul(E, 1664525) + 1013904223) >>> 0),
    Math.floor((E / 4294967296) * A)
  );
}
