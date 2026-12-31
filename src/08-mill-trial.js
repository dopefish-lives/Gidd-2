function millTrialStart() {
  const game = signalTrialStart(true);
  // Walk left from the tree with Finn. Compare the loose scrap on either
  // side of the lift before and after the two filings change the valley.
  const lift = Math.floor(AA.lift.x / Y);
  game.arrive((lift + 6.5) * Y);
  for (const x of [lift + 4, lift - 3])
    game.drops.push({ id: VA, x, y: t - 1, count: 1 });

  // This LIVE-A locker is in reach on arrival. The copper seam starts
  // two blocks below the floor, one step to the right of the checkpoint.
  const room = game.network.facilities.rooms[0];
  game.network.stops.push({
    x: room.bins[0].x + 2,
    y: room.y,
    name: wC(room) + " " + eE[room.kind],
  });
  return game;
}
