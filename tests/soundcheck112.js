// Test response only. Exercise the playtest start with real keys and lift controls.
window.soundcheck112 = {
  state: () => [k.depth, !!k.atStop, k.atLift],
  practice() {
    const save = k.serialize();
    const game = NA.restore(save);
    const stop = game.network.stops.find((s) => s.name === "Soundcheck");
    if (!stop || stop.y !== t + 14 || !game.network.safe(game, stop))
      throw Error("Missing or unsafe soundcheck checkpoint");
    for (let y = t; y < stop.y; y++)
      if (!game.onLadder(TA.hatch, y) || game.tile(TA.hatch, y))
        throw Error("Interrupted ladder");
    return save;
  },
};
