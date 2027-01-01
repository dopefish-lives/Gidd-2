// The original deep practice room has a six-block arc at head height
// and another above the east ledge. Pin the seed for reproducible saves.
function arcTrialStart() {
  const game = NA.deepStart(4, true, 6);
  game.deepestLayer = game.layer;
  game.lifetime.deepest = game.depth;
  return game;
}
