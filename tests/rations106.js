window.rations106 = {
  practice: () => NA.rationsStart().serialize(),
  state() {
    const s = NA.restore(k.serialize());
    return [
      s.hp,
      s.tool,
      s.amount(Aq),
      s.amount(Kq),
      s.amount(RV),
      s.amount(mV),
      s.lifetime.tomatoes,
      s.lifetime.drinks,
    ];
  },
  verify() {
    const check = (v, m) => {
      if (!v) throw Error(m);
    };
    const scan = NA.secondDrillStart();
    scan.collected.add(eq, 2);
    const terrain = JSON.stringify(scan.tiles);
    const charge = () => scan.collected.items.findIndex((p) => p.id === eq);
    check(
      !Iw(scan, charge()) &&
        Iw(scan, charge()) === "Area already scanned" &&
        scan.amount(eq) === 1 &&
        JSON.stringify(scan.tiles) === terrain,
      "non-destructive scan",
    );
    const s = NA.rationsStart();
    const raw = JSON.parse(s.serialize());
    delete raw.lifetime.drinks;
    raw.hotbar[6] = raw.hotbar[7] = null;
    const old = NA.restore(JSON.stringify(raw));
    check(
      old.amount(Kq) === 2 && old.lifetime.drinks === 0 && old.amount(RV) === 1,
      "legacy filters",
    );
    old.hp = 99;
    check(
      old.drinkWater() &&
        old.hp === 100 &&
        !old.drinkWater() &&
        !old.eatTomato() &&
        old.amount(Kq) === 1 &&
        old.amount(Aq) === 2 &&
        old.amount(RV) === 1,
      "health cap",
    );
    const pack = s.collected;
    pack.clear();
    pack.add(JV, 4);
    pack.add(AV, 2);
    pack.add(RV, 2);
    check(
      s.craft("drink", 2) &&
        s.amount(mV) === 2 &&
        s.amount(Kq) === 16 &&
        !s.amount(RV) &&
        !s.amount(JV) &&
        !s.amount(AV),
      "two containers",
    );
    this.fill(s);
    const before = JSON.stringify(pack.items);
    check(
      !s.craft("drink") && JSON.stringify(pack.items) === before,
      "no room for bucket",
    );
    pack.set(mA, 20 * $(mA).stack);
    check(
      s.craft("drink") &&
        s.amount(Kq) === 8 &&
        s.amount(mV) === 1 &&
        !s.amount(RV) &&
        s.amount(JV) === 1 &&
        s.amount(AV) === 1,
      "spare cell",
    );
  },
  fill(s = k) {
    s.collected.clear();
    for (const [id, n] of [
      [JV, 3],
      [AV, 2],
      [RV, 1],
      [mA, 21 * $(mA).stack],
    ])
      s.collected.add(id, n);
    if (s === k) gV();
  },
  inventory: () => JSON.stringify(k.collected.items),
  unbind() {
    k.hotbar[6] = k.hotbar[7] = null;
    gV();
  },
};
