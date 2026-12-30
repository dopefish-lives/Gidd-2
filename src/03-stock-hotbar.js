class KC extends $q {
  walls;
  busy;
  spent = !1;
  origin;
  initial;
  pack;
  constructor(A, V) {
    super(() => A.collected.rows), (this.pack = A.collected), (this.origin = V);
    const q = A.construction.warehouse,
      g =
        A.stage === "done" && A.benches.includes(V) && A.canUseBench(V)
          ? q.benchWalls(V)
          : [];
    (this.walls = g.filter((M) => !q.pending(M))),
      (this.busy = g.length - this.walls.length),
      (this.initial = this.walls.map((M) =>
        M.grid.items.map((B) => ({ ...B })),
      )),
      this.reset();
  }
  reset() {
    this.restore([...this.pack.items]),
      this.walls.forEach((A, V) => A.grid.restore(this.initial[V]));
  }
  available(A) {
    let V = this.pack.get(A);
    for (const q of this.initial)
      for (const g of q) g.id === A && (V += g.count);
    return V;
  }
  pay(A, V, q, g = 0, returns) {
    const M = A.construction.warehouse;
    if (
      this.spent ||
      this.pack !== A.collected ||
      !A.benches.includes(this.origin) ||
      !A.canUseBench(this.origin)
    )
      return !1;
    const B = new Map(V),
      Q = [];
    for (const [C, I] of this.walls.entries()) {
      if (I.revision !== M.revision || M.pending(I)) return !1;
      const o = new Map();
      for (const h of this.initial[C])
        o.set(h.id, (o.get(h.id) ?? 0) + h.count);
      for (const h of I.grid.items) o.set(h.id, (o.get(h.id) ?? 0) - h.count);
      let i = !1;
      for (const [h, w] of o) {
        if (!w) continue;
        const D = B.get(h) ?? 0;
        if (w < 0 || w > D) return !1;
        B.set(h, D - w), (i = !0);
      }
      i && Q.push(I);
    }
    return A.collected.fabricate(
      [...B].filter(([, C]) => C !== 0),
      q,
      g,
      this,
      returns,
    )
      ? ((this.spent = !0), M.saveLayouts(Q), !0)
      : !1;
  }
}
function tq(E, A, V) {
  return V instanceof KC ? V.available(A) : E.amount(A);
}
function fE(E, A, V, q, g = 0, returns) {
  return V instanceof KC
    ? V.pay(E, A, q, g, returns)
    : E.collected.fabricate(A, q, g, V, returns);
}
const cM = {
    ladder: _V,
    platform: jV,
    bench: lV,
    bucket: mV,
    checkpoint: vV,
    bed: fq,
    sensor: SENSOR,
    sounding: eq,
    tomato: Aq,
    drink: Kq,
  },
  uB = {
    ...OV,
    hand: "Hand",
    bench: "Bench",
    bed: "Grow bed",
    sensor: "Vibration sensor",
    sounding: "Seismic charge",
    tomato: "Tomato",
    drink: "Drinking water",
    bucket: "Bucket",
    ladder: "Ladder",
    platform: "Platform",
    checkpoint: "Checkpoint",
    remove: "Remove",
    stuga: "Cabin",
    workshop: "Verksta",
  };
function KB(E) {
  return E === RV
    ? "bucket"
    : (nB(E) ?? Object.keys(cM).find((A) => cM[A] === E));
}
function Qo(E, A) {
  if (Yg(A)) return Wq[A];
  if (A === "bucket" && E.bucket === "full") return RV;
  if (Object.hasOwn(cM, A)) return cM[A];
}
function SB() {
  return [
    "dirt",
    "ladder",
    "platform",
    "bench",
    "bucket",
    "checkpoint",
    null,
    null,
  ];
}
function Co(E) {
  return Yg(E) || Object.hasOwn(cM, E);
}
function vi(E) {
  if (E === void 0) return SB();
  if (
    !Array.isArray(E) ||
    E.length !== SB().length ||
    E.some(
      (A, V) =>
        A !== null && (typeof A != "string" || !Co(A) || E.indexOf(A) !== V),
    )
  )
    throw Error("Invalid hotbar");
  return [...E];
}
function qI(E, A, V) {
  if (!Co(A) || !Number.isInteger(V) || V < 0 || V >= E.length) return !1;
  const q = E.indexOf(A);
  return q >= 0 && (E[q] = E[V]), (E[V] = A), !0;
}
function SC(E) {
  if (E.stage === "done") return E.hotbar;
  const A = E.tools;
  return [
    ...SB()
      .map((V) => (V && A.includes(V) ? V : null))
      .slice(0, 7),
    A.includes("bed") ? "bed" : null,
  ];
}
function dB(E, A, V = E.tools) {
  const q = Qo(E, A);
  return V.includes(A) && (!q || E.amount(q) > 0);
}
function _i(E) {
  return [...SC(E).filter((V) => V !== null), "hand", "remove"].filter((V) =>
    dB(E, V),
  );
}
