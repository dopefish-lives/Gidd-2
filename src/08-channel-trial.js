function channelTrialStart() {
  const game = boatTrialStart(true);
  // The Verksta doorway is 2.2 tiles east of Finn, inside talking range.
  game.arrive(AA.foundry.x);
  game.facing = -1;
  return game;
}
