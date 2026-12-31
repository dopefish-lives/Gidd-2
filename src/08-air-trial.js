function airTrialStart() {
  const game = systemTrialStart();
  for (let i = 0; i < collapseLength; i++) game.advanceClock();
  // The desk inspection unlocks both the lift copy and the Line 13 Codex entry.
  game.broadcast.inspected = true;
  return game;
}
