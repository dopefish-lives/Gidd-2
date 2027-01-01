window.testTerrain138 = function () {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  const directions = new Set();
  for (let seed = 1; seed <= 12; seed++) {
    const plants = refrigerationLayout(seed), first = plants[0];
    directions.add(first.dir);
    check(first.x === secondSign(seed) + 14 && first.dir === (first.x < 240 ? 1 : -1),
      "First pipe offset " + seed);
    const tiles = new Array(t + 2104);
    if (seed === 6) {
      extendReturn(tiles, seed);
      tiles[t + 2103][20] = iV;
    }
    const before = JSON.stringify(tiles.slice(t + 1304, t + 2104));
    extendRefrigeration(tiles, seed);
    check(before === JSON.stringify(tiles.slice(t + 1304, t + 2104)), "Rewrote old mine");
    check(tiles.length === t + 2554 && tiles.slice(t + 2104).every(row => row.length === CV) &&
      tiles.slice(-2).every(row => row.every(cell => cell === bV)), "Cold boundary");
    const pipe = refrigerationPipe(plants);
    check(pipe.length === 10 && pipe[0].x1 === secondSign(seed) && pipe[0].y1 === t + 1998 &&
      pipe.every(s => s.x1 === s.x2 || s.y1 === s.y2), "Coolant pipe");
    check(pipe[9].x2 === plants[2].hatch + 4 && pipe[9].y2 === t + 2498 &&
      tiles[t + 2500][pipe[9].x2] === OA, "Plate landing");
    if (seed === 6) {
      check(plants.map(p => p.y - t).join() === "2136,2286,2437" &&
        plants[2].hatch === 348, "Historical floor positions");
      const cuts = tiles.slice(t + 2000, first.y).filter(row => row[first.x]).length;
      check(cuts + 3 === 80, "Pipe approach and hatches");
      const direct = tiles.slice(t + 2000, t + 2500).filter(row => row[381]);
      check(direct.length === 394, "Straight shaft");
    }
    let arcs = 0;
    for (let y = t + 2104; y < t + 2552; y++) {
      const row = tiles[y];
      for (let x = row.indexOf(Bq); x >= 0; x = row.indexOf(Bq, x + 1)) {
        arcs++;
        check(cQ(tiles, x, y, 0).length === 6, "Closed arc");
      }
    }
    check(arcs > 0, "Missing side chimneys");
    for (const p of plants) {
      const { id, x, y, dir, hatch, end } = p, next = plants[id + 1];
      const at = (i, j) => tiles[y + j][x + i * dir];
      const lo = t + 2136 + 150 * id;
      check(y >= lo && y <= lo + 8 && hatch === x + 22 * dir &&
        end === (next ? y + 64 : t + 2500), "Refrigeration fixtures");
      check(!p.opened && !p.restored && !p.reached && !p.mode && !p.ticks &&
        p.next === (id === 1 ? "cold" : "heat"), "Premature activity");
      const inlet = pipe[1 + 3 * id], outlet = pipe[2 + 3 * id];
      check(inlet.x2 === x && inlet.y2 === y - 2 && outlet.x1 === hatch &&
        outlet.y1 === y && outlet.y2 === end - 2, "Disconnected plant");
      for (const i of [-2, 0, 3, 22]) {
        check(!at(i, -1) && !at(i, -2) && at(i, 0) === (i === 22 ? RETURN_HATCH : OA),
          "Obstructed stop, landing, wheel, or hatch");
      }
      check(tiles[p.caseY][p.caseX] === FROST_CASE, "Case binding");
      for (let i = 6; i <= 14; i++)
        for (let j = 0; j < 4; j++)
          check(at(i, j) === (id === 1 ? 0 : i === 10 && j === 3 ? FROST_CASE : ICE),
            "Sump geometry");
      if (id === 1) check(at(17, -4) === OA && at(17, -5) === FROST_CASE &&
        !at(17, -12), "Raised ledge");
      if (id === 2)
        for (const i of [15, 16])
          for (let j = 0; j < 5; j++)
            check(!at(i, j) && at(i, -1 - j) === ICE && at(i, 5) === OA, "Door catch");
      for (let j = y + 1; j < end; j++) check(!tiles[j][hatch], "Blocked service shaft");
      for (let j = 1; j <= 14; j++)
        check(tiles[y + j][hatch + 1] === (j <= 9 ? ICE : Lq), "Shaft ribs");
      const exit = next ? next.x : hatch + 4, side = Math.sign(exit - hatch);
      const vein = hatch - side * 4;
      check(tiles[end][vein] === ICE && tiles[end + 2][vein] === qE, "Counter-route");
      for (let col = hatch; col !== exit; col += side)
        check(!tiles[end - 1][col] && !tiles[end - 2][col] && tiles[end][col], "Gallery");
      if (!next) continue;
      const distance = (next.x - x) * dir;
      check(distance >= 56 && distance <= 82 && next.dir === -dir, "Alternating chambers");
      for (let j = end - 2; j < next.y; j++) check(!tiles[j][exit], "Blocked descent");
    }
  }
  check(directions.size === 2, "Missing mirrored rooms");
  // Drive the four historical descents without editing the terrain or player.
  // Use tick counts to compare the runs, without assuming the original input timing.
  return ["straight", "restore", "jump", "tunnel"].map(replay);

  function replay(route) {
    const game = legacyIceShelf138(), plants = game.network.plants;
    const before = game.mined, tunnel = route === "tunnel", restore = route === "restore";
    let ticks = 0, jumps = 0;
    function tick(input) {
      game.tick({ dir: 0, ...input }, LM);
      ticks++;
      if (input.pressed) jumps++;
    }
    function until(input, done, limit = 1800) {
      for (let i = 0; i < limit && !done(); i++) tick(input);
      check(done(), route + " stranded at " + game.depth + " m, x=" + game.x / Y);
    }
    // Coast using the normal stopping distance. Correct for drift after landing.
    function walk(col) {
      for (let i = 0; i < 3; i++) {
        const dx = () => (col + 0.5) * Y - game.x, dir = Math.sign(dx());
        until({ dir }, () => dir * dx() <= game.vx ** 2 / (2 * LM.brake));
        until({}, () => !game.vx && game.grounded);
        if (Math.floor(game.x / Y) === col) return;
      }
      throw Error("Missed " + col);
    }
    if (route === "straight") {
      until({ down: true }, () => game.depth >= 2500, 42000);
    } else {
      if (tunnel) {
        for (let i = 0; i < 200; i++) tick({ dir: +(i < 106), pressed: i === 32, jump: i >= 32 });
      } else {
        const bridge = placeBuildRun(game, "platform", { x: 383, y: t + 2000 }, { x: 390, y: t + 2000 });
        check(bridge.cost === 8 && !bridge.error, "Opening bridge");
        walk(plants[0].x);
      }
      until({ down: true }, () => plants[0].reached, 9000);
      check(!game.grounded && game.y < plants[0].y * Y, "Late sighting");
      until({ down: true }, () => game.grounded, 90);
      for (const p of plants) {
        check(game.y === p.y * Y && p.reached, "Missed " + p.name);
        if (restore) {
          walk(p.x + 3 * p.dir);
          check(toggleWheel(game, p), "Unreachable wheel");
          if (p.id === 0) walk(p.hatch); // Cross before the heat front.
          until({}, () => p.restored, 720);
        }
        // The middle ledge can be reached from the ice or the pool lip.
        // On the lower route, dig through the wall into the service shaft.
        if (p.id === 2 || (p.id === 1 && !tunnel)) {
          const offset = () => p.dir * (game.x / Y - p.x - 0.5);
          const takeoff = p.id === 1 ? (restore ? 9.5 : 6.26) : (restore ? 6.26 : 10);
          until({ dir: p.dir }, () => offset() > takeoff, 160);
          tick({ dir: p.dir, jump: true, pressed: true });
          until({ dir: p.dir, jump: true }, () => offset() > 17.5, 440);
        }
        walk(p.hatch);
        until({ down: true }, () => game.grounded && game.y === p.end * Y);
        if (plants[p.id + 1]) walk(plants[p.id + 1].x);
      }
    }
    const cuts = game.mined - before, x = game.network.lastSurvey?.x;
    const opened = plants.filter(p => p.opened).map(p => p.id);
    check(cuts === { straight: 394, restore: 80, jump: 81, tunnel: 93 }[route] &&
      game.hp === 100 && !game.deaths && game.depth === 2500 &&
      plants.every(p => p.restored === restore) &&
      jumps === (route === "straight" ? 0 : 2) && x === (route === "straight" ? 381 : 348),
      route + " changed its cuts, jumps, health, commissions, or crossing");
    return { route, ticks, cuts, jumps, x, opened };
  }
};
