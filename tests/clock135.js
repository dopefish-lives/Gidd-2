// Test hooks live only in the instrumented response.
window.clock135 = {
  capture() {
    window.clock135.save = k.serialize();
  },
  atLocker(index) {
    const room = k.network.facilities.rooms.find(r => r.kind === "time");
    k.arrive((room.bins[index].x + 0.5) * Y, room.y);
    MA.reset();
    gV();
  },
  check() {
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    const s = deepWorksStart(), facilities = s.network.facilities;
    const rooms = facilities.rooms.filter(r => r.works);
    const objective = game => packObjectives(game).find(e => e.title === "Still on the clock");
    const slip = (game, r) => XB(game).find(e => e.id === "works-" + r.kind);
    const controls = { ...LM, damage: true };
    function tick(input) {
      s.tick({ dir: 0, ...input }, controls);
    }
    // Coast to a halt on the hatch using only the directional controls.
    function walk(col) {
      const dir = Math.sign(col + 0.5 - s.x / Y);
      for (let i = 0; i < 1000 && dir * (col + 0.5 - s.x / Y) > 1.78; i++)
        tick({ dir });
      for (let i = 0; i < 60; i++) tick({});
    }
    check(rooms.length === 3 && objective(s).detail.includes("violet"), "Quest and stations");
    check(s.nextGoal.includes("Violet") && readSensor(s).includes("▮▮▯ · D-01 Time office · Hoist"), "Approach");
    const stop = s.network.kilometre;
    delete s.network.kilometre;
    check(!objective(s), "Premature quest");
    s.network.kilometre = stop;
    for (const r of rooms) {
      const center = r.x + 10;
      const label = wC(r);
      for (const side of [-1, 1]) {
        const extent = Math.min(192, side < 0 ? center : CV - 1 - center);
        for (let d = 11; d <= extent; d++) {
          const wire = facilities.lead(center + side * d, r.y - 2);
          check(wire?.kind === "violet" && wire.dir === -side, "Cable " + label);
        }
        check(!facilities.lead(center + side * (extent + 1), r.y - 2), "Cable length");
      }
      check(readSensor(s).includes(label) && !slip(s, r), "Hoist " + label);
      check(s.tile(r.hatch, r.y) === RETURN_HATCH && s.hitsAt(r.hatch, r.y) === 3, "Hatch");
      check(s.tile(center, r.y) === RETURN_CASE && s.hitsAt(center, r.y) === 6, "Casing");
      check(!s.onLadder(r.hatch, r.y + 1), "Early ladder");
      // Bridge the new freight gap with a normal drag from the near lip.
      const { near, far, dir, width, y } = s.network.crossings.find(c => c.id === r.id);
      walk(near - dir);
      const stock = s.planks;
      const deck = placeBuildRun(s, "platform", { x: near + dir, y }, { x: far - dir, y });
      check(!deck.error && deck.cost === width && s.planks === stock - width,
        "Platform run to " + label + " " + deck.error);
      walk(r.hatch);
      check(Math.floor(s.x / Y) === r.hatch && s.y === r.y * Y, "Walk to " + label);
      const old = s.amount(VA);
      for (let i = 0; i < 3100 && s.y < r.end * Y; i++) tick({ down: true });
      for (let i = 0; i < 18; i++) tick({});
      check(s.y === r.end * Y && s.amount(VA) === old + 1 && s.hp > 0, "Ladder to " + label);
      for (let y = r.y; y < r.end; y++) check(s.onLadder(r.hatch, y), "Missing rung");
      check(!s.network.second, "Early survey credit");
    }
    walk(secondSign(6));
    check(s.depth === 2000 && s.network.second?.x === 377 && !objective(s), "2 km");
    check(!rooms.some(r => r.bins.some(b => b.opened)), "Automatic salvage");
    const restored = NA.restore(s.serialize());
    check(restored.network.second.x === 377 && restored.ladders.size === s.ladders.size, "Route reload");
    check(XB(restored).some(e => e.id === "second-kilometre" && e.unlocked), "Lighting crew");

    // A miner bypassing every station gets credit at their own column.
    const other = NA.kilometreStart(true);
    check(!objective(other), "Quest without tip");
    other.wolframDrill = true;
    check(objective(other), "Quest with tip");
    other.wolframDrill = false;
    for (let y = t + 1996; y < t + 2000; y++) other.tiles[y][50] = 0;
    other.tiles[t + 2000][50] = OA;
    other.arrive(50.5 * Y, t + 1999);
    check(objective(other), "Quest by depth");
    for (let i = 0; i < 60; i++) other.tick({ dir: 0 }, controls);
    check(other.network.second?.x === 50 && !objective(other), "Off-route crossing");
    other.arrive(377.5 * Y, t + 2000);
    other.tick({ dir: 0 }, controls);
    const pin = surveyLocations(NA.restore(other.serialize())).find(p => p.kind === "second");
    check(pin?.x === 50.5 && pin.depth === 2000, "Pin moved to sign");
    const raw = JSON.parse(other.serialize());
    function invalid(reason) {
      try { NA.restore(JSON.stringify(raw)); } catch (e) {
        check(e.message.includes(reason), e.message);
        return;
      }
      throw Error("Accepted " + reason);
    }
    raw.network.second.x = CV;
    invalid("second kilometre");
    raw.network.second.x = 50;
    raw.network.facilities.at(-1).x++;
    invalid("return station");
    return true;
  },
  salvage() {
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    const s = deepWorksStart(), net = s.network, facilities = net.facilities;
    const rooms = facilities.rooms.filter(r => r.works);
    const slip = r => XB(s).find(e => e.id === "works-" + r.kind);
    const bearings = ["D-02 Compressor hall · 1611 m", "D-03 Cold store · 1837 m", "1,996 m"];
    for (const r of rooms) {
      const found = () => vibrationTargets(net).some(v => v.name.startsWith(wC(r)));
      check(r.bins.length === 2, "Locker count");
      for (const bin of r.bins) {
        s.arrive((bin.x + 0.5) * Y, r.y);
        check(s.openLocker() === bin && bin.grid.size && slip(r).unlocked, "Maintenance slip");
        check(found() && !facilities.docket(s, r), "Premature bearing");
        const wall = AE(s, { x: r.x + 10, y: r.y - 2 });
        check(HB(wall) && ri(s, wall) === "Empty both lockers first.", "Early recycling");
        bin.grid.clear();
      }
      const bearing = facilities.docket(s, r);
      check(!found() && bearing.includes(bearings[r.id]), "Exit bearing");
      check(slip(r).text.at(-1) === bearing && surveyLocations(s).some(p => p.kind === "works"), "Filed");
      const wall = AE(s, { x: r.x + 10, y: r.y - 2 });
      const scrap = s.amount(VA);
      check(!ri(s, wall) && ri(s, wall) && s.amount(VA) === scrap + 6, "Recycle once");
      check(!facilities.lead(r.x - 1, r.y - 2) && !worksField(s), "Retired room");
    }
    const saved = NA.restore(s.serialize());
    for (const r of rooms) {
      const e = XB(saved).find(e => e.id === "works-" + r.kind);
      check(e.unlocked && e.text.at(-1).includes(bearings[r.id]), "Lost slip");
    }
    const r = rooms[0], x = r.x + 10;
    s.wolframDrill = false;
    check(!Number.isFinite(s.hitsAt(x, r.y)) && !Number.isFinite(s.hitsAt(r.hatch, r.y)), "Steel");
    s.wolframDrill = true;
    s.tiles[r.y + 6][r.hatch] = OA;
    const scrap = s.amount(VA);
    for (const col of [x, r.hatch]) {
      s.arrive((col + 0.5) * Y, r.y);
      for (let i = 0; i < 400 && s.tile(col, r.y); i++) s.excavate(col, r.y, 0, LM);
    }
    check(s.amount(VA) === scrap + 2 && s.onLadder(r.hatch, r.y + 5) &&
      !s.onLadder(r.hatch, r.y + 6) && !s.onLadder(r.hatch, r.y + 7), "Obstructed shaft");
    return true;
  },
};
