function mothsTrialStart() {
  const game = ashfallTrialStart();
  // The meadow west of the cabin keeps the first butterfly in view on phones.
  game.arrive((iA + 7.5) * Y);
  return game;
}
