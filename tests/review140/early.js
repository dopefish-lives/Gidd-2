// Retrospective observations of the .140 game. These are staged simulation
// checks. Start positions and ingredient stock are supplied explicitly.
function checkEarly140() {
  const same = (actual, expected, label) => {
    if (JSON.stringify(actual) !== JSON.stringify(expected))
      throw Error(label + " got " + JSON.stringify(actual));
  };
  const yes = (ok, label) => {
    if (!ok) throw Error(label);
  };
  const load = game => NA.restore(game.serialize());
  const name = game => [game.playerName, load(game).playerName];
  const fresh = NA.landing(6);
  fresh.setDown();
  fresh.skipScene();
  same(name(fresh), ["Bo", "Bo"], "Opening name");
  fresh.arrive(AA.quarters.x);
  fresh.collected.set(RA, 4);
  yes(fresh.buildHouse(), "House");
  fresh.arrive((gA.drill + 0.5) * Y, gA.deck);
  yes(!AE(fresh, _C), "Pod available before drill");
  for (let n = 0; n < 800 && fresh.drillLost; n++)
    fresh.tick({ dir: 0, down: true }, LM);
  yes(!fresh.drillLost, "Drill not recovered");
  fresh.arrive((_C.x + 0.5) * Y, gA.deck);
  const target = AE(fresh, _C);
  yes(target && !ri(fresh, target) && ri(fresh, target), "Pod salvage");
  same(fresh.amount(VA), 4, "Pod yield");
  fresh.arrive(fresh.mastX);
  fresh.heard.add("serial");
  fresh.collected.set(oA, 2);
  fresh.collected.set(VA, 7);
  yes(!fresh.repairMast(), "Mast accepted seven scrap");
  fresh.collected.set(VA, 8);
  yes(fresh.repairMast(), "Mast refused eight scrap");
  same([fresh.amount(VA), fresh.amount(oA)], [6, 0], "Repair cost");
  fresh.arrive((TA.hatch + 0.5) * Y);
  yes(fresh.searchStores(), "Hatch");
  fresh.arrive((TA.locker + 0.5) * Y, TA.lower);
  yes(fresh.searchStores(), "Locker");
  fresh.arrive(AA.quarters.x);
  yes(fresh.signal(), "Bea call");
  fresh.flightTick(fA.meadow - 0.02);
  same(name(fresh), ["Bo", "Bo"], "Before Bea");
  fresh.flightTick(0.04);
  same(name(fresh), ["Bosse", "Bosse"], "After Bea");

  // Jump directly to the bench handoff with the seed from the locker.
  fresh.skipScene();
  fresh.beaX = _E;
  for (let row = t; row < ZA; row++) fresh.tiles[row].fill(0, KA, DA + 1);
  fresh.stage = "bench";
  fresh.tool = "bench";
  fresh.collected.add(lV);
  fresh.collected.add(RA, DM);
  fresh.arrive((KA + 3.5) * Y, ZA);
  yes(fresh.placeBench() && fresh.sawWood() && fresh.craft("ladder"), "Bench");
  const bench = fresh.benches.at(-1);
  yes(!fresh.dismantle({ x: bench.x, y: bench.y - 1 }), "Fold");
  same([fresh.amount(fq), fresh.amount(dq)], [3, 1], "Lesson supply");
  for (let i = 0; i < 3; i++) {
    yes(!fresh.placeBed({ x: uV[i], y: ZA - 1 }), "Plot " + i);
    same(fresh.amount(dq), i < 2 ? 1 : 0, "Lesson packet");
  }
  for (let i = 1; i <= 4; i++) yes(fresh.build(KA, ZA - i, true), "Rung " + i);
  same([fresh.stage, fresh.bucket, fresh.growing], ["report", "none", -1], "Dry report");
  yes(fresh.craftError("bucket"), "Bucket unlocked early");
  fresh.arrive(fresh.beaX, t);
  yes(fresh.interact(), "Bea report");
  same([fresh.stage, fresh.amount(vV)], ["done", 1], "Checkpoint handoff");
  fresh.arrive(AA.buyer.x);
  yes(!fresh.niaPresent && !fresh.workshopUnlocked && !fresh.callNia(), "No bucket");
  fresh.collected.add(mV);
  yes(fresh.callNia() && !fresh.workshopUnlocked, "Arrival");
  fresh.flightTick(fresh.niaFlight);
  yes(fresh.workshopUnlocked, "Workshop");
  fresh.arrive((uV[1] + 0.5) * Y, ZA);
  fresh.growing = 33.5;
  const previous = fresh.x;
  for (let i = 0; i < 35; i++) fresh.tick({ dir: 1 }, LM);
  yes(fresh.x > previous && !fresh.scene, "Greenhouse movement");

  const newShift = () => {
    const game = NA.connected(6);
    game.skipIntro();
    return game;
  };
  let crop = newShift();
  crop.arrive((uV[1] + 0.5) * Y, ZA);
  crop.collected.clear();
  crop.collected.add(RV, 4);
  const packets = [];
  for (let n = 0; n < 4; n++) {
    const cell = { x: uV[1], y: ZA - 2 };
    crop.tool = "bucket";
    same(crop.useBucket(cell).action, "irrigate", "Shared irrigation");
    crop.advanceField(45);
    crop.tool = "hand";
    same(crop.harvest(cell).count, 3, "Fruit");
    packets.push(crop.amount(dq));
    if (n === 1) crop = load(crop);
  }
  same(crop.amount(Aq), 12, "Four harvests");

  let game = newShift();
  game.arrive((Fi + 3.5) * Y, t);
  const pack = game.collected;
  const open = new Set([0, 2, 4, 12, 14, 16, 19, 20, 21]);
  const fill = Array.from({ length: 24 }, (_, i) => i)
    .filter(i => !open.has(i))
    .map(i => ({ x: i % 6, y: Math.floor(i / 6), turned: false, id: mA, count: 1 }));
  pack.restore(fill);
  same(pack.occupied, 15, "Initial pack");
  const log = () => ({ x: Fi + 3, y: t - 1, id: RA, count: 1 });
  game.drops.push(log());
  game.settleDrops();
  const piece = pack.items.at(-1);
  same([piece.id, piece.x, piece.y, hV(piece).w, game.looseCount], [RA, 1, 3, 3, 0], "Horizontal pickup");
  pack.add(mA, 21 * $(mA).stack - 15);
  same(pack.occupied, 24, "Filled pack");
  game.drops.push(log());
  game.settleDrops();
  same(game.amount(RA), 2, "Merge in full pack");
  pack.add(RA, 78);
  game.drops.push(log());
  game.settleDrops();
  game = load(game);
  game.settleDrops();
  same([game.looseCount, game.amount(RA)], [1, 80], "Waiting wood");
  game.collected.set(RA, 79);
  game.settleDrops();
  same([game.looseCount, game.amount(RA)], [0, 80], "Recovered wood");

  let trip = newShift();
  trip.arrive(269.5 * Y, 16);
  yes(!trip.placeCheckpoint(), "Place checkpoint");
  const stop = trip.atStop;
  yes(stop && trip.returnHome() && trip.rideTo(stop) && trip.atStop, "Round trip");
  trip.respawn("arc");
  yes(trip.lostPack && !trip.amount(mA), "Lost pack");
  trip = load(trip);
  yes(trip.rideTo(trip.network.stops.at(-1)), "Ride after death");
  trip.settleDrops();
  yes(!trip.lostPack && trip.amount(mA) === 37, "Cargo recovery");
  return { harvested: crop.amount(Aq), packets, recoveredDirt: trip.amount(mA) };
}
console.log("Early simulation", checkEarly140());
