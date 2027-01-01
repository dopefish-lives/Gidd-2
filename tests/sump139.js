window.testSump139 = function () {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  let game = iceShelfStart(1);
  const p = game.network.plants[1], frost = game.network.frost;
  const x = i => p.x + i * p.dir, y = j => p.y + j;
  const at = (i, j) => ({ x: x(i), y: y(j) });
  const tile = (i, j) => game.tile(x(i), y(j));
  const place = (i, j) => game.arrive((x(i) + 0.5) * Y, y(j));
  const index = (i, j) => y(j) * CV + x(i);
  const wet = (i, j, units) => { game.water.cells[index(i, j)] = units; };
  let releases = 0;
  function ticks(n, input = {}) {
    for (let k = 0; k < n; k++) {
      game.tick({ dir: 0, ...input }, LM);
      if (game.events.some(e => e.type === "parcelRelease")) releases++;
    }
  }
  function catchVolume() {
    let water = 0, ice = 0;
    for (let i = -3; i <= 14; i++)
      for (let j = 6; j < 22; j++) {
        const amount = game.water.at(x(i), y(j));
        check(!amount || !tile(i, j), "Water inside solid");
        water += amount;
        if (tile(i, j) === ICE) ice++;
      }
    return { ice, units: water + ice * 8 };
  }
  check(frost.basin && tile(10, 4) === Lq && tile(10, 5) === FROST_CASING &&
    tile(10, 22) === OA && sumpPressure(game) === 288, "Full tank or plug");
  const block = game.blockAt(x(10), y(5));
  check(block.hp === 6 && block.minPenetration === 30, "Drain casing strength");
  game.wolframDrill = false;
  check(!game.canCut(x(10), y(5)), "Cut casing without wolfram");
  game.wolframDrill = true;
  place(3, 0);
  check(toggleWheel(game, p), "Start the lift");
  ticks(720);
  check(p.restored && !frost.released && sumpPressure(game) === 288 &&
    tile(10, 0) === ICE, "Ice lost pressure");
  check(toggleWheel(game, p), "Thaw upper cap");
  ticks(720);
  check(!tile(10, 0) && !frost.released, "Heat alone opened parcel");

  // Cut the grate, ride the falling water, and use both steps to escape.
  const before = game.mined;
  place(10, 4);
  for (let n = 0; n < 380 && tile(10, 5); n++) ticks(1, { down: true });
  check(!tile(10, 4) && !tile(10, 5) && game.mined === before + 2 && !frost.released,
    "Plug did not require two cuts");
  ticks(750);
  check(frost.released && !frost.array && !sumpPressure(game) && releases === 1 &&
    catchVolume().units === 288 && game.y === y(22) * Y, "Gravity drain");
  const dir = -p.dir;
  ticks(84, { dir });
  for (const [held, coast] of [[92, 38], [80, 48]]) {
    ticks(1, { dir, jump: true, pressed: true });
    ticks(held, { dir, jump: true });
    ticks(coast);
  }
  const parcel = parcelPosition(game);
  const target = (parcel.x + 0.5) * Y;
  for (let n = 0; n < 90 && dir * (target - game.x) > game.vx ** 2 / (2 * LM.brake); n++)
    ticks(1, { dir });
  ticks(30);
  check(game.grounded && game.y === y(16) * Y && Math.abs(game.x - target) < Y / 2 &&
    parcel.y === y(8) && parcel.x === x(-1) && game.hp === 100 &&
    game.mined === before + 2 && !nearLineStation(game), "Dry landing");
  const kits = game.kits;
  const run = placeBuildRun(game, "ladder", at(-1, 15), parcel);
  check(!run.error && run.cost === 8 && game.kits === kits - 8, "Parcel ladder");
  ticks(60, { up: true });
  check(nearLineStation(game) === "parcel" && !useLineStation(game, "parcel") &&
    frost.array && useLineStation(game, "parcel"), "Claim once");

  // The return circuit must not entomb a miner, a rung, a tube, or a drop.
  place(3, 0);
  check(toggleWheel(game, p), "Start return circuit");
  game.ladders.add(index(8, 18));
  game.construction.add({ key: "tube", ...at(9, 18) });
  game.drops.push({ ...at(10, 18), id: CA, count: 1 });
  place(11, 19);
  for (let n = 0; n < 720; n++) frostTick(game);
  check(catchVolume().ice === 5 && catchVolume().units === 288 &&
    [8, 9, 10, 11].every(i => !tile(i, 18)), "Unsafe return freeze");
  place(3, 0);
  toggleWheel(game, p);
  for (let n = 0; n < 720; n++) frostTick(game);
  check(!catchVolume().ice && catchVolume().units === 288, "Lower thaw");
  wet(6, 3, 8);
  sumpTick(game);
  const saved = NA.restore(game.serialize());
  check(saved.network.frost.array && saved.network.frost.released && sumpPressure(saved) === 8,
    "Refill relocked parcel");

  // Recreate the old generator at the shelf. An edit at the far corner
  // must preserve even the untouched grate and send the parcel upstairs.
  game = iceShelfStart();
  extendRefrigeration(game.tiles, game.groveSeed);
  const old = tile(10, 5);
  game.explored.add(index(-4, 22));
  game.network.frost.basin = addSump(game.tiles, game.groveSeed, game);
  const ledge = parcelPosition(game);
  check(!game.network.frost.basin && tile(10, 5) === old && ledge.x === x(19) &&
    ledge.y === y(-5) && !tile(19, -5) && tile(19, -4), "Unsafe retrofit");
  for (let i = 6; i <= 14; i++) for (let j = 0; j < 4; j++) wet(i, j, 0);
  wet(6, 3, 6);
  wet(14, 3, 6);
  check(!sumpPressure(game), "Isolated films");
  wet(7, 3, 2);
  check(sumpPressure(game) === 8, "Connected bucket");
  wet(7, 3, 0);
  game.tiles[y(3)][x(8)] = ICE;
  check(sumpPressure(game) === 8, "Last ice");
  game.tiles[y(3)][x(8)] = 0;
  place(19, -4);
  sumpTick(game);
  check(!game.network.frost.released && !game.network.frost.array &&
    useLineStation(game, "parcel"), "Dry but uncommissioned");
  game.network.plants[1].restored = true;
  sumpTick(game);
  check(game.network.frost.released && !useLineStation(game, "parcel") &&
    game.network.frost.array, "Alternate ledge");

  // The historical drawing only required a completed cold run and an
  // opened case. The later proposal to require completed heat stays out.
  const first = game.network.plants[0];
  first.opened = true;
  first.mode = "cold";
  first.ticks = 719;
  frostTick(game);
  check(game.network.frost.collar &&
    game.events.some(e => e.type === "icePlan" && e.plan === "collar"), "Cold drawing");
  game.events.length = 0;
  game.collar = true;
  game.network.frost.collar = false;
  first.mode = "cold";
  first.ticks = 719;
  frostTick(game);
  check(!game.network.frost.collar && !game.events.some(e => e.type === "icePlan"),
    "Reissued installed drawing");
  return true;
};
