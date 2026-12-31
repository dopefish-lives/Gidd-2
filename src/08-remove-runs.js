// Only the live pointer owns a preview. Saving records completed work.
let removeRun;

function solidTool(id) {
  const tool = nB(id);
  if (tool && !IE(tool)) return tool;
}

// Build 45 used to store just the tile type. Never infer ownership from it.
function validPlacedSolids(ground, width, height) {
  const cells = ground.placedSolids;
  if (cells === undefined) return true;
  return (
    Array.isArray(cells) &&
    cells.length <= width * height &&
    new Set(cells).size === cells.length &&
    cells.every(
      (index) =>
        Number.isSafeInteger(index) &&
        index >= 0 &&
        index < width * height &&
        solidTool(ground.tiles[Math.floor(index / width)][index % width]),
    )
  );
}

// Resolve the frontmost piece once. Never tunnel through a tube to a ladder
// or through a fitting to the brick wall behind it during the same gesture.
function removalTool(game, cell) {
  const { x, y } = cell;
  if (
    game.stage !== "done" ||
    game.scene ||
    !Number.isInteger(x) ||
    !Number.isInteger(y) ||
    x < 0 ||
    y < 0 ||
    x >= game.cols ||
    y >= game.rows ||
    AE(game, cell)
  )
    return;
  const piece = game.construction.at(x, y);
  if (piece) return runMode(piece.key) ? piece.key : undefined;
  if (game.onLadder(x, y)) return "ladder";
  if (game.tile(x, y) === iV) return "platform";
  if (game.placedSolids.has(y * game.cols + x))
    return solidTool(game.tile(x, y));
}

// A one-turn pipe can be taken from either end. At a junction retain the
// building gesture's longer-axis rule. Never search around a blocked section.
function removalPath(game, tool, start, end) {
  const mode = runMode(tool);
  if (mode === "elbow" && start.x !== end.x && start.y !== end.y) {
    const nextX = start.x + Math.sign(end.x - start.x);
    const nextY = start.y + Math.sign(end.y - start.y);
    const across = game.construction.at(nextX, start.y)?.key === tool;
    const down = game.construction.at(start.x, nextY)?.key === tool;
    if (across !== down) return runPath(mode, start, end, across);
  }
  return runPath(mode, start, end);
}

function removalError(game, tool, cell, extension) {
  const { x, y } = cell;
  if (!extension && !hC(game, cell)) return "Move within 5 blocks.";
  if (removalTool(game, cell) !== tool) {
    if (solidTool(game.tile(x, y)) === tool)
      return "Use the drill on older blocks and natural terrain.";
    return "End of matching pieces.";
  }
  if (!game.removable(cell, extension)) return "Keep this section in place.";
  if (game.tile(x, y)) {
    const above = game.construction.at(x, y - 1)?.key;
    if (above === "hearth") return "Pack up the hearth first.";
    if (above === "brace") return "Pack up the brace first.";
    if (game.network?.stops.some((stop) => stop.x === x && stop.y === y))
      return "Pack up the checkpoint first.";
    if (
      receiverArea(game, x, y - 1) ||
      yardClearance(game, x, y - 1) ||
      (!game.inMine && game.townFoundation(x, y))
    )
      return "Keep this foundation in place.";
  }
  // The warehouse identifies shelf reservations by piece identity.
  const layer = game.construction;
  return layer.warehouse.blocked(layer.at(x, y) ?? cell);
}

// Simulate the real pack, including rotated footprints and partly filled
// stacks. Losing a floor can pack a two-cell bench or a bed and its crop.
function reserveRefund(game, pack, furniture, tool, { x, y }) {
  if (!pack.add(Qo(game, tool))) return false;
  if (!game.tile(x, y)) return true;
  const bed = game.growBedAt(x, y - 1);
  const piece = bed ?? game.benchAt(x, y - 1);
  if (!piece || piece.y !== y || furniture.has(piece)) return true;
  furniture.add(piece);
  if (!pack.add(bed ? fq : lV)) return false;
  return bed?.growing !== 0 || !!pack.add(Aq);
}

function removalPlan(game, tool, start, end) {
  const plan = { cells: [], cost: 0, blocked: undefined, error: "" };
  if (
    !runMode(tool) ||
    game.stage !== "done" ||
    game.scene ||
    ![start.x, start.y, end.x, end.y].every(Number.isSafeInteger)
  ) {
    plan.blocked = start;
    plan.error = "Choose a piece to dismantle.";
    return plan;
  }
  const pack = new $q(
    game.collected.height,
    game.collected.cols,
    game.collected.slots,
  );
  pack.restore(game.collected.items);
  const furniture = new Set();
  for (const cell of removalPath(game, tool, start, end)) {
    plan.error = removalError(game, tool, cell, plan.cost > 0);
    if (!plan.error && !reserveRefund(game, pack, furniture, tool, cell))
      plan.error = "Backpack full.";
    if (plan.error) {
      plan.blocked = cell;
      break;
    }
    plan.cells.push(cell);
    plan.cost++;
  }
  return plan;
}

// Re-plan synchronously at release, even if the pointer has not moved.
function placeRemovalRun(game, tool, start, end) {
  const plan = removalPlan(game, tool, start, end);
  for (const { x, y } of plan.cells) {
    game.collected.add(Qo(game, tool));
    if (IE(tool)) {
      game.takeStructure(game.construction.at(x, y));
      continue;
    }
    const index = y * game.cols + x;
    if (tool === "ladder") {
      game.ladders.delete(index);
      game.climbing = false;
      game.construction.warehouse.revision++;
    } else {
      game.placedSolids.delete(index);
      game.tiles[y][x] = 0;
      game.checkFurnitureSupport(x, y);
    }
    game.network?.loosen(game, x, y - 1);
    game.grounded = game.supported();
    game.dig = null;
  }
  return plan;
}
