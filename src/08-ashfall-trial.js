function ashfallTrialStart() {
  const game = deadwoodTrialStart();
  const { x, y } = game;
  game.niaCalled = game.career.metNia = game.career.metMos = true;
  game.copperDrill = true;
  game.levels.drill = 1;
  game.works.installStarterLine();
  game.collected.delete(HA);

  // Bring both records and Finn back in one trip, then spend only the warning.
  const { ridge, glass } = game.network.sites;
  game.arrive((ridge.relay.x + 0.5) * Y, ridge.relay.y);
  game.beginOuting();
  game.logStation();
  game.arrive((glass.relay.x + 0.5) * Y, glass.relay.y);
  Xi(game, "relay");
  game.resolveCall(true);
  game.arrive(AA.lift.x);
  game.deliver();
  for (let i = 0; i < warningLength; i++) game.advanceClock();
  game.arrive(x, y / Y);
  return game;
}
