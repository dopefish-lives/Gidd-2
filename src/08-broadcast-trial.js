// Practice only. File both real records, including Finn's zero-fee escort.
function broadcastTrialStart() {
  const game = NA.connected(27);
  game.skipIntro();
  game.niaCalled = game.career.metNia = game.career.metMos = true;
  game.copperDrill = true;
  game.levels.drill = 1;
  game.works.installStarterLine();
  game.collected.delete(HA);
  const { ridge, glass } = game.network.sites;
  game.arrive((ridge.relay.x + 0.5) * Y, ridge.relay.y);
  game.beginOuting();
  game.logStation();
  game.arrive((glass.relay.x + 0.5) * Y, glass.relay.y);
  Xi(game, "relay");
  game.resolveCall(true);
  game.arrive(AA.lift.x);
  game.deliver();
  for (let i = 0; i < warningLength + collapseLength; i++) game.advanceClock();

  // Open the approach only in this practice shift.
  const { x, y } = game.broadcast;
  const start = x - 16;
  for (let j = y - 3; j < y; j++) game.tiles[j].fill(0, start - 2, x);
  game.construction.add({ key: "lantern", x: start - 2, y: y - 3 });
  game.network.stops.push({ x: start, y, name: "Cable junction" });
  game.arrive((start + 0.5) * Y, y);
  game.beginOuting();
  return game;
}
