// Translation is free. Sort by cell so input order never determines a recipe.
function orderedSlots(parts) {
  return [...parts].sort((a, b) => a.y - b.y || a.x - b.x);
}
function shapeKey(parts) {
  const left = Math.min(...parts.map((p) => p.x)),
    top = Math.min(...parts.map((p) => p.y));
  return orderedSlots(parts)
    .map((p) => {
      const { w, h } = hV(p);
      return [p.x - left, p.y - top, p.id, w, h].join(",");
    })
    .join("|");
}
function matchShape(parts, recipes) {
  if (!parts.length) return;
  const key = shapeKey(parts);
  const hits = recipes.filter(
    (recipe) => !recipe.locked && shapeKey(Ra(recipe, 1)) === key,
  );
  if (hits.length === 1) return hits[0];
}
function singleCraft(recipe) {
  return !!(recipe?.rig || recipe?.fitting || recipe?.lesson);
}
function craftSets(parts, recipe) {
  const pattern = orderedSlots(Ra(recipe, 1));
  return Math.min(
    singleCraft(recipe) ? 1 : Infinity,
    ...orderedSlots(parts).map((part, n) =>
      Math.floor(part.placed / pattern[n].need),
    ),
  );
}
function copyStock(stock) {
  const copy = new $q(() => stock.rows, stock.cols, stock.slots);
  copy.restore(stock.items);
  return copy;
}
// Surplus must fit in the real inventory even while shown in the pattern.
// Prefer the borrowed position. A player may have moved another stack there.
function returnStock(grid, original, count) {
  const { id, x, y } = original;
  const stack = grid.items.find((p) => p.x === x && p.y === y && p.id === id);
  if (stack && stack.count + count <= $(id).stack) stack.count += count;
  else if (grid.open(x, y, hV(original).w, hV(original).h))
    grid.restore([...grid.items, { ...original, count }]);
  else return grid.add(id, count);
  return count;
}
function planCraft(pack, parts, recipe, sets) {
  const grids = new Map([[pack, copyStock(pack)]]);
  const leftovers = [];
  const pattern = orderedSlots(Ra(recipe, sets));
  for (const [index, part] of orderedSlots(parts).entries()) {
    let spend = pattern[index].need;
    for (const { grid, original, count } of part.loans) {
      const used = Math.min(spend, count);
      spend -= used;
      const extra = count - used;
      if (!extra) continue;
      if (!grids.has(grid)) grids.set(grid, copyStock(grid));
      if (returnStock(grids.get(grid), original, extra) !== extra)
        return {
          error: "Make room for unused ingredients or reset the pattern.",
        };
      if (!singleCraft(recipe)) {
        const wall = pack.walls?.find((w) => w.grid === grid);
        leftovers.push({
          x: part.x,
          y: part.y,
          turned: part.turned,
          original,
          count: extra,
          wall: wall && { x: wall.x, y: wall.y },
        });
      }
    }
  }
  const highlights = [];
  if (!recipe.rig && !recipe.fitting) {
    const id = recipe.kit ? XV[recipe.kit] : recipe.result;
    const total = sets * recipe.output;
    const remaining = grids.get(pack);
    const preview = copyStock(remaining);
    if (preview.add(id, total) !== total) {
      const item = $(id);
      return {
        error:
          "No room for " +
          total +
          " × " +
          item.name +
          " · Free " +
          item.w +
          " × " +
          item.h +
          " space or merge stacks.",
      };
    }
    const outputs = new Set([id]);
    for (const [returned, count] of craftReturns(recipe, sets)) {
      if (preview.add(returned, count) !== count)
        return {
          error: "Make room for the empty bucket. No ingredients spent.",
        };
      outputs.add(returned);
    }
    preview.items.forEach((p, n) => {
      if (outputs.has(p.id) && p.count > (remaining.items[n]?.count ?? 0))
        highlights.push({ x: p.x, y: p.y });
    });
  }
  return { grids, leftovers, highlights };
}
// Use the same transaction for field, bench and connected stock. A failed
// warehouse revision check must leave the working reservations untouched.
function commitCraft(shift, pack, recipe, sets, plan) {
  const previous = new Map();
  for (const [grid, copy] of plan.grids) {
    previous.set(grid, grid.items);
    grid.restore(copy.items);
  }
  const ok = recipe.rig
    ? shift.craftUpgrade(recipe.rig, pack)
    : recipe.fitting
      ? shift.fit(recipe.fitting, pack)
      : recipe.kit
        ? gw(shift, recipe.kit, sets, pack)
        : shift.craft(recipe.key, sets, pack);
  if (!ok) for (const [grid, items] of previous) grid.restore(items);
  return ok;
}
// Re-borrow surplus from the just-committed snapshot. Closing the dialog
// simply discards these working copies, including any unspent warehouse stock.
function reserveSurplus(pack, parts, leftovers) {
  for (const { x, y, turned, original, count, wall } of leftovers) {
    const grid = wall
      ? pack.walls.find((w) => w.x === wall.x && w.y === wall.y)?.grid
      : pack;
    if (!grid) continue;
    const { id } = original;
    let piece = parts.find((p) => p.x === x && p.y === y);
    let remaining = count;
    const atOrigin = (p) => p.x === original.x && p.y === original.y;
    const candidates = grid.items
      .filter((p) => p.id === id)
      .sort((a, b) => atOrigin(b) - atOrigin(a));
    for (const source of candidates) {
      const amount = Math.min(remaining, source.count);
      const loan = { grid, original: { ...source }, count: amount };
      if (!grid.consume(grid.items.indexOf(source), amount)) break;
      if (!piece) {
        piece = { id, x, y, turned, placed: 0, need: 1, loans: [] };
        parts.push(piece);
      }
      piece.placed += amount;
      piece.loans.push(loan);
      remaining -= amount;
      if (!remaining) break;
    }
  }
}

// Tally stock for one set, including items borrowed by the current pattern.
// Pinning only changes the book. Never rebuild or reset the reservation grid.
function benchPatternTools(game, panel, stock, onChange) {
  const pin = document.createElement("button");
  pin.type = "button";
  pin.className = "patternPin";
  const list = document.createElement("div");
  list.className = "patternStock";
  list.title = "In stock / needed for one set";
  let current;
  function refreshPin() {
    const pinned = game.pinnedPatterns?.includes(patternId(current)) ?? false;
    pin.ariaPressed = String(pinned);
    pin.textContent = pinned ? "Unpin" : "Pin";
    pin.ariaLabel = pin.textContent + " " + current.name;
    pin.title = pinned ? "Return to its section" : "Keep at the top of the pattern book";
  }
  pin.onclick = () => {
    pinPattern(game, current, pin.ariaPressed !== "true");
    refreshPin();
    onChange();
  };
  return function show(recipe) {
    if (!pin.parentNode) {
      const row = panel.querySelector("h3");
      row.querySelector("button").before(pin);
      row.after(list);
    }
    pin.hidden = list.hidden = !recipe;
    if (recipe === current) return;
    current = recipe;
    list.replaceChildren();
    if (!recipe) return;
    refreshPin();
    for (const [id, need] of recipe.parts) {
      const count = tq(game, id, stock);
      const item = document.createElement("span");
      item.classList.toggle("short", count < need);
      item.append(aq(id), $(id).name + " " + count + "/" + need);
      list.append(item);
    }
  };
}
