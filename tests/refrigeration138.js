// Test hooks are appended only to the browser's in-memory response.
function legacyIceShelf138() {
  const game = iceShelfStart();
  const tiles = [];
  extendReturn(tiles, game.groveSeed);
  extendRefrigeration(tiles, game.groveSeed);
  for (let y = t + 2000; y < game.rows; y++) game.tiles[y] = tiles[y];
  // The earlier pressure tank and case records remain in place.
  const log = game.network.frost;
  log.basin = false;
  for (const key of Object.keys(log.galleries)) log.galleries[key] = false;
  return game;
}

window.refrigeration138 = {
  previous: () => legacyIceShelf138().serialize(),
  capture() {
    window.refrigeration138.save = k.serialize();
  },
  atWheel() {
    const p = k.network.plants[0];
    k.arrive((p.x + 3 * p.dir + 0.5) * Y, p.y);
    k.tool = "hand";
    MA.reset();
    gV();
  },
  point() {
    const p = nearWheel(k);
    const { left, top, width, height } = MA.canvas.getBoundingClientRect();
    const origin = MA.worldPoint(left, top);
    return [
      left + (((p.x + 3 * p.dir + 0.5) * Y - origin.x) * width) / MA.canvas.width,
      top + (((p.y - 1.25) * Y - origin.y) * height) / MA.canvas.height,
    ];
  },
  current() {
    return refrigerationSnapshot(k.network).plants[0];
  },
  offRoute() {
    // Drop one metre onto a stretch of floor well away from the end plate.
    const floor = t + 2500;
    for (let y = floor - 4; y < floor; y++) k.tiles[y][50] = 0;
    k.tiles[floor][50] = OA;
    k.arrive(50.5 * Y, floor - 1);
    MA.reset();
    gV();
    const ring = hA.chime.bind(hA);
    this.chimes = 0;
    hA.chime = () => { this.chimes++; ring(); };
  },
  cases() {
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    function cut(game, x, y) {
      game.events.length = 0;
      for (let i = 0; i < 240 && game.tile(x, y); i++) game.excavate(x, y, 0, LM);
      check(!game.tile(x, y), "Uncut tile");
      return game.events.filter(e => ["chip", "cut"].includes(e.type)).length;
    }
    let game = iceShelfStart();
    for (const [id, item, count] of [[0, eq, 4], [1, _V, 12], [2, vV, 2]]) {
      const p = game.network.plants[id];
      const { caseX: x, caseY: y, hatch } = p;
      check(game.visibleTile(x, y) === OA, "Exposed hidden case");
      game.wolframDrill = game.steelDrill = false;
      check(!game.canCut(x, y) && game.bitWarning.includes("steel"), "Copper opened a case");
      game.steelDrill = true;
      check(game.canCut(x, y) && !game.canCut(hatch, p.y), "Steel gate");
      const before = game.amount(item);
      check(cut(game, x, y) === 4 && game.amount(item) === before + count, "Case " + id);
      openFrostCase(game, x, y);
      check(p.opened && game.amount(item) === before + count &&
        game.events.filter(e => e.type === "frostCase").length === 1, "Duplicate case");
      game.wolframDrill = true;
      const limit = id === 1 ? p.y + 13 : p.end;
      if (limit < p.end) game.construction.add({ key: "tube", x: hatch, y: limit });
      const placed = game.lifetime.ladders;
      check(cut(game, hatch, p.y) === 3 && game.lifetime.ladders === placed, "Service hatch");
      check(game.events.some(e => e.type === "frostHatch" && e.length === limit - p.y &&
        e.blocked === (id === 1)), "Ladder notification");
      for (let row = p.y; row < p.end; row++)
        check(game.onLadder(hatch, row) === (row < limit), "Rung at " + row);
    }
    const restored = NA.restore(game.serialize());
    check(restored.network.plants.every(p => p.opened && !p.restored) &&
      restored.ladders.size === game.ladders.size, "Salvage or ladder reload");
    const { hatch, y } = restored.network.plants[0];
    const stock = restored.kits, freight = restored.construction.warehouse;
    check(freight.freightAt(hatch, y)?.key === "rung" &&
      freight.connected(freight.freightAt(hatch, y), freight.freightAt(hatch, y + 1)),
      "Missing vertical freight connection");
    restored.arrive((hatch + 0.5) * Y, y + 1);
    check(!restored.dismantle({ x: hatch, y }) && restored.kits === stock + 1 &&
      !freight.freightAt(hatch, y), "Service rung salvage");

    // A full pack leaves exactly one recoverable load in the world.
    game = iceShelfStart(1);
    game.collected.clear();
    game.collected.add(RV, game.capacity);
    const p = game.network.plants[1];
    game.arrive((p.caseX + 0.5) * Y, p.caseY);
    cut(game, p.caseX, p.caseY);
    check(game.drops.some(d => d.id === _V && d.count === 12), "Lost overflow");
    game = NA.restore(game.serialize());
    game.collected.clear();
    game.settleDrops();
    game.settleDrops();
    check(game.kits === 12 && !game.drops.length, "Duplicate overflow");
    return true;
  },
  survey() {
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    const objective = game => packObjectives(game).some(e => e.title === "The refrigeration line");
    const notes = game => XB(game).filter(e => e.id.startsWith("frost-"));
    const game = iceShelfStart(), floor = t + 2500;
    check(objective(game) && !notes(game).length, "Early notes or missing objective");
    for (let y = floor - 4; y < floor; y++) game.tiles[y][50] = 0;
    game.tiles[floor][50] = OA;
    game.arrive(50.5 * Y, floor - 1);
    for (let i = 0; i < 60; i++) game.tick({ dir: 0 }, LM);
    check(!objective(game) && notes(game).length === 1 && notes(game)[0].id === "frost-end" &&
      game.network.plants.every(p => !p.reached), "Survey required a compressor");
    game.arrive(348.5 * Y, floor);
    game.tick({ dir: 0 }, LM);
    const copy = NA.restore(game.serialize());
    check(surveyLocations(copy).some(p => p.kind === "survey" && p.x === 50.5 &&
      p.depth === 2500), "Moved the first crossing");
    for (const p of copy.network.plants) {
      copy.arrive((p.x + p.dir * 3 + 0.5) * Y, p.y);
      check(toggleWheel(copy, p), "Unreachable wheel");
      for (let i = 0; i < 720; i++) copy.tick({ dir: 0 }, LM);
      check(notes(copy).some(e => e.id === "frost-" + p.id && e.unlocked), p.name);
    }
    const raw = copy.serialize();
    check(notes(NA.restore(raw)).length === 4, "Missing expedition records");
    for (const corrupt of [
      d => { d.network.frost.plants[0].opened = true; },
      d => { d.network.frost.plants[2].id = 0; },
      d => { d.network.frost.plants[0].ticks = 720; },
      d => { d.network.frost.survey.y++; },
      d => { d.weakIce = [[0, 180]]; },
    ]) {
      const data = JSON.parse(raw);
      corrupt(data);
      try { NA.restore(JSON.stringify(data)); }
      catch (e) {
        check(/Invalid (refrigeration plant|final survey|ice load)/.test(e.message), e.message);
        continue;
      }
      throw Error("Accepted inconsistent refrigeration data");
    }
    return true;
  },
  async sound() {
    const ctx = new OfflineAudioContext(2, 48000, 48000);
    Object.defineProperty(ctx, "state", { value: "running" });
    const sounds = { ...iceSound, buffers: new Map(), shots: new Set(), motor: undefined };
    const game = iceShelfStart(0), plant = game.network.plants[0];
    for (const cue of ["creak", "break", "melt", "freeze", "heat", "cold", "ready"]) {
      sounds.hit(ctx, game, { cue, x: game.x, y: game.y });
      const samples = sounds.buffers.get(cue).getChannelData(0);
      if (!samples.every(Number.isFinite) || !samples.some(n => Math.abs(n) > 0.01))
        throw Error("Bad cue " + cue);
    }
    const score = new DescentScore();
    score.prepare = () => {};
    const rates = new Set(), levels = [];
    for (const mode of [null, "heat", "cold"]) {
      plant.mode = mode;
      sounds.sync(ctx, game, true, false);
      rates.add(sounds.motor.speed);
      score.sync(ctx, game, true, false);
      levels.push(score.level);
    }
    plant.mode = null;
    game.weakIce = new Map([[0, 1]]);
    score.sync(ctx, game, true, false);
    if (rates.size !== 3 || !(levels[0] > levels[1] && levels[0] > levels[2] &&
        levels[0] > score.level)) throw Error("Missing motor change or music ducking");
    const rendered = await ctx.startRendering();
    sounds.reset();
    score.stop();
    return !sounds.motor && rendered.getChannelData(0).some(n => Math.abs(n) > 0.01);
  },
};
