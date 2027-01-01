const nM = 20,
  _A = {
    surface: {
      rock: 300,
      rift: 404,
      deep: 544,
      fault: 704,
      lower: 1000,
      cold: 2000,
      bottom: 2552,
    },
    dive: { rock: 69, rift: 176, deep: 292, bottom: 420 },
  },
  JQ = [
    "",
    "Topsoil",
    "Grey rock",
    "Svavel Rift",
    "Norrsken Deep",
    "Faulted rock",
    "Lower Svavel Rift",
    "Lower Norrsken",
  ];
function kg(E, A, V) {
  const q = E ? _A.dive : _A.surface,
    g = ((Math.imul(E ? 0 : V, 2654435761) >>> 0) / 4294967296) * Math.PI * 2;
  function M(B, Q) {
    const C = g + Q;
    return (
      B +
      Math.round(
        nM / 2 +
          5.5 * Math.sin(A * 0.063 + C) +
          3 * Math.sin(A * 0.16 + C * 2.7) +
          1.5 * Math.sin(A * 0.41 + C * 4.3),
      )
    );
  }
  return {
    rock: M(q.rock, 0),
    rift: M(q.rift, 2),
    deep: M(q.deep, 4),
    ...(!E ? { fault: M(q.fault, 6), lower: M(q.lower, 8), cold: M(q.cold, 10) } : {}),
    bottom: q.bottom,
  };
}
function NB(E, A, V, q) {
  if (A < (E ? _A.dive : _A.surface).rift) return 0;
  const g = kg(E, V, q);
  if (!E && A >= g.cold) return 7;
  if (!E && A >= g.fault) return A >= g.lower ? 6 : 5;
  return A >= g.deep ? 4 : A >= g.rift ? 3 : 0;
}
function Pg(E) {
  return E === rq || E === yq || E === Lq || E === qE;
}
function PI(E, A, V) {
  const {
      rift: q,
      deep: g,
      bottom: M,
    } = A ? _A.dive : { ..._A.surface, bottom: 704 },
    B = LA(V ^ 4291763),
    Q = E[0].length,
    C = Array.from({ length: Q }, (I, o) => kg(A, o, V));
  for (let I = t + q - 2; I < E.length; I++)
    for (let o = 0; o < Q; o++)
      E[I][o] = I >= t + M || (A && (!o || o === Q - 1)) ? bV : B(15) ? OA : IV;
  for (const I of [!1, !0]) {
    let o = function (D, G, U = 0) {
        const a = C[D];
        return (
          G >= t + (I ? a.deep : a.rift) + U && G < t + (I ? M : a.deep) - U
        );
      },
      i = function (D, G, U, a) {
        for (let s = G - a; s <= G + a; s++)
          for (let S = D - U; S <= D + U; S++) {
            if (S < 1 || S >= Q - 1 || !o(S, s, 1)) continue;
            const K = (S - D) / U,
              l = (s - G) / a;
            K * K + l * l < 0.92 + B(20) / 100 && (E[s][S] = 0);
          }
      };
    const h = t + (I ? g : q),
      w = t + (I ? M : g + nM);
    for (let D = 0; D < (3 * Q) / 5; D++) {
      let G = 2 + B(Q - 4),
        U = h + 4 + B(w - h - 8);
      for (let a = 0; a < 3; a++)
        i(G, U, I ? 2 + B(3) : 5 + B(6), I ? 4 + B(6) : 2 + B(3)),
          (G += I ? B(5) - 2 : 5),
          (U += I ? 4 : B(5) - 2);
    }
    for (let D = 0; D < (Q * (w - h)) / 43; D++) {
      const G = 1 + B(Q - 6),
        U = h + B(w - h - 2),
        a = I ? (B(3) ? Lq : qE) : B(3) ? rq : yq,
        s = 2 + B(3);
      for (let S = 0; S < s; S++) {
        const K = Math.min(w - 1, U + (I ? S : B(2))),
          l = E[K],
          p = G + (I ? B(2) : S);
        l[p] === OA && o(p, K) && (l[p] = a);
      }
    }
    for (let D = h + 5; D < w - 2; D++)
      for (let G = 2; G < Q - 5; G++)
        E[D][G] !== OA ||
          !o(G, D, 4) ||
          (I
            ? !E[D][G + 1] &&
              !E[D][G + 2] &&
              !E[D][G + 3] &&
              !B(8) &&
              (E[D][G] = Bq)
            : !E[D - 1][G] &&
              !E[D - 2][G] &&
              !E[D - 3][G] &&
              !B(7) &&
              (E[D][G] = PV));
  }
  for (const I of [rq, yq, Lq, qE]) {
    const o = I === rq || I === yq ? q : g,
      i = A ? B(3) : 3 + B(4);
    for (let h = 0; h < i; h++)
      for (let w = 0; w < 12; w++) {
        const D = 1 + B(Q - 2),
          G = t + 18 + B(o - 18);
        if (
          !(E[G][D] !== mA && E[G][D] !== OA) &&
          !E.slice(G - 1, G + 2).some((U) => U.slice(D - 1, D + 2).some(Pg))
        ) {
          E[G][D] = I;
          break;
        }
      }
  }
}
const li = { heat: "Heat vent", arc: "Arc node", impact: "Impact" },
  fI = 0.56,
  OB = 0.81;
function cQ(E, A, V, q) {
  const g = E[V][A] === PV,
    M = (q / (g ? 4.6 : 3.8) + (A * 0.387 + V * 0.173)) % 1;
  let B = 0;
  for (let Q = 1; Q <= (g ? 4 : 6); Q++) {
    const C = g ? E[V - Q]?.[A] : E[V][A + Q];
    if (C !== 0 && C !== iV) break;
    B = Q;
  }
  return { x: A, y: V, heat: g, length: B, phase: M };
}
function mi(E, A, V, q) {
  const g = Math.floor((A - YV) / Y),
    M = Math.floor((A + YV - 0.01) / Y),
    B = Math.floor((V - uq) / Y),
    Q = Math.floor((V - 0.01) / Y);
  let C;
  function I(o) {
    if (!(o.phase < fI)) {
      if (o.phase >= OB) return o;
      C = o;
    }
  }
  for (let o = g; o <= M; o++)
    for (let i = Q + 1; i <= Q + 4; i++) {
      if (E[i]?.[o] !== PV) continue;
      const h = cQ(E, o, i, q);
      if (i - h.length <= Q && I(h)) return h;
    }
  for (let o = B; o <= Q; o++)
    for (let i = g - 6; i < g; i++) {
      if (E[o]?.[i] !== Bq) continue;
      const h = cQ(E, i, o, q);
      if (i + h.length >= g && I(h)) return h;
    }
  return C;
}
const iA = 192,
  KA = iA + 70,
  TE = 8,
  oE = 4,
  DA = KA + TE - 1,
  SE = t + 2,
  ZA = t + oE,
  IC = (iA + 7) * Y,
  Ri = (iA + 9.5) * Y,
  _E = (KA - 2) * Y,
  tQ = KA - 1,
  oC = 4,
  DM = 4,
  Fi = KA + 1,
  Ji = 1,
  uV = [KA + 1, KA + 3, KA + 5],
  CV = 480,
  EM = t + _A.surface.bottom + 2;
function jE(E, A = 0) {
  return kg(!1, E, A).rock;
}
const gM = DA + 8,
  uM = [6, 6, 7, 7, 7, 6, 5, 4, 3, 2, 1];
function rA(E, A = 0) {
  const V = Math.max(iA - E - 6, E - DA - 18);
  if (V > 0) {
    const g = A * (E < iA ? 37e-5 : 59e-5),
      M =
        3.3 +
        2.25 * Math.sin(V * 0.119 + g) +
        1.4 * Math.sin(V * 0.264 + g * 0.57);
    return t - Math.round(Math.min(V * 0.52, Math.max(0, M)));
  }
  E -= iA;
  const q =
    E < 19 || E >= 46
      ? 0
      : E === 19 || E === 45
        ? 1
        : E < 31 || E >= 43
          ? 2
          : E === 31 || E === 42
            ? 3
            : 4;
  return t - q;
}
const ci = [
  [3, 3, VA],
  [4, 3, VA],
  [5, 4, VA],
  [13, 2, VA],
  [16, 5, VA],
  [6, 4, oA],
  [10, 2, oA],
  [14, 2, oA],
  [7, 4, oA],
  [3, 6, CA],
  [4, 6, CA],
  [5, 7, CA],
  [6, 7, CA],
  [10, 10, CA],
  [12, 10, CA],
  [13, 10, CA],
  [14, 10, CA],
  [16, 8, CA],
  [17, 8, CA],
  [16, 9, CA],
  [17, 9, CA],
];
function pQ(E = 0, A = !1) {
  const V = LA(E ^ 735017),
    q = Array.from({ length: CV }, (M, B) => t + jE(B, E)),
    g = Array.from({ length: t + 704 + 2 }, (M, B) =>
      Array.from({ length: CV }, (Q, C) =>
        B >= t + _A.surface.rift - 2
          ? bV
          : B < rA(C, E)
            ? 0
            : B < q[C]
              ? mA
              : V(13)
                ? V(21)
                  ? OA
                  : [CA, HA, VV][V(3)]
                : IV,
      ),
    );
  for (let M = 0; M < (A ? 186 : 495); M++) {
    let B = V(CV),
      Q = 7 + V(385);
    const C = V(2) ? 1 : -1;
    for (let I = 0; I < 3; I++) {
      const o = 3 + V(6),
        i = 2 + V(4);
      for (let h = -o; h <= o; h++)
        for (let w = -i; w <= i; w++) {
          const D = B + h,
            G = t + Q + w;
          D < 1 ||
            D >= CV - 1 ||
            G < t + (D >= iA - 5 && D <= DA + 18 ? 17 : 5) ||
            ((h / o) ** 2 + (w / i) ** 2 < 0.88 + V(26) * 0.01 &&
              (g[G][D] = 0));
        }
      (B += C * o), (Q += V(5) - 2);
    }
  }
  for (let M = 0; M < (A ? 1410 : 2520); M++) {
    const B = 1 + V(CV - 5),
      Q = 2 + V(318);
    if (B >= iA - 8 && B <= DA + 18 && Q < 17) continue;
    const C =
      Q < 8
        ? V(3)
          ? VA
          : oA
        : !A && Q > 62 && !V(8)
          ? HA
          : [VA, oA, CA, CA][V(4)];
    for (let I = 0; I < 5; I++) {
      const o = t + Q + V(2),
        i = B + V(4);
      g[o][i] === mA && (g[o][i] = C);
    }
  }
  for (const [M, B] of [
    [3, iA - 8],
    [DA + 19, CV - 4],
  ])
    for (let Q = M; Q < B; Q += 9 + V(6)) {
      const C = Math.max(rA(Q, E), rA(Q + 1, E)) + 1 + V(2);
      for (let I = 0; I < 4; I++) g[C + (I >> 1)][Q + (I % 2)] = VA;
      g[rA(Q + 2, E) + 2][Q + 2] = oA;
    }
  for (const [M, B, Q] of [
    [3, 1, oA],
    [5, 2, oA],
    [6, 2, oA],
    [8, 1, VA],
    [9, 2, oA],
    [12, 3, VA],
    [15, 1, oA],
    [16, 2, oA],
    [4, 7, VA],
    [17, 6, oA],
  ])
    g[t + B][DA + M] = Q;
  for (let M = 7; M <= 15; M++)
    for (let B = 5 + Math.floor(Math.abs(11 - M) * 0.6); B <= 9; B++)
      g[t + B][DA + M] = 0;
  g[t + 10][DA + 11] = VA;
  for (const [M, B, Q] of ci) g[t + B][DA + M] = Q;
  for (const [M, B] of [
    [5, 3],
    [3, 2],
    [4, 2],
    [7, 1],
    [7, 2],
    [8, 2],
    [11, 2],
    [11, 3],
    [13, 3],
    [15, 4],
    [16, 4],
    [17, 3],
  ])
    g[t + B][DA + M] = VA;
  for (const M of [8, 9, 10, 11]) g[t + 14][DA + M] = CA;
  PI(g, false, E);
  if (A)
    for (let y = t; y < t + 704; y++)
      for (let x = 0; x < CV; x++) if (g[y][x] === yq) g[y][x] = rq;
  extendKilometre(g, E);
  extendReturn(g, E);
  extendRefrigeration(g, E);
  return g;
}
class ti extends Si {
  solo = !1;
  stage = "offer";
  beaX = IC;
  get walking() {
    return this.stage === "dig" && this.beaX < _E;
  }
  get onPlot() {
    return this.x >= KA * Y && this.x < (DA + 1) * Y;
  }
  townHint = 0;
  get townBlocked() {
    return this.townHint > 0;
  }
  downCuts = 0;
  sweepHint = 0;
  goldX = -1;
  stepLift = 0;
  throwTime = 0;
  discovered = new Set();
  groveSeed;
  constructor(A = 0, V = !1) {
    super(pQ(A, V)), (this.groveSeed = A), (this.x = Ri), (this.facing = -1);
  }
  get nearBea() {
    const A = Math.abs(this.x - this.beaX) <= 4 * Y;
    return !this.solo && A && this.y === t * Y && this.grounded;
  }
  get cleared() {
    let A = 0;
    for (let V = t; V < ZA; V++)
      for (let q = KA; q <= DA; q++) this.tile(q, V) || A++;
    return A;
  }
  get upperClear() {
    for (let A = KA; A <= DA; A++)
      for (let V = t; V < SE; V++) if (this.tile(A, V)) return !1;
    return !0;
  }
  get lowerStarted() {
    for (let A = KA; A <= DA; A++)
      for (let V = SE; V < ZA; V++) if (!this.tile(A, V)) return !0;
    return !1;
  }
  get bundle() {
    const A = Math.min(1, this.throwTime / Ji),
      V = _E + 10,
      q = t * Y - 18;
    return {
      x: V + ((KA + 0.5) * Y - V) * Math.min(1, A * 1.65),
      y: q + (ZA * Y - 5 - q) * A - 148 * A * (1 - A),
      landed: A === 1,
    };
  }
  get knowsLadders() {
    return (
      this.stage === "ladder" ||
      this.stage === "report" ||
      this.stage === "done"
    );
  }
  get ladderPlacementError() {
    const { x: A, y: V } = this.quickTarget(!0);
    return this.targetError(A, V, !0);
  }
  get sections() {
    let A = 0;
    for (let V = ZA - 1; V >= t && this.onLadder(KA, V); V--) A++;
    return A;
  }
  interact() {
    if (!this.nearBea) return !1;
    if (this.stage === "offer") (this.stage = "dig"), (this.facing = 1);
    else if (this.stage === "report") this.stage = "done";
    else return !1;
    return !0;
  }
  visibleTile(A, V) {
    const q = this.tile(A, V);
    return !UV.has(q) || this.discovered.has(V * this.cols + A)
      ? q
      : V < t + jE(A, this.groveSeed)
        ? mA
        : OA;
  }
  get radius() {
    return 3;
  }
  discover(A, V) {
    const q = V * this.cols + A;
    this.discovered.has(q) ||
      (this.discovered.add(q),
      UV.has(this.tile(A, V)) &&
        this.events.push({
          type: "discover",
          id: this.tile(A, V),
          x: (A + 0.5) * Y,
          y: (V + 0.5) * Y,
        }));
  }
  survey() {
    const A = this.x / Y,
      V = this.y / Y - 0.5;
    for (let q = Math.floor(V) - this.radius; q <= V + this.radius; q++)
      for (let g = Math.floor(A) - this.radius; g <= A + this.radius; g++)
        !this.tiles[q]?.[g] ||
          (g + 0.5 - A) ** 2 + (q + 0.5 - V) ** 2 > this.radius ** 2 ||
          this.discover(g, q);
  }
  jumpSpeed(A) {
    return this.y === ZA * Y && this.tile(Math.floor(this.x / Y), t) === iV
      ? Math.max(
          A.jump,
          Math.sqrt(2 * A.gravity * (oE * Y + 4)) + A.gravity * YA,
        )
      : A.jump;
  }
  stair(A, V, q) {
    return (V < t && V === rA(A, this.groveSeed)) || super.stair(A, V, q);
  }
  townFoundation(x, y) {
    return (
      (x >= iA && x <= tQ && y >= rA(x) && y < t + oC) ||
      (this.stage === "done" &&
        y === ZA &&
        uV.some((left) => x === left || x === left + 1))
    );
  }
  canCut(A, V) {
    return this.townFoundation(A, V)
      ? ((this.townHint = this.stage === "dig" ? 1.5 : YA), !1)
      : this.stage !== "done" && (A < KA || A > DA || V < t || V > ZA)
        ? !1
        : A < KA || A > DA || V < t || V > ZA
          ? !0
          : V === ZA
            ? this.stage === "done" ||
              (A === this.goldX && this.stage === "gold")
            : this.stage === "dig"
              ? V < SE || this.upperClear
              : this.stage === "done";
  }
  cutFinished(A, V) {
    this.stage === "dig" && A >= KA && A <= DA && V >= t && V < ZA
      ? ((this.sweepHint = 0),
        this.dig?.dir === 0 && !this.dig.upwards && this.downCuts++,
        this.cleared === TE * oE &&
          ((this.beaX = _E),
          (this.goldX = A),
          (this.tiles[ZA][A] = HA),
          this.discover(A, ZA),
          (this.stage = "gold"),
          (this.downCuts = 2)))
      : this.stage === "gold" &&
        A === this.goldX &&
        V === ZA &&
        (this.stage = "patch");
  }
  canBuild(A, V) {
    return ["offer", "bench", "saw", "assemble", "fold", "beds"].includes(
      this.stage,
    ) ||
      (A >= iA && A <= tQ && V < t) ||
      (this.stage !== "done" && A >= KA && A <= DA && V < t)
      ? !1
      : A >= KA && A <= DA && V >= t && V <= ZA
        ? this.stage === "dig" && V < SE && this.lowerStarted
          ? !1
          : this.stage === "patch"
            ? A === this.goldX && V === ZA
            : this.stage === "ladder"
              ? A === KA && V === ZA - 1 - this.sections
              : this.stage === "dig" || this.stage === "done"
        : !0;
  }
  targetError(A, V, q = !1) {
    return this.stage === "dig" &&
      A >= KA &&
      A <= DA &&
      V >= t &&
      V < SE &&
      this.lowerStarted
      ? "Keep the top two rows clear."
      : q && !this.knowsLadders
        ? "Use your crafting bench first."
        : !q && this.stage === "ladder"
          ? "Select Ladder on the hotbar, then click to place."
          : q &&
              this.stage === "ladder" &&
              (A !== KA || V !== ZA - 1 - this.sections)
            ? "Build on the ladder outline."
            : super.targetError(A, V, q);
  }
  build(A, V, q = !1) {
    return super.build(A, V, q)
      ? (!q &&
          this.stage === "patch" &&
          A === this.goldX &&
          V === ZA &&
          ((this.stage = "catch"), (this.throwTime = 0)),
        q &&
          this.stage === "ladder" &&
          this.sections === oE &&
          (this.stage = "report"),
        !0)
      : !1;
  }
  quickTarget(A = !1) {
    const V = Math.floor(this.x / Y),
      q = Math.floor((this.y - 1) / Y);
    if (!A && this.stage === "patch") return { x: this.goldX, y: ZA };
    if (A) {
      if (this.stage === "ladder") return { x: KA, y: ZA - 1 - this.sections };
      let B = q;
      for (; B > 0 && this.onLadder(V, B); ) B--;
      return { x: V, y: B };
    }
    const g = Math.floor((this.x + this.facing * (YV - 0.01)) / Y);
    return { x: this.tile(V + this.facing, q) ? V : g + this.facing, y: q };
  }
  canStepUp({ x, y }) {
    return (
      this.grounded &&
      this.y === (y + 1) * Y &&
      Math.abs(this.x - (x + 0.5) * Y) <= Y / 2 &&
      !this.solid(this.x, this.y - Y)
    );
  }
  place(A, V = !1) {
    const { x: q, y: g } = A;
    if (!V && this.canStepUp(A)) {
      if (((this.y -= Y), this.build(q, g))) return (this.stepLift = Y), "";
      this.y += Y;
    }
    return this.build(q, g, V) ? "" : this.targetError(q, g, V);
  }
  tick(A, V) {
    if (this.stage === "offer" && !this.solo) {
      this.events.length = 0;
      return;
    }
    (this.townHint = Math.max(0, this.townHint - YA)),
      this.walking && (this.beaX = Math.min(_E, this.beaX + 150 * YA));
    const q = this.y;
    if (
      ((!A.down || A.dir) && (this.downCuts = 0),
      (this.sweepHint = Math.max(0, this.sweepHint - YA)),
      this.stage === "dig" &&
        this.grounded &&
        this.y === SE * Y &&
        this.x >= KA * Y &&
        this.x < (DA + 1) * Y &&
        A.down &&
        !A.dir &&
        this.downCuts < 2 &&
        !this.upperClear &&
        (this.sweepHint = 1.5),
      super.tick(this.downCuts >= 2 ? { ...A, down: !1 } : A, V),
      this.stage === "catch")
    ) {
      this.throwTime += YA;
      const g = this.bundle;
      if (
        g.landed &&
        Math.abs(this.x - g.x) < Y &&
        Math.abs(this.y - ZA * Y) < Y
      ) {
        this.collect(lV, KA, ZA - 1);
        for (let M = 0; M < DM; M++) this.collect(RA, KA, ZA - 1);
        this.stage = "bench";
      }
    }
    this.survey(),
      q - this.y >= Y && this.grounded && (this.stepLift = Y),
      (this.stepLift = Math.max(0, this.stepLift - 1));
  }
}
const TQ = 12,
  sB = 5,
  DC = DA + 131,
  jQ = 50,
  ZQ = 90,
  _B = ["mess", "pump", "repair", "dispatch"];
function iC(E, A, V, q, g, M, B = CV) {
  const Q = LA(Math.imul(E, 2654435769) ^ Math.imul(A + 1, 2135587861)),
    C = [],
    I = Q(2) ? 1 : -1;
  for (const i of [1, -1]) {
    const h = i === I,
      w = i === 1 ? q : q + M - 1,
      D = i === 1 ? w - (DA + 1) : DC - w,
      G = Math.max(jQ + Q(ZQ - jQ + 1), D <= ZQ ? D : 0);
    for (let U = 1; U <= G; U++) {
      const a = w - U * i;
      if (a < 0 || a >= B) break;
      C.push({ x: a, y: g - (h ? 1 : 2), kind: h ? "pipe" : "cable", dir: i });
    }
  }
  const o = [
    { x: q + 1, y: g },
    { x: q + M - 2, y: g },
  ];
  return { id: A, kind: V, x: q, y: g, w: M, h: sB, lockers: o, leads: C };
}
function pi(E, A) {
  const V = E[0].length,
    q = Math.min(jQ, Math.max(1, Math.floor((V - 16) / 2))),
    g = new Uint16Array(V),
    M = [];
  for (let B = t + 55 - sB - 1; B <= t + 290 && B < E.length; B++) {
    let Q = 0;
    for (let C = V - 1; C >= 0; C--) {
      if (
        ((g[C] = C !== DC && E[B][C] === mA && !A?.at(C, B) ? g[C] + 1 : 0),
        (Q = g[C] >= sB + 2 ? Q + 1 : 0),
        Q < 15 || C + 1 < q)
      )
        continue;
      const I = Math.min(16, Q - 2, V - q - C - 1);
      I >= 13 && M.push({ x: C + 1, y: B, w: I });
    }
  }
  return M;
}
function Ti(E, A, V, q) {
  const g = pi(E, A),
    M = [],
    B = LA(V ^ 1362870807),
    Q = [..._B];
  function C({ x: I, y: o, w: i }) {
    if (!q) return !1;
    for (let h = o - sB - 1; h <= o; h++)
      for (let w = I - 1; w <= I + i; w++) if (q(w, h)) return !0;
    return !1;
  }
  for (let I = 0; I < TQ; I++) {
    const o = [DA + B(52), DC - 57 + B(90), 55 + B(180)],
      i = I === 0 ? DA + 31 : o[I % 3],
      h = t + 65 + I * 20 + B(11) - 5,
      w = 13 + B(4);
    if (I > 0 && I % _B.length === 0)
      for (let K = Q.length - 1; K > 0; K--) {
        const l = B(K + 1);
        [Q[K], Q[l]] = [Q[l], Q[K]];
      }
    const D = M.length ? M[M.length - 1].y + 9 : 0,
      G = g
        .filter(
          ({ x: K, y: l }) =>
            l >= D &&
            Math.abs(l - h) <= 19 &&
            (I > 0 || (K > DA + 1 && K <= DA + 1 + ZQ)),
        )
        .map(({ x: K, y: l, w: p }) => ({
          x: K,
          y: l,
          w: Math.min(p, w),
          distance: Math.abs(K - i) + 5 * Math.abs(l - h) + Math.max(0, w - p),
        }))
        .sort((K, l) => K.distance - l.distance)
        .find((K) => !C(K));
    if (!G) continue;
    const { x: U, y: a, w: s } = G,
      S = iC(V, I, Q[I % _B.length], U, a, s, E[0].length);
    for (let K = a - S.h; K < a; K++) E[K].fill(0, U, U + s);
    M.push(S);
  }
  return M;
}
