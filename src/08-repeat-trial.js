function repeatTrialStart() {
  const game = signalTrialStart(true);
  // Listen under the tree above the ladder. Walking right brings Finn
  // to the lift and triggers the first warning in about a second.
  game.arrive(game.x - 6 * Y);
  return game;
}
