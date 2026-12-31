// Test response only. Exercise the real map, validators, pack and save format.
window.runs117 = () => {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  const straight = [
    "dirt",
    "sand",
    "gravel",
    "clay",
    "stone",
    "glass",
    "brick",
    "paver",
    "wall",
    "window",
    "lantern",
    "shelf",
  ];
  const tools = [...straight, "walkway", "platform", "pipe", "tube", "ladder"];
  const x = DA + 7,
    y = t - 3;
  const point = (dx = 0, dy = 0) => ({ x: x + dx, y: y + dy });
  const anchor = point();
  function site(tool, count = 8) {
    const game = NA.connected(6);
    game.skipIntro();
    game.arrive((x + 0.5) * Y, t);
    game.collected.clear();
    game.tool = tool;
    game.collected.add(Qo(game, tool), count);
    return game;
  }
  function clickError(game, cell) {
    return game.tool === "platform"
      ? game.platformError(cell)
      : game.targetError(cell.x, cell.y, game.tool === "ladder");
  }
  function present(game, tool, { x, y }) {
    if (tool === "platform")
      return game.tile(x, y) === iV && !game.construction.at(x, y);
    if (tool === "ladder") return game.onLadder(x, y);
    if (IE(tool))
      return (
        game.construction.at(x, y)?.key === tool &&
        (tool !== "walkway" || game.tile(x, y) === iV)
      );
    return game.tile(x, y) === Wq[tool];
  }
  // Compute expectations without consulting the game's axis or path helpers.
  const horizontal = [0, 1, 2, 3].map((d) => point(-d));
  const vertical = [0, 1, 2, 3].map((d) => point(0, -d));
  for (const tool of tools) {
    const game = site(tool);
    const id = Qo(game, tool);
    function expect(end, expected) {
      const plan = buildPlan(game, tool, anchor, end);
      check(
        !plan.error &&
          plan.cost === expected.length &&
          plan.cells.length === expected.length &&
          plan.cells.every(
            (cell, i) => Oq(cell, expected[i]) && !cell.existing,
          ),
        tool + " geometry " + JSON.stringify(plan),
      );
      check(
        game.amount(id) === 8 && !present(game, tool, anchor),
        tool + " preview changed the shift",
      );
    }
    const elbow = tool === "pipe" || tool === "tube";
    const level = tool === "platform" || tool === "walkway";
    const run = elbow
      ? [...horizontal, point(-3, -1), point(-3, -2)]
      : tool === "ladder"
        ? vertical.slice(0, 3)
        : horizontal;
    expect(point(-3, -2), run);
    expect(
      point(-2, -3),
      elbow
        ? [...vertical, point(-1, -3), point(-2, -3)]
        : level
          ? horizontal.slice(0, 3)
          : vertical,
    );
    expect(
      point(-3, -3),
      elbow
        ? [...horizontal, point(-3, -1), point(-3, -2), point(-3, -3)]
        : tool === "ladder"
          ? vertical
          : horizontal,
    );

    check(!clickError(game, anchor), tool + " click rejected");
    if (tool === "platform") check(!game.platform(anchor), tool + " click");
    else check(game.build(x, y, tool === "ladder"), tool + " click");
    const placed = placeBuildRun(game, tool, anchor, point(-3, -2));
    check(
      placed.cost === run.length - 1 &&
        placed.cells[0].existing &&
        run.every((cell) => present(game, tool, cell)),
      tool + " extension",
    );
    const restored = NA.restore(game.serialize());
    const repeat = placeBuildRun(restored, tool, anchor, point(-3, -2));
    check(
      !repeat.cost &&
        !repeat.error &&
        repeat.cells.length === run.length &&
        run.every((cell) => present(restored, tool, cell)) &&
        restored.amount(id) === 8 - run.length,
      tool + " not conserved after reload",
    );
    if (tool === "sand" || tool === "gravel") {
      game.network.settle(game);
      check(
        !game.tile(x - 3, y) && game.tile(x - 3, y + 1) === id,
        tool + " no longer falls",
      );
    }
  }

  const game = site("brick", 12);
  for (const tool of [
    "valve",
    "pump",
    "terminal",
    "hearth",
    "brace",
    "bed",
    "checkpoint",
    "bench",
    "remove",
    "workshop",
  ]) {
    check(
      !runMode(tool) && placeBuildRun(game, tool, anchor, point(2)).error,
      tool + " drag should be disabled",
    );
  }
  game.stage = "patch";
  check(
    !placeBuildRun(game, "brick", anchor, point(2)).cost,
    "tutorial bypass",
  );
  game.stage = "done";
  check(
    !buildPlan(game, "brick", anchor, point(0.5)).cost,
    "fractional endpoint",
  );
  check(
    buildPlan(game, "brick", anchor, point(9)).cost === 10,
    "run should extend beyond reach",
  );
  game.tiles[y][x + 3] = zV;
  const short = placeBuildRun(game, "brick", anchor, point(9));
  check(
    short.cost === 3 &&
      short.blocked.x === x + 3 &&
      !game.tile(x + 4, y) &&
      game.tile(x + 3, y) === zV &&
      game.amount(Rq) === 9,
    "obstruction after preview",
  );
  game.x += 6 * Y;
  check(
    !placeBuildRun(game, "brick", anchor, point(-2)).cost &&
      !game.tile(x - 1, y),
    "distant matching anchor",
  );
  game.arrive((x + 0.5) * Y, t);
  const feet = point(0, 2);
  const body = placeBuildRun(game, "brick", point(-2, 2), point(2, 2));
  check(
    body.cost === 2 &&
      Oq(body.blocked, feet) &&
      body.error === clickError(game, feet) &&
      !game.tile(x + 1, t - 1),
    "solid through player",
  );

  const wet = site("pipe");
  check(buildPlan(wet, "pipe", anchor, point(3, 2)).cost === 6, "clear bend");
  wet.water.cells[(y + 1) * wet.cols + x + 3] = mB;
  const pipe = placeBuildRun(wet, "pipe", anchor, point(3, 2));
  check(
    pipe.cost === 4 &&
      Oq(pipe.blocked, point(3, 1)) &&
      pipe.error === clickError(wet, point(3, 1)) &&
      !wet.construction.at(x + 3, y + 2),
    "skipped flooded pipe cell",
  );
  wet.tool = "dirt";
  wet.collected.add(mA, 2);
  check(
    placeBuildRun(wet, "dirt", point(3, 1), point(4, 1)).cost === 2 &&
      !wet.water.at(x + 3, y + 1) &&
      wet.discovered.has((y + 1) * wet.cols + x + 3),
    "fill did not displace water and reveal terrain",
  );

  const animal = site("shelf");
  animal.network.gallery = {
    x: x + 2 - bankLeft - 1,
    floor: y + 2,
    steps: 0,
    width: 1,
    quest: "hungry",
  };
  const stop = placeBuildRun(animal, "shelf", anchor, point(4));
  check(
    stop.cost === 2 &&
      animalAt(animal, x + 2, y) &&
      stop.error === clickError(animal, point(2)) &&
      !animal.construction.at(x + 4, y),
    "skipped creature",
  );

  const layers = site("wall");
  layers.construction.add({ key: "wall", x: x + 1, y });
  layers.construction.add({ key: "lantern", x: x + 1, y });
  check(
    placeBuildRun(layers, "wall", anchor, point(2)).cost === 2 &&
      layers.construction.at(x + 1, y)?.key === "lantern",
    "wall behind lantern",
  );
  layers.construction.add({ key: "walkway", x: x + 2, y: y - 1 });
  layers.tiles[y - 1][x + 2] = iV;
  layers.planks = 5;
  check(
    placeBuildRun(layers, "platform", point(0, -1), point(3, -1)).cost === 2 &&
      !layers.tile(x + 3, y - 1),
    "walkway counted as plain platform",
  );
  return tools.length;
};
window.runs117.legacy = () => freightTrialStart().serialize();
