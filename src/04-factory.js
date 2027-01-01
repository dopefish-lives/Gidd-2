const kA = 20,
  Mg = (E, A) => E + A * kA,
  aE = ["input", "conveyor", "crusher", "furnace", "press", "output", "remove"],
  EI = ["right", "bottom", "left", "top"],
  gI = {
    right: { dx: 1, dy: 0 },
    bottom: { dx: 0, dy: 1 },
    left: { dx: -1, dy: 0 },
    top: { dx: 0, dy: -1 },
  },
  MI = (E) => Number.isInteger(E) && E >= 0 && E < 4;
function pg(E, A) {
  let V = E.flatMap((M, B) =>
      Array.from(M, (Q, C) => (Q === "#" ? [{ x: C, y: B }] : [])).flat(),
    ),
    q = A.map(([M, B, Q, C]) => ({ role: M, x: B, y: Q, side: C }));
  const g = [];
  for (let M = 0; M < 4; M++) {
    V.sort((G, U) => G.y - U.y || G.x - U.x);
    const B = V[0],
      Q = ({ x: G, y: U }) => ({ x: G - B.x, y: U - B.y }),
      C = V.map(Q),
      I = Math.min(...C.map((G) => G.x)),
      o = Math.max(...C.map((G) => G.x)),
      i = C.at(-1).y + 1,
      h = q.map((G) => ({ ...G, ...Q(G), ...gI[G.side] })),
      w = C.flatMap(({ x: G, y: U }) =>
        Object.values(gI)
          .filter(
            ({ dx: a, dy: s }) =>
              !C.some((S) => S.x === G + a && S.y === U + s),
          )
          .map(({ dx: a, dy: s }) => ({
            x: G + (a + 1) / 2,
            y: U + (s + 1) / 2,
            dx: a,
            dy: s,
          })),
      );
    g.push({
      tiles: C,
      ports: h,
      edges: w,
      left: I,
      right: o,
      width: o - I + 1,
      height: i,
    });
    const D = ({ x: G, y: U }) => ({ x: -U, y: G });
    (V = V.map(D)),
      (q = q.map((G) => ({
        ...D(G),
        role: G.role,
        side: EI[(EI.indexOf(G.side) + 1) % 4],
      })));
  }
  return g;
}
const $B = ["##", "##"],
  NQ = pg(["#"], []),
  OQ = {
    conveyor: NQ,
    remove: NQ,
    input: pg(["#"], [["feed", 0, 0, "right"]]),
    crusher: pg($B, [
      ["rock", 0, 0, "left"],
      ["crushed", 1, 0, "right"],
    ]),
    furnace: pg($B, [
      ["ore", 0, 0, "left"],
      ["fuel", 1, 0, "top"],
      ["hot", 1, 1, "right"],
    ]),
    press: pg($B, [
      ["mould", 0, 0, "left"],
      ["goods", 1, 0, "right"],
    ]),
    output: pg(["#"], [["store", 0, 0, "left"]]),
  },
  GV = (E) => !!E && Object.hasOwn(OQ, E) && OQ[E] !== NQ,
  Ug = (E, A = 0) => OQ[E][A],
  dV = (E, A, V = 0) => Ug(E, V).tiles.map(({ x: q, y: g }) => A + Mg(q, g));
function AQ(E, A, V = 0) {
  return Ug(E, V).ports.map(
    ({ x: q, y: g, role: M, side: B, dx: Q, dy: C }) => {
      const I = A + Mg(q, g);
      return { role: M, side: B, at: A, cell: I, belt: I + Mg(Q, C) };
    },
  );
}
const Jq = Math.round(3 / YA),
  Io = Math.round(5 / YA),
  oo = Math.round(7 / YA),
  $i = Math.round(2 / YA),
  uE = Math.round(3 / YA),
  VQ = Math.round(10 / YA),
  zQ = { extractor: 35 },
  kC = [50, 120],
  sq = 4,
  Aw = 5,
  BM = (E, A) =>
    Math.abs((E % kA) - (A % kA)) +
      Math.abs(Math.floor(E / kA) - Math.floor(A / kA)) ===
    1,
  Bg = (E) => ($i * (E.length - 1)) / 2,
  yg = [
    [102, "input"],
    [64, "input"],
    [104, "furnace"],
    [127, "press"],
    [130, "output"],
    [103, "conveyor"],
    [65, "conveyor"],
    [85, "conveyor"],
    [126, "conveyor"],
    [129, "conveyor"],
  ],
  dM = (E) =>
    E.kind === "input" ? Math.max(Bg(E.route), Bg(E.fuelRoute)) : Bg(E.route),
  NE = (E, A) => E.slots.reduce((V, q) => V + (q?.id === A ? q.count : 0), 0),
  Fg = (E) => E.slots.find((A) => A)?.id,
  furnaceFuels = [RA, oA, COAL, CHARCOAL],
  qQ = (E) => furnaceFuels.includes(E);
function packFuel(game) {
  return furnaceFuels.reduce((sum, id) => sum + game.amount(id), 0);
}
function EQ(E, A, V = 0) {
  return A + (E === "input" ? [1, kA + 1, kA, 0] : [0, 1, kA + 1, kA])[V];
}
function PM(E, A, V) {
  for (const [q, g] of E.slots.entries())
    if (g?.id === A && V) {
      const M = Math.min(V, g.count);
      (V -= M), (g.count -= M), g.count || (E.slots[q] = null);
    }
}
// Seals draw a second unit from the same Feeder. Biomass can serve as
// either fuel or binder, but one piece can never cover both jobs.
function furnaceFuel(bin, product) {
  const fuel = Fg(bin);
  if (!qQ(fuel)) return;
  if (product === Sq && NE(bin, oA) < (fuel === oA ? 2 : 1)) return;
  return fuel;
}
function spendFuel(bin, product, fuel) {
  PM(bin, fuel, 1);
  if (product === Sq) PM(bin, oA, 1);
}
function kB(E) {
  const { w: A, h: V } = $(E);
  return A * V;
}
function NM(E) {
  const A = Array(sq).fill(-1);
  for (const [V, q] of E.entries())
    if (q)
      for (let g = V; g < V + kB(q.id); g++) {
        if (g >= sq || A[g] !== -1) throw Error("Invalid workshop");
        A[g] = V;
      }
  return A;
}
function RE(E, A, V, q) {
  const g = $(A).stack,
    M = kB(A),
    B = NM(E);
  let Q = V;
  for (const [I, o] of E.entries()) {
    if (!o || o.id !== A || (q !== void 0 && B[q] !== I)) continue;
    const i = Math.min(Q, g - o.count);
    if (
      (i && (E[I] = { id: A, count: o.count + i }),
      (Q -= i),
      !Q || q !== void 0)
    )
      return V - Q;
  }
  const C =
    q === void 0 ? [...E.keys()] : Array.from({ length: M }, (I, o) => q - o);
  for (const I of C) {
    if (!Q) break;
    if (I < 0 || I + M > sq || B.slice(I, I + M).some((i) => i !== -1))
      continue;
    const o = Math.min(Q, g);
    (E[I] = { id: A, count: o }), (Q -= o), B.fill(I, I, I + M);
  }
  return V - Q;
}
function gQ(E, A) {
  if (RE(E, A, 1)) return !0;
  const V = Array(sq).fill(null);
  for (const q of E) q && RE(V, q.id, q.count);
  return RE(V, A, 1) ? (E.splice(0, sq, ...V), !0) : !1;
}
const BI = {
  feed: ["rock", "ore", "fuel", "store"],
  crushed: ["store", "rock", "ore"],
  hot: ["mould"],
  goods: ["store"],
};
class lB {
  version = 5;
  built = !1;
  level = 0;
  tiles = Array(kA * 14).fill(null);
  crushers = [];
  crushedCount = 0;
  lined = !1;
  get heatTime() {
    return this.lined ? Io : oo;
  }
  furnaces = [];
  presses = [];
  bins = [];
  spares = {
    crusher: 0,
    furnace: 0,
    conveyor: 0,
    press: 0,
    input: 0,
    output: 0,
  };
  cargo = [];
  produced = 0;
  partsMade = 0;
  blocksMade = 0;
  extractor = !1;
  stroke = 0;
  #g = new Set();
  setRefill(A, V) {
    const q = this.bin(A);
    return !q || q.kind !== "input" || (V !== void 0 && !FQ(V))
      ? !1
      : (V === void 0 ? delete q.refill : (q.refill = V), !0);
  }
  receiving(A) {
    return this.#g.has(A);
  }
  reserveFeeder(A, V, q) {
    return !Number.isSafeInteger(q) ||
      q <= 0 ||
      this.room(A, V, void 0, qg(V)) < q
      ? !1
      : (this.#g.add(A), !0);
  }
  acceptCapsule(A, V, q) {
    if (!this.#g.delete(A) || this.load(A, V, q, void 0, qg(V)) !== q)
      throw Error("Missing feeder reservation");
  }
  #V = new Map();
  #E = [];
  #A = [];
  #q = new Map();
  #M = new Set();
  get width() {
    return 16 + 2 * this.level;
  }
  get height() {
    return 10 + 2 * this.level;
  }
  contains(A) {
    return (
      Number.isSafeInteger(A) &&
      A >= 0 &&
      A % kA < this.width &&
      A < kA * this.height
    );
  }
  anchor(A) {
    return this.#V.get(A)?.at ?? A;
  }
  turnsAt(A) {
    return this.#V.get(A)?.turns ?? 0;
  }
  bin(A) {
    return this.bins.find((V) => V.at === this.anchor(A));
  }
  get feeders() {
    return this.bins.filter((A) => A.kind === "input");
  }
  get outputs() {
    return this.bins.filter((A) => A.kind === "output");
  }
  get active() {
    return !!this.furnaces.length;
  }
  get press() {
    return !!this.presses.length;
  }
  get powered() {
    return (
      this.active ||
      this.crushers.length > 0 ||
      this.press ||
      !!this.cargo.length ||
      this.#A.length > 0
    );
  }
  get hot() {
    return this.furnaces.some((A) => A.hot);
  }
  get heat() {
    return this.furnaces.find((A) => A.heat)?.heat ?? 0;
  }
  get transport() {
    return this.presses.find((A) => A.transport)?.transport ?? 0;
  }
  get pressing() {
    return this.presses.find((A) => A.pressing)?.pressing ?? 0;
  }
  get running() {
    return !!(
      this.crushers.some((A) => A.progress > 0 && A.progress < Jq) ||
      this.heat ||
      this.cargo.length ||
      this.transport ||
      this.pressing
    );
  }
  get inlet() {
    return this.furnaces.some((A) => this.supplied(A.at));
  }
  get connected() {
    return this.#A.some((A) => A.to.role === "mould" && !A.lane.fault);
  }
  get outlet() {
    return this.#A.some(
      (A) => A.to.role === "store" && A.from.role === "goods" && !A.lane.fault,
    );
  }
  get stock() {
    return dI.reduce((A, V) => A + this.ready(V), 0);
  }
  get partsReady() {
    return LE.reduce((A, V) => A + this.ready(V.id), 0);
  }
  get blocksReady() {
    return WM.reduce((A, V) => A + this.ready(V.id), 0);
  }
  get aggregateReady() {
    return this.ready(AV) + this.ready(JV);
  }
  get completed() {
    return this.stock + this.partsReady + this.blocksReady;
  }
  ready(A) {
    return this.outputs.reduce((V, q) => V + NE(q, A), 0);
  }
  stored(A) {
    return this.feeders.reduce((V, q) => V + NE(q, A), 0);
  }
  get ore() {
    return this.stored(CA);
  }
  get fuel() {
    return furnaceFuels.reduce((sum, id) => sum + this.stored(id), 0);
  }
  fuelForecast() {
    if (this.blocked || !this.active) return;
    const products = new Map(), supplies = new Map();
    const copy = (bin) => ({ slots: bin.slots.map((s) => s && { ...s }) });
    let batches = 0, covered = 0, binders = 0;
    const add = (product, count) => {
      batches += count;
      if (product === Sq) binders += count;
      products.set(product, (products.get(product) ?? 0) + count);
    };
    for (const unit of [...this.furnaces, ...this.presses])
      if (unit.product) add(unit.product, 1);
    for (const item of this.cargo)
      if (item.kind === "input" || this.tiles[item.dispatch.source.at] === "press")
        add(item.product, 1);
    const paid = batches;
    // Trace each loaded source once, even when it branches. A furnace
    // delivery already paid for its fuel when it left the Feeders.
    const queue = (at, material, amount) => {
      let routes = this.#A.filter((r) => r.from.at === at);
      while (routes[0]?.to.role === "rock") {
        material = HM(material);
        if (!material) return;
        at = routes[0].to.at;
        routes = this.#A.filter((r) => r.from.at === at);
      }
      const recipe = qM(material);
      if (!recipe || routes[0]?.to.role !== "ore") return;
      const { product } = recipe;
      let count = Math.floor(amount / recipe.count);
      if (!count) return;
      add(product, count);
      for (const { to } of routes) {
        for (const link of this.#A) {
          if (link.to.at !== to.at || link.to.role !== "fuel") continue;
          const source = link.from.at;
          if (!supplies.has(source)) supplies.set(source, copy(this.bin(source)));
          const bin = supplies.get(source);
          while (count) {
            const fuel = furnaceFuel(bin, product);
            if (!fuel) break;
            spendFuel(bin, product, fuel);
            count--;
            covered++;
          }
          if (!count) return;
        }
      }
    };
    // Count work already at a crusher before its incoming supply.
    for (const crusher of this.crushers)
      if (crusher.product) queue(crusher.at, crusher.product, 1);
    for (const item of this.cargo)
      if (item.kind === "crush") queue(item.dispatch.target.at, HM(item.product), 1);
    for (const bin of this.feeders) {
      // Like feed(), top up the front stack from matching slots within
      // this Feeder only. An incomplete pair holds up everything behind it.
      if (!this.linked(bin.at, "feed") || !Fg(bin) || qQ(Fg(bin))) continue;
      const stock = copy(bin);
      for (const slot of stock.slots) {
        if (!slot) continue;
        const { id, count } = slot, size = qM(id)?.count ?? 1;
        const sets = Math.min(Math.ceil(count / size), Math.floor(NE(stock, id) / size));
        if (!sets) break;
        queue(bin.at, id, sets * size);
        PM(stock, id, sets * size);
        if (Fg(stock) === id && NE(stock, id) < size) break;
      }
    }
    if (batches) return { products, batches, covered, binders, paid };
  }
  inProgress(A) {
    return [
      ...this.crushers,
      ...this.presses,
      ...this.furnaces,
      ...this.cargo,
    ].filter((V) => V.product === A).length;
  }
  room(A, V, q, g = !1) {
    const M = this.bin(A);
    return !M ||
      M.kind !== "input" ||
      this.receiving(A) ||
      !hB(V, g) ||
      (q !== void 0 && (!Number.isInteger(q) || q < 0 || q >= sq))
      ? 0
      : RE(M.slots.slice(), V, $(V).stack * sq, q);
  }
  load(A, V, q, g, M = !1) {
    if (!Number.isSafeInteger(q) || q <= 0 || !this.room(A, V, g, M)) return 0;
    const B = RE(this.bin(A).slots, V, q, g);
    return this.checkLanes(), B;
  }
  unload(A, V, q) {
    const g = this.bin(A),
      M = g?.slots[V];
    return !g || !M || q < 1 || !Number.isInteger(q) || q > M.count
      ? !1
      : ((g.slots[V] = q === M.count ? null : { id: M.id, count: M.count - q }),
        this.checkLanes(),
        !0);
  }
  fits(A, V, q = 0) {
    if (!this.contains(V) || !MI(q)) return !1;
    const { left: g, right: M, height: B } = Ug(A, q),
      Q = V % kA;
    return (
      Q + g >= 0 && Q + M < this.width && Math.floor(V / kA) + B <= this.height
    );
  }
  rotate(A) {
    const V = this.#V.get(A);
    if (!V) return "No machine here.";
    const { at: q } = V,
      g = this.tiles[q],
      M = (this.turnsAt(A) + 1) % 4;
    if (!this.fits(g, q, M)) return "No room to turn at the edge of the floor.";
    const B = dV(g, q, M);
    for (const Q of B)
      if (this.#V.get(Q) !== V && this.tiles[Q])
        return "Another machine or belt is in the way.";
    for (const Q of dV(g, q, V.turns)) this.tiles[Q] = null;
    for (const Q of B) this.tiles[Q] = g;
    return (V.turns = M), this.reconnect(), "";
  }
  dispatch(A, V) {
    const q = (g) => ({ at: g.at, turns: this.turnsAt(g.at) });
    return { source: q(A.from), target: q(A.to), fuelSource: V && q(V.from) };
  }
  editError(A, V, q = 0) {
    if (!this.built || !this.contains(V) || !aE.includes(A))
      return "Outside Verksta.";
    if (!this.fits(A, V, q)) return "The machine must fit inside the floor.";
    const g = this.tiles[V];
    if (A === "remove") {
      if (!g) return "Nothing here to lift.";
      const M = this.anchor(V);
      if (this.receiving(M)) return "Wait for the pneumatic delivery.";
      const B = (Q) =>
        Q.source.at === M || Q.target.at === M || Q.fuelSource?.at === M;
      return this.cargo.some(
        (Q) =>
          B(Q.dispatch) ||
          Q.route.includes(M) ||
          (Q.kind === "input" && Q.fuelRoute.includes(M)),
      ) ||
        this.presses.some(
          (Q) => Q.dispatch && (B(Q.dispatch) || Q.route.includes(M)),
        )
        ? "Wait for the delivery to finish."
        : [...this.crushers, ...this.furnaces, ...this.presses].some(
              (Q) => Q.at === M && Q.product,
            )
          ? "Finish this batch first."
          : this.bin(V)?.slots.some(Boolean)
            ? "Empty this machine first."
            : "";
    }
    for (const M of dV(A, V, q)) if (this.tiles[M]) return "Already occupied.";
    return "";
  }
  edit(A, V, q = 0) {
    if (this.editError(A, V, q)) return !1;
    if (A === "remove") {
      const g = this.anchor(V),
        M = this.tiles[V];
      this.spares[M]++,
        (this.crushers = this.crushers.filter((B) => B.at !== g)),
        (this.furnaces = this.furnaces.filter((B) => B.at !== g)),
        (this.presses = this.presses.filter((B) => B.at !== g)),
        (this.bins = this.bins.filter((B) => B.at !== g));
      for (const B of dV(M, g, this.turnsAt(V))) this.tiles[B] = null;
    } else {
      for (const g of dV(A, V, q)) this.tiles[g] = A;
      A === "crusher" && this.crushers.push({ at: V, turns: q, progress: 0 }),
        A === "furnace" &&
          this.furnaces.push({ at: V, turns: q, branch: 0, heat: 0, hot: !1 }),
        A === "press" &&
          this.presses.push({
            at: V,
            turns: q,
            pressing: 0,
            transport: 0,
            route: [],
          }),
        (A === "input" || A === "output") &&
          this.bins.push({
            at: V,
            turns: q,
            kind: A,
            slots: Array(sq).fill(null),
          });
    }
    return this.reconnect(), !0;
  }
  installStarterLine() {
    this.built = !0;
    for (const [A, V] of yg) this.edit(V, A);
  }
  socket(A, V) {
    return this.#M.has(A + "," + V);
  }
  *routes() {
    for (const A of this.#A) yield [A.path];
  }
  reconnect() {
    this.#V.clear(), this.#M.clear(), (this.#E = []), (this.#A = []);
    const A = new Map();
    for (const [V, q] of this.tiles.entries()) {
      if (q !== "conveyor" || A.has(V)) continue;
      const g = { cells: [V], ports: [], fault: "" };
      this.#E.push(g), A.set(V, g);
      for (const M of g.cells)
        for (const B of [M + 1, M - 1, M + kA, M - kA])
          !BM(M, B) ||
            this.tiles[B] !== "conveyor" ||
            A.has(B) ||
            (A.set(B, g), g.cells.push(B));
    }
    for (const V of [
      ...this.bins,
      ...this.crushers,
      ...this.furnaces,
      ...this.presses,
    ]) {
      const { at: q, turns: g } = V,
        M = this.tiles[q];
      for (const B of dV(M, q, g)) this.#V.set(B, V);
      for (const B of AQ(M, q, g))
        BM(B.cell, B.belt) &&
          (this.#M.add(B.cell + "," + B.belt), A.get(B.belt)?.ports.push(B));
    }
    for (const V of this.#E) {
      const q = V.ports.filter((M) => BI[M.role] !== void 0),
        g = V.ports.filter((M) => !q.includes(M));
      (new Set(q.map((M) => M.role)).size > 1 ||
        new Set(g.map((M) => M.role)).size > 1) &&
        (V.fault =
          "Mixed belts · Separate raw materials, fuel, hot material, and finished goods.");
      for (const M of q) {
        const B = new Map([[M.belt, [M.cell, M.belt]]]);
        for (const [Q, C] of B)
          for (const I of [Q + 1, Q - 1, Q + kA, Q - kA])
            BM(Q, I) && A.get(I) === V && !B.has(I) && B.set(I, [...C, I]);
        for (const Q of g) {
          if (M.at === Q.at || !BI[M.role]?.includes(Q.role)) {
            V.fault ||= "Incompatible ports · Separate the production stages.";
            continue;
          }
          this.#A.push({
            from: M,
            to: Q,
            path: [...B.get(Q.belt), Q.cell],
            lane: V,
          });
        }
      }
    }
    this.checkLanes();
  }
  checkLanes() {
    this.#q.clear();
    for (const A of this.#E) {
      let V = A.fault;
      const q = A.ports
        .map((g) =>
          g.role === "feed"
            ? Fg(this.bin(g.at))
            : g.role === "crushed"
              ? this.crushers.find((M) => M.at === g.at && M.progress === Jq)
                  ?.product
              : g.role === "hot"
                ? this.furnaces.find((M) => M.at === g.at)?.product
                : g.role === "goods"
                  ? this.presses.find((M) => M.at === g.at)?.product
                  : void 0,
        )
        .filter((g) => g !== void 0);
      new Set(q).size > 1 &&
        (V ||=
          "Mixed cargo · Separate these belts or remove the conflicting supply.");
      for (const g of q)
        A.ports.some((M) => M.role === "rock") &&
          !HM(g) &&
          (V ||= $(g).name + " cannot be crushed. Supply Stone or Gravel."),
          A.ports.some((M) => M.role === "ore") &&
            g === zV &&
            (V ||= "Crush Stone into Gravel before firing it."),
          A.ports.some((M) => M.role === "ore") &&
            !qM(g) &&
            (V ||= $(g).name + " has no furnace recipe."),
          A.ports.some((M) => M.role === "fuel") &&
            !qQ(g) &&
            (V ||=
              $(g).name +
              " cannot fuel the furnace. Use wood, biomass, coal or charcoal.");
      if (V)
        for (const g of [...A.cells, ...A.ports.map((M) => M.at)])
          this.#q.set(g, V);
    }
  }
  jam(A) {
    return this.#q.get(this.anchor(A));
  }
  get blocked() {
    return this.#q.size > 0;
  }
  clear(A) {
    return !this.#q.has(A.from.belt);
  }
  linked(A, V) {
    return this.#A.some(
      (q) =>
        this.clear(q) &&
        ((q.from.at === A && q.from.role === V) ||
          (q.to.at === A && q.to.role === V)),
    );
  }
  supplied(A) {
    return this.linked(A, "ore") && this.linked(A, "fuel");
  }
  online(A) {
    const V = this.anchor(A);
    return (
      !this.jam(V) &&
      AQ(this.tiles[V], V, this.turnsAt(V)).every((q) => this.linked(V, q.role))
    );
  }
  connection(A) {
    const V = this.anchor(A);
    if (this.jam(A)) return "Overflow · " + this.jam(A);
    const q = this.tiles[V];
    if (!q || !GV(q)) return "";
    const g = Ug(q, this.turnsAt(V)).ports,
      M = (Q) => g.find((C) => C.role === Q).side,
      B = this.bin(A);
    if (B) {
      const Q = this.label(B);
      return B.kind === "input"
        ? Q +
            " · Supplies stored stacks in order. " +
            (this.online(V)
              ? "Feeds " + this.destination(V).toLowerCase() + "."
              : "Disconnected outlet on the " + M("feed") + ".")
        : Q +
            " · Stores cargo in 4 cells for collection." +
            (this.online(V)
              ? ""
              : " No supply at the " + M("store") + " inlet.");
    }
    if (q === "crusher") {
      const Q = this.crushers.find((I) => I.at === V);
      return (
        "Crusher · " +
        (this.linked(V, "rock")
          ? this.linked(V, "crushed")
            ? Q.product
              ? $(Q.product).name +
                (Q.progress === Jq
                  ? " ready · Waiting for space."
                  : " in progress.")
              : "Stone → Gravel → Sand. No fuel required."
            : "Connect a belt on the " +
              M("crushed") +
              " to storage, a crusher, or a furnace."
          : "Connect Stone or Gravel on the " + M("rock") + ".")
      );
    }
    return q === "furnace"
      ? "Furnace · Material on the " +
          M("ore") +
          ", fuel on the " +
          M("fuel") +
          ". " +
          (this.supplied(V)
            ? this.linked(V, "hot")
              ? "Hot material leaves on the " + M("hot") + "."
              : "Missing belt to a press on the " + M("hot") + "."
            : "Needs 2 separate feeder belts.")
      : q === "press"
        ? "Press · Shapes hot material into ingots, parts, and blocks. " +
          (this.linked(V, "mould")
            ? this.linked(V, "goods")
              ? ""
              : "Missing output belt on the " + M("goods") + "."
            : "Missing furnace belt on the " + M("mould") + ".")
        : "";
  }
  destination(A) {
    const V = this.#A.find((q) => q.from.at === A);
    return V
      ? V.lane.fault
        ? "Mixed"
        : V.to.role === "rock"
          ? "Crusher"
          : V.to.role === "ore"
            ? "Material"
            : V.to.role === "fuel"
              ? "Fuel"
              : "Storage"
      : "Offline";
  }
  label(A) {
    return (
      (A.kind === "input" ? "Feeder " : "Output ") +
      (this.bins.filter((V) => V.kind === A.kind).indexOf(A) + 1)
    );
  }
  space(A, V) {
    const q = A.slots.slice();
    for (const g of this.cargo)
      g.kind === "output" && g.dispatch.target.at === A.at && gQ(q, g.product);
    return gQ(q, V);
  }
  send(A, V) {
    const q = this.#A.find(
      (g) =>
        g.from.at === A &&
        g.to.role === "store" &&
        this.clear(g) &&
        this.space(this.bin(g.to.at), V),
    );
    return q
      ? (this.cargo.push({
          kind: "output",
          dispatch: this.dispatch(q),
          product: V,
          route: q.path,
          transport: 1,
        }),
        !0)
      : !1;
  }
  source(A) {
    return A.from.role === "feed"
      ? Fg(this.bin(A.from.at))
      : this.crushers.find((V) => V.at === A.from.at && V.progress === Jq)
          ?.product;
  }
  release(A) {
    (A.progress = 0), delete A.product, this.crushedCount++;
  }
  drawMaterial(A, V, q) {
    A.from.role === "feed"
      ? PM(this.bin(A.from.at), V, q)
      : this.release(this.crushers.find((g) => g.at === A.from.at));
  }
  crush(A) {
    if (A.product) {
      A.progress < Jq
        ? ++A.progress === Jq && this.checkLanes()
        : this.send(A.at, A.product) && (this.release(A), this.checkLanes());
      return;
    }
    if (!this.cargo.some((V) => V.dispatch.target.at === A.at))
      for (const V of this.#A) {
        if (
          V.to.at !== A.at ||
          !this.clear(V) ||
          this.cargo.some((g) => g.dispatch.source.at === V.from.at)
        )
          continue;
        const q = this.source(V);
        if (!(q === void 0 || !HM(q))) {
          this.drawMaterial(V, q, 1),
            this.cargo.push({
              kind: "crush",
              product: q,
              dispatch: this.dispatch(V),
              route: V.path,
              transport: 1,
            }),
            this.checkLanes();
          return;
        }
      }
  }
  feed(A) {
    if (
      A.product ||
      this.cargo.some(
        (q) => q.kind === "input" && q.dispatch.target.at === A.at,
      )
    )
      return;
    const V = this.#A.filter(
      (q) =>
        q.to.at === A.at &&
        this.clear(q) &&
        !this.cargo.some(
          (g) =>
            g.dispatch.source.at === q.from.at ||
            g.dispatch.fuelSource?.at === q.from.at,
        ),
    );
    for (const q of V) {
      if (q.to.role !== "ore") continue;
      const g = this.bin(q.from.at),
        M = this.source(q);
      if (M === void 0) continue;
      const B = qM(M);
      if (!B || (g ? NE(g, M) : 1) < B.count) continue;
      const { product: Q, count: C } = B;
      for (const I of V) {
        if (I.to.role !== "fuel") continue;
        const o = this.bin(I.from.at),
          i = furnaceFuel(o, Q);
        if (i !== undefined) {
          this.drawMaterial(q, M, C),
            spendFuel(o, Q, i),
            this.cargo.push({
              kind: "input",
              product: Q,
              ore: M,
              fuel: i,
              route: q.path,
              fuelRoute: I.path,
              dispatch: this.dispatch(q, I),
              transport: 1,
            }),
            this.checkLanes();
          return;
        }
      }
    }
  }
  tick() {
    if (this.powered) {
      for (let A = this.cargo.length - 1; A >= 0; A--) {
        const V = this.cargo[A];
        if (++V.transport <= dM(V)) continue;
        const q = V.dispatch.target.at;
        if (V.kind === "input")
          (this.furnaces.find((g) => g.at === q).product = V.product),
            this.checkLanes();
        else if (V.kind === "crush") {
          const g = this.crushers.find((M) => M.at === q);
          (g.product = HM(V.product)), (g.progress = 1);
        } else if (!gQ(this.bin(q).slots, V.product)) continue;
        this.cargo.splice(A, 1);
      }
      if (this.extractor && this.active && ++this.stroke >= VQ) {
        const A = this.#A.find(
          (V) =>
            V.from.role === "feed" &&
            V.to.role === "ore" &&
            this.clear(V) &&
            (this.bin(V.from.at).refill ?? CA) === CA &&
            this.bin(V.from.at).slots.every((q) => !q || q.id === CA) &&
            this.room(V.from.at, CA),
        );
        A && this.load(A.from.at, CA, 1), (this.stroke = A ? 0 : VQ - 1);
      }
      for (const A of this.crushers) this.crush(A);
      for (const A of this.furnaces) this.feed(A);
      for (const A of this.bins) {
        if (
          A.kind !== "input" ||
          this.cargo.some(
            (q) =>
              q.dispatch.source.at === A.at ||
              q.dispatch.fuelSource?.at === A.at,
          )
        )
          continue;
        const V = Fg(A);
        V !== void 0 && this.send(A.at, V) && (PM(A, V, 1), this.checkLanes());
      }
      for (const A of this.presses)
        A.pressing && A.pressing < uE
          ? A.pressing++
          : A.pressing === uE &&
            this.send(A.at, A.product) &&
            (RQ(A.product)
              ? this.produced++
              : dC(A.product)
                ? this.blocksMade++
                : this.partsMade++,
            delete A.product,
            (A.pressing = 0),
            this.checkLanes()),
          A.transport &&
            ++A.transport > Bg(A.route) &&
            ((A.transport = 0),
            delete A.dispatch,
            (A.route = []),
            (A.pressing = 1));
      for (const A of this.furnaces) {
        if (
          (A.product &&
            !A.hot &&
            ++A.heat >= this.heatTime &&
            ((A.heat = 0), (A.hot = !0), this.checkLanes()),
          !A.hot)
        )
          continue;
        const V = this.#A.filter((q) => q.from.at === A.at && this.clear(q));
        for (let q = 0; q < V.length; q++) {
          const g = (A.branch + q) % V.length,
            M = V[g],
            B = this.presses.find((Q) => Q.at === M.to.at);
          if (!B.product) {
            (B.product = A.product),
              delete A.product,
              (A.hot = !1),
              (B.dispatch = this.dispatch(M)),
              (B.route = M.path),
              (B.transport = 1),
              (A.branch = (g + 1) % V.length),
              this.checkLanes();
            break;
          }
        }
      }
    }
  }
  get full() {
    const A = (V, q) => {
      const g = this.#A.filter(
        (M) => M.from.at === V && M.to.role === "store" && this.clear(M),
      );
      return g.length > 0 && !g.some((M) => this.space(this.bin(M.to.at), q));
    };
    return (
      this.crushers.some((V) => V.progress === Jq && A(V.at, V.product)) ||
      this.presses.some((V) => V.pressing === uE && A(V.at, V.product))
    );
  }
  get status() {
    return this.statusAt(1);
  }
  statusAt(A) {
    const V = (g) => Math.ceil((g * YA) / A) + " s";
    if (this.blocked) return "Overflow · Belt jam";
    if (this.full) return "Output full";
    if (this.presses.some((g) => g.pressing === uE)) return "Connect an output";
    if (this.pressing) return "Press · " + V(uE - this.pressing + 1);
    if (this.transport) return "Hot material in transit";
    if (this.heat) return "Heat · " + V(this.heatTime - this.heat + 1);
    if (this.hot)
      return this.connected
        ? "Waiting for press"
        : "Hot material · Press offline";
    const q = this.crushers.find((g) => g.progress && g.progress < Jq);
    if (q)
      return "Crushing · " + $(q.product).name + " · " + V(Jq - q.progress + 1);
    if (this.cargo.length)
      return (
        (this.cargo[0].kind === "output" ? "Unloading" : "Feeding") +
        " · " +
        V(dM(this.cargo[0]) - this.cargo[0].transport + 1)
      );
    for (const g of this.crushers) {
      if (!this.linked(g.at, "crushed")) return "Connect crusher outlet";
      if (!g.product && !this.linked(g.at, "rock"))
        return "Connect crusher inlet";
    }
    if (!this.active && this.crushers.length)
      return "Waiting for Stone or Gravel";
    if (!this.active)
      return this.#A.some((g) => g.to.role === "store")
        ? "Storage line"
        : "Build a furnace";
    if (!this.inlet) return "Connect material and fuel";
    if (!this.connected) return "Connect a press";
    if (!this.outlet) return "Connect an output";
    for (const g of this.furnaces) {
      const M = this.#A.filter((h) => h.to.at === g.at && this.clear(h)),
        B = M.find((h) => h.to.role === "ore" && this.source(h) !== void 0);
      if (!B) continue;
      const Q = this.bin(B.from.at),
        C = this.source(B),
        I = qM(C);
      if (I && Q && NE(Q, C) < I.count)
        return "Needs " + (I.count - NE(Q, C)) + " " + $(C).name.toLowerCase();
      const fuelLines = M.filter(
        (h) => h.to.role === "fuel" && Fg(this.bin(h.from.at)) !== void 0,
      );
      if (!fuelLines.length) return "Needs wood, biomass, coal, or charcoal";
      return fuelLines.some((h) => furnaceFuel(this.bin(h.from.at), I?.product) !== undefined)
        ? "Ready"
        : "Needs biomass binder";
    }
    return "Waiting for material";
  }
  static restore(A, V = []) {
    const q = new lB();
    function g(w) {
      if (!w) throw Error("Invalid workshop");
    }
    const M = (w, D = Number.MAX_SAFE_INTEGER) =>
        Number.isSafeInteger(w) && w >= 0 && w <= D,
      B = (w) => RQ(w) || PC(w) || dC(w),
      Q = FQ;
    if (
      (g(
        typeof A.built == "boolean" &&
          M(A.level, kC.length) &&
          Array.isArray(A.tiles) &&
          A.tiles.length === q.tiles.length,
      ),
      g(
        typeof A.extractor == "boolean" &&
          M(A.stroke, VQ - 1) &&
          M(A.produced) &&
          M(A.partsMade) &&
          (A.blocksMade === void 0 || M(A.blocksMade)),
      ),
      Object.assign(q, {
        built: A.built,
        level: A.level,
        extractor: A.extractor,
        stroke: A.stroke,
        produced: A.produced,
        partsMade: A.partsMade,
        blocksMade: A.blocksMade ?? 0,
      }),
      A.version === void 0)
    )
      return q.refit(A);
    g(
      A.version === 2 ||
        A.version === 3 ||
        A.version === 4 ||
        A.version === q.version,
    ),
      A.version >= 5 &&
        (g(
          Array.isArray(A.crushers) &&
            A.crushers.length <= q.tiles.length &&
            M(A.crushedCount) &&
            typeof A.lined == "boolean",
        ),
        (q.crushers = A.crushers),
        (q.crushedCount = A.crushedCount),
        (q.lined = A.lined));
    for (const w of Object.keys(q.spares))
      (w === "crusher" && A.version < 5) ||
        (g(M(A.spares[w])), (q.spares[w] = A.spares[w]));
    for (const [w, D] of A.tiles.entries())
      if (D !== null) {
        if ((g(q.built && q.contains(w)), D === "foundation")) {
          g(A.version === 2);
          continue;
        }
        g(D === "conveyor" || GV(D)), (q.tiles[w] = D);
      }
    for (const w of ["bins", "presses", "furnaces", "cargo"])
      g(Array.isArray(A[w]) && A[w].length <= q.tiles.length);
    if (A.version < 4) {
      const w = new Map();
      q.bins = A.bins.map((G) => {
        g(
          (G.kind === "input" || G.kind === "output") &&
            q.fits("furnace", G.at, G.turns),
        );
        for (const a of dV("furnace", G.at))
          g(q.tiles[a] === G.kind), (q.tiles[a] = null);
        const U = { ...G, at: EQ(G.kind, G.at, G.turns) };
        return w.set(G.at, U), (q.tiles[U.at] = G.kind), U;
      });
      const D = structuredClone(A.cargo);
      for (const G of D)
        if (G.dispatch)
          for (const U of [
            G.dispatch.source,
            G.dispatch.target,
            G.dispatch.fuelSource,
          ]) {
            if (!U) continue;
            const a = w.get(U.at);
            a &&
              (EQ(a.kind, U.at, U.turns) !== a.at && (U.legacyAt = U.at),
              (U.at = a.at));
          }
      A = { ...A, bins: q.bins, cargo: D };
    }
    const C = new Set();
    function I({ at: w, turns: D }, G) {
      g(q.fits(G, w, D));
      for (const U of dV(G, w, D)) g(!C.has(U) && q.tiles[U] === G), C.add(U);
    }
    for (const w of A.bins) {
      if (
        (g(w.kind === "input" || w.kind === "output"),
        g(w.refill === void 0 || (w.kind === "input" && Q(w.refill))),
        g(
          w.manual === void 0 ||
            (w.kind === "output" && typeof w.manual == "boolean"),
        ),
        I(w, w.kind),
        g(
          Array.isArray(w.slots) &&
            w.slots.length === sq &&
            w.slots.every(
              (D) =>
                D === null ||
                (Q(D.id) && M(D.count, $(D.id).stack) && D.count > 0),
            ),
        ),
        A.version < 4)
      ) {
        const D = Array(sq).fill(null);
        for (const G of w.slots)
          if (G) {
            const U = G.count - RE(D, G.id, G.count);
            U && V.push({ id: G.id, count: U });
          }
        w.slots = D;
      }
      NM(w.slots);
    }
    for (const w of q.crushers)
      I(w, "crusher"),
        g(
          M(w.progress, Jq) &&
            (w.progress
              ? w.product === AV || w.product === JV
              : w.product === void 0),
        );
    for (const w of A.furnaces)
      I(w, "furnace"),
        g(
          M(w.branch, q.tiles.length) &&
            M(w.heat, q.heatTime - 1) &&
            typeof w.hot == "boolean" &&
            !(w.hot && w.heat),
        ),
        g(w.hot || w.heat ? B(w.product) : w.product === void 0);
    for (const w of A.presses) I(w, "press");
    g(C.size === q.tiles.filter(GV).length),
      (q.bins = A.bins),
      (q.furnaces = A.furnaces),
      (q.presses = A.presses),
      q.reconnect();
    function o(w) {
      if (w.dispatch === void 0) {
        const D = (U) => ({ at: q.anchor(U), turns: q.turnsAt(U) });
        g(Array.isArray(w.route));
        const G = { source: D(w.route[0]), target: D(w.route.at(-1)) };
        return (
          "kind" in w &&
            w.kind === "input" &&
            (g(Array.isArray(w.fuelRoute)), (G.fuelSource = D(w.fuelRoute[0]))),
          G
        );
      }
      return (
        g(w.dispatch && w.dispatch.source && w.dispatch.target), w.dispatch
      );
    }
    function i(w, D, G, U, a) {
      g(
        Array.isArray(w) &&
          w.length >= 3 &&
          w.length <= q.tiles.length &&
          new Set(w).size === w.length,
      ),
        g(
          w.every(
            (S, K) =>
              q.contains(S) &&
              (!K || BM(S, w[K - 1])) &&
              (!K || K === w.length - 1 || q.tiles[S] === "conveyor"),
          ),
        );
      function s(S, K, l, p) {
        g(S && M(S.at, q.tiles.length - 1) && MI(S.turns));
        const { at: R, turns: j } = S,
          T = q.tiles[R];
        g(T && GV(T) && q.anchor(R) === R && q.fits(T, R, j));
        let x = R;
        S.legacyAt !== void 0 &&
          (g(
            (T === "input" || T === "output") && q.fits("furnace", S.legacyAt),
          ),
          g(dV("furnace", S.legacyAt).includes(R)),
          (x = EQ(T, S.legacyAt, j))),
          g(
            AQ(T, x, j).some(
              (L) => L.role === K && L.cell === l && L.belt === p,
            ),
          );
      }
      s(D, G, w[0], w[1]), s(U, a, w.at(-1), w.at(-2));
    }
    for (const w of q.presses)
      if (
        (g(
          Array.isArray(w.route) &&
            M(w.transport, Math.max(0, Bg(w.route))) &&
            !!w.route.length == !!w.transport &&
            M(w.pressing, uE) &&
            !(w.pressing && w.transport),
        ),
        g(w.pressing || w.transport ? B(w.product) : w.product === void 0),
        w.transport)
      ) {
        w.dispatch = o(w);
        const { source: D, target: G, fuelSource: U } = w.dispatch;
        g(G.at === w.at && U === void 0), i(w.route, D, "hot", G, "mould");
      } else g(w.dispatch === void 0);
    const h = new Set();
    for (const w of A.cargo) {
      w.dispatch = o(w);
      const { source: D, target: G, fuelSource: U } = w.dispatch,
        a = G.at;
      if (w.kind === "input") {
        g(U && U.at !== D.at);
        const s = q.tiles[D.at] === "crusher";
        i(w.route, D, s ? "crushed" : "feed", G, "ore"),
          A.version < 5 && w.ore === zV && w.product === Fq && (w.ore = AV),
          g(!s || w.ore === AV || w.ore === JV),
          i(w.fuelRoute, U, "feed", G, "fuel"),
          g(B(w.product) && qM(w.ore)?.product === w.product && qQ(w.fuel)),
          g(!h.has(a) && !q.furnaces.find((S) => S.at === a).product),
          h.add(a);
      } else if (w.kind === "crush") {
        const s = q.tiles[D.at] === "crusher";
        i(w.route, D, s ? "crushed" : "feed", G, "rock"),
          g(D.at !== G.at && !U && HM(w.product) && (!s || w.product === AV)),
          g(!h.has(a) && !q.crushers.find((S) => S.at === a).product),
          h.add(a);
      } else {
        g(w.kind === "output" && Q(w.product) && U === void 0);
        const s = q.tiles[D.at] === "press",
          S = q.tiles[D.at] === "crusher";
        if (
          (g(!S || w.product === AV || w.product === JV),
          i(w.route, D, s ? "goods" : S ? "crushed" : "feed", G, "store"),
          g(!s || B(w.product)),
          !q.space(q.bin(a), w.product))
        ) {
          g(A.version < 4 && M(w.transport, dM(w)) && w.transport > 0),
            V.push({ id: w.product, count: 1 });
          continue;
        }
      }
      g(M(w.transport, dM(w)) && w.transport > 0), q.cargo.push(w);
    }
    return q;
  }
  refit(A) {
    const V = A,
      q = () => {
        throw Error("Invalid workshop");
      };
    if (
      ((![V.ore, V.fuel].every(
        (Q) => Number.isInteger(Q) && Q >= 0 && Q <= 8,
      ) ||
        !Array.isArray(V.queue) ||
        !Array.isArray(V.tray) ||
        !Array.isArray(V.output) ||
        !Array.isArray(V.cargo) ||
        V.queue.length > 8 ||
        V.tray.length > 2 ||
        V.output.length > 8) &&
        q(),
      !this.built)
    )
      return this;
    const g = A.tiles;
    for (const Q of ["input", "furnace", "press", "output", "conveyor"]) {
      const C = A.spares[Q] + (Q === "input" ? V.spares.fuel : 0);
      (!Number.isSafeInteger(C) || C < 0) && q(),
        (this.spares[Q] =
          C +
          g.filter((I) => I === Q || (Q === "input" && I === "fuel")).length);
    }
    const M = [
        ...V.queue,
        ...V.cargo.filter((Q) => Q.kind === "input").map((Q) => Q.product),
        ...[...A.furnaces, ...A.presses].flatMap((Q) =>
          Q.product ? [Q.product] : [],
        ),
      ],
      B = [
        ...V.tray,
        ...V.output,
        ...(V.belt ? [PA] : []),
        ...V.cargo.filter((Q) => Q.kind === "output").map((Q) => Q.product),
      ];
    if (
      !V.ore &&
      !V.fuel &&
      !M.length &&
      !B.length &&
      (!this.spares.furnace || !this.spares.press || this.spares.input < 2)
    )
      return this;
    this.installStarterLine();
    for (const [, Q] of yg)
      Q !== "remove" && this.spares[Q] && this.spares[Q]--;
    this.load(102, CA, V.ore), this.load(64, oA, V.fuel);
    for (const Q of [...M, ...B]) {
      if (
        (Q !== PA && !PC(Q) && q(), this.outputs.some((I) => RE(I.slots, Q, 1)))
      )
        continue;
      const C = this.tiles.findIndex(
        (I, o) =>
          this.contains(o) &&
          this.fits("output", o) &&
          dV("output", o).every((i) => this.contains(i) && !this.tiles[i]),
      );
      C < 0 && q(), this.edit("output", C), RE(this.bin(C).slots, Q, 1);
    }
    return (
      (this.produced += M.filter((Q) => Q === PA).length),
      (this.partsMade += M.filter((Q) => Q !== PA).length),
      this
    );
  }
}
