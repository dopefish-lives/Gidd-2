function boatTrialStart(home = true) {
  const game = NA.connected(6);
  game.skipIntro();
  game.collected.delete(HA);
  game.niaCalled = game.career.metNia = game.career.metMos = true;
  game.copperDrill = true;
  game.levels.drill = 1;
  game.works.installStarterLine();

  // File both surveys at the lift, with either Finn or his recorder.
  const { ridge, glass } = game.network.sites;
  game.arrive((ridge.relay.x + 0.5) * Y, ridge.relay.y);
  game.beginOuting();
  game.logStation();
  game.arrive((glass.relay.x + 0.5) * Y, glass.relay.y);
  Xi(game, "relay");
  game.resolveCall(home);
  game.arrive(AA.lift.x);
  game.deliver();
  for (let i = 0; i < warningLength; i++) game.advanceClock();

  // Face Bea just outside Verksta's doorway, with Finn in view if rescued.
  game.arrive(game.beaX - 22);
  return game;
}
