// Test response only. Measure terrain, stock and shelf contents independently
// of the removal planner. Coordinates are relative to the starting column.
window.remove118 = {
  ready: () => MA.camX > 0 && !MA.moment && !EA.open,
  practice() {
    const save = k.serialize(),
      restored = NA.restore(save);
    const x = Math.floor(restored.x / Y),
      row = t - 4;
    if (
      restored.tool !== "hand" ||
      restored.tile(x, row) !== Rq ||
      !restored.placedSolids.has(row * restored.cols + x) ||
      restored.placedSolids.has(row * restored.cols + x + 3)
    )
      throw Error("Expected the dismantling site with new and old Brick");
    return save;
  },
  point([dx, dy]) {
    const canvas = MA.canvas,
      rect = canvas.getBoundingClientRect();
    const x = Math.floor(k.x / Y) + dx,
      y = t + dy;
    const px =
      rect.left +
      (((x + 0.5) * Y - Math.round(MA.camX)) * rect.width) / canvas.width;
    const py =
      rect.top +
      (((y + 0.5) * Y - Math.round(MA.camY)) * rect.height) / canvas.height;
    const cell = MA.cell(px, py);
    if (
      cell.x !== x ||
      cell.y !== y ||
      document.elementFromPoint(px, py) !== canvas
    )
      throw Error("Site outside the playable canvas at " + [dx, dy]);
    return [px, py];
  },
  state() {
    const site = Math.floor(k.x / Y),
      row = t - 4;
    const roof = [],
      tracked = [],
      shelves = [],
      bridge = [];
    for (let dx = -5; dx <= 6; dx++) {
      const col = site + dx;
      if (k.tile(col, row) === Rq) roof.push(dx);
      if (k.placedSolids.has(row * k.cols + col)) tracked.push(dx);
      if (k.construction.at(col, t - 1)?.key === "shelf") shelves.push(dx);
      if (k.tile(col, t) === iV) bridge.push(dx);
    }
    const { items } = k.construction.warehouse.stock;
    return {
      tool: k.tool,
      removing: removeRun?.tool ?? null,
      building: buildRun?.tool ?? null,
      paused: zA,
      panel: EA.open ? EA.dataset.screen : null,
      roof,
      tracked,
      shelves,
      bridge,
      bank: k.tile(site - 5, t),
      stored: items
        .map((item) => [
          item.x - site,
          item.y - t,
          item.id === PA ? "copper" : item.id === VA ? "scrap" : item.id,
          item.count,
        ])
        .sort((a, b) => a[0] - b[0]),
      pack: [k.amount(Rq), k.amount(XV.shelf), k.planks],
      drops: k.drops.length,
    };
  },
  occupyShelf() {
    // Change the warehouse while the pointer is stationary. Protect the
    // newly occupied second cell and the empty one beyond it on release.
    const store = k.construction.warehouse;
    const x = Math.floor(k.x / Y) + 2,
      y = t - 1;
    const [wall] = store.walls({ x, y });
    if (wall.grid.receive(VA, 1, { x: x - wall.x, y: y - wall.y }, false) !== 1)
      throw Error("Could not fill second shelf");
    store.saveLayout(wall);
  },
};
