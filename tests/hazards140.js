// Test response only. Let the regular display loop render the critical HP threshold.
window.hazardHud140 = function (hp) {
  k.arrive(AA.buyer.x);
  k.hp = hp;
  MA.reset();
};

window.testHazards140 = function () {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  function stats(game) {
    zG(game, LM);
    const rows = [...YQ.querySelectorAll("dt")];
    const fields = Object.fromEntries(rows.map(row => [row.textContent, row.nextElementSibling.textContent]));
    YQ.close();
    check(fields["Maximum health"] === "100 HP" && fields["Base armor"] === "0%" &&
      fields.Regeneration === "0 HP/s" && fields.Deaths === String(game.deaths), "Health statistics");
    for (const type of ["heat", "arc"])
      check(fields[type === "heat" ? "Heat reduction" : "Arc reduction"] ===
        (game.protection[type] ? "50%" : "0%"), type + " statistics");
  }

  for (const [type, layer, reach, period, hit] of [
    ["arc", 4, 6, 3.8, 36],
    ["heat", 3, 4, 4.6, 26],
  ]) {
    const arc = type === "arc", game = NA.deepStart(layer, true, 6);
    const floor = game.y / Y, x = Math.floor(game.x / Y) + (arc ? -8 : 5);
    const y = floor - (arc ? 2 : 0), offset = x * 0.387 + y * 0.173;
    const when = phase => (Math.ceil(offset) - offset + phase) * period;
    const col = i => x + (arc ? i : 0), row = i => y - (arc ? 0 : i);
    const threat = (i, phase) => mi(game.tiles, (col(i) + 0.5) * Y, (row(i) + 1) * Y, when(phase));
    check(game.tile(x, y) === (arc ? Bq : PV) && game.depth === (arc ? 577 : 437), type + " fixture");

    // Check every tile in the original lane and every possible cover position.
    for (let i = 1; i <= reach; i++) {
      check(!game.tile(col(i), row(i)) && !threat(i, 0.55999) && threat(i, 0.56001)?.heat === !arc,
        type + " warning " + i);
      game.tiles[row(i)][col(i)] = iV;
      check(threat(reach, 0.9)?.length === reach, type + " blocked by platform " + i);
      game.tiles[row(i)][col(i)] = OA;
      check(cQ(game.tiles, x, y, 0).length === i - 1 && !threat(i, 0.9) && !threat(reach, 0.9) &&
        (i === 1 || threat(i - 1, 0.9)?.length === i - 1), type + " crossed cover " + i);
      game.tiles[row(i)][col(i)] = 0;
    }
    check(!threat(reach + 1, 0.9) && !threat(-1, 0.9), type + " escaped lane");
    for (let tick = 0; tick <= 2 * period * 120; tick++) {
      const now = tick / 120, sample = cQ(game.tiles, x, y, now);
      check(Math.abs(sample.phase - (now / period + offset) % 1) < 1e-9, type + " phase");
    }

    // Use real shift ticks at the far end of the arc and directly over the vent.
    const stand = (col(arc ? reach : 1) + 0.5) * Y;
    game.arrive(stand, floor);
    function tickAt(phase) {
      game.clock = when(phase) - YA;
      game.tick({ dir: 0 }, LM);
    }
    game.protection[arc ? "heat" : "arc"] = true;
    stats(game);
    tickAt(0.80999);
    check(game.threat && game.hp === 100, type + " early damage");
    tickAt(0.81001);
    check(game.hp === 100 - hit && game.immunity > 0, type + " base damage");
    game.tick({ dir: 0 }, LM);
    check(game.hp === 100 - hit, type + " repeated damage");
    game.arrive(AA.lift.x);
    game.tick({ dir: 0 }, LM);
    check(game.site === "lift" && game.hp === 100, "Town lift healing");
    game.arrive(stand, floor);
    game.protection[type] = true;
    game.immunity = 0;
    stats(game);
    tickAt(0.9);
    check(game.hp === 100 - hit / 2, type + " protection");
    game.immunity = 0;
    game.recordDamage(15, type);
    check(game.hp === 100 - hit / 2 - 8, type + " odd damage rounding");
    if (!arc) continue;

    game.collected.clear();
    game.collected.add(CA, 4);
    game.collected.add(Aq, 1);
    game.hp = 38;
    game.immunity = 0;
    tickAt(0.92);
    const calls = [];
    new zD(() => 0.8).tick(game, sound => calls.push(sound));
    check(game.hp === 20 && calls.includes("closeCall"), "Low-health reaction");
    game.immunity = 0;
    game.protection.arc = false;
    tickAt(0.95);
    check(game.lastDeath?.cause === "arc" && game.lastDeath.depth === 577 &&
      game.lastDeath.units === 5 && game.site === "lift" && game.hp === 100, "Arc fatality");
    const copy = NA.restore(game.serialize());
    stats(copy);
    const first = packObjectives(copy)[0];
    check(copy.deaths === 1 && copy.lostPack.includes("577 m deep") && first.urgent &&
      first.title === "Recover lost cargo" && first.detail === copy.lostPack &&
      !copy.amount(CA) && !copy.amount(Aq), "Lost-pack priority");
    copy.arrive(stand, floor);
    copy.clock = when(0.1);
    for (let i = 0; i < 2; i++) copy.tick({ dir: 0 }, LM);
    check(copy.amount(CA) === 4 && copy.amount(Aq) === 1 && !copy.lostPack &&
      !copy.drops.some(d => d.cache), "Recover cargo once");
  }
  return true;
};
