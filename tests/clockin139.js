// These helpers run only in the instrumented test response.
window.clockin139 = {
  log: () => k.network.frost,
  point(station) {
    k.tool = "hand";
    const p = station === "clock" ? clockPosition(k) : platePosition(k);
    const { left, top, width, height } = MA.canvas.getBoundingClientRect();
    const origin = MA.worldPoint(left, top);
    return [
      left + (((p.x + 0.5) * Y - origin.x) * width) / MA.canvas.width,
      top + (((p.y + 0.5) * Y - origin.y) * height) / MA.canvas.height,
    ];
  },
  bench() {
    const game = ladderTrialStart();
    game.collected.clear();
    for (const key of ["collar", "array"]) {
      for (const [id, n] of zg[key].parts) game.collected.add(id, n);
      if (game.fittingAvailable(key) || game.fit(key)) throw Error("Missing drawing " + key);
    }
    const p = game.network.plants[1];
    p.restored = p.reached = true;
    Object.assign(game.network.frost, { released: true, array: true, collar: true });
    oi(game);
    return game.climbSpeed / Y;
  },
  installed() {
    const copy = NA.restore(k.serialize());
    if (!copy.array || !copy.collar || copy.climbSpeed !== 24 * Y) return false;
    for (const key of ["collar", "array"]) {
      for (const [id, n] of zg[key].parts) {
        if (copy.amount(id)) return false;
        copy.collected.add(id, n);
      }
      if (copy.fittingAvailable(key) || copy.fit(key)) return false;
    }
    copy.counterweight = true;
    copy.immunity = 0;
    const before = copy.hp;
    copy.recordDamage(30, "impact");
    return copy.climbSpeed === 32 * Y && before - copy.hp === 15;
  },
  invalid() {
    const data = JSON.parse(iceShelfStart().serialize());
    const log = data.network.frost;
    for (const [record, key, value] of [
      [log.galleries, "drain", 1], [log, "basin", "true"], [log, "punch", 840],
      [log, "listen", 384], [log, "listen", -2], [log, "punch", 0.5],
      [log, "returned", true], [log, "array", true], [log, "released", true],
      [data, "collar", 1], [data, "array", "false"],
    ]) {
      const old = record[key];
      record[key] = value;
      try {
        NA.restore(JSON.stringify(data));
      } catch {
        record[key] = old;
        continue;
      }
      throw Error("Accepted invalid " + key);
    }
    return true;
  },
};
