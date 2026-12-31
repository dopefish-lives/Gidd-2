// Practice only. A single column west of town avoids water, rooms and cart tracks.
function ladderTrialStart(counterweight = false) {
  const game = NA.connected(13);
  game.skipIntro();
  const x = iA - 2;
  for (let y = t; y < t + 300; y++) {
    game.tiles[y][x] = 0;
    game.ladders.add(y * game.cols + x);
  }
  game.arrive((x + 0.5) * Y, t);
  game.benches.push({ x: x - 2, y: t });
  game.works.built = game.niaCalled = true;
  game.career.metNia = game.career.metMos = true;
  game.collected.clear();
  for (const [id, count] of zg.counterweight.parts)
    game.collected.add(id, count);
  if (counterweight) game.fit("counterweight");
  return game;
}
