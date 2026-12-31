// The gesture is transient. Both the preview and release read the live shift.
let buildRun;

function runMode(tool) {
  if (tool === "ladder") return "vertical";
  if (tool === "platform" || tool === "walkway") return "level";
  if (tool === "pipe" || tool === "tube") return "elbow";
  if (
    (Yg(tool) && !IE(tool)) ||
    ["shelf", "wall", "window", "lantern"].includes(tool)
  )
    return "axis";
}

// Visit the anchor and each succeeding cell once. Travel the longer axis
// first (horizontal on ties). A pipe or tube can then turn to reach the tip.
function* runPath(mode, start, end, horizontalFirst) {
  const { x, y } = start;
  const dx = end.x - x,
    dy = end.y - y;
  const across =
    horizontalFirst ??
    (mode === "level" || (mode !== "vertical" && Math.abs(dx) >= Math.abs(dy)));
  yield { x, y };
  const first = across ? "x" : "y";
  const axes = mode === "elbow" ? [first, across ? "y" : "x"] : [first];
  const cursor = { x, y };
  for (const axis of axes) {
    const step = Math.sign(end[axis] - cursor[axis]);
    while (cursor[axis] !== end[axis]) {
      cursor[axis] += step;
      yield { ...cursor };
    }
  }
}

function matchesRun(game, tool, x, y) {
  if (x < 0 || y < 0 || x >= game.cols || y >= game.rows) return false;
  if (tool === "ladder") return game.onLadder(x, y);
  if (tool === "wall") return game.construction.walls.has(y * game.cols + x);
  if (tool === "platform")
    return game.tile(x, y) === iV && !game.construction.at(x, y);
  if (IE(tool)) return game.construction.at(x, y)?.key === tool;
  return game.tile(x, y) === Wq[tool];
}

// Only the first cell requires reach, including an anchor already in place.
// Each new cell uses its click validator with the remaining unspent stock.
function runCellError(game, tool, cell, options) {
  const { x, y, existing } = cell;
  if (existing) return options.extension ? "" : game.reachError(x, y);
  if (tool === "ladder") return game.ladderError(x, y, options);
  if (tool === "platform") return game.platformError(cell, options);
  if (IE(tool)) return game.structureError(tool, x, y, options);
  return game.fillError(tool, x, y, options);
}

function buildPlan(game, tool, start, end) {
  const plan = { cells: [], cost: 0, blocked: undefined, error: "" };
  const mode = runMode(tool);
  if (
    !mode ||
    game.stage !== "done" ||
    game.scene ||
    ![start.x, start.y, end.x, end.y].every(Number.isSafeInteger)
  ) {
    plan.blocked = start;
    plan.error = "Cannot build a run here.";
    return plan;
  }
  const stock = game.amount(Qo(game, tool));
  for (const { x, y } of runPath(mode, start, end)) {
    const cell = { x, y, existing: matchesRun(game, tool, x, y) };
    plan.error = runCellError(game, tool, cell, {
      extension: plan.cells.length > 0,
      stock: stock - plan.cost,
    });
    if (plan.error) {
      plan.blocked = { x, y };
      break;
    }
    plan.cells.push(cell);
    if (!cell.existing) plan.cost++;
  }
  return plan;
}

function placeBuildRun(game, tool, start, end) {
  const plan = buildPlan(game, tool, start, end);
  for (const { x, y, existing } of plan.cells) {
    if (existing) continue;
    if (tool === "ladder") game.installRung(x, y);
    else if (tool === "platform") game.installPlatform(x, y);
    else if (IE(tool)) game.installStructure(tool, x, y);
    else game.installFill(tool, x, y);
  }
  if (tool === "ladder" && plan.cost) game.construction.warehouse.revision++;
  return plan;
}
