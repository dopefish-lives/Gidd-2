// Test response only. Exercise play, the survey index, and old save imports.
window.lines136 = {
  capture() {
    window.lines136.save = k.serialize();
  },
  ledge() {
    const { far, dir, y } = k.network.crossings[0];
    k.arrive((far + 0.5 - dir * 2) * Y, y + 5);
    MA.reset();
    gV();
  },
  routes() {
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    const controls = { ...LM, damage: true };
    for (const seed of [6, 9]) {
      const game = NA.connected(seed);
      game.skipIntro();
      game.steelDrill = game.copperDrill = true;
      game.levels.drill = 2;
      game.recovered.add("glass");
      game.collected.clear();
      game.planks = 48;
      game.kits = 24;
      const tick = input => game.tick({ dir: 0, ...input }, controls);
      const markers = () => surveyLocations(game).filter(p => p.kind === "freight");
      check(!markers().length && game.network.crossings.length === 3, "Undiscovered cases");
      for (const c of game.network.crossings) {
        const { id, dir, near, far, y, width, depth } = c;
        const room = game.network.facilities.rooms.find(r => r.works && r.id === id);
        const item = [_V, eq, vV][id], count = [12, 4, 2][id];
        const target = () => (game.x / Y - near - 0.5) * dir;
        const at = (col, row) => game.arrive((col + 0.5) * Y, row);
        check(dir === (seed === 6 ? 1 : -1), "Orientation");
        check(width === [11, 14, 16][id] && (far - near) * dir === width + 1 &&
          depth === [9, 12, 15][id], "Dimensions");
        const floor = [];
        for (let d = 1; d <= width; d++) {
          const col = near + d * dir;
          check(!game.tile(col, y) && game.tile(col, y + depth), "Gap");
          floor.push(game.tile(col, y + depth));
        }
        for (const [ore, n] of [[DENSE_WOLFRAM, 3], [yq, 2], [rq, 2]])
          check(floor.filter(tile => tile === ore).length === n, "Ore");
        const hazards = [];
        for (let row = y; row < y + depth; row++)
          for (let col = Math.min(near, far); col <= Math.max(near, far); col++) {
            const tile = game.tile(col, row);
            if (tile === PV || tile === Bq) {
              hazards.push(tile);
              check(cQ(game.tiles, col, row, 0).length === (tile === PV ? 4 : 6), "Blocked hazard");
            }
          }
        check(hazards.join() === [[], [PV], [Bq]][id].join(), "Hazard type");
        check(game.visibleTile(far, y + 4) === OA, "Revealed case through fog");

        // Two running jumps via the surviving girder, without building.
        at(near - dir * 5, y);
        let jumps = 0, threshold = -1;
        for (let i = 0; i < 350; i++) {
          const pressed = game.grounded && jumps < 2 && target() >= threshold;
          if (pressed) {
            if (jumps) check(game.y === (y + 1) * Y, "Missed suspended girder");
            jumps++;
            threshold = (width + 1) / 2 + 0.9;
          }
          tick({ dir, jump: true, pressed });
          if (game.grounded && target() > width + 0.75) break;
        }
        check(jumps === 2 && target() > width && game.y === y * Y && game.hp > 0, "Jump route");
        check(!c.opened && markers().some(p => p.x === far + 0.5 && p.detail === freightLoads[id].label), "Premature recovery");

        // Jump up through a platform bridge three metres above the deck.
        at(near - dir * 2, y);
        const bridge = placeBuildRun(game, "platform", { x: near + dir, y: y - 3 },
          { x: far - dir, y: y - 3 });
        check(!bridge.error && bridge.cost === width, "High bridge");
        let used = false;
        for (let i = 0; i < 480 && target() < width + 1.5; i++) {
          tick({ dir, jump: i < 98, pressed: !i });
          if (game.grounded && game.y === (y - 3) * Y) used = true;
        }
        for (let i = 0; i < 60; i++) tick({});
        check(used && target() > width && game.y === y * Y && !c.opened, "High route");

        // Build down from the far bank, recover the case, and climb back.
        at(far + dir, y);
        const x = far - 2 * dir;
        const ladder = placeBuildRun(game, "ladder", { x, y }, { x, y: y + 4 });
        check(!ladder.error && ladder.cost === 5, "Ladder to cargo");
        for (let i = 0; i < 160 && (game.x / Y - x - 0.5) * dir > 1.45; i++) tick({ dir: -dir });
        for (let i = 0; i < 60; i++) tick({});
        for (let i = 0; i < 160 && game.y < (y + 5) * Y; i++) tick({ down: true });
        check(game.y === (y + 5) * Y && game.hp > 0, "Lower ledge");
        check(game.visibleTile(far, y + 4) === FREIGHT_CASE + id &&
          game.hitsAt(far, y + 4) === 4 && !game.canCut(far, y + 5), "Steel and casing");
        game.steelDrill = false;
        check(!game.canCut(far, y + 4) && !Number.isFinite(game.hitsAt(far, y + 4)), "Copper access");
        game.steelDrill = true;
        const before = game.amount(item);
        let strikes = 0, receipts = 0;
        for (let i = 0; i < 150 && !c.opened; i++) {
          tick({ dir });
          for (const event of game.events) {
            if (event.type === "chip" || event.type === "cut") strikes++;
            if (event.type === "freightCase") receipts++;
          }
        }
        check(strikes === 4 && receipts === 1 && c.opened && !game.tile(far, y + 4) &&
          game.amount(item) === before + count, "Case contents");
        check(room.bins.every(b => !b.opened && b.grid.size) &&
          markers().some(p => p.x === far + 0.5 && p.detail === "Case opened"), "Independent salvage");
        for (let i = 0; i < 160 && (game.x / Y - x - 0.5) * dir > 0.44; i++) tick({ dir: -dir });
        for (let i = 0; i < 200 && game.y > y * Y; i++) tick({ up: true });
        check(game.y === y * Y && game.hp > 0, "Return to deck");
      }
      const copy = NA.restore(game.serialize());
      check(copy.network.crossings.every(c => c.opened && !copy.tile(c.far, c.y + 4)) &&
        !copy.network.second && copy.planks === 7 && copy.hp > 0, "Crossings reload");
    }
    return true;
  },
  recovery() {
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    const game = deepWorksStart(), net = game.network, c = net.crossings[0];
    const room = net.facilities.rooms.find(r => r.works && r.id === 0);
    for (const b of room.bins) {
      game.arrive((b.x + 0.5) * Y, room.y);
      game.openLocker().grid.clear();
    }
    const wall = AE(game, { x: room.x + 10, y: room.y - 2 });
    check(!ri(game, wall) && room.recycled && !c.opened, "Room consumed case");
    // The later winch proposal would block this. In .136 a complete deck
    // still permits dropping through, opening the case, and collecting it.
    game.arrive((c.near - 1.5) * Y, c.y);
    const deck = placeBuildRun(game, "platform", { x: c.near + 1, y: c.y },
      { x: c.far - 1, y: c.y });
    check(!deck.error && deck.cost === c.width, "Full platform deck");
    game.collected.clear();
    game.collected.add(RV, game.capacity);
    game.arrive((c.far - 1.5) * Y, c.y);
    for (let i = 0; i < 130 && game.y < (c.y + 5) * Y; i++)
      game.tick({ dir: 0, down: true }, LM);
    check(game.y === (c.y + 5) * Y && !c.opened, "Drop through deck");
    for (let i = 0; i < 140 && !c.opened; i++) game.tick({ dir: 1 }, LM);
    check(c.opened && !game.kits && game.drops.some(d => d.id === _V && d.count === 12), "Lost overflow");
    const saved = JSON.parse(game.serialize());
    const copy = NA.restore(JSON.stringify(saved));
    copy.collected.clear();
    copy.settleDrops();
    copy.settleDrops();
    check(copy.kits === 12 && !copy.drops.length && copy.network.crossings[0].opened, "Overflow twice");
    check(surveyLocations(copy).some(p => p.kind === "freight" && p.detail === "Case opened") &&
      !surveyLocations(copy).some(p => p.kind === "works"), "Recycled map");
    function invalid(reason) {
      try { NA.restore(JSON.stringify(saved)); } catch (e) {
        check(e.message.includes(reason), e.message);
        return;
      }
      throw Error("Accepted " + reason);
    }
    saved.network.crossings[0].opened = false;
    invalid("Inconsistent freight case");
    saved.network.crossings[0].opened = true;
    saved.network.crossings[1].id = 0;
    invalid("Invalid freight case");
    delete saved.network.crossings;
    invalid("Inconsistent freight case");

    const original = NA.connected(6);
    original.skipIntro();
    const old = JSON.parse(original.serialize());
    delete old.network.crossings;
    delete old.streambed;
    extendReturn(old.ground.tiles, 6);
    delete old.network.frost;
    old.water.wet = old.water.wet.filter(([index]) => index < (t + 2104) * CV);
    const fresh = NA.restore(JSON.stringify(old));
    check(fresh.network.crossings.length === 3 &&
      JSON.stringify(fresh.tiles.slice(t + 1304)) === JSON.stringify(original.tiles.slice(t + 1304)),
      "Different fresh and migrated crossings");
    const [a, b, d] = original.network.crossings;
    old.ground.tiles[a.y][a.near + 1] = 0;
    old.explored.push(b.y * CV + b.near);
    const rung = (d.y - 1) * CV + d.far;
    old.ground.ladders.push(rung);
    const migrated = NA.restore(JSON.stringify(old));
    check(!migrated.network.crossings.length && !migrated.tile(a.near + 1, a.y) &&
      migrated.ladders.has(rung) && !NA.restore(migrated.serialize()).network.crossings.length,
      "Visited, built, or dug terrain replaced");
    return true;
  },
};
