// Only the gesture lives outside the shift. Preview and release both read
// the live map, inventory and player position, never a cached list of cells.
let ladderRun;

function ladderPlan(game, start, endY) {
  const plan = { cells: [], cost: 0, blocked: undefined, error: "" };
  if (game.stage !== "done" || game.scene || !Number.isInteger(endY)) {
    plan.blocked = start;
    plan.error = "Finish the lesson before extending ladders.";
    return plan;
  }
  const x = start.x;
  const step = endY < start.y ? -1 : 1;
  const stock = game.kits;
  for (let y = start.y; ; y += step) {
    const existing = game.onLadder(x, y);
    // Only the anchor needs to be within reach. Every later rung must
    // immediately follow a legal one, including on the way back down.
    plan.error = game.ladderError(x, y, {
      extension: y !== start.y,
      existing,
      stock: stock - plan.cost,
    });
    if (plan.error) {
      plan.blocked = { x, y };
      break;
    }
    plan.cells.push({ x, y, existing });
    if (!existing) plan.cost++;
    if (y === endY) break;
  }
  return plan;
}

function placeLadderRun(game, start, endY) {
  const plan = ladderPlan(game, start, endY);
  if (plan.cost) {
    for (const cell of plan.cells)
      if (!cell.existing) game.installRung(cell.x, cell.y);
    game.construction.warehouse.revision++;
  }
  return plan;
}
