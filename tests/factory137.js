// Exercise the live forecast and the actual belts on independent workshop floors.
window.testFactory137 = function () {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  function line() {
    const works = new lB();
    works.installStarterLine();
    return works;
  }
  function run(works, ticks) {
    for (let i = 0; i < ticks; i++) works.tick();
  }
  for (const [material, amount, fuel, product, yieldCount] of [
    [CA, 7, COAL, PA, 3],
    [HA, 1, RA, wE, 1],
    [IRON, 5, CHARCOAL, IRON_INGOT, 2],
    [SILVER, 4, oA, CONTACTS, 2],
    [yq, 2, COAL, Gg, 2],
    [JV, 3, RA, NV, 3],
    [mq, 3, CHARCOAL, Rq, 3],
    [AV, 2, oA, Fq, 2],
  ]) {
    const works = line();
    works.load(102, material, amount);
    works.load(64, fuel, yieldCount);
    const before = JSON.stringify(works), plan = works.fuelForecast();
    check(plan.products.get(product) === yieldCount && plan.batches === yieldCount &&
      plan.covered === yieldCount && !plan.binders, "Batch count " + material);
    check(JSON.stringify(works) === before, "Forecast changed production");
    run(works, 1);
    const active = works.fuelForecast();
    check(active.batches === yieldCount && active.paid === 1 &&
      active.covered === yieldCount - 1, "Double-charged input");
    run(works, 6000);
    check(works.ready(product) === yieldCount && !works.fuel && !works.fuelForecast(),
      "Wrong completed total " + material);
  }

  // The press keeps the paid-for Gold while both Output stacks are full.
  const full = line();
  full.load(102, HA, 1);
  full.load(64, CHARCOAL, 1);
  RE(full.outputs[0].slots, PA, 6);
  run(full, 3500);
  check(full.full && full.fuelForecast().paid === 1 && !full.ready(wE), "Full Output");
  const resumed = lB.restore(JSON.parse(JSON.stringify(full)));
  resumed.unload(130, 0, 3);
  run(resumed, 500);
  check(resumed.ready(wE) === 1 && !resumed.fuelForecast(), "Stalled Gold lost");

  const mixed = line();
  mixed.load(102, CA, 1, 0);
  mixed.load(102, HA, 1, 1);
  mixed.load(102, CA, 1, 3);
  mixed.load(64, COAL, 2);
  const split = mixed.fuelForecast();
  check(split.products.get(PA) === 1 && split.products.get(wE) === 1, "Split input");
  run(mixed, 4500);
  check(mixed.ready(PA) === 1 && mixed.ready(wE) === 1, "Mixed recipe totals");

  const seals = line();
  seals.load(102, rq, 3);
  seals.load(64, oA, 4);
  seals.edit("input", 4);
  seals.load(4, COAL, 4);
  const order = seals.fuelForecast();
  check(order.binders === 3 && order.covered === 2, "Counted spare or binder twice");
  run(seals, 4800);
  check(seals.ready(Sq) === 2 && seals.stored(COAL) === 4, "Unconnected fuel");
  seals.load(64, COAL, 1);
  check(!seals.fuelForecast().covered, "Missing binder");
  seals.load(64, oA, 1);
  run(seals, 3000);
  check(seals.ready(Sq) === 3 && !seals.stored(oA), "Seal costs");

  // A crusher on the material belt turns Stone into Gravel, then the
  // furnace consumes one fuel per Paver. The crusher itself uses none.
  const rock = new lB();
  rock.built = true;
  for (const [at, kind] of yg) if (at !== 102) rock.edit(kind, at + 4);
  rock.edit("input", 103);
  rock.edit("conveyor", 104);
  rock.edit("crusher", 105);
  rock.load(103, zV, 2);
  rock.load(68, COAL, 2);
  run(rock, 1);
  check(rock.fuelForecast().products.get(Fq) === 2 && rock.fuel === 2, "Crusher fuel");
  run(rock, 5500);
  check(rock.ready(Fq) === 2 && !rock.fuel, "Missing Pavers");

  // Follow each pinned blueprint from the pack through the entire line,
  // then install it at a bench using only the parts that came out.
  for (const [key, inputs, biomass] of [
    ["heat", [[yq, 2], [rq, 1]], 4],
    ["arc", [[Lq, 2], [qE, 1]], 3],
  ]) {
    const shift = NA.partsStart(true), floor = shift.works;
    const pattern = Ja(shift).gear.find(recipe => recipe.rig === key);
    pinPattern(shift, pattern, true);
    const feed = (item, count, bin) => {
      const stack = shift.collected.items.findIndex(p => p.id === item);
      check(shift.loadFeeder(stack, bin, false, undefined, qg(item), count) === count,
        "Failed to load " + item);
    };
    feed(oA, biomass, 64);
    // Fluorite occupies all four cells, so the harness needs a second load.
    const loads = key === "arc" ? inputs.map(pair => [pair]) : [inputs];
    let cost = 0;
    for (const load of loads) {
      for (const [id, count] of load) feed(id, count, 102);
      const order = floor.fuelForecast();
      cost += order.batches + order.binders;
      check(order.covered === order.batches &&
        load.every(([id, n]) => order.products.get(qM(id).product) === n), "Wrong order " + key);
      run(floor, 6000);
    }
    check(cost === biomass, "Cost of the complete recipe " + key);
    check(!floor.fuel && !floor.fuelForecast() && floor.partsMade === 3, "Unfinished " + key);
    for (const [id, n] of pattern.parts) {
      const slot = floor.outputs[0].slots.findIndex(stack => stack?.id === id);
      check(floor.ready(id) === n && shift.takeStack(130, slot) === n, "Missing " + id);
    }
    shift.benches.push({ x: Math.floor(shift.x / Y) - 1, y: t });
    check(shift.pinnedPatterns.includes(patternId(pattern)) && shift.craftUpgrade(key) &&
      shift.protection[key] && pattern.parts.every(([id]) => !shift.amount(id)),
      "Installation failed " + key);
  }

  const game = NA.partsStart(), works = game.works;
  const panel = document.createElement("section"), meter = document.querySelector("#meter");
  const original = [...meter.childNodes], noop = () => {};
  try {
    meter.innerHTML = "<span></span><progress></progress><b></b>";
    panel.style.cssText = "position:absolute;visibility:hidden;width:310px";
    document.body.prepend(panel);
    works.load(102, CA, 7);
    works.load(64, COAL, 2);
    const view = ea(game, panel, noop, noop, noop), find = (selector) => panel.querySelector(selector);
    check(find("#partsList").textContent.includes("Full recipe · 3 fuel + 1 biomass binder"),
      "Heat baffle recipe omitted the binder");
    check(find("#batchYield").textContent.includes("3 × Copper ingot") &&
      find("#fuelCost").textContent.includes("3 fuel · Add 1 fuel"), "Missing fuel warning");
    run(works, 4500);
    view.update();
    check(find("#counts").textContent === "2 in storage" &&
      find(".output").getBoundingClientRect().bottom <= find("#stage").getBoundingClientRect().top,
      "Finished goods below status");
    works.load(64, HA, 1);
    view.update();
    check(find("#fuelForecast").hidden && !find("#beltHelp").hidden &&
      find('.output [data-item="Copper ingot"]'), "Lost goods during belt jam");
  } finally {
    meter.replaceChildren(...original);
    panel.remove();
  }
  return true;
};
