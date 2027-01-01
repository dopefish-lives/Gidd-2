class Cg {
  cells;
  width;
  phase = 0;
  constructor(A) {
    (this.width = A[0].length),
      (this.cells = new Uint8Array(A.length * this.width));
  }
  at(A, V) {
    return this.cells[V * this.width + A] || 0;
  }
  // Find one tile of connected liquid without mutating the simulation.
  scoopPlan(x, y) {
    const start = y * this.width + x;
    const queue = [start],
      seen = new Set(queue),
      draws = [];
    let needed = mB;
    for (const index of queue) {
      const amount = Math.min(needed, this.cells[index]);
      if (!amount) continue;
      draws.push([index, amount]);
      needed -= amount;
      if (!needed) return draws;
      const column = index % this.width;
      const neighbors = [index - this.width, index + this.width];
      if (column > 0) neighbors.push(index - 1);
      if (column + 1 < this.width) neighbors.push(index + 1);
      for (const next of neighbors) {
        if (this.cells[next] && !seen.has(next)) {
          seen.add(next);
          queue.push(next);
        }
      }
    }
    return null;
  }
  step(A) {
    const V = this.width,
      q = this.cells,
      g = ++this.phase % 2 ? 1 : -1;
    for (let M = A.length - 2; M > 0; M--)
      for (let B = g > 0 ? 1 : V - 2; B > 0 && B < V - 1; B += g) {
        const Q = M * V + B;
        if (!q[Q]) continue;
        if (!A[M + 1][B]) {
          const I = Math.min(q[Q], mB - q[Q + V]);
          (q[Q] -= I), (q[Q + V] += I);
        }
        if (A[M][B + g]) continue;
        const C = Math.floor((q[Q] - q[Q + g]) / 2);
        C > 0 && ((q[Q] -= C), (q[Q + g] += C));
      }
  }
  snapshot() {
    const A = [];
    return (
      this.cells.forEach((V, q) => {
        V && A.push([q, V]);
      }),
      { wet: A, phase: this.phase % 2 }
    );
  }
  static restore(A, V) {
    const q = new Cg(A);
    if (
      !Array.isArray(V?.wet) ||
      V.wet.length > q.cells.length ||
      ![0, 1].includes(V.phase)
    )
      throw Error("Invalid water");
    q.phase = V.phase;
    for (const [g, M] of V.wet) {
      if (
        !Number.isInteger(g) ||
        g < 0 ||
        g >= q.cells.length ||
        !Number.isInteger(M) ||
        M < 1 ||
        M > mB ||
        q.cells[g] ||
        A[Math.floor(g / q.width)][g % q.width]
      )
        throw Error("Invalid pool");
      q.cells[g] = M;
    }
    return q;
  }
}
function Mw(E, A, V, q) {
  const g = LA(V ^ 2043365537),
    M = E[0].length,
    B = [
      { x: iA - 6, y: 0, w: DA - iA + 26, h: 18 },
      { x: DA + 131, y: 0, w: 1, h: 320 },
      ...q.map(({ x: w, y: D }) => ({ x: w - 6, y: 0, w: 13, h: D - t + 2 })),
    ];
  function Q(w, D, G, U) {
    return w < 2 ||
      w + G > M - 2 ||
      D < 5 ||
      D + U > 299 ||
      B.some(
        (a) => w < a.x + a.w && w + G > a.x && D < a.y + a.h && D + U > a.y,
      )
      ? !1
      : (B.push({ x: w, y: D, w: G, h: U }), !0);
  }
  function C(w, D, G, U, a) {
    const s = D;
    for (; G > 0; ) {
      const S = Math.min(G, 1 + g(3)),
        K = D > s + 1 ? -1 : 1;
      for (let l = 0; l < S; l++) (E[D][w] = U), l + 1 < S && (D += K);
      (G -= S), (w += a);
    }
  }
  let I;
  function o(w, D, G) {
    const U = t + D + 10,
      a = I && g(2) ? 1 : -1,
      s = w + (a === 1 ? 6 : G - 7),
      S = g(630) / 100,
      K = a === 1 ? G - 9 - g(5) : 8 + g(5),
      l = g(3) === 0,
      p = l ? 6 : 1 + g(3),
      R = 3 + g(6),
      j = !I || g(3) !== 0;
    for (let L = 0; L < G; L++) {
      const P = w + L,
        H = Math.min(1, L / 6, (G - 1 - L) / 6),
        W = L < K ? L / K : (G - L) / (G - K),
        m = Math.sin(Math.PI * W),
        c = Math.max(
          t + D + 1,
          U - 3 - Math.round(H * (R * m + Math.sin(L * 0.72 + S) + g(2))),
        ),
        Z = Math.abs(P - s) <= 2,
        r = Math.max(0, 1 - Math.abs(L - K) / (l ? 3 : 7)),
        y = Z ? U : U + Math.round(p * r + Math.sin(L * 0.37 + S)),
        J = Math.max(y + 1, U + 3 + g(3));
      for (let n = U - 2; n <= J; n++) E[n][P] = mA;
      for (let n = c; n < y; n++) E[n][P] = 0;
      L > 1 && L < G - 2 && g(4) === 0 && (E[c - 1][P] = CE);
    }
    const T = j ? 10 + g(11) : 3 + g(4),
      x = s + a;
    for (let L = 0; L < T - 1; L++)
      for (let P = U + 1; P <= U + 5; P++) E[P][x + L * a] = mA;
    C(x, U + 1, T - 1, CA, a),
      (E[U][x] = CA),
      D >= 50 && g(2) && C(w + (a === 1 ? G - 3 : 2), U + 2, 3 + g(3), VV, -a),
      I || (I = { x, y: U });
  }
  for (let w = 0; w < 60; w++)
    for (let D = 0; D < 120; D++) {
      const G = w === 0 ? 34 : 37 + g(10),
        U = w === 0 ? DA - 20 + g(3) : 2 + g(M - G - 4),
        a = w === 0 ? 19 + g(6) : 6 + g(274);
      if (Q(U, a, G, 19)) {
        o(U, a, G);
        break;
      }
    }
  function i(w, D, G, U, a, s) {
    for (let S = 0; S < w * 40 && w; S++) {
      const K = 2 + g(M - D - 4),
        l = U + g(a - U + 1);
      Q(K, l, D, G) && (s(K, t + l), w--);
    }
  }
  let h = !1;
  return (
    i(33, 26, 8, 57, 290, (w, D) => {
      const G = g(7),
        U = 4 + g(15),
        a = 2 + g(4);
      for (let s = 1; s < 25; s++) {
        const S = D + 3 + Math.round(1.45 * Math.sin((s + G) * 0.31));
        (E[S][w + s] = JV),
          (E[S + 1][w + s] = AV),
          E[S + 2][w + s] || (E[S + 2][w + s] = mA),
          s >= U && s < U + a && (E[S][w + s] = HA),
          g(2) && (E[S - 1][w + s] = JV);
      }
      (!g(2) || !h) &&
        ((E[D + 3 + Math.round(1.45 * Math.sin((2 + G) * 0.31))][w + 2] = iE),
        (h = !0));
    }),
    i(45, 14, 8, 17, 290, (w, D) => {
      const G = 10 + g(5),
        U = 2 + g(2);
      for (let a = 0; a < G; a++) {
        const s = Math.abs((2 * a + 1) / G - 1),
          S = s > 0.8 ? 2 : s > 0.55 ? 1 : 0,
          K = 5 + Math.round(U * (1 - s * s)) - 1,
          l = 2 + Math.floor(s * 2);
        for (let p = S; p < 8 - S; p++) {
          const R = a > 1 && a < G - 2 && p >= l && p < Math.min(7 - S, K);
          (E[D + p][w + a] = R ? 0 : mq),
            R && A && (A.cells[(D + p) * M + w + a] = mB);
        }
      }
      g(3) || (E[D + 7][w + Math.floor(G / 2)] = iE);
    }),
    i(69, 9, 7, 18, 289, (w, D) => {
      const G = 2 + g(3),
        U = 2 + g(2);
      for (let a = -U; a <= U; a++)
        for (let s = -G; s <= G; s++)
          (s / (G + 0.4)) ** 2 + (a / (U + 0.35)) ** 2 <= 1 + g(4) * 0.04 &&
            (E[D + 3 + a][w + 4 + s] = ng);
    }),
    i(16, 16, 10, 6, 40, (w, D) => {
      let G = D + 2;
      for (let U = 1; U < 15; U++)
        if (
          ((E[G][w + U] = CE),
          g(3) === 0 && ((G = Math.min(D + 6, G + 1)), (E[G][w + U] = CE)),
          U >= 5 && U <= 10 && (E[G + 1][w + U] = WB),
          U === 3 || U === 12)
        )
          for (let a = 1; a <= 2; a++) E[G + a][w + U] = CE;
    }),
    I
  );
}
const $E = ["ridge", "glass"],
  so = DA + 60,
  Bw = (E) => (E < so ? "ridge" : "glass"),
  Qw = 2;
function MB(E) {
  return E.name || "Checkpoint " + E.x;
}
class GM {
  sites;
  facilities = new ZE();
  stops = [];
  pack;
  get kits() {
    return this.pack.get(vV);
  }
  set kits(A) {
    this.pack.set(vV, A);
  }
  surveyed = new Set();
  carried = new Set();
  underground = !1;
  loose = new Set();
  loosen(A, V, q) {
    const g = A.tile(V, q);
    (g === AV || g === JV) && this.loose.add(q * A.cols + V);
  }
  settle(A) {
    if (this.loose.size)
      for (const V of [...this.loose]) {
        const q = V % A.cols,
          g = Math.floor(V / A.cols),
          M = A.tile(q, g);
        if (
          (this.loose.delete(V),
          !((M !== AV && M !== JV) || A.tile(q, g + 1)) &&
            !(
              this.stops.some((B) => B.x === q && B.y === g) ||
              receiverArea(A, q, g + 1) ||
              animalAt(A, q, g + 1) ||
              this.occupied(q, g + 1) ||
              this.facilities.locker(q, g + 1) ||
              A.onLadder(q, g + 1) ||
              A.construction.at(q, g + 1) ||
              A.benchAt(q, g - 1) ||
              A.benchAt(q, g + 1) ||
              A.growBedAt(q, g + 1) ||
              A.water?.at(q, g + 1) ||
              A.drops.some((B) => B.x === q && B.y === g + 1)
            ))
        ) {
          if (
            A.x + YV > q * Y &&
            A.x - YV < (q + 1) * Y &&
            A.y > (g + 1) * Y &&
            A.y - uq < (g + 2) * Y
          ) {
            this.loose.add(V);
            continue;
          }
          if (A.placedSolids.delete(V)) A.placedSolids.add(V + A.cols);
          A.dig?.x === q && Math.abs(A.dig.y - g) <= 2 && (A.dig = null),
            (A.tiles[g][q] = 0),
            (A.tiles[g + 1][q] = M),
            A.checkFurnitureSupport(q, g),
            this.loose.add(V + A.cols),
            this.loosen(A, q, g - 1);
        }
      }
  }
  fossil = !1;
  seed;
  copperFace;
  constructor(A, V) {
    (this.pack = V), (this.seed = A);
    const q = (g, M) => {
      const B = mC(A, g),
        Q = RC(A, g);
      return {
        relay: { ...B, x: M + (B.x % 7) },
        wreck: { ...Q, x: M + 20 + (Q.x % 9) },
      };
    };
    this.sites = { ridge: q("ridge", DA + 23), glass: q("glass", so + 12) };
  }
  shafts = [];
  crossings = [];
  plants = [];
  kilometre = null;
  dispatchYard = null;
  drowned = null;
  gallery = null;
  roofs = [];
  carve(A, V, includeCoal = true, includeGallery = true) {
    const q = A[0].map((g, M) => kg(!1, M, this.seed));
    for (let g = 18; g < _A.surface.deep + nM; g++) {
      const M = A[t + g];
      for (let B = 0; B < M.length; B++) {
        const Q = M[B];
        Pg(Q) &&
          g < (Q === Lq || Q === qE ? q[B].deep : q[B].rift) &&
          (M[B] = g < q[B].rock ? CA : OA);
      }
    }
    for (let g = 0; g < A[0].length; g++) {
      const M = t + q[g].rock;
      (A[M][g] ||= OA), (A[M + 1][g] ||= OA);
    }
    for (const g of $E) {
      const { relay: M, wreck: B } = this.sites[g];
      ho(A, 0, g, M), Uo(A, 0, g, B);
    }
    (this.copperFace = Mw(
      A,
      V,
      this.seed,
      $E.flatMap((g) => Object.values(this.sites[g])),
    )),
      (this.facilities = ZE.generate(A, V, this.seed));
    if (includeCoal) {
      this.shafts = coalRun(A, V, this.seed, this.facilities);
      addIronSeams(A, this.shafts, this.seed);
      if (includeGallery) {
        this.gallery = placeGallery(A, V, this);
        this.roofs = placeRoofs(A, V, this);
        this.drowned = placeDrowned(A, V, this);
        addSilver(A, V, this);
        this.dispatchYard = placeDispatch(A, V, this);
        this.forks = shallowForks(A, V, this);
        this.streambed = carveStreambed(A, V, this);
        installFreightLines(A, this);
        installRefrigeration(this, V);
        installLineRecords(this, A);
      }
    }
  }
  occupied(A, V) {
    return this.stops.find(
      (q) => q.x === A && (q.y === V + 1 || q.y === V + 2),
    );
  }
  at(A) {
    // At the foot of a ladder, releasing S clears grounded even on a solid floor.
    if (!A.grounded && !(A.climbing && !A.vy && A.solid(A.x, A.y + 0.01))) return;
    let V,
      q = 1.5;
    for (const g of this.stops) {
      const M = Math.abs(g.x + 0.5 - A.x / Y);
      g.y * Y === A.y && M <= q && ((V = g), (q = M));
    }
    return V;
  }
  target(A, V) {
    if (!V) return { x: Math.floor(A.x / Y), y: Math.round(A.y / Y) };
    const { x: q, y: g } = V;
    return { x: q, y: A.tile(q, g) ? g : A.tile(q, g + 1) ? g + 1 : g + 2 };
  }
  supported(A, V) {
    const { x: q, y: g } = V;
    if (
      !Number.isInteger(q) ||
      !Number.isInteger(g) ||
      q < 0 ||
      q >= A.cols ||
      g < t + 2 ||
      g >= A.rows
    )
      return !1;
    const M = A.tile(q, g);
    return !M ||
      [iV, Bq, PV, bV, ICE].includes(M) ||
      frostWheelAt(A, q, g - 1) || frostWheelAt(A, q, g - 2) ||
      (M === lq &&
        !$E.some((B) =>
          Object.values(this.sites[B]).some(
            (Q) =>
              Q.y === g && Math.abs(Q.x - q) >= 3 && Math.abs(Q.x - q) <= 4,
          ),
        ))
      ? !1
      : !A.tile(q, g - 1) &&
          !A.tile(q, g - 2) &&
          !A.onLadder(q, g - 1) &&
          !A.onLadder(q, g - 2);
  }
  safe(A, V) {
    const { x: q, y: g } = V;
    return (
      !receiverArea(A, q, g - 1) &&
      !yardClearance(A, q, g - 1) &&
      this.supported(A, V) &&
      [g - 1, g - 2].every(
        (M) =>
          !animalAt(A, q, M) &&
          !this.facilities.locker(q, M) &&
          !A.construction.at(q, M) &&
          !A.water?.at(q, M) &&
          !A.bedAt(q, M) &&
          !A.benchAt(q, M),
      )
    );
  }
  error(A, V) {
    return !this.kits || A.stage !== "done"
      ? "No checkpoint kit. Make one in your pack."
      : Math.hypot(V.x + 0.5 - A.x / Y, V.y - A.y / Y) > 5
        ? "Move within 5 blocks."
        : V.y < t + 2
          ? "Place underground, at least 2 m down."
          : this.stops.some((q) => q.y === V.y && V.x === q.x)
            ? "Checkpoint already installed."
            : this.safe(A, V)
              ? ""
              : "Use solid ground with 2 dry, empty blocks above.";
  }
  snapshot() {
    return {
      shafts: this.shafts,
      ironSeams: true,
      kilometre: this.kilometre,
      second: this.second,
      frost: refrigerationSnapshot(this),
      crossings: this.crossings.map(({ id, opened }) => ({ id, opened })),
      dispatchYard: this.dispatchYard,
      silverSeams: true,
      drowned: this.drowned,
      gallery: this.gallery,
      roofs: this.roofs,
      facilities: this.facilities.snapshot(),
      loose: [...this.loose],
      fossil: this.fossil,
      stops: this.stops,
      surveyed: [...this.surveyed],
      carried: [...this.carried],
      underground: this.underground,
    };
  }
  static restore(A, V) {
    const q = new GM(A.groveSeed, A.collected);
    if (
      typeof V.underground != "boolean" ||
      !Array.isArray(V.stops) ||
      V.stops.length > A.cols * A.rows ||
      !Array.isArray(V.surveyed) ||
      !Array.isArray(V.carried)
    )
      throw Error("Invalid checkpoint network");
    if (V.fossil !== void 0 && typeof V.fossil != "boolean")
      throw Error("Invalid fossil record");
    if (V.loose !== void 0) {
      if (!Array.isArray(V.loose) || V.loose.length > A.cols * A.rows)
        throw Error("Invalid gravel");
      for (const M of V.loose) {
        if (!Number.isInteger(M) || M < 0 || M >= A.cols * A.rows)
          throw Error("Invalid gravel");
        q.loose.add(M);
      }
    }
    (q.fossil = V.fossil === !0), (q.underground = V.underground);
    const g = new Set();
    for (const { x: M, y: B, name: Q } of V.stops) {
      const C = B * A.cols + M;
      if (
        typeof Q != "string" ||
        Q.length > 24 ||
        g.has(C) ||
        !q.supported(A, { x: M, y: B })
      )
        throw Error("Invalid checkpoint");
      g.add(C), q.stops.push({ x: M, y: B, name: Q });
    }
    for (const M of [...V.surveyed, ...V.carried]) {
      if (!$E.includes(M) || q.surveyed.has(M) || q.carried.has(M))
        throw Error("Invalid survey");
      V.surveyed.includes(M) ? q.surveyed.add(M) : q.carried.add(M);
    }
    return q;
  }
}
