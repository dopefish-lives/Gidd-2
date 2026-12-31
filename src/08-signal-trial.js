// Practice only. The shaft by the lift lets Bosse leave the surface immediately.
function signalTrialStart(crash = false) {
  const game = NA.connected(6);
  game.skipIntro();
  const { hatch, lower } = TA;
  for (let y = t; y < lower; y++) {
    game.tiles[y][hatch] = 0;
    game.ladders.add(y * game.cols + hatch);
  }
  game.arrive((hatch + 0.5) * Y, t);
  game.clock = (crash ? 50 : 30) * 60 - 3;
  if (crash) game.scenery.faultTicks = 59 * signalRate;
  return game;
}
