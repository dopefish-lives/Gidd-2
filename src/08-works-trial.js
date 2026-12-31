// The same seed, works, and sensor as the first kilometre practice shift.
// The checkpoint sits clear of the incoming ladder and both lockers.
function deepWorksStart(kind = "time") {
  const game = NA.kilometreStart(true);
  const room = game.network.facilities.rooms.find((r) => r.kind === kind);
  game.wolframDrill = true;
  game.deepestLayer = 6;
  game.lifetime.deepest = room.y - t;
  game.network.stops.push({
    x: room.entry - 2 * room.dir, y: room.y, name: wC(room) + " approach",
  });
  game.arrive((room.entry + 0.5) * Y, room.y);
  game.facing = room.dir;
  return game;
}
