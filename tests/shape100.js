// Injected into offline test responses only.
window.shape100 = {
  practice() {
    const s = NA.connected(6);
    s.skipIntro();
    s.niaCalled = s.career.metNia = s.career.metMos = true;
    s.works.installStarterLine();
    s.collected.clear();
    for (const [id, n] of [
      [VA, 8],
      [CA, 4],
      [NV, 4],
      [RA, 3],
      [jV, 6],
      [dq, 1],
    ])
      s.collected.add(id, n);
    s.arrive((Fi + 1) * Y, t);
    return s.serialize();
  },
  catalog() {
    const { basics, kits, extras } = Ja(k);
    const recipes = [
      ...basics,
      ...kits,
      ...extras,
      ...og.flatMap((key) => nV[key].map((plan) => ({ ...plan, key }))),
    ];
    for (const recipe of recipes) {
      const slots = Ra(recipe, 1),
        used = new Set();
      const balance = new Map(recipe.parts);
      for (const p of slots) {
        balance.set(p.id, balance.get(p.id) - p.need);
        const { w, h } = hV(p);
        for (let x = p.x; x < p.x + w; x++)
          for (let y = p.y; y < p.y + h; y++) {
            if (x >= 4 || y >= 3 || used.has(y * 4 + x))
              throw Error(recipe.name + " geometry");
            used.add(y * 4 + x);
          }
        p.placed = p.need;
      }
      if ([...balance.values()].some((n) => n !== 0))
        throw Error(recipe.name + " cost");
      if (matchShape(slots, recipes) !== recipe)
        throw Error(recipe.name + " collision");
      if (matchShape(slots, [recipe, recipe])) throw Error("ambiguous pattern");
    }
    const lesson = Ja({ stage: "saw", craftError: () => "" }).basics[0];
    const slots = Ra(lesson, 1);
    if (slots.length !== 1 || slots[0].need !== 4 || lesson.output !== 12)
      throw Error("lesson");
    return recipes.length;
  },
  totals() {
    return [VA, mV, CA, NV, XV.tube, XV.lantern, _V, vV].map((id) =>
      k.amount(id),
    );
  },
  link() {
    const { x, y } = k.bench;
    const layer = k.construction;
    layer.add({ key: "terminal", x: x - 1, y: y - 1 });
    layer.add({ key: "shelf", x: x - 2, y: y - 1 });
    layer.warehouse.stock.items.push({
      id: VA,
      count: 1,
      x: x - 2,
      y: y - 1,
      turned: false,
    });
    k.collected.set(VA, 1);
    gV();
  },
  lesson() {
    k.collected.clear();
    // Older saves can still supply the lesson logs in two stacks.
    k.collected.restore([
      { id: RA, count: 3, x: 0, y: 0, turned: false },
      { id: RA, count: 1, x: 0, y: 1, turned: false },
    ]);
    k.stage = "saw";
    gV();
  },
  result() {
    return [k.stage, k.amount(RA), k.amount(jV), k.amount(_V)];
  },
  inventory() {
    return [k.collected.items, k.construction.warehouse.stock.items];
  },
};
