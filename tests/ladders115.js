// Test response only. Run the full simulation at the game's fixed timestep.
// Check foot coordinates in pixels: the HUD rounds depth to the nearest metre.
window.ladders115 = {
  state() {
    return {
      metres: k.y / Y - t,
      fitted: k.counterweight,
      climbing: k.climbing,
      speed: k.vy / Y,
    };
  },
  practice() {
    if (k.counterweight || k.y !== t * Y || k.ladderBelow(k.y) < 0)
      throw Error("Expected the standard ladder start");
    return k.serialize();
  },
  trial(fitted) {
    const speed = fitted ? 24 : 16;
    const ticks = fitted ? 1500 : 2250;
    const top = t * Y,
      base = (t + 300) * Y;
    const controls = {
      dir: 0,
      down: false,
      up: false,
      jump: false,
      pressed: false,
    };
    const down = { ...controls, down: true },
      up = { ...controls, up: true };
    const physics = { ...LM, damage: true };
    const check = (ok, message) => {
      if (!ok) throw Error(speed + " m/s: " + message);
    };
    check(YA === 1 / 120 && ticks * YA === 300 / speed, "simulation rate");
    const save = ladderTrialStart(fitted).serialize();
    const game = NA.restore(save);
    const x = game.x,
      col = Math.floor(x / Y);
    check(
      game.y === top &&
        game.counterweight === fitted &&
        game.climbSpeed === speed * Y,
      "saved fitting",
    );
    for (let row = t; row < t + 300; row++) {
      check(
        game.onLadder(col, row) && !game.tile(col, row),
        "missing rung at " + (row - t),
      );
    }
    const hp = game.hp,
      damage = game.damage,
      floor = game.tile(col, t + 300);
    check(game.blocked(col, t + 300), "missing floor");

    function traverse(input, start, end) {
      const began = game.clock;
      for (let n = 1; n <= ticks; n++) {
        game.tick(input, physics);
        const expected = start + ((end - start) * n) / ticks;
        check(
          game.x === x && Math.abs(game.y - expected) < 1e-6,
          "tick " + n + " expected y=" + expected + ", got " + game.y,
        );
        check(
          game.hp === hp && game.damage === damage && !game.deaths,
          "damage on ladder",
        );
      }
      check(Math.abs(game.clock - began - 300 / speed) < 1e-8, "elapsed time");
      check(
        game.y === end && game.vy === 0 && game.grounded,
        "endpoint at tick " + ticks,
      );
    }
    traverse(down, top, base);
    // Keep S pressed against the floor, then let go. A fast descent is
    // neither a fall nor an instruction to start drilling.
    for (let i = 0; i < 60; i++) {
      game.tick(i < 30 ? down : controls, physics);
      check(
        game.y === base &&
          !game.vy &&
          game.grounded &&
          !game.dig &&
          game.tile(col, t + 300) === floor,
        "base drift or drilling",
      );
      check(
        game.hp === hp && game.damage === damage && !game.deaths,
        "impact at base",
      );
    }
    traverse(up, base, top);
    game.tick(controls, physics);
    check(game.y === top && game.grounded && !game.climbing, "top release");

    // Stop between rungs in both directions. Test each dismount independently.
    for (const dir of [-1, 1, 0]) {
      const player = NA.restore(save);
      for (let n = 0; n < 17; n++) player.tick(down, physics);
      const y = player.y;
      for (const input of [down, up]) {
        player.tick(input, physics);
        const stopped = player.y;
        for (let i = 0; i < 20; i++) player.tick(controls, physics);
        check(
          player.climbing && player.y === stopped && !player.vy,
          "coasted after release",
        );
      }
      check(Math.abs(player.y - y) < 1e-6, "failed to reverse");
      if (dir) {
        // Dismount directly from a moving rung. Neither direction should
        // transfer the ladder's velocity into a launch or a hard fall.
        player.tick(dir > 0 ? up : down, physics);
        check(player.vy === -dir * speed * Y, "active climb");
      }
      const action = dir
        ? { ...controls, dir }
        : { ...controls, jump: true, pressed: true };
      player.tick(action, physics);
      check(!player.climbing, "failed to leave ladder");
      if (dir)
        check(
          dir * (player.x - x) > 0 && player.vy === physics.gravity * YA,
          "sideways exit",
        );
      else
        check(
          player.vy < 0 && player.events.some((event) => event.type === "jump"),
          "space dismount",
        );
    }

    // Sweep the movement code alone. Odd distances at 16 m/s end partway
    // through a tick. Deep shafts also exercise larger pixel coordinates.
    class Runner extends Si {
      get climbSpeed() {
        return game.climbSpeed;
      }
    }
    const lengths = Array.from({ length: 300 }, (_, i) => i + 1);
    for (const start of [t, t + 1000]) {
      for (const metres of [...lengths, t + 1304 - start, t + 2104 - start, t + 2552 - start]) {
        const end = start + metres;
        const cells = Array.from({ length: end + 1 }, () => [0]);
        cells[end][0] = mA;
        const run = new Runner(cells);
        run.x = Y / 2;
        run.y = start * Y;
        for (let row = start; row < end; row++) run.ladders.add(row);
        const duration = Math.ceil((metres * 120) / speed);
        for (const input of [down, up]) {
          const goal = (input.down ? end : start) * Y;
          for (let i = 0; i < duration; i++) {
            if (run.y === goal)
              throw Error("Early arrival on " + metres + " m shaft");
            run.tick(input, physics);
          }
          for (let i = 0; i <= 15; i++) {
            check(
              run.y === goal && run.grounded && !run.vy && !run.damage,
              "arrival at " + (goal / Y - t) + " m on " + metres + " m shaft",
            );
            if (i < 15) run.tick(input, physics);
          }
        }
      }
    }

    // Same shaft and floor, but the last 15 m have no rungs. A real fall
    // must still trigger the normal landing and impact damage.
    const fall = NA.restore(save);
    for (let row = t + 285; row < t + 300; row++)
      fall.ladders.delete(row * fall.cols + col);
    fall.arrive(x, t + 285);
    for (let i = 0; i < 180 && !(fall.y === base && fall.grounded); i++)
      fall.tick(controls, physics);
    check(
      fall.y === base && fall.grounded && fall.hp < hp && fall.damage > damage,
      "ordinary fall did not deal damage",
    );
  },
};
