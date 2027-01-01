function iceShelfStart(id) {
  const game = NA.kilometreStart(true);
  const x = secondSign(game.groveSeed) + 4, y = t + 2000;
  game.wolframDrill = true;
  game.levels.drive = 1;
  // A one-second start offset puts the old 2,091 m arc between pulses
  // on an immediate straight descent. The hazard itself stays live.
  game.clock = 1;
  game.planks = 48;
  game.bucket = "empty";
  game.network.second = { x, y };
  game.network.stops.push({ x: x - 1, y, name: "Ice shelf" });
  const p = game.network.plants[id];
  game.arrive(((p?.x ?? x) + 0.5) * Y, p?.y ?? y);
  if (p) p.reached = true;
  game.facing = p?.dir ?? 1;
  game.deepestLayer = game.layer;
  game.lifetime.deepest = game.depth;
  return game;
}

function lineStart(site) {
  const game = iceShelfStart(), net = game.network;
  if (site === "drain") {
    const drain = frostGallerySites(net.plants).drain;
    for (let y = t + 2000; y < drain.y; y++) game.tiles[y][drain.x] = 0;
    game.arrive((drain.x + 0.5) * Y, drain.y);
  } else {
    const p = net.plants[2];
    p.reached = true;
    if (site === "clock") {
      game.arrive((p.hatch + 0.5) * Y, p.y);
      game.facing = p.dir;
    } else {
      game.arrive((platePosition(game).x + 0.5) * Y, p.end);
      net.lastSurvey = { x: p.hatch, y: p.end };
    }
  }
  game.deepestLayer = game.layer;
  game.lifetime.deepest = game.depth;
  return game;
}
