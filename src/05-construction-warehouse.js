const Do = 1.5,
  io = 1,
  zg = {
    lens: {
      name: "Survey lens",
      parts: [
        [NV, 2],
        [CA, 1],
      ],
      flavor: "Two panes of riverbed in a copper ring.",
      effect: "Extends the scanner’s reach at every tier.",
      change: (E) => ({
        label: "Scan distance",
        from: E.radius,
        to: E.radius + io,
        unit: "blocks",
      }),
    },
    lining: {
      name: "Firebrick lining",
      parts: [
        [Rq, 5],
        [VA, 1],
      ],
      flavor: "Keeps the heat in the furnace and out of the break room.",
      effect: "Shortens the heating cycle in every Verksta furnace.",
      change: () => ({
        label: "Base heating time",
        from: oo * YA,
        to: Io * YA,
        unit: "s",
      }),
    },
    counterweight: {
      name: "Ladder counterweight",
      parts: [
        [Fq, 3],
        [VA, 2],
      ],
      flavor: "Three paving slabs on the other end of the rope.",
      effect: "Climb and descend ladders 50% faster.",
      change: () => ({
        label: "Ladder speed",
        from: +(kQ / Y).toFixed(2),
        to: +((kQ * Do) / Y).toFixed(2),
        unit: "blocks/s",
      }),
    },
  },
  wo = Object.keys(zg),
  Oq = (E, A) => E.x === A.x && E.y === A.y,
  QI = (E, A) => Math.abs(E.x - A.x) + Math.abs(E.y - A.y),
  gB = (E) => E?.key === "terminal" || E?.key === "tube",
  Qg = (E) => 0.45 + (E.path.length - 1) / 9,
  Qq = (E) => E.elapsed >= Qg(E),
  fM = (E) =>
    E.inbound || E.feeder !== void 0 ? E.path[0] : E.path[E.path.length - 1];
function CI(E, A) {
  const { w: V, h: q } = hV(E);
  return A.x >= E.x && A.x < E.x + V && A.y >= E.y && A.y < E.y + q;
}
function II(E, A) {
  const V = E.find((q) => Oq(q, A));
  if (!V) E.push({ ...A });
  else if (
    V.id === A.id &&
    V.turned === A.turned &&
    V.count + A.count <= $(A.id).stack
  )
    V.count += A.count;
  else throw Error("Invalid delivery");
}
class Vw {
  revision = 0;
  layer;
  stock = { items: [], capsules: [] };
  constructor(A) {
    this.layer = A;
  }
  *neighbors(A) {
    for (const [V, q] of [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ]) {
      const g = this.layer.at(A.x + V, A.y + q);
      g && (yield g);
    }
  }
  at(A) {
    return this.stock.items.find((V) => CI(V, A));
  }
  waiting(A) {
    return this.stock.capsules.find((V) => Oq(fM(V), A));
  }
  blocked(A) {
    if (A.key === "shelf" && this.at(A)) return "Empty this shelf first.";
    for (const V of this.stock.capsules)
      if (Qq(V)) {
        if (Oq(fM(V), A)) return "Collect the capsule first.";
      } else if (
        V.path.some((q) => Oq(q, A)) ||
        (V.inbound &&
          A.key === "shelf" &&
          this.contains(this.wall(A, []), V.item))
      )
        return "Capsule in transit.";
    return "";
  }
  wall(A, V) {
    const q = new Set([A]);
    let g = A.x,
      M = A.y,
      B = g,
      Q = M;
    for (const i of q) {
      (g = Math.min(g, i.x)),
        (M = Math.min(M, i.y)),
        (B = Math.max(B, i.x)),
        (Q = Math.max(Q, i.y));
      for (const h of this.neighbors(i)) h.key === "shelf" && q.add(h);
    }
    const C = B - g + 1,
      I = new Set(Array.from(q, (i) => (i.y - M) * C + i.x - g)),
      o = new $q(() => Q - M + 1, C, I);
    return (
      o.restore(
        this.stock.items
          .filter((i) => q.has(this.layer.at(i.x, i.y)))
          .map((i) => ({ ...i, x: i.x - g, y: i.y - M })),
      ),
      { x: g, y: M, path: V, cells: q, grid: o, revision: this.revision }
    );
  }
  get linked() {
    return this.layer.at(ME.x, ME.y)?.key === "tube";
  }
  *routes(A, V = !1) {
    const q = !V && Oq(A, KV),
      g = new Map();
    if (V)
      for (let M = A.x; M <= A.x + 1; M++)
        for (let B = A.y - 2; B < A.y; B++)
          for (const Q of this.neighbors({ x: M, y: B }))
            gB(Q) && g.set(Q, void 0);
    else {
      const M = q ? this.layer.at(ME.x, ME.y) : this.layer.at(A.x, A.y);
      if (!M || (q ? M.key !== "tube" : M.key !== "terminal")) return;
      g.set(M, void 0);
    }
    for (const [M] of g) {
      if (M.key === "terminal") {
        const B = [];
        for (let Q = M; Q; Q = g.get(Q)) B.push({ x: Q.x, y: Q.y });
        q && B.push(KV), yield { terminal: M, path: B.reverse() };
      }
      for (const B of this.neighbors(M)) gB(B) && !g.has(B) && g.set(B, M);
    }
  }
  walls(A, V = !1) {
    const q = this.layer.at(A.x, A.y);
    return q?.key === "shelf"
      ? [this.wall(q, [])]
      : this.connectedWalls(A, V, !1);
  }
  benchConnected(A) {
    for (const { terminal: V } of this.routes(A, !0))
      for (const q of this.neighbors(V)) if (q.key === "shelf") return !0;
    return !1;
  }
  benchWalls(A) {
    return this.connectedWalls(A, !1, !0);
  }
  connectedWalls(A, V, q) {
    const g = [],
      M = new Set();
    for (const { terminal: B, path: Q } of this.routes(A, q))
      if (!(V && this.waiting(B)))
        for (const C of this.neighbors(B)) {
          if (C.key !== "shelf" || M.has(C)) continue;
          const I = this.wall(C, Q);
          for (const o of I.cells) M.add(o);
          g.push(I);
        }
    return g;
  }
  feederPath(A, V) {
    if (this.linked) {
      !V &&
        this.layer.at(A.x, A.y)?.key === "shelf" &&
        (V = this.wall(this.layer.at(A.x, A.y), []));
      for (const { terminal: q, path: g } of this.routes(KV))
        if (
          V
            ? Array.from(this.neighbors(q)).some((M) => V.cells.has(M))
            : Oq(q, A)
        )
          return g.reverse();
    }
  }
  sendFeeder(A, V, q, g, M, B, Q = !1, C) {
    const I = g.items[M];
    if (!A.built || !I) return "Select a stack first.";
    if (B && (g !== B.grid || B.revision !== this.revision || this.pending(B)))
      return "Wait for the shelf delivery.";
    const o = this.feederPath(V, B);
    return o
      ? this.launchFeeder(A, q, g, M, o, B, Q, C ?? I.turned)
      : "Connect glass tubes to Verksta.";
  }
  launchFeeder(A, V, q, g, M, B, Q, C) {
    const I = q.items[g];
    if (this.waiting(M[0]) || A.receiving(V))
      return "Wait for the current capsule.";
    if (!hB(I.id, C)) return "Rotate with R to fit the Feeder.";
    const o = Math.min(
      I.count,
      typeof Q == "number" ? Q : Q ? 1 : I.count,
      A.room(V, I.id, void 0, C),
    );
    if (!Number.isSafeInteger(o) || o <= 0 || !A.reserveFeeder(V, I.id, o))
      return "No room in this Feeder.";
    const i = { ...I, count: o, turned: C };
    return (
      q.consume(g, o),
      B ? this.saveLayout(B) : this.revision++,
      this.stock.capsules.push({
        path: M,
        elapsed: 0,
        item: i,
        inbound: !1,
        feeder: V,
      }),
      ""
    );
  }
  restoreFeeders(A) {
    for (const V of this.stock.capsules)
      if (V.feeder !== void 0) {
        if (!A.built || !A.reserveFeeder(V.feeder, V.item.id, V.item.count))
          throw Error("Invalid Feeder delivery");
      } else if (Oq(V.path[0], KV) && !A.built) throw Error("Missing Verksta");
  }
  shelfTarget(A, V) {
    const q = $(V),
      g = A.grid.items.find((M) => M.id === V && M.count < q.stack);
    if (g) return g;
    for (const M of A.grid.slots) {
      const B = { x: M % A.grid.cols, y: Math.floor(M / A.grid.cols) },
        Q =
          A.grid.receiveTarget(V, B, !1) ??
          (q.w !== q.h ? A.grid.receiveTarget(V, B, !0) : void 0);
      if (Q) return Q;
    }
  }
  nextFeeder = 0;
  refillState = new Map();
  refillStatus(A, V) {
    const q = this.stock.capsules.find((M) => M.feeder === V.at);
    if (q) return $(q.item.id).name + " × " + q.item.count + " inbound";
    if (V.refill === void 0) return "";
    if (!this.linked) return "No tube link";
    const g = V.slots.find((M) => M && M.id !== V.refill);
    return g
      ? "Clear " + $(g.id).name
      : A.room(V.at, V.refill)
        ? (this.refillState.get(V.at) ?? "Checking")
        : "Full";
  }
  refillFeeders(A) {
    const V = A.feeders;
    this.refillState.clear();
    let q;
    for (let g = 0; g < V.length; g++) {
      const M = (this.nextFeeder + g) % V.length,
        B = V[M],
        Q = B.refill;
      if (
        !(
          Q === void 0 ||
          A.receiving(B.at) ||
          B.slots.some((C) => C && C.id !== Q) ||
          !A.room(B.at, Q)
        ) &&
        (this.refillState.set(B.at, "No stock"),
        !!this.stock.items.some((C) => C.id === Q))
      ) {
        q ??= this.walls(KV, !0);
        for (const C of q) {
          const I = C.grid.items.findIndex((o) => o.id === Q);
          if (!(I < 0)) {
            if (this.pending(C)) {
              this.refillState.set(B.at, "Shelf busy");
              continue;
            }
            if (
              !this.launchFeeder(
                A,
                B.at,
                C.grid,
                I,
                [...C.path].reverse(),
                C,
                !1,
                qg(Q),
              )
            ) {
              this.nextFeeder = (M + 1) % V.length;
              return;
            }
          }
        }
        q.length ||
          this.refillState.set(
            B.at,
            this.stock.capsules.some((C) => !C.inbound)
              ? "Waiting"
              : "No shelf link",
          );
      }
    }
  }
  retry = 0;
  nextOutput = 0;
  outputStatus = "";
  exportStack(A) {
    const V = A.outputs.filter((M) => !M.manual && M.slots.some(Boolean));
    if (((this.outputStatus = ""), !V.length)) return;
    const q = this.walls(KV);
    if (!q.length) {
      this.outputStatus = "Connect a terminal beside a shelf.";
      return;
    }
    const g = q.filter((M) => !this.pending(M));
    for (let M = 0; M < V.length; M++) {
      const B = V[(this.nextOutput + M) % V.length];
      for (const [Q, C] of B.slots.entries())
        if (C)
          for (const I of g) {
            const o = this.shelfTarget(I, C.id);
            if (!o) continue;
            const i = Math.min(C.count, $(C.id).stack - o.count);
            if (!A.unload(B.at, Q, i)) continue;
            const h = { ...o, count: i, x: o.x + I.x, y: o.y + I.y };
            this.stock.capsules.push({
              item: h,
              inbound: !0,
              elapsed: 0,
              path: I.path,
            }),
              (this.nextOutput = (this.nextOutput + M + 1) % V.length),
              this.revision++;
            return;
          }
    }
    this.outputStatus = g.length
      ? "No shelf space · Cargo held in Output"
      : "Waiting for shelves";
  }
  contains(A, V) {
    return A.cells.has(this.layer.at(V.x, V.y));
  }
  pending(A) {
    return this.stock.capsules.find(
      (V) => V.inbound && this.contains(A, V.item),
    );
  }
  saveLayout(A) {
    this.saveLayouts([A]);
  }
  saveLayouts(A) {
    if (A.length) {
      if (A.some((V) => V.revision !== this.revision || this.pending(V)))
        throw Error("Warehouse changed");
      this.revision++,
        (this.stock.items = this.stock.items.filter(
          (V) => !A.some((q) => this.contains(q, V)),
        ));
      for (const V of A) {
        V.revision = this.revision;
        for (const q of V.grid.items)
          this.stock.items.push({ ...q, x: q.x + V.x, y: q.y + V.y });
      }
    }
  }
  transfer(A, V, q, g, M, B, Q = !1) {
    const C = A.path.length > 1;
    if (
      A.revision !== this.revision ||
      this.pending(A) ||
      (C && this.waiting(A.path[0]))
    )
      return 0;
    const I = q ? V : A.grid,
      o = q ? A.grid : V,
      i = I.items[g];
    if (!i) return 0;
    const h = o.receiveTarget(i.id, M, B);
    if (!h || !CI(h, M)) return 0;
    const w = Math.min(
      i.count,
      typeof Q == "number" ? Q : Q ? 1 : i.count,
      $(i.id).stack - h.count,
    );
    if (!Number.isSafeInteger(w) || w <= 0) return 0;
    if (
      (C || o.receive(i.id, w, M, B), I.consume(g, w), this.saveLayout(A), C)
    ) {
      const D = { ...h, count: w };
      q && ((D.x += A.x), (D.y += A.y)),
        this.stock.capsules.push({
          path: q ? A.path : [...A.path].reverse(),
          item: D,
          elapsed: 0,
          inbound: q,
        });
    }
    return w;
  }
  collect(A, V) {
    const q = this.waiting(A);
    if (!q || !Qq(q) || q.inbound) return 0;
    const g = q.item;
    let M = V.receive(g.id, g.count, g, g.turned);
    for (let B = 0; B < V.rows && !M; B++)
      for (let Q = 0; Q < V.cols && !M; Q++)
        M = V.receive(g.id, g.count, { x: Q, y: B }, g.turned);
    return (
      M || (M = V.add(g.id, g.count)),
      (g.count -= M),
      g.count || this.stock.capsules.splice(this.stock.capsules.indexOf(q), 1),
      M
    );
  }
  tick(A, V) {
    const { capsules: q, items: g } = this.stock;
    let M = !1;
    for (let B = q.length - 1; B >= 0; B--) {
      const Q = q[B];
      if (!Qq(Q) && ((Q.elapsed = Math.min(Qg(Q), Q.elapsed + A)), !!Qq(Q)))
        if (((M = !0), Q.feeder !== void 0)) {
          if (!V) throw Error("Missing Verksta");
          V.acceptCapsule(Q.feeder, Q.item.id, Q.item.count), q.splice(B, 1);
        } else
          Q.inbound
            ? (II(g, Q.item), q.splice(B, 1))
            : ((Q.path = [fM(Q)]), (Q.elapsed = Qg(Q)));
    }
    return (
      V?.built &&
        this.linked &&
        (this.retry -= A) <= 0 &&
        ((this.retry = 0.25),
        this.refillFeeders(V),
        this.waiting(KV) || this.exportStack(V)),
      M && this.revision++,
      M
    );
  }
  restore(A) {
    if (!Array.isArray(A?.items) || !Array.isArray(A.capsules))
      throw Error("Invalid warehouse");
    const V = (B) => Number.isInteger(B.x) && Number.isInteger(B.y),
      q = A.items.map((B) => ({ ...B })),
      g = new Set();
    for (const B of A.capsules) {
      const { item: Q, path: C } = B;
      if (
        !Array.isArray(C) ||
        !C.length ||
        typeof B.inbound != "boolean" ||
        !Number.isFinite(B.elapsed) ||
        B.elapsed < 0 ||
        B.elapsed > Qg(B) ||
        (C.length === 1) !== Qq(B) ||
        (B.inbound && Qq(B)) ||
        !V(Q) ||
        typeof Q.turned != "boolean" ||
        !Number.isInteger(Q.count) ||
        Q.count < 1 ||
        Q.count > $(Q.id).stack
      )
        throw Error("Invalid capsule");
      const I = Oq(C[0], KV),
        o = B.feeder !== void 0;
      if (
        (I || o) &&
        (!this.linked ||
          C.length < 3 ||
          I !== B.inbound ||
          I === o ||
          !Oq(C[I ? 1 : C.length - 2], ME) ||
          (o &&
            (!Number.isSafeInteger(B.feeder) ||
              !Oq(C[C.length - 1], KV) ||
              !hB(Q.id, Q.turned))))
      )
        throw Error("Invalid Verksta route");
      for (const [w, D] of C.entries()) {
        if ((I && w === 0) || (o && w === C.length - 1)) continue;
        const G = this.layer.at(D.x, D.y);
        if (
          !V(D) ||
          !gB(G) ||
          ((!w || w === C.length - 1) && G?.key !== "terminal") ||
          (w && QI(C[w - 1], D) !== 1)
        )
          throw Error("Invalid route");
      }
      const i = fM(B),
        h = i.x + "," + i.y;
      if (g.has(h)) throw Error("Busy terminal");
      if ((g.add(h), B.inbound)) {
        const w = this.layer.at(Q.x, Q.y),
          D = C[C.length - 1];
        if (
          w?.key !== "shelf" ||
          !Array.from(this.wall(w, []).cells).some((G) => QI(G, D) === 1)
        )
          throw Error("Disconnected delivery");
        II(q, Q);
      }
    }
    const M = new Set();
    for (const B of q) {
      if (
        !V(B) ||
        typeof B.turned != "boolean" ||
        !Number.isInteger(B.count) ||
        B.count < 1 ||
        B.count > $(B.id).stack
      )
        throw Error("Invalid stock");
      const { w: Q, h: C } = hV(B);
      for (let I = 0; I < C; I++)
        for (let o = 0; o < Q; o++) {
          const i = this.layer.at(B.x + o, B.y + I);
          if (i?.key !== "shelf" || M.has(i)) throw Error("Invalid shelf");
          M.add(i);
        }
    }
    this.stock = A;
  }
}
const qw = 0.4,
  vg = 3,
  Ew = 2,
  PB = {
    shelf: {
      parts: [[RA, 1]],
      output: 4,
      flavor: "Some assembly required. Mostly by gravity.",
      effect:
        "Adds 1 storage cell. Join shelves along their edges. Press E to open the wall.",
    },
    tube: {
      parts: [
        [NV, 1],
        [CA, 1],
      ],
      output: 8,
      flavor: "Clear glass makes it easier to tell where your lunch went.",
      effect:
        "Links terminals, workbenches, and Verksta. Run a tube to the edge of a bench to craft from shelves.",
    },
    terminal: {
      parts: [
        [VA, 2],
        [NV, 1],
        [CA, 1],
      ],
      output: 1,
      flavor: "Internal mail. External plumbing.",
      effect:
        "Place beside shelves for remote storage. Connect to Verksta to supply Feeders and collect Outputs.",
    },
    wall: {
      parts: [[Rq, 2]],
      output: 4,
      flavor: "Half a brick thick. Just enough to hide the geology.",
      effect: "Build a wall behind Bosse without blocking movement.",
    },
    window: {
      parts: [
        [NV, 2],
        [VA, 1],
      ],
      output: 2,
      flavor: "The view is supplied locally.",
      effect: "Fit walk-through windows into gaps in a brick wall.",
    },
    lantern: {
      parts: [
        [NV, 1],
        [CA, 1],
      ],
      output: 1,
      flavor: "The bulb is rated for 3 shifts longer than the miner.",
      effect:
        "Lights a 4-block radius. Mount on a brick wall or in an empty space.",
    },
    hearth: {
      parts: [
        [Rq, 5],
        [NV, 1],
        [Fq, 2],
      ],
      output: 1,
      flavor: "A little bit of Norrbotten, wherever you stop.",
      effect:
        "2 × 2 stove. Stand still within 3 blocks to recover 2 HP/s. Place on a level floor.",
    },
    walkway: {
      parts: [
        [Fq, 2],
        [VA, 1],
      ],
      output: 4,
      flavor: "A short stretch of public infrastructure.",
      effect: "Run 40% faster on these platforms. Press S to drop through.",
    },
  };
function lC(E, A, V) {
  return E.stage !== "done" || !E.atBench || (A !== "shelf" && !E.works.built)
    ? 0
    : Math.min(...PB[A].parts.map(([q, g]) => Math.floor(tq(E, q, V) / g)));
}
function gw(E, A, V = 1, q) {
  if (!Number.isSafeInteger(V) || V < 1 || V > lC(E, A, q)) return !1;
  const g = PB[A];
  return fE(
    E,
    g.parts.map(([M, B]) => [M, B * V]),
    q,
    XV[A],
    g.output * V,
  );
}
const Yo = (E) =>
  E === "hearth" ||
  E === "lantern" ||
  E === "shelf" ||
  E === "terminal" ||
  E === "tube";
function* wM({ key: E, x: A, y: V }) {
  const q = E === "hearth" ? 2 : 1;
  for (let g = 0; g < q; g++)
    for (let M = 0; M < q; M++) yield { x: A + M, y: V - g };
}
class YM {
  warehouse = new Vw(this);
  cells = new Map();
  walls = new Map();
  pieces = new Set();
  width;
  constructor(A) {
    this.width = A;
  }
  at(A, V) {
    if (!(A < 0 || A >= this.width))
      return (
        this.cells.get(V * this.width + A) ?? this.walls.get(V * this.width + A)
      );
  }
  add(A) {
    this.warehouse.revision++, this.pieces.add(A);
    const V = A.key === "wall" ? this.walls : this.cells;
    for (const { x: q, y: g } of wM(A)) V.set(g * this.width + q, A);
  }
  remove(A) {
    this.warehouse.revision++, this.pieces.delete(A);
    const V = A.key === "wall" ? this.walls : this.cells;
    for (const { x: q, y: g } of wM(A)) V.delete(g * this.width + q);
  }
  static restore(A, V = [], q = [], g) {
    const M = A[0].length,
      B = new YM(M);
    if (!Array.isArray(V) || V.length > 2 * M * A.length)
      throw Error("Invalid construction");
    const Q = new Set(q);
    for (const C of V) {
      if (!C || !IE(C.key) || !Number.isInteger(C.x) || !Number.isInteger(C.y))
        throw Error("Invalid construction");
      for (const { x: I, y: o } of wM(C)) {
        const i = B.at(I, o),
          h = i?.key === "wall" && Yo(C.key);
        if (
          A[o]?.[I] !== (C.key === "walkway" ? iV : 0) ||
          (i && !h) ||
          (C.key !== "tube" && Q.has(o * M + I))
        )
          throw Error("Invalid construction");
      }
      B.add(C);
    }
    return g !== void 0 && B.warehouse.restore(g), B;
  }
  nearHearth(A) {
    if (!this.pieces.size) return !1;
    const V = A.x / Y,
      q = A.y / Y;
    for (let g = Math.floor(q) - vg - 1; g <= Math.floor(q) + vg; g++)
      for (let M = Math.floor(V) - vg; M <= Math.floor(V) + vg; M++) {
        const B = this.at(M, g);
        if (
          B?.key === "hearth" &&
          Math.hypot(B.x + 1 - V, B.y + 1 - q) <= vg &&
          !A.water?.at(B.x, B.y) &&
          !A.water?.at(B.x + 1, B.y)
        )
          return !0;
      }
    return !1;
  }
}
const cq = 120,
  Go = t + _A.dive.bottom + 2,
  bq = cq / 2,
  bM = { ridge: "Rootwild", glass: "Glass Hollow" };
function mC(E, A) {
  const V = A === "glass",
    q = Math.imul(E + 127, 2654435761) >>> 0;
  return {
    x: bq + (E % 2 ? 1 : -1) * (22 + (q % 27)),
    y: t + (V ? 36 : 21) + ((q >>> 16) % 7),
    fee: V ? 95 : 45,
  };
}
function RC(E, A) {
  const V = Math.imul(E + 37, 2246822507) >>> 0,
    q = E % 2 ? -1 : 1,
    g = (V >>> 24) % 2 ? 12 + ((V >>> 8) % 4) : 31 + ((V >>> 8) % 6);
  return { x: bq + q * g, y: t + (A === "ridge" ? 25 : 44) + ((V >>> 16) % 6) };
}
function Uo(E, A, V, q) {
  const { x: g, y: M } = q ?? RC(A, V);
  for (let B = -5; B <= 5; B++) {
    for (let Q = 1; Q <= 5 - Math.floor(Math.abs(B) / 2); Q++)
      E[M - Q][g + B] = 0;
    E[M][g + B] = Math.abs(B) < 4 ? lq : q ? mA : OA;
  }
}
function ho(E, A, V, q) {
  const { x: g, y: M } = q ?? mC(A, V);
  for (let B = t; B < M - 4; B++)
    UV.has(E[B][g]) && (E[B][g] = q || B < t + 18 ? mA : OA);
  for (let B = -4; B <= 4; B++) {
    for (let Q = 1; Q <= 4; Q++) E[M - Q][g + B] = 0;
    E[M][g + B] = lq;
  }
  for (const B of [-5, 5])
    (E[M - 1][g + B] = V === "glass" ? VV : CA),
      (E[M - 2][g + B] = q ? mA : OA);
}
function oI(E, A) {
  if (
    ((E.canvas.width = A.cols * 5),
    (E.canvas.height = A.rows * 5),
    (E.fillStyle = "#070e1a"),
    E.fillRect(0, 0, E.canvas.width, E.canvas.height),
    A.network)
  ) {
    E.save(), (E.font = "bold 46px monospace");
    for (let M = 0; M <= A.rows - t; M += 50) {
      const B = (t + M) * 5;
      (E.fillStyle = M === _A.surface.rock ? "#52627b" : "#23344a"),
        E.fillRect(0, B, E.canvas.width, 4),
        (E.fillStyle = M === _A.surface.rock ? "#cad8e7" : "#859ab3"),
        E.fillText(M + " m", 24, B + 52);
    }
    E.fillStyle = "#182a3d";
    for (let M = 50; M < A.cols; M += 50)
      E.fillRect(M * 5, t * 5, 3, E.canvas.height);
    E.restore();
  }
  for (let M = 0; M < A.rows; M++)
    for (let B = 0; B < A.cols; B++) {
      if (!A.explored.has(M * A.cols + B)) continue;
      const Q = A.visibleTile(B, M),
        C = UV.get(Q),
        I = NB(A.inMine, M - t, B, A.groveSeed);
      (E.fillStyle =
        C?.color ??
        yE.get(Q)?.color ??
        (Q === PV ? "#ff602c" : Q === Bq ? "#eb8bff" : void 0) ??
        (A.water?.at(B, M)
          ? "#4ebedb"
          : Q === mA
            ? "#905236"
            : Q === lq
              ? "#90a4b9"
              : Q === IV
                ? "#485479"
                : I === 3
                  ? Q
                    ? "#854339"
                    : "#301b22"
                  : I === 4
                    ? Q
                      ? "#3e5283"
                      : "#121631"
                    : Q
                      ? "#313956"
                      : "#121f2b")),
        E.fillRect(B * 5, M * 5, 5, 5),
        A.onLadder(B, M) &&
          ((E.fillStyle = "#ba854a"), E.fillRect(B * 5 + 1, M * 5, 3, 5));
    }
  function q(M, B, Q, C = "square") {
    if (
      (E.save(),
      E.translate((M + 0.5) * 5, (B + 0.5) * 5),
      C === "diamond" && E.rotate(Math.PI / 4),
      A.network)
    ) {
      const I = C === "stop" ? 4 : C === "operator" ? 2 : 2.6;
      E.scale(I, I);
    }
    (E.fillStyle = "#070d1d"),
      E.fillRect(-8, -8, 16, 16),
      (E.fillStyle = Q),
      E.fillRect(-6, -6, 12, 12),
      E.restore();
  }
  if (A.network) {
    q(Math.floor(AA.lift.x / Y), t - 1, "#83bdff");
    for (const M of ["ridge", "glass"]) {
      const { relay: B, wreck: Q } = A.network.sites[M];
      (M === "ridge" ||
        A.hasRecord("ridge") ||
        A.explored.has((B.y - 1) * A.cols + B.x)) &&
        q(B.x, B.y - 1, A.hasRecord(M) ? "#8891a5" : "#63ffcf", "diamond"),
        q(Q.x, Q.y - 2, A.recovered.has(M) ? "#8891a5" : "#ff9b43", "diamond");
    }
    for (const M of A.network.facilities.rooms)
      if (!M.recycled) {
        for (const B of M.leads)
          zB(A, B) &&
            ((E.fillStyle = B.kind === "cable" ? "#ffd65e" : "#dc8c61"),
            E.fillRect(B.x * 5, B.y * 5, 5, 3));
        WE(A, M) &&
          q(
            M.x + Math.floor(M.w / 2),
            M.y - 3,
            M.bins.some((B) => B.grid.size) ? "#48e3ff" : "#8891a5",
          );
      }
    for (const M of A.network.stops) q(M.x, M.y - 1, "#ff8bcb", "stop");
    for (const M of A.drops) M.cache && q(M.x, M.y, "#ff644c");
    q(Math.floor(A.x / Y), Math.floor((A.y - 1) / Y), "#fff4bc", "operator");
    return;
  }
  q(A.cols / 2, t - 1, "#83bdff"),
    A.target &&
      A.foundRelay &&
      q(
        A.target.x,
        A.target.y - 1,
        A.logged ? "#8891a5" : "#63ffcf",
        "diamond",
      );
  const g = A.diveWreck;
  g &&
    A.foundWreck &&
    q(g.x, g.y - 2, A.recovered.has(A.zone) ? "#8891a5" : "#ff9b43", "diamond"),
    q(Math.floor(A.x / Y), Math.floor((A.y - 1) / Y), "#fff4bc");
}
const mB = 8;
