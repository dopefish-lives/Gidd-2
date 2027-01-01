// The original deep practice room has a six-block arc at head height
// and another above the east ledge. Pin the seed for reproducible saves.
function arcTrialStart() {
  const game = NA.deepStart(4, true, 6);
  game.deepestLayer = game.layer;
  game.lifetime.deepest = game.depth;
  return game;
}

// Keep the original Fault Lines position when clear. The shaft is one
// column wide, but the practice cavern occupies 21 columns at the bottom.
function deepTrialColumn(game, floor) {
  const net = game.network, pump = net.drowned;
  const centre = DA + 131;
  function clear(x) {
    if (x < so + 11 || x + 11 >= game.cols) return false;
    if (net.facilities.rooms.some(room => room.bins.some(bin => bin.x === x))) return false;
    if (pump && floor + 4 >= pump.y - 10) {
      // The practice ladder must miss both the tank and its sealed hatch.
      if (x >= pump.x - 6 && x <= pump.x + 6) return false;
      if (floor - 9 <= pump.y + 4 && x + 10 >= pump.x - 14 && x - 10 <= pump.x + 12)
        return false;
    }
    return true;
  }
  for (let d = 0; d < CV; d++) {
    if (clear(centre + d)) return centre + d;
    if (clear(centre - d)) return centre - d;
  }
  throw Error("No safe practice shaft");
}
