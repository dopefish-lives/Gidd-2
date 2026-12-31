// Practice only. The last delivery always happens in play at the town lift.
function signalTrialStart(both = false) {
  const game = NA.connected(6);
  game.skipIntro();
  game.collected.delete(HA);
  game.niaCalled = game.career.metNia = game.career.metMos = true;
  game.copperDrill = true;
  game.levels.drill = 1;
  game.works.installStarterLine();

  const { ridge, glass } = game.network.sites;
  game.arrive((ridge.relay.x + 0.5) * Y, ridge.relay.y);
  game.beginOuting();
  game.logStation();
  if (!both) {
    game.arrive(AA.lift.x);
    game.deliver();
    game.scenery.warning = warningLength;
  }
  game.arrive((glass.relay.x + 0.5) * Y, glass.relay.y);
  game.beginOuting();
  Xi(game, "relay");
  game.resolveCall(true);

  // Keep the 14 m ladder west of the lift, outside its delivery radius.
  const shaft = Math.floor(AA.lift.x / Y) - 4;
  for (let y = t; y < TA.lower; y++) {
    game.tiles[y][shaft] = 0;
    game.ladders.add(y * game.cols + shaft);
  }
  game.arrive((shaft + 0.5) * Y, t);
  game.network.underground = false;
  return game;
}
