function lakeTrialStart() {
  const game = signalTrialStart(true);
  // The grassy ledge three tiles west of the ladder overlooks the lake.
  // Both surveys remain unfiled until Bosse and Finn reach the lift.
  game.arrive(game.x - 3 * Y);
  return game;
}
