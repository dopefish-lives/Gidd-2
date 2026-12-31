// Practice only. Use the existing LIVE-A shaft location beside the town lift.
function soundcheckStart() {
  const game = NA.connected(6);
  game.skipIntro();
  const { hatch, lower } = TA;
  for (let y = t; y < lower; y++) {
    game.tiles[y][hatch] = 0;
    game.ladders.add(y * game.cols + hatch);
  }
  // The checkpoint needs its own dry column, within reach of the ladder.
  for (let y = lower - 4; y < lower; y++)
    game.tiles[y].fill(0, hatch - 2, hatch + 4);
  game.network.stops.push({ x: hatch + 1, y: lower, name: "Soundcheck" });
  game.arrive((hatch + 0.5) * Y, t);
  return game;
}
