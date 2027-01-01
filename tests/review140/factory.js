// Start empty. Supply exactly one recipe, including one piece of fuel.
function line() {
  const works = new lB();
  works.installStarterLine();
  return works;
}
for (const lined of [false, true]) {
  for (const ore of [HA, CA, IRON, SILVER, yq]) {
    const count = [HA, yq].includes(ore) ? 1 : 2;
    const product = qM(ore).product;
    for (const fuel of [oA, RA, COAL, CHARCOAL]) {
      const works = line();
      works.lined = lined;
      assert.equal(works.load(102, ore, count, undefined, qg(ore)), count);
      assert.equal(works.load(64, fuel, 1, undefined, qg(fuel)), 1);
      let ticks = 0;
      while (!works.ready(product) && ticks < 3000) {
        works.tick();
        ticks++;
      }
      assert.equal(ticks, lined ? 1800 : 2040);
      assert.equal(works.ready(product), 1);
      assert.equal(works.stored(ore) + works.fuel, 0);
    }
  }
}
console.log("40 starter runs. First product at 17 s unlined and 15 s lined.");

let works = line();
works.load(102, HA, 1);
works.load(64, COAL, 1);
for (let i = 0; i < 1100; i++) works.tick();
RE(works.outputs[0].slots, PA, 6);
for (let i = 0; i < 3000; i++) works.tick();
assert(works.full && !works.ready(wE));
works = lB.restore(JSON.parse(JSON.stringify(works)));
works.unload(130, 0, 3);
for (let i = 0; i < 4000; i++) works.tick();
assert.deepEqual([works.ready(PA), works.ready(wE), works.fuel, works.stored(HA)], [3, 1, 0, 0]);

const branch = line();
for (const [id, piece] of [[146, "conveyor"], [166, "conveyor"], [167, "press"],
                            [169, "conveyor"], [170, "output"]])
  assert(branch.edit(piece, id));
branch.load(102, CA, 8);
branch.load(64, COAL, 4);
const order = [];
for (let i = 0; i < 7500; i++) {
  branch.tick();
  for (const press of branch.presses) if (press.transport === 1) order.push(press.at);
}
assert.deepEqual(order, [127, 167, 127, 167]);
assert.equal(branch.ready(PA), 4);
console.log("Blocked Gold paid once after reload. The two presses took turns.");
