// The first-kilometre audit identifies routes, but leaves the early room
// scripts open. Check only the mechanics we can verify in the restored game.
window.testAlternatives140 = function () {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }

  let game = NA.dispatchStart();
  // Preserve the copper-only routes named by the audit. This checks solid
  // obstructions along each shaft and leaves the timing to a full replay.
  game.steelDrill = false;
  check(game.copperDrill && game.drillPenetration === 10, "Wrong starter bit");
  for (const x of [274, 471, 477]) {
    const floor = game.tiles.findIndex(row => row[x]);
    for (let y = floor; y < t + 1000; y++) {
      const tile = game.tile(x, y);
      if (tile && tile !== iV)
        check(game.canCut(x, y), "Blocked copper route at " + x + ", " + (y - t));
    }
  }
  game.steelDrill = true;

  // Jump one tick before arrival. The recorder should remain unpaid
  // and the office should still be reachable on foot.
  const { x, y } = game.network.dispatchYard;
  const relay = game.network.sites.glass.relay;
  game.arrive((relay.x + 0.5) * Y, relay.y);
  Xi(game, "relay");
  check(game.resolveCall(false) && game.pending === 95, "Recorder not collected");
  game.collected.add(mA, 11);
  game.arrive((x + 7.5) * Y, y);
  useYard(game);
  const wait = n => {
    for (let i = 0; i < n; i++) game.tick({ dir: 0 }, LM);
  };
  wait(839);
  check(game.network.dispatchYard.ride === "riding" && !game.network.dispatchYard.board,
    "Premature ride credit");
  const before = game.serialize();
  for (const complete of [false, true]) {
    game = NA.restore(before);
    const yard = game.network.dispatchYard;
    if (complete) wait(79);
    else game.tick({ dir: 1, jump: true, pressed: true }, LM);
    check(yard.board === complete && !yard.archive, "Ride and archive conflated");
    for (let i = 0; i < 240 && game.x / Y < x + 33; i++) game.tick({ dir: 1 }, LM);
    check(yardControl(game, yard) === "archive" && game.hp === 100, "Office unreachable");
    useYard(game);
    check(!game.deliver() && !game.shipPack() && !game.credits &&
      game.pending === 95 && game.dirt === 11, "Office paid an unrelated shipment");
    game = NA.restore(game.serialize());
    const entries = XB(game).filter(e => e.unlocked).map(e => e.id);
    check(entries.includes("dispatch-register") && entries.includes("dispatch-board") === complete,
      "Wrong office or ride record after reload");
    game.arrive((x + 1.5) * Y, y);
    check(game.returnHome() && game.credits === 95 && !game.pending && !game.shipPack(),
      "Lift failed to settle the recorder alone");
    game.arrive(AA.buyer.x);
    check(game.shipPack() === 1 && !game.shipPack() && game.dirt === 1 && game.credits === 96,
      "Freight failed to pay for one full lot");
  }

  // Assume the strongest drill removes every other material. A flood from
  // inside the den should still be enclosed on all four sides by Bellstone.
  game.wolframDrill = true;
  const den = game.network.gallery;
  const cells = [[den.x + 17, den.y - 1]], visited = new Set();
  for (const [col, row] of cells) {
    const id = row * game.cols + col;
    if (visited.has(id)) continue;
    visited.add(id);
    if (game.tile(col, row) === BELLSTONE) {
      check(!game.canCut(col, row), "Wolfram penetrated the seal");
      continue;
    }
    check(col >= den.x + 16 && col < den.x + 24 && row > den.y - 8 && row < den.y + 2,
      "Route around Bellstone at " + col + ", " + row);
    cells.push([col - 1, row], [col + 1, row], [col, row - 1], [col, row + 1]);
  }
  check(!den.opened && den.phase === "idle" && den.steps === 0, "Unrelated trip opened the bank");
  return true;
};
