// Practice only. These dry ledges are already in the seed 6 world.
// The tour adds ordinary checkpoints without cutting or moving any terrain.
function biomeTourStart() {
  const game = NA.connected(6);
  game.skipIntro();
  game.copperDrill = true;
  game.niaCalled = game.career.metNia = game.career.metMos = true;
  const ledges = [
    [134, 44],
    [103, 333],
    [120, 432],
    [45, 650],
    [292, 793],
    [415, 1115],
  ];
  for (const [index, [x, depth]] of ledges.entries())
    game.network.stops.push({ x, y: t + depth, name: JQ[index + 1] });
  game.arrive(AA.lift.x);
  return game;
}
