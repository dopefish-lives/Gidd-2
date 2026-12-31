function systemTrialStart() {
  const game = boatTrialStart(true);
  // Watch the failure from the lift, with the green crown in front of the window.
  game.arrive(AA.lift.x);
  return game;
}
