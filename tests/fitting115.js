// Test response only. Exercise a clean, unupgraded platform route with no
// horizontal travel or reaction delay. Rejump on the first tick after landing.
window.fitting115 = {
  platforms() {
    const bottom = t + 300;
    const blocks = Array.from({ length: bottom + 1 }, () => [0, 0, 0]);
    for (let y = t; y <= bottom; y += 4) blocks[y][1] = iV;
    const player = new Si(blocks);
    player.x = 1.5 * Y;
    player.y = bottom * Y;
    for (let ticks = 1; ticks <= 120 * 60; ticks++) {
      player.tick(
        {
          dir: 0,
          up: false,
          down: false,
          pressed: player.grounded,
          jump: true,
        },
        LM,
      );
      if (player.grounded && player.y === t * Y)
        return { ticks, jumps: player.lifetime.jumps };
    }
    throw Error("Platform run never reached the surface");
  },
  state() {
    return [
      k.counterweight,
      k.amount(Fq),
      k.amount(VA),
      k.canFit("counterweight"),
    ];
  },
  duplicate() {
    const copy = NA.restore(k.serialize());
    copy.collected.add(Fq, 3);
    copy.collected.add(VA, 2);
    return (
      !copy.fit("counterweight") &&
      copy.amount(Fq) === 3 &&
      copy.amount(VA) === 2
    );
  },
};
