// The monitor bank occupies thirteen columns. Leave both sides of the
// room accessible to ladders, even before a player salvages the equipment.
function broadcastUnit(game) {
  const room = game.broadcast;
  if (
    room &&
    !room.scrapped &&
    !game.inMine &&
    game.scenery?.collapse === collapseLength
  )
    return room;
}
function receiverArea(game, x, y) {
  const room = broadcastUnit(game);
  return (
    !!room &&
    x >= room.x + 3 &&
    x <= room.x + 15 &&
    y >= room.y - 7 &&
    y < room.y
  );
}
function atReceiver(game) {
  const room = broadcastUnit(game);
  return (
    !!room && Math.hypot(game.x / Y - room.x - 9.5, game.y / Y - room.y) <= 2.75
  );
}
// The lift owns the copy even after the physical bank has been recycled.
// The collapse clock is story history. Tuning never rewinds it.
function lakeOnAir(game) {
  return game.broadcast?.channel === 13 && sceneryOnAir(game);
}

function sceneryOnAir(game) {
  return game.broadcast?.channel > 0 && game.scenery?.collapse === collapseLength;
}

function receiverChannel(channel) {
  return Number.isInteger(channel) && channel >= 0 && channel <= broadcastNames.length;
}

function tuneReceiver(game, channel) {
  const room = game.broadcast;
  if (
    !room?.inspected || game.scenery.collapse !== collapseLength ||
    game.inMine || (!atReceiver(game) && game.site !== "lift") ||
    !receiverChannel(channel) || (room.channel ?? 0) === channel
  ) return false;
  room.channel = channel;
  return true;
}

function receiverTarget(room) {
  return {
    x: room.x + 3,
    y: room.y - 7,
    w: 13,
    h: 7,
    name: "Broadcast station",
    receiver: room,
    scrap: 10,
  };
}
