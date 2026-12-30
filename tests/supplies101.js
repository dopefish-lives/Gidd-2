// Test-only hooks for the standalone browser build.
window.supplies101 = {
  practice() {
    const s = NA.connected(6);
    s.skipIntro();
    s.collected.clear();
    // Split stacks in a deliberately different order from their visible cells.
    s.collected.restore(
      [3, 0, 2, 1].map((x) => ({ id: jV, count: 1, x, y: 0, turned: false })),
    );
    for (const [id, count] of [
      [mA, 400],
      [RA, 80],
      [VA, 20],
      [vV, 1],
    ])
      s.collected.add(id, count);
    s.arrive((Fi + 1) * Y, t);
    return s.serialize();
  },
  totals() {
    return [mA, RA, VA, jV, XV.shelf].map((id) => k.amount(id));
  },
  check() {
    const s = NA.restore(this.practice());
    const check = (ok, name) => {
      if (!ok) throw Error(name);
    };
    for (const [id, cap] of [
      [mA, 400],
      [RA, 80],
      [VA, 20],
    ]) {
      s.collected.clear();
      check(
        s.collected.add(id, cap - 1) === cap - 1 &&
          s.collected.add(id, 3) === 3,
        "overflow",
      );
      const pieces = NA.restore(s.serialize()).collected.items;
      check(
        pieces.length === 2 && pieces[0].count === cap && pieces[1].count === 2,
        "saved cap",
      );
    }
    for (let x = KA; x <= DA; x++) {
      const support = x > KA && x < DA;
      check(s.canCut(x, ZA) !== support, "foundation " + x);
      check(s.canCut(x, ZA + 1), "below foundation " + x);
    }
    check(s.townBlocked, "foundation warning");
    for (const [x, y] of [
      [KA, ZA],
      [DA, ZA],
      [KA + 1, ZA + 1],
    ]) {
      for (let step = 0; step < 500 && s.tile(x, y); step++)
        s.excavate(x, y, 0, LM);
      check(!s.tile(x, y), "dig adjacent dirt");
    }
    check(
      s.tile(KA + 1, ZA) && NA.restore(s.serialize()).tile(KA + 1, ZA),
      "support saved",
    );
    s.stage = "gold";
    s.goldX = KA + 1;
    check(s.canCut(KA + 1, ZA) && !s.canCut(KA + 2, ZA), "lesson gold");
    s.stage = "done";
    s.arrive((DA + 12) * Y, t + 12);
    s.tool = "hand";
    check(s.nextGoal === "", "no generic checkpoint hint");
    s.tool = "checkpoint";
    check(s.nextGoal.includes("Make a checkpoint"), "no kit");
    s.collected.add(vV);
    check(s.nextGoal.includes("dry floor"), "kit equipped");
  },
  lesson() {
    k.stage = "saw";
    gV();
  },
};
