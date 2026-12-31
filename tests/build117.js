// Test response only. Coordinates relative to the player's column and surface.
window.build117 = {
  ready: () => MA.camX > 0 && !MA.moment && !EA.open,
  practice() {
    const save = k.serialize(),
      game = NA.restore(save);
    const shelf = { x: Math.floor(game.x / Y) + 2, y: t - 1 };
    if (
      game.tool !== "shelf" ||
      game.nearbyStorage(shelf)?.key !== "shelf" ||
      game.construction.warehouse.walls(KV).length
    )
      throw Error("Expected the building site with its unconnected shelf");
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
    const site = Math.floor(k.x / Y);
    const shelves = [],
      tubes = [],
      platforms = [],
      blocks = [];
    // Read the placed pieces independently of the gesture's proposed path.
    for (let dy = -6; dy <= 0; dy++) {
      for (let dx = -4; dx <= 7; dx++) {
        const x = site + dx,
          y = t + dy;
        const key = k.construction.at(x, y)?.key;
        if (key === "shelf") shelves.push([dx, dy]);
        if (key === "tube") tubes.push([dx, dy]);
        if (k.tile(x, y) === iV && key !== "walkway") platforms.push([dx, dy]);
        if (dy < 0 && k.tile(x, y) === mA) blocks.push([dx, dy]);
      }
    }
    const { items } = k.construction.warehouse.stock;
    return {
      tool: k.tool,
      dragging: buildRun?.tool ?? null,
      paused: zA,
      panel: EA.open ? EA.dataset.screen : null,
      shelves,
      tubes,
      platforms,
      blocks,
      stock: {
        shelf: k.amount(XV.shelf),
        tube: k.amount(XV.tube),
        planks: k.planks,
        dirt: k.dirt,
      },
      stored: items.reduce(
        (n, item) => n + (item.id === PA ? item.count : 0),
        0,
      ),
    };
  },
  usePlanks() {
    // Deplete stock after the pointer has stopped moving. Only a fresh
    // release-time validation will detect the resulting shorter run.
    k.planks = 2;
  },
};
