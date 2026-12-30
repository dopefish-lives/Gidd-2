// Runs only in the offline test response.
window.stacks102 = {
  practice() {
    const s = NA.connected(6);
    s.skipIntro();
    s.collected.restore(
      [4, 2, 3, 3].map((count, x) => ({
        id: jV,
        count,
        x,
        y: 0,
        turned: false,
      })),
    );
    for (const [id, n] of [
      [XV.shelf, 2],
      [CA, 3],
      [VA, 6],
      [RA, 4],
    ])
      s.collected.add(id, n);
    s.arrive((Fi + 1) * Y, t);
    return s.serialize();
  },
  totals() {
    const s = NA.restore(k.serialize());
    return [jV, XV.shelf, CA, _V, VA, mV].map((id) => s.amount(id));
  },
  wood: () => k.amount(RA),
  full() {
    k.collected.restore(
      [5, 4, 5].map((count, x) => ({ id: jV, count, x, y: 0, turned: false })),
    );
    k.collected.add(mA, 21 * $(mA).stack);
    gV();
  },
  mixed() {
    k.collected.restore(
      [4, 2].map((count, x) => ({ id: jV, count, x, y: 0, turned: false })),
    );
    const { x, y } = k.bench;
    const layer = k.construction;
    layer.add({ key: "terminal", x: x - 1, y: y - 1 });
    layer.add({ key: "shelf", x: x - 2, y: y - 1 });
    layer.warehouse.stock.items.push({
      id: jV,
      count: 3,
      x: x - 2,
      y: y - 1,
      turned: false,
    });
    gV();
  },
  wall() {
    return k.construction.warehouse.stock.items.map((p) => p.count);
  },
};
