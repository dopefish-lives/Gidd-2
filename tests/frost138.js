window.testFrost138 = function () {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  let game = NA.connected(6);
  game.skipIntro();
  const col = (p, offset) => p.x + offset * p.dir;
  function wheel(p) {
    game.arrive((col(p, 3) + 0.5) * Y, p.y);
    check(nearWheel(game) === p, "Wheel out of reach");
  }
  function ticks(n) {
    const sounds = [];
    for (let i = 1; i <= n; i++) {
      game.tick({ dir: 0 }, LM);
      const cues = game.events.filter((e) => e.type === "ice");
      check(cues.length <= 1, "Stacked ice sounds");
      if (cues.length) sounds.push(i + " " + cues[0].cue);
    }
    return sounds;
  }
  function pool(p) {
    let water = 0, ice = 0;
    for (let i = 6; i <= (p.id === 2 ? 16 : 14); i++)
      for (let d = i < 15 ? 0 : -5; d < (i < 15 ? 4 : 5); d++) {
        const x = col(p, i), y = p.y + d;
        const wet = game.water.at(x, y);
        check(!wet || !game.tile(x, y), "Solid water overlap");
        water += wet;
        if (game.tile(x, y) === ICE) ice++;
      }
    return { water, ice, units: water + ice * 8 };
  }

  let p = game.network.plants[0];
  wheel(p);
  const center = game.x;
  game.grounded = false;
  check(!toggleWheel(game, p), "Airborne turn");
  game.grounded = true;
  game.x += 2.5 * Y;
  check(nearWheel(game) === p, "Horizontal boundary");
  game.x += 0.1;
  check(!nearWheel(game), "Horizontal reach");
  game.x = center;
  game.y -= 2 * Y;
  check(!nearWheel(game), "Vertical reach");
  wheel(p);
  check(toggleWheel(game, p) && p.mode === "heat", "Defrost start");
  const early = ticks(160);
  check(early.join() === "1 heat,72 melt,144 melt" && pool(p).water === 64,
    "Heat did not clear the first two columns");
  game = NA.restore(game.serialize());
  p = game.network.plants[0];
  check(p.reached && !p.restored && p.ticks === 160 && p.mode === "heat", "Lost heat");
  const landing = col(p, -2);
  game.ladders.add((p.y - 1) * CV + landing);
  check(toggleWheel(game, p) && p.mode === "cold" && !p.ticks &&
    pool(p).water === 64, "Reversal rolled back heat");
  ticks(719);
  check(p.ticks === 719 && !p.restored && pool(p).water === 48, "Cold cap");
  check(ticks(1)[0] === "1 ready" && !p.restored &&
    game.events.some((e) => e.type === "iceStop" && e.blocked), "Unsafe landing");
  game.ladders.delete((p.y - 1) * CV + landing);
  toggleWheel(game, p);
  ticks(720);
  const stop = game.network.stops.find((s) => s.x === landing && s.y === p.y);
  check(p.restored && stop?.name === p.name && game.network.safe(game, stop) &&
    pool(p).water === 35 * 8 && !p.opened, "Stop after clearing");
  game.arrive(AA.lift.x);
  check(game.rideTo(stop), "Town lift");
  const kits = game.amount(vV);
  check(!game.dismantle({ x: landing, y: p.y - 1 }) && game.amount(vV) === kits + 1,
    "Packing the stop");
  wheel(p);
  toggleWheel(game, p);
  ticks(720);
  check(!game.network.stops.some((s) => s.x === landing && s.y === p.y) &&
    pool(p).units === 35 * 8, "Regenerated stop or water");

  // Both feet can load the same continuous cap. Reload midway through
  // the warning interval and count physical water at the break.
  p = game.network.plants[1];
  wheel(p);
  check(toggleWheel(game, p) && p.mode === "cold", "Middle wheel");
  ticks(720);
  check(pool(p).ice === 9 && pool(p).units === 36 * 8, "Middle cap");
  const a = col(p, 8), b = col(p, 9);
  game.arrive(Math.max(a, b) * Y, p.y);
  check(ticks(90).join() === "45 creak" && game.weakIce.size === 2, "First warning");
  game = NA.restore(game.serialize());
  p = game.network.plants[1];
  check(ticks(90).join() === "45 creak,90 break", "Second warning or fracture");
  check([a, b].every((x) => !game.tile(x, p.y) && game.water.at(x, p.y) === 8) &&
    !game.grounded && pool(p).ice === 7 && pool(p).units === 288, "Paired release");
  const lip = col(p, 6), bank = col(p, 5);
  game.arrive(Math.max(lip, bank) * Y, p.y);
  ticks(100);
  game.tick({ jump: true, pressed: true }, LM);
  check(!game.weakIce?.size, "Airborne load persisted");
  game.arrive(Math.max(lip, bank) * Y, p.y);
  check(ticks(180).join() === "45 creak,135 creak,180 break" &&
    game.grounded && game.tile(bank, p.y) && !game.tile(lip, p.y), "Bank gave way");

  // A paired drill cut releases 16 units immediately. Water can splash
  // onto the bank, so check the catch and count the whole room as well.
  p = game.network.plants[2];
  game.arrive((col(p, 14) + 0.5) * Y, p.y);
  const mined = game.mined;
  for (let i = 0; i < 250 && game.mined === mined; i++) game.tick({ dir: p.dir }, LM);
  check(game.mined === mined + 2 && pool(p).water === 16 &&
    game.events.filter((e) => e.cue === "break").length === 1, "Drilling the door");
  wheel(p);
  toggleWheel(game, p);
  ticks(720);
  let retained = 0, caught = 0;
  for (let i = -4; i <= 25; i++)
    for (let d = -5; d <= 4; d++) {
      const units = game.water.at(col(p, i), p.y + d);
      retained += units;
      if ((i === 15 || i === 16) && d >= 0) caught += units;
    }
  check(!pool(p).ice && retained === 45 * 8 && caught === 80 && !p.opened,
    "Door meltwater");

  // Inspect the instant the cold front reaches each column, before
  // gravity can refill a drained cell or move cargo out of the way.
  p = game.network.plants[0];
  wheel(p);
  toggleWheel(game, p);
  ticks(720);
  const row = p.y;
  const wet = (i, d, amount) => { game.water.cells[(row + d) * CV + col(p, i)] = amount; };
  toggleWheel(game, p);
  for (let d = 0; d < 4; d++) wet(6, d, 0);
  wet(7, 1, 7);
  game.ladders.add(row * CV + col(p, 8));
  game.drops.push({ x: col(p, 9), y: row, id: CA, count: 1 });
  game.construction.add({ key: "tube", x: col(p, 10), y: row });
  game.arrive((col(p, 11) + 0.5) * Y, row + 1);
  const units = pool(p).units;
  for (let i = 0; i < 720; i++) {
    game.events.length = 0;
    frostTick(game);
  }
  check(pool(p).units === units && pool(p).ice === 3, "Cold created water");
  for (let i = 6; i <= 14; i++)
    check((game.tile(col(p, i), row) === ICE) === (i >= 12), "Unsafe ice at " + i);
  return true;
};
