const uQ = 45;
const beaInstructions = ["unpack", "rungs", "packBench", "beds", "planted"];
const treeFallTicks = Math.round(0.75 / YA);
function wI(E) {
  const A = new Cg(E);
  for (let V = DA + 7; V <= DA + 15; V++)
    E[t + 9][V] || (A.cells[(t + 9) * A.width + V] = 8);
  return A;
}
const tE = 10,
  BB = 45,
  hM = DA + 11,
  Pq = {
    bucket: { name: "Water bucket", desc: "3 scrap · Reusable", output: 1 },
    split: { name: "Split wood", desc: "1 wood → 3 planks", output: 3 },
    ...OM,
    ladder: {
      name: "Wooden ladder",
      desc: "6 planks → 6 ladder kits",
      cost: 6,
      output: 6,
    },
  },
  hg = [
    [
      "Brass luggage tag",
      "LIVE-A · Pioneer survey, berth 17. Someone scratched a little house into the back.",
    ],
    [
      "Crushed mess tin",
      "The same house, etched beside seventeen tally marks. A folded note inside says “We lit the flares at noon. No lift.”",
    ],
    [
      "Dispatch carbon copy",
      "LIVE-B · Retrieval manifest. Seventeen seats requested. Seventeen crates of azurite dispatched. No passengers.",
    ],
  ];
class NA extends ti {
  constructor(A = Math.floor(Math.random() * 4294967296), V = !1) {
    super(A, V), this.collected.add(mA, lQ);
  }
  collected = new $q(() => eI(this.levels.pack));
  forest;
  get trees() {
    return (this.forest ??= [...Dw(this.groveSeed), ow(this.groveSeed)]);
  }
  stumps = new Map();
  chopping;
  fallingTree;
  hasRoots(A) {
    return this.inMine ||
      (A.starter &&
        (!this.wreck ||
          !this.solo ||
          (this.beaFlight && this.beaFlight <= rg))) ||
      (this.hasBluff && uM[A.column - gM])
      ? !1
      : iI(A, this.tiles);
  }
  get nearbyTree() {
    if (
      !(this.inMine || this.crash || !this.grounded) &&
      !(this.scene || (!this.solo && this.stage !== "done"))
    )
      return this.trees.find(
        (A) =>
          this.y === A.row * Y &&
          Math.abs(this.x / Y - A.column - 0.5) <= (A.starter ? 2.55 : 1.75) &&
          !this.stumps.has(A.column) &&
          this.hasRoots(A),
      );
  }
  startChop() {
    const A = this.nearbyTree;
    return !A || this.chopping
      ? !1
      : ((this.chopping = { tree: A, elapsed: 0 }),
        (this.vx = 0),
        (this.facing = this.x < (A.column + 0.5) * Y ? 1 : -1),
        (this.dig = null),
        !0);
  }
  fell(tree, byAxe) {
    const column = tree.column;
    const direction = this.x < (column + 0.5) * Y ? 1 : -1;
    this.stumps.set(column, Ig);
    this.chopping = undefined;
    // Undermining the roots still dislodges the wood immediately. The axe
    // commits the cut now, but the timber only arrives when the tree lands.
    if (!byAxe) return this.releaseTimber(tree, direction, false);
    this.fallingTree = { column, direction, ticks: 0 };
  }
  advanceTreeFall() {
    const fall = this.fallingTree;
    if (!fall || this.inMine || ++fall.ticks < treeFallTicks) return;
    const tree = this.trees.find((item) => item.column === fall.column);
    this.fallingTree = undefined;
    this.lifetime.trees++;
    this.releaseTimber(tree, fall.direction, true);
  }
  releaseTimber(tree, direction, byAxe) {
    const { column, row } = tree;
    const wood = ko(tree);
    const packed = byAxe ? this.collected.add(RA, wood) : 0;
    if (packed)
      this.events.push({
        type: "reward",
        loot: new Map([[RA, packed]]),
        x: this.x,
        y: this.y - Y,
      });
    for (let i = packed; i < wood; i++)
      this.drops.push({ id: RA, x: column, y: row - 1, count: 1 });
    if (byAxe) this.spilled += wood - packed;
    this.events.push({
      type: "timber",
      x: (column + 0.5) * Y,
      y: row * Y,
      force: direction,
      landed: byAxe,
    });
  }
  cutFinished(A, V) {
    if (
      (super.cutFinished(A, V),
      this.network?.loosen(this, A, V - (this.dig?.dir ? 2 : 1)),
      this.drillLost &&
        A === gA.drill &&
        V === gA.deck &&
        (this.drillLost = !1),
      this.checkFurnitureSupport(A, V),
      this.dig?.dir && this.checkFurnitureSupport(A, V - 1),
      this.inMine || this.stage !== "done" || V !== rA(A, this.groveSeed))
    )
      return;
    const q = this.trees.find(
      (g) =>
        g.row === V &&
        Math.abs(g.column - A) <= 1 &&
        !g.starter &&
        !(this.hasBluff && uM[g.column - gM]),
    );
    q &&
      !this.stumps.has(q.column) &&
      [-1, 0, 1].every(
        (g) => q.column + g === A || this.tile(q.column + g, V) === mA,
      ) &&
      this.fell(q, !1);
  }
  swingAxe() {
    const A = this.chopping;
    if (!A) return;
    const { tree: V, elapsed: q } = A;
    if (this.nearbyTree !== V) {
      this.chopping = void 0;
      return;
    }
    const g = Math.abs(this.x - (V.column + 0.5) * Y);
    if (g < Y) {
      const B = this.x - this.facing * Math.min(1, Y - g);
      !this.solid(B, this.y) && this.solid(B, this.y + 0.01) && (this.x = B);
    }
    A.elapsed += YA;
    const M = (B) => Math.floor(B / bB + 0.23);
    M(q) !== M(A.elapsed) &&
      (this.event(
        "chop",
        this.facing,
        (V.column + 0.5) * Y - this.facing * 6,
        V.row * Y - 10,
      ),
      M(A.elapsed) === 3 && this.fell(V, !0));
  }
  copperDrill = !1;
  steelDrill = false;
  wolframDrill = false;
  deliverTipPlan() {
    if (
      !this.steelDrill ||
      this.wolframDrill ||
      this.hasPlan("tip") ||
      this.stage !== "done" ||
      this.inMine ||
      !this.grounded ||
      this.depth !== 0 ||
      (!this.site && (this.x < iA * Y || this.x > (DA + 1) * Y))
    )
      return false;
    if (
      !this.amount(Gg) &&
      !this.works.ready(Gg) &&
      !this.construction.warehouse.stock.items.some((p) => p.id === Gg)
    )
      return false;
    this.blueprints.add("tip");
    return true;
  }
  deliverSteelPlan() {
    if (
      !this.copperDrill ||
      this.steelDrill ||
      this.blueprints.has("steel") ||
      this.stage !== "done" ||
      this.inMine ||
      !this.grounded ||
      this.depth !== 0 ||
      (!this.site && (this.x < iA * Y || this.x > (DA + 1) * Y)) ||
      !(this.amount(IRON) || this.amount(IRON_INGOT))
    )
      return false;
    this.blueprints.add("steel");
    return true;
  }
  needsCopper = !1;
  wetTime = 0;
  get bucket() {
    return this.amount(RV) ? "full" : this.amount(mV) ? "empty" : "none";
  }
  set bucket(A) {
    if (this.bucket === A) return;
    const V = this.bucket === "full" ? RV : mV,
      q = A === "full" ? RV : mV,
      g = this.collected.items.find((M) => M.id === V);
    if (g && A !== "none") {
      this.turnBucket(V, q);
      return;
    }
    g && this.collected.set(V, this.amount(V) - 1),
      A !== "none" && this.collected.set(q, this.amount(q) + 1);
  }
  turnBucket(A, V) {
    const q = this.collected.items.find((g) => g.id === A);
    if (!q) throw Error("Missing bucket");
    this.collected.restore(
      this.collected.items.map((g) => (g === q ? { ...g, id: V } : g)),
    );
  }
  growing = -1;
  tomatoes = 0;
  rigSalvaged = !1;
  benchAccess;
  benches = [];
  beds = new Set();
  get carryingBench() {
    return (
      this.amount(lV) > 0 &&
      ["bench", "beds", "ladder", "report", "done"].includes(this.stage)
    );
  }
  get bench() {
    if (this.inMine) return;
    let A,
      V = 1 / 0,
      q = !1;
    for (const g of this.benches) {
      const M = this.canUseBench(g);
      if (q && !M) continue;
      const B = (g.x + 1 - this.x / Y) ** 2 + (g.y - this.y / Y) ** 2;
      (M !== q || B < V) && ((q = M), (V = B), (A = g));
    }
    return A;
  }
  canUseBench(A) {
    if (this.inMine || !this.grounded || this.y !== A.y * Y) return !1;
    const V =
      this.stage !== "done" || this.onLadder(Math.floor(this.x / Y), A.y)
        ? 2.1
        : 1.4;
    return Math.abs(this.x / Y - A.x - 1) <= V;
  }
  get atBench() {
    return this.benches.some((A) => this.canUseBench(A));
  }
  benchAt(A, V) {
    if (!this.inMine)
      return this.benches.find(
        (q) => A >= q.x && A <= q.x + 1 && V >= q.y - 2 && V < q.y,
      );
  }
  benchTarget(A) {
    if (A) {
      const M =
          A.y + (this.tile(A.x, A.y) ? 0 : this.tile(A.x, A.y + 1) ? 1 : 2),
        B = { x: A.x, y: M };
      return this.benchError(B) && !this.benchError({ x: A.x - 1, y: M })
        ? { x: A.x - 1, y: M }
        : B;
    }
    const V = Math.floor(this.x / Y),
      q = Math.round(this.y / Y),
      g =
        this.stage === "bench"
          ? [1, -2, 0, -1, 2, -3, 3, -4]
          : [0, -1, 1, -2, 2, -3, 3, -4];
    for (const M of g) {
      const B = { x: V + M, y: q };
      if (!this.benchError(B)) return B;
    }
    return { x: V, y: q };
  }
  benchError({ x: A, y: V }) {
    if (
      this.inMine ||
      !this.carryingBench ||
      (this.stage !== "done" && this.stage !== "bench")
    )
      return "No folded bench available.";
    if (Math.hypot(A + 1 - this.x / Y, V - this.y / Y) > 5)
      return "Move within 5 blocks.";
    if (
      !Number.isInteger(A) ||
      !Number.isInteger(V) ||
      A < 0 ||
      A + 1 >= this.cols ||
      V < 2 ||
      V >= this.rows
    )
      return "Choose a spot inside the world.";
    for (const q of [A, A + 1]) {
      if (!this.tile(q, V)) return "The bench needs 2 level blocks.";
      for (const g of [V - 1, V - 2]) {
        if (this.benchAt(q, g)) return "A bench is already here.";
        const M = this.clearanceError(q, g);
        if (M) return M;
        if (
          this.construction.at(q, g) ||
          animalAt(this, q, g) ||
          this.network?.occupied(q, g) ||
          this.tile(q, g) ||
          this.onLadder(q, g) ||
          this.water?.at(q, g) ||
          this.bedAt(q, g)
        )
          return "Clear 2 blocks above the ground.";
      }
      if (
        V === rA(q, this.groveSeed) &&
        (Object.values(AA).some((g) => Math.abs(g.x / Y - q - 0.5) < 3) ||
          Math.abs(this.beaX / Y - q - 0.5) < 1 ||
          this.trees.some(
            (g) => g.column === q && this.hasRoots(g) && !this.stumps.has(q),
          ))
      )
        return "Keep entrances and trees clear.";
    }
    return "";
  }
  placeBench(A = this.benchTarget()) {
    return this.tool !== "bench" || this.benchError(A)
      ? !1
      : (this.collected.set(lV, this.amount(lV) - 1),
        this.benches.push({ ...A }),
        this.stage === "bench" && (this.stage = "saw"),
        (this.tool = this.stage === "done" ? "hand" : "dirt"),
        !0);
  }
  checkFurnitureSupport(A, V) {
    const bed = this.growBedAt(A, V - 1);
    if (bed && bed.y === V && !this.tile(A, V)) this.packGrowBed(bed);
    const q = this.benchAt(A, V - 1);
    q &&
      q.y === V &&
      (this.benches.splice(this.benches.indexOf(q), 1),
      this.collect(lV, A, V - 1));
  }
  // Grow beds belong to the persistent terrain, like folding benches.
  growBeds = [];
  growBedAt(x, y) {
    if (!this.inMine)
      return this.growBeds.find(
        (b) => x >= b.x && x <= b.x + 1 && y >= b.y - 3 && y < b.y,
      );
  }
  growBedTarget(cell) {
    const x = cell?.x ?? Math.floor(this.x / Y);
    const y = cell
      ? cell.y + (this.tile(x, cell.y) ? 0 : 1)
      : Math.round(this.y / Y);
    const target = { x, y };
    const left = { x: x - 1, y };
    return this.growBedError(target) && !this.growBedError(left)
      ? left
      : target;
  }
  growBedError({ x, y }) {
    if (this.stage !== "done" || this.inMine || !this.amount(fq))
      return "No seeded grow bed available.";
    if (
      !Number.isInteger(x) ||
      !Number.isInteger(y) ||
      x < 1 ||
      x + 1 >= this.cols - 1 ||
      y < 3 ||
      y >= this.rows
    )
      return "Choose a spot inside the world.";
    if (Math.hypot(x + 1 - this.x / Y, y - this.y / Y) > 5)
      return "Move within 5 blocks.";
    for (const col of [x, x + 1]) {
      if (!this.tile(col, y)) return "The bed needs 2 level blocks.";
      if (
        y === rA(col, this.groveSeed) &&
        (Object.values(AA).some(
          (site) => Math.abs(site.x / Y - col - 0.5) < 3,
        ) ||
          Math.abs(this.beaX / Y - col - 0.5) < 1 ||
          this.trees.some(
            (tree) =>
              tree.column === col &&
              this.hasRoots(tree) &&
              !this.stumps.has(col),
          ))
      )
        return "Keep entrances and trees clear.";
      for (let row = y - 3; row < y; row++) {
        const error = this.clearanceError(col, row);
        if (error) return error;
        if (
          this.tile(col, row) ||
          this.water?.at(col, row) ||
          this.onLadder(col, row) ||
          this.benchAt(col, row) ||
          this.bedAt(col, row) ||
          this.construction.at(col, row) ||
          animalAt(this, col, row) ||
          this.network?.occupied(col, row)
        )
          return "Clear 3 blocks above both supports.";
      }
    }
    return "";
  }
  plantGrowBed(cell) {
    const target = this.growBedTarget(cell);
    const error = this.growBedError(target);
    if (error) return error;
    this.collected.set(fq, this.amount(fq) - 1);
    this.growBeds.push({ ...target, growing: -1 });
    this.tool = "hand";
    return "";
  }
  packGrowBed(bed) {
    const index = this.growBeds.indexOf(bed);
    if (index < 0) return;
    this.growBeds.splice(index, 1);
    this.collect(fq, bed.x, bed.y - 1);
    if (bed.growing === 0) this.collect(Aq, bed.x, bed.y - 1);
  }
  restoreGrowBeds(beds = []) {
    const tiles = this.surface?.tiles ?? this.tiles;
    if (
      !Array.isArray(beds) ||
      beds.length > (tiles.length * tiles[0].length) / 6 ||
      (beds.length && this.stage !== "done")
    )
      throw Error("Invalid grow beds");
    const occupied = new Set();
    for (const entry of beds) {
      const { x, y, growing } = entry ?? {};
      if (
        !Number.isInteger(x) ||
        !Number.isInteger(y) ||
        x < 1 ||
        x + 1 >= tiles[0].length - 1 ||
        y < 3 ||
        y >= tiles.length ||
        !(
          growing === -1 ||
          (Number.isFinite(growing) && growing >= 0 && growing <= BB)
        )
      )
        throw Error("Invalid grow bed");
      for (const col of [x, x + 1]) {
        if (!tiles[y][col]) throw Error("Unsupported grow bed");
        for (let row = y - 3; row < y; row++) {
          const index = row * tiles[0].length + col;
          if (
            occupied.has(index) ||
            tiles[row][col] ||
            (!this.inMine &&
              (this.onLadder(col, row) ||
                animalAt(this, col, row) ||
                this.network?.occupied(col, row) ||
                this.construction.at(col, row) ||
                this.network?.facilities.locker(col, row))) ||
            (row >= ZA - 3 &&
              row < ZA &&
              (this.beds.has(col) || this.beds.has(col - 1))) ||
            this.benches.some(
              (b) =>
                col >= b.x && col <= b.x + 1 && row >= b.y - 2 && row < b.y,
            )
          )
            throw Error("Overlapping grow bed");
          occupied.add(index);
        }
      }
      this.growBeds.push({ x, y, growing });
    }
  }
  bedAt(A, V) {
    if (this.growBedAt(A, V)) return true;
    return (
      !this.inMine &&
      V >= ZA - 3 &&
      V < ZA &&
      (this.beds.has(A) || this.beds.has(A - 1))
    );
  }
  bedTarget(A) {
    const V = uV.filter((q) => !this.beds.has(q));
    return A
      ? V.find((q) => A.x >= q && A.x < q + 2 && A.y >= ZA - 3 && A.y < ZA)
      : V.sort(
          (q, g) => Math.abs(q + 1 - this.x / Y) - Math.abs(g + 1 - this.x / Y),
        )[0];
  }
  bedError(A) {
    return this.amount(fq)
      ? this.stage !== "beds" ||
        A === void 0 ||
        !uV.includes(A) ||
        this.beds.has(A)
        ? "Choose an empty bed outline."
        : Math.hypot(
              Math.max(0, Math.abs(this.x / Y - A - 1) - 0.5),
              this.y / Y - ZA,
            ) > 5
          ? "Move closer to the bed."
          : ""
      : "Pick up the grow beds first.";
  }
  placeBed(A) {
    const V = this.bedTarget(A),
      q = this.bedError(V);
    return q || V === void 0
      ? q
      : (this.collected.set(fq, this.amount(fq) - 1),
        this.beds.add(V),
        this.beds.size === uV.length &&
          (this.collected.delete(dq),
          (this.stage = "ladder"),
          (this.tool = "ladder")),
        "");
  }
  get atBeds() {
    return (
      this.beds.size === uV.length &&
      !this.inMine &&
      this.onPlot &&
      this.grounded &&
      this.y >= t * Y &&
      this.y <= ZA * Y
    );
  }
  get atSalvage() {
    return (
      !this.inMine &&
      this.grounded &&
      Math.abs(this.x / Y - hM - 0.5) < 1.9 &&
      Math.abs(this.y / Y - t - 10) <= 2
    );
  }
  withinReach(x, y) {
    return (
      Number.isInteger(x) &&
      Number.isInteger(y) &&
      Math.hypot(x + 0.5 - this.x / Y, y + 0.5 - (this.y - uq / 2) / Y) <= 5
    );
  }
  // The original plot shares one crop. Independent beds each hold one fruit.
  harvestPlan({ x, y }) {
    if (this.stage !== "done" || !this.bedAt(x, y)) return;
    const bed = this.growBedAt(x, y);
    const growing = bed?.growing ?? this.growing;
    const count = bed ? Number(growing === 0) : this.tomatoes;
    if (!count)
      return {
        error:
          growing > 0
            ? "Growing · " + Math.ceil(growing) + " s"
            : "Dry bed · Left-click with a full bucket",
      };
    if (this.tool !== "hand")
      return { error: "Select Hand and left-click to harvest." };
    if (!this.withinReach(x, y)) return { error: "Move within 5 blocks." };
    if (!this.collected.canAdd(Aq))
      return { error: "Free some pack space to pick tomatoes." };
    return { bed, count };
  }
  harvest(cell) {
    const plan = this.harvestPlan(cell);
    if (!plan || plan.error) return plan;
    const count = this.collected.add(Aq, plan.count);
    if (plan.bed) plan.bed.growing = -1;
    else {
      this.tomatoes -= count;
      if (!this.tomatoes) this.growing = -1;
    }
    return {
      count,
      message:
        "+" + count + " tomato" + (count === 1 ? "" : "es") + " · Sell to Mos",
    };
  }
  bucketPlan({ x, y }) {
    if (
      this.stage !== "done" ||
      this.tool !== "bucket" ||
      this.bucket === "none"
    )
      return { error: "Equip the bucket first." };
    if (!this.withinReach(x, y)) return { error: "Move within 5 blocks." };
    const bed = this.growBedAt(x, y);
    if (bed) {
      if (bed.growing === 0)
        return { error: "Select Hand and left-click to harvest." };
      if (bed.growing > 0) return { error: "This bed is already watered." };
      if (!this.amount(RV)) return { error: "Fill the bucket first." };
      return { action: "irrigate", bed };
    }
    if (this.bedAt(x, y)) {
      if (this.beds.size !== uV.length)
        return { error: "Finish installing the beds." };
      if (this.tomatoes)
        return { error: "Select Hand and left-click to harvest." };
      if (this.growing >= 0) return { error: "The beds are already watered." };
      if (!this.amount(RV)) return { error: "Fill the bucket first." };
      return { action: "irrigate" };
    }
    if (
      !this.water ||
      x < 1 ||
      x >= this.cols - 1 ||
      y < 1 ||
      y >= this.rows - 1 ||
      this.tile(x, y)
    )
      return { error: "Choose an open space." };
    if (this.water.at(x, y)) {
      if (!this.amount(mV))
        return { error: "Bucket full · Click open air or a dry bed." };
      const draws = this.water.scoopPlan(x, y);
      return draws
        ? { action: "scoop", draws }
        : { error: "Not enough connected water for a full bucket." };
    }
    if (
      this.benchAt(x, y) ||
      animalAt(this, x, y) ||
      this.network?.occupied(x, y) ||
      this.construction.at(x, y) ||
      this.onLadder(x, y)
    )
      return { error: "Choose an open space." };
    if (!this.amount(RV))
      return { error: "Left-click water to fill the bucket." };
    return { action: "pour", index: y * this.cols + x };
  }
  useBucket(cell) {
    const plan = this.bucketPlan(cell);
    if (plan.error) return plan;
    if (plan.action === "scoop") {
      this.turnBucket(mV, RV);
      for (const [index, amount] of plan.draws)
        this.water.cells[index] -= amount;
      plan.message = "Bucket filled · Click open air or a dry bed.";
    } else {
      this.turnBucket(RV, mV);
      if (plan.action === "irrigate") {
        if (plan.bed) plan.bed.growing = BB;
        else this.growing = BB;
        plan.message = "Watered · Ready in " + BB + " seconds";
      } else {
        this.water.cells[plan.index] = mB;
        plan.message = "Water poured · Empty bucket returned";
      }
    }
    this.event("splash", 0.72);
    return plan;
  }
  get nearbyCart() {
    if (!this.network || this.stage !== "done" || !this.grounded) return;
    const x = Math.floor(this.x / Y),
      y = Math.round(this.y / Y) - 1;
    for (const dx of [0, -1, 1]) {
      const cart = cartAt(this, x + dx, y);
      if (cart && !cart.empty) return cart;
    }
  }
  searchCart(cart) {
    const { shaft, side, col } = cart;
    if (shaft.opened & (1 << side)) return "Empty cart";
    shaft.opened |= 1 << side;
    const loot = side
      ? [
          [COAL, 3],
          [VA, 1],
        ]
      : [
          [dq, 1],
          [VA, 2],
        ];
    let overflow = false;
    for (const [id, count] of loot)
      for (let i = 0; i < count; i++)
        if (!this.collect(id, col, shaft.y - 1)) overflow = true;
    return (
      "+" +
      loot.map(([id, n]) => n + " " + $(id).name.toLowerCase()).join(" · +") +
      (overflow ? " · Overflow beside cart" : "")
    );
  }
  get fieldAction() {
    if (this.nearbyCart) return "Search mine cart";
    if (this.stage !== "done") return "";
    if (this.canStripLocker && this.atLocker)
      return "Dismantle lockers · +2 scrap";
    return this.atBench ? "Crafting bench" : "";
  }
  useField() {
    const cart = this.nearbyCart;
    if (cart) return this.searchCart(cart);
    if (this.stage === "done" && this.canStripLocker && this.atLocker)
      return this.stripLocker() || "+2 scrap · Lockers dismantled";
    return "";
  }
  advanceField(A) {
    for (const bed of this.growBeds)
      if (bed.growing > 0) {
        bed.growing -= A;
        if (bed.growing < 1e-8) bed.growing = 0;
      }
    for (const [V, q] of this.stumps) {
      if (this.fallingTree?.column === V) continue;
      const g = this.trees.find((M) => M.column === V);
      iI(g, this.surface?.tiles ?? this.tiles) &&
        (q - A < 1e-8 ? this.stumps.delete(V) : this.stumps.set(V, q - A));
    }
    this.growing > 0 &&
      ((this.growing = Math.max(0, this.growing - A)),
      this.growing < 1e-8 && ((this.growing = 0), (this.tomatoes = 3)));
  }
  hotbar = SB();
  tool = "dirt";
  declines = 0;
  deepestLayer = 1;
  codexRead = new Set();
  crash = 0;
  arrival = 0;
  get inOrbit() {
    return this.crash === JE;
  }
  heard = new Set();
  story;
  beginStory(A) {
    if (Object.hasOwn(boatStories, A) && boatNearby(this) !== A) return false;
    if (!A || this.scene || this.heard.has(A)) return false;
    // A fast builder can finish the next step before Bea finishes speaking.
    // Keep her recordings in order without taking control away from Bosse.
    if (this.instruction && beaInstructions.includes(A)) {
      const next = this.story.next ??= [];
      if (!next.includes(A)) next.push(A);
      return false;
    }
    this.heard.add(A);
    this.story = { id: A, time: 0 };
    if (!this.instruction) this.events.length = 0;
    return true;
  }
  get instruction() {
    return !!this.story && beaInstructions.includes(this.story.id);
  }
  get scene() {
    return (!!this.story && !this.instruction) || this.crash > 0 || this.arrival > 0;
  }
  get beaFlight() {
    return this.solo ? this.arrival : 0;
  }
  get beaTime() {
    return iM - this.beaFlight;
  }
  get playerName() {
    return !this.solo || (this.beaFlight > 0 && this.beaTime >= fA.meadow)
      ? "Bosse"
      : "Bo";
  }
  get niaFlight() {
    return this.solo ? 0 : this.arrival;
  }
  niaCalled = !1;
  get niaPresent() {
    return !this.solo && this.niaCalled;
  }
  get workshopUnlocked() {
    return (
      this.stage === "done" &&
      (this.works.built || (this.niaPresent && !this.niaFlight))
    );
  }
  callNia() {
    return this.site !== "buyer" ||
      this.scene ||
      this.niaCalled ||
      this.bucket === "none"
      ? !1
      : ((this.niaCalled = !0), (this.arrival = XC), (this.vx = 0), !0);
  }
  setDown() {
    return this.inOrbit ? ((this.crash -= YA), !0) : !1;
  }
  advanceCall() {
    if (this.story) {
      const V = fV[this.story.id].lines
        .slice(1)
        .find((q) => q.start > this.story.time + 0.001);
      if (!V) return this.skipScene();
      this.story.time = V.start;
      return;
    }
    if (this.niaFlight) {
      const V = cE - 0.501;
      this.niaFlight > V + 0.001
        ? this.flightTick(this.niaFlight - V)
        : this.skipScene();
      return;
    }
    if (this.crash && !this.inOrbit) {
      const V = JE - fV.promotion.end - 0.001;
      this.crash > V + 0.001
        ? this.flightTick(this.crash - V)
        : this.skipScene();
      return;
    }
    if (!this.beaFlight) return;
    const A = rQ.find(([V]) => V > this.beaTime + 0.001);
    if (!A) return this.skipScene();
    this.flightTick(A[0] - this.beaTime + 0.001);
  }
  skipScene() {
    if (this.story) {
      this.story = void 0;
      return;
    }
    this.inOrbit || !this.scene || this.flightTick(this.crash || this.arrival);
  }
  flightTick(A) {
    if (((this.events.length = 0), this.inOrbit)) return;
    if (this.crash) {
      this.crash = Math.max(0, this.crash - A);
      const g = xV((Og - this.crash) / (Og - Eg));
      (this.y = (t - 5 + 10 * (g * 0.23 + 0.77 * g * g)) * Y),
        (this.grounded = this.crash <= Eg),
        (this.vy = 0);
      return;
    }
    const V = this.arrival;
    if (((this.arrival = Math.max(0, this.arrival - A)), !this.solo)) return;
    if (V > rg && this.arrival <= rg) {
      const g = this.trees.find((M) => M.starter);
      this.stumps.has(g.column) ||
        this.event("timber", 1, (g.column + 0.5) * Y, g.row * Y);
    }
    const q = Math.max(-A * 78, Math.min(A * 78, (iA + 14) * Y - this.x));
    (this.x += q),
      (this.step += Math.abs(q) * 0.13),
      (this.vx = q / A),
      (this.facing = q < 0 && this.arrival ? -1 : 1),
      (this.beaX = (FM - 1.6 * tA((_I - this.arrival) / 0.94)) * Y),
      this.arrival || ((this.solo = !1), (this.vx = 0), (this.tool = "dirt"));
  }
  hasBluff = !1;
  surfaceRow(A) {
    return rA(A, this.groveSeed) - (this.hasBluff ? (uM[A - gM] ?? 0) : 0);
  }
  drillLost = !1;
  get legacyHatch() {
    return this.solo && this.tile(gA.hatchEnd, gA.deck) === iV;
  }
  get inspectedMast() {
    return this.heard.has("serial") || this.legacyHatch;
  }
  get atDrill() {
    return (
      Math.floor(this.x / Y) === gA.drill &&
      this.grounded &&
      this.y === gA.deck * Y
    );
  }
  prepareImpact() {
    (this.drillLost = !0), (this.hasBluff = !0);
    for (const A of [8, 10, 12, 14, 16])
      this.tiles[gA.deck + 1][iA + A] = this.tiles[gA.deck + 2][iA + A] =
        A === 12 ? oA : VA;
    uM.forEach((A, V) => {
      for (let q = 1; q <= A; q++) this.tiles[t - q][gM + V] = mA;
    });
  }
  sheltered = !1;
  broadcasting = !1;
  get mastX() {
    return (iA + 33.5) * Y;
  }
  get atMast() {
    return (
      Math.abs(this.x - this.mastX) <= 2.4 * Y &&
      this.grounded &&
      this.y === rA(Math.floor(this.mastX / Y)) * Y
    );
  }
  repairMast() {
    return !this.solo || this.broadcasting || !this.beaconReady || !this.atMast
      ? !1
      : (this.collected.set(VA, this.amount(VA) - 2),
        this.collected.set(oA, this.amount(oA) - 2),
        (this.broadcasting = !0),
        !0);
  }
  wreck = !1;
  landerRecycled = !1;
  capsuleRecycled = !1;
  static connected(A) {
    const V = new NA(A, !0);
    return (
      (V.network = new GM(V.groveSeed, V.collected)),
      V.network.carve(V.tiles, V.bankWater),
      V
    );
  }
  static landing(A) {
    const V = NA.connected(A);
    (V.solo = !0),
      (V.wreck = !0),
      (V.tool = "stuga"),
      (V.x = (iA + 4) * Y),
      (V.y = (t - 5) * Y),
      (V.vy = 0),
      (V.grounded = !1),
      (V.crash = JE),
      V.prepareStores(),
      V.prepareImpact(),
      (V.facing = 1);
    for (let q = 0; q < 11; q++) {
      const g = Math.min(5, 11 - q);
      for (let M = 0; M < g; M++) V.tiles[t + M][iA + q] = 0;
    }
    return V;
  }
  static forkStart() {
    const game = NA.connected(6);
    game.skipIntro();
    const { x, y } = game.network.forks[0];
    game.arrive((x + 0.5) * Y, y);
    game.beginOuting();
    game.network.stops.push({ x, y, name: "Copper fork" });
    game.collected.set(mA, 27);
    game.career.metMos = true;
    game.niaCalled = true;
    game.career.metNia = true;
    return game;
  }
  static hatchStart(seed) {
    const A = NA.landing(seed);
    return (
      A.setDown(),
      A.skipScene(),
      A.arrive(AA.quarters.x),
      A.collected.set(RA, 4),
      A.buildHouse(),
      (A.drillLost = !1),
      A.heard.add("serial"),
      A.collected.set(VA, 8),
      A.collected.set(oA, 2),
      A.arrive(A.mastX),
      A.repairMast(),
      A.arrive((TA.hatch + 0.5) * Y),
      A
    );
  }
  static radioStart() {
    const A = NA.hatchStart();
    return (
      A.searchStores(),
      A.collected.add(dq),
      (A.pantry = "seeds"),
      A.arrive(AA.quarters.x),
      A.signal(),
      A
    );
  }
  get selectedFill() {
    return this.stage === "done" && Yg(this.tool) ? this.tool : "dirt";
  }
  get tools() {
    if (this.stage === "bench") return ["hand", "bench"];
    if (this.stage === "fold") return ["remove"];
    if (this.stage === "beds") return ["bed"];
    if (this.solo) return ["stuga"];
    if (this.stage === "done") {
      const V = [
        "hand",
        ...MC.filter(
          (q) => q === "dirt" || this.amount(Wq[q]) > 0 || this.tool === q,
        ),
        "ladder",
        "platform",
      ];
      return (
        !this.inMine && this.carryingBench && V.push("bench"),
        !this.inMine && this.amount(fq) && V.push("bed"),
        this.bucket !== "none" && V.push("bucket"),
        !this.inMine &&
          this.workshopUnlocked &&
          !this.works.built &&
          V.push("workshop"),
        this.network && V.push("checkpoint"),
        this.amount(SENSOR) && V.push("sensor"),
        this.amount(eq) && V.push("sounding"),
        this.amount(Aq) && V.push("tomato"),
        this.amount(Kq) && V.push("drink"),
        V.push("remove"),
        V
      );
    }
    return this.knowsLadders ? ["dirt", "ladder"] : ["dirt"];
  }
  get houseReady() {
    return (
      this.solo &&
      !this.sheltered &&
      this.amount(RA) >= 4 &&
      this.grounded &&
      this.y === t * Y &&
      Math.abs(this.x - AA.quarters.x) <= 4 * Y
    );
  }
  buildHouse() {
    return this.houseReady
      ? (this.collected.set(RA, this.amount(RA) - 4),
        (this.sheltered = !0),
        (this.vx = 0),
        !0)
      : !1;
  }
  get beaconReady() {
    return (
      this.sheltered &&
      this.inspectedMast &&
      !this.drillLost &&
      this.amount(VA) >= 8 &&
      this.amount(oA) >= 2
    );
  }
  get atCabin() {
    return (
      this.grounded &&
      this.y === t * Y &&
      Math.abs(this.x - AA.quarters.x) <= 4 * Y
    );
  }
  lockerScrapped = !1;
  get canStripLocker() {
    return (
      this.wreck &&
      !this.inMine &&
      this.stage === "done" &&
      this.pantry === "seeds" &&
      !this.lockerScrapped
    );
  }
  lockerCell({ x: A, y: V }) {
    return (
      this.canStripLocker &&
      A >= TA.locker - 2 &&
      A <= TA.locker + 1 &&
      V >= TA.lower - 2 &&
      V < TA.lower
    );
  }
  stripLocker() {
    return this.collected.fabricate([], VA, 2)
      ? ((this.lockerScrapped = !0), "")
      : "Make room for 2 scrap.";
  }
  shortRoute = false;
  pantry = "sealed";
  get atShaft() {
    return (
      this.grounded &&
      this.y === t * Y &&
      Math.abs(this.x - (this.shortRoute ? (TA.hatch + 0.5) * Y : AA.lift.x)) <=
        2.5 * Y
    );
  }
  get atLocker() {
    return (
      this.grounded &&
      this.y === TA.lower * Y &&
      Math.abs(this.x / Y - TA.locker - 0.5) < 2
    );
  }
  searchStores() {
    return !this.solo || this.scene || !this.broadcasting
      ? !1
      : this.pantry === "open" && this.atLocker
        ? this.collected.add(dq)
          ? ((this.pantry = "seeds"), !0)
          : !1
        : this.pantry !== "sealed" || !this.atShaft
          ? !1
          : ((this.pantry = "open"),
            (this.tiles[t][TA.hatch] = 0),
            this.ladders.add(t * this.cols + TA.hatch),
            !0);
  }
  prepareStores() {
    this.shortRoute = true;
    const { hatch, lower, locker } = TA;
    for (let y = t + 1; y < lower; y++) {
      this.tiles[y][hatch] = 0;
      this.ladders.add(y * this.cols + hatch);
    }
    for (let x = hatch - 6; x <= locker + 1; x++) {
      this.tiles[lower][x] = mA;
      for (let h = 1; h <= 4; h++) this.tiles[lower - h][x] = 0;
    }
    for (const x of [hatch - 5, hatch - 3])
      this.tiles[lower - 1][x] = this.tiles[lower - 2][x] = VA;
  }
  signal() {
    return this.scene ||
      !this.solo ||
      !this.broadcasting ||
      this.pantry !== "seeds" ||
      !this.atCabin
      ? !1
      : ((this.arrival = iM), (this.beaX = FM * Y), (this.vx = 0), !0);
  }
  buildWorkshop() {
    return this.workshopUnlocked
      ? this.site !== "foundry"
        ? "Use the building plot east of the lift."
        : this.works.built
          ? "Verksta already built."
          : this.planks < 6
            ? "Need 6 planks. Saw wood at your bench."
            : ((this.planks -= 6),
              (this.works.built = !0),
              (this.tool = "hand"),
              "")
      : "Get the Verksta plans from Nia.";
  }
  expandWorkshop() {
    const A = kC[this.works.level];
    return this.site !== "foundry" ||
      !this.works.built ||
      !A ||
      this.credits < A
      ? !1
      : ((this.credits -= A), this.works.level++, !0);
  }
  placePart(A, V, q = 0) {
    const g = this.works;
    if (this.site !== "foundry") return "Enter Verksta first.";
    const M = g.editError(A, V, q);
    if (M) return M;
    if (A !== "remove") {
      if (!g.spares[A]) {
        if (!this.amount(VA)) return "Need 1 scrap.";
        this.collected.set(VA, this.amount(VA) - 1),
          (g.spares[A] = A === "conveyor" ? Aw : 1);
      }
      g.spares[A]--;
    }
    return g.edit(A, V, q), "";
  }
  credits = 0;
  career = new RB();
  bonusTicks = 0;
  awayReport = "";
  static kilometreStart(seam = false) {
    const game = NA.connected(6);
    game.skipIntro();
    game.copperDrill =
      game.steelDrill =
      game.niaCalled =
      game.career.metNia =
      game.career.metMos =
        true;
    game.recovered.add("glass");
    game.levels.drill = 2;
    game.levels.scanner = 1;
    game.works.installStarterLine();
    game.collected.clear();
    for (const [id, n] of [
      [SENSOR, 1],
      [Kq, 4],
      [_V, 24],
      [jV, 12],
      [vV, 2],
      [CONTACTS, 1],
      [VA, 1],
      [COAL, 2],
    ])
      game.collected.add(id, n);
    game.hotbar[6] = "sensor";
    game.hotbar[7] = "drink";
    game.tool = "hand";
    const layout = kilometreLayout(game.groveSeed),
      x = seam ? layout.veins[3].x : layout.x,
      y = t + (seam ? 1265 : 996);
    game.network.stops.push({
      x: x - 4,
      y,
      name: seam ? "Wolfram seam" : "Kilometre approach",
    });
    if (seam) game.network.kilometre = { x: layout.x + 8, y: t + 1000 };
    game.arrive((x + 0.5) * Y, y);
    game.beginOuting();
    return game;
  }
  static dispatchStart() {
    const game = NA.connected(6);
    game.skipIntro();
    game.copperDrill =
      game.steelDrill =
      game.niaCalled =
      game.career.metNia =
      game.career.metMos =
        true;
    game.collected.clear();
    for (const [id, n] of [
      [SENSOR, 1],
      [Kq, 4],
      [_V, 12],
      [jV, 12],
    ])
      game.collected.add(id, n);
    game.hotbar[6] = "sensor";
    game.hotbar[7] = "drink";
    game.tool = "hand";
    const { x, y } = game.network.dispatchYard;
    game.network.stops.push({ x: x + 1, y, name: "Dispatch Yard" });
    game.arrive((x + 7.5) * Y, y);
    game.beginOuting();
    return game;
  }
  static silverStart() {
    const game = NA.connected(6);
    game.skipIntro();
    game.copperDrill =
      game.niaCalled =
      game.career.metNia =
      game.career.metMos =
        true;
    game.works.installStarterLine();
    game.collected.clear();
    for (const [id, n] of [
      [SENSOR, 1],
      [VA, 2],
      [COAL, 1],
      [_V, 12],
      [Kq, 4],
    ])
      game.collected.add(id, n);
    game.hotbar[6] = "sensor";
    game.hotbar[7] = "drink";
    game.tool = "hand";
    const y = game.tiles.findIndex((row) => row.includes(SILVER)),
      x = game.tiles[y].indexOf(SILVER);
    game.network.stops.push({ x: x - 1, y, name: "Silver workings" });
    game.arrive((x + 0.5) * Y, y);
    game.beginOuting();
    return game;
  }
  static drownedStart(seed = 6) {
    const game = NA.connected(seed);
    game.skipIntro();
    const { x, y } = game.network.drowned;
    game.copperDrill =
      game.steelDrill =
      game.niaCalled =
      game.works.built =
        true;
    game.career.metNia = game.career.metMos = true;
    game.collected.clear();
    for (const [id, count] of [
      [XV.pump, 1],
      [XV.pipe, 12],
      [XV.valve, 2],
      [Kq, 4],
      [mV, 1],
      [jV, 16],
      [_V, 12],
    ])
      game.collected.add(id, count);
    game.hotbar = [
      "pump",
      "pipe",
      "valve",
      "drink",
      "bucket",
      "platform",
      "ladder",
      null,
    ];
    game.tool = "hand";
    game.network.stops.push({ x: x - 13, y: y - 4, name: "Pump 04" });
    game.arrive((x - 6.5) * Y, y - 4);
    game.beginOuting();
    return game;
  }
  static rationsStart() {
    const game = NA.connected(6);
    game.skipIntro();
    game.collected.clear();
    for (const [id, count] of [
      [Aq, 2],
      [Kq, 2],
      [JV, 2],
      [AV, 1],
      [RV, 1],
    ])
      game.collected.add(id, count);
    game.hotbar[6] = "tomato";
    game.hotbar[7] = "drink";
    game.tool = "hand";
    game.hp = 45;
    game.arrive((Fi + 1) * Y, t);
    return game;
  }
  static secondDrillStart() {
    const game = NA.connected(6);
    game.skipIntro();
    const { x, y } = game.network.gallery;
    game.copperDrill = true;
    game.niaCalled = true;
    game.career.metNia = game.career.metMos = true;
    game.tool = "hand";
    game.collected.set(vV, 1);
    game.collected.add(Aq, 1);
    game.collected.add(oA, 2);
    game.collected.add(jV, 2);
    game.collected.add(_V, 8);
    game.network.stops.push({ x: x + 3, y, name: "The Second Drill" });
    game.arrive((x + bankLeft) * Y - YV, y);
    game.beginOuting();
    return game;
  }
  static roofStart() {
    const game = NA.secondDrillStart();
    game.network.stops.length = 0;
    const { x, y } = game.network.roofs[0];
    game.network.stops.push({ x: x - 4, y, name: "Fractured ceiling" });
    game.collected.add(XV.brace, 2);
    game.hotbar[6] = "brace";
    game.arrive((x - 2.5) * Y, y);
    return game;
  }
  static copperStart(A) {
    const V = NA.connected(A);
    V.skipIntro();
    const { x: q, y: g } = V.network.copperFace;
    return V.arrive((q + 0.5) * Y, g), V.beginOuting(), V;
  }
  static facilityStart(A) {
    const V = NA.connected(A);
    V.skipIntro();
    const q = V.network.facilities.rooms[0],
      g = q.x - 12;
    for (let M = q.y - 3; M <= q.y; M++)
      V.tiles[M].fill(mA, g - 2, q.x),
        V.water.cells.fill(0, M * V.cols + g - 2, M * V.cols + q.x),
        (M === q.y - 2 || M === q.y - 1) && V.tiles[M].fill(0, g - 1, g + 1);
    return (V.tool = "hand"), V.arrive((g + 0.5) * Y, q.y), V.beginOuting(), V;
  }
  static shelfStart() {
    const A = NA.connected();
    A.skipIntro();
    const V = DA + 131,
      q = t + jE(V + 1, A.groveSeed);
    for (let g = rA(V, A.groveSeed); g < q; g++)
      (A.tiles[g][V] = 0),
        (A.water.cells[g * A.cols + V] = 0),
        A.ladders.add(g * A.cols + V);
    for (let g = q - 4; g <= q; g++)
      A.tiles[g].fill(g === q ? OA : 0, V - 3, V + 4),
        A.water.cells.fill(0, g * A.cols + V - 3, g * A.cols + V + 4);
    return (
      A.collected.add(VA, 4), A.arrive((V + 1.5) * Y, q), A.beginOuting(), A
    );
  }
  static yardStart(A = !1) {
    const V = A ? NA.connected() : new NA();
    return (
      V.skipIntro(),
      V.collected.delete(HA),
      V.collected.add(VA, 16),
      V.collected.add(CA, 4),
      V.collected.add(oA, 2),
      V.arrive(AA.foundry.x),
      (V.bucket = "empty"),
      (V.niaCalled = !0),
      (V.tool = "workshop"),
      (V.planks = 40),
      (V.credits = 60),
      V
    );
  }
  static deepStart(A, V = !1, seed) {
    const q = NA.companyStart(V, seed);
    q.arrive(AA.lift.x), V ? q.beginOuting() : q.descend();
    const g = V ? _A.surface : _A.dive,
      M = A === 3,
      Q = t + (M ? g.rift : g.deep) + 33,
      B = V ? deepTrialColumn(q, Q) : bq;
    for (let C = -10; C <= 10; C++) {
      const I = Q - 6 - Math.round(3 * Math.abs(Math.cos(C * 0.45)));
      for (let i = I; i < Q; i++) q.tiles[i][B + C] = 0;
      const o = 2 + Math.round(3 * Math.abs(Math.cos(C * 0.38)));
      for (let i = 0; i < o; i++) q.tiles[Q + i][B + C] = OA;
    }
    for (let C = t; C < Q; C++) {
      q.tiles[C][B] = 0;
      const I = C * q.cols + B;
      q.ladders.add(I), (q.water.cells[I] = 0);
    }
    for (const C of [-4, -3, 2, 3])
      q.tiles[Q + 1][B + C] = M ? (C < 0 ? rq : yq) : C < 0 ? qE : Lq;
    if (M) (q.tiles[Q][B + 5] = PV), (q.tiles[Q][B - 7] = PV);
    else {
      for (let C = Q - 5; C < Q; C++) q.tiles[C][B - 8] = OA;
      q.tiles[Q - 2][B - 8] = Bq;
      for (let C = Q - 9; C < Q - 4; C++) q.tiles[C][B + 3] = OA;
      q.tiles[Q - 4][B + 3] = Bq;
    }
    // Only the practice room is carved over a generated cave. A new
    // floor or emitter cannot share its cell with the old pool on reload.
    for (let row = Q - 9; row <= Q + 4; row++)
      for (let col = B - 10; col <= B + 10; col++)
        if (q.tiles[row][col]) q.water.cells[row * q.cols + col] = 0;
    return (
      (q.x = (B + 0.5) * Y),
      (q.y = Q * Y),
      (q.kits = 15),
      q.collected.add(Aq, 4),
      (q.levels.scanner = 1),
      q.survey(),
      q
    );
  }
  static wreckStart(A, V = !1) {
    const q = NA.companyStart(V);
    (q.levels.pack = 1), (q.x = AA.lift.x), V ? q.beginOuting() : q.descend(A);
    const g = q.network?.sites[A].wreck ?? q.diveWreck,
      M = A === "ridge" ? 1 : -1;
    (q.x = (g.x + 0.5 + 2 * M) * Y), (q.y = g.y * Y), (q.kits = 60);
    for (const [B, Q] of nV[Cq[A].key][1].parts) q.collected.add(B, Q);
    for (let B = t; B < g.y; B++) {
      const Q = g.x + 3 * M;
      (q.tiles[B][Q] = 0),
        (q.water.cells[B * q.cols + Q] = 0),
        q.ladders.add(B * q.cols + Q);
    }
    return q.survey(), q;
  }
  static blueprintStart(A = !1) {
    const V = A ? NA.connected() : new NA();
    return (
      V.skipIntro(),
      V.sell(HA),
      (V.bucket = "empty"),
      (V.niaCalled = !0),
      V.works.installStarterLine(),
      (V.works.produced = 3),
      V.collected.add(PA, 3),
      V.collected.add(VA, 2),
      V.arrive(AA.shop.x),
      V
    );
  }
  static partsStart(A = !1) {
    const V = NA.companyStart(A),
      q = V.works;
    for (const g of RM) V.blueprints.add(g);
    q.extractor = !1;
    for (const g of q.bins) g.slots.fill(null);
    V.collected.add(RA, 2);
    for (const { ore: g } of LE) V.collected.add(g, 2);
    return V.collected.add(oA, 8), V.arrive(AA.foundry.x), V;
  }
  static companyStart(A = !1, seed) {
    const V = A ? NA.connected(seed) : new NA();
    return (
      V.skipIntro(),
      V.collected.delete(HA),
      (V.bucket = "empty"),
      (V.niaCalled = !0),
      (V.career.metNia = V.career.metMos = !0),
      (V.credits = 115),
      (V.copperDrill = !0),
      (V.levels.drill = 1),
      (V.sales = 3),
      (V.trip = 2),
      (V.logs = 1),
      V.network?.surveyed.add("ridge"),
      (V.deliveries = 3),
      V.works.installStarterLine(),
      (V.works.extractor = !0),
      V.works.load(64, oA, 6),
      V.works.load(102, CA, 3),
      (V.works.produced = 3),
      V.arrive(AA.quarters.x),
      V
    );
  }
  get productionRate() {
    return (
      (this.career.link === 2 ? 2 : 1) +
      (this.career.outcome === "home" ? 0.25 : 0)
    );
  }
  get distress() {
    return (
      !!this.target &&
      this.zone === "glass" &&
      !this.logged &&
      this.career.outcome === "missing"
    );
  }
  resolveCall(A) {
    return !this.atStation || !this.distress
      ? !1
      : A
        ? this.career.link === 2
          ? !1
          : ((this.escort = !0), (this.logged = !0), !0)
        : ((this.dispatch = !0),
          (this.logged = !0),
          (this.pending += this.target.fee),
          !0);
  }
  get atDesk() {
    return this.site === "quarters";
  }
  get linkReady() {
    return (
      this.atDesk &&
      !this.escort &&
      this.career.link < 2 &&
      (this.career.link === 0 ? this.logs > 0 : this.works.produced > 0)
    );
  }
  sign(A) {
    return !this.linkReady || A !== this.career.link + 1
      ? !1
      : ((this.career.link = A), !0);
  }
  placePhoto() {
    return !this.atDesk || this.career.placed
      ? !1
      : ((this.career.placed = !0), !0);
  }
  recycle() {
    return !this.atDesk ||
      !this.career.placed ||
      this.career.link !== 2 ||
      this.career.recycled
      ? !1
      : ((this.career.recycled = !0), !0);
  }
  shareCoffee() {
    return this.site !== "foundry" ||
      this.career.outcome !== "home" ||
      this.career.coffee
      ? !1
      : ((this.career.coffee = !0), !0);
  }
  shuttle() {
    return this.stage !== "done" || (this.site !== "lift" && !this.atDesk)
      ? !1
      : (this.arrive(this.atDesk ? AA.lift.x : AA.quarters.x), !0);
  }
  away(A) {
    if (!Number.isFinite(A) || A <= 0) return;
    if ((this.advanceField(Math.min(600, A)), A < 30 || !this.works.powered)) {
      const Q = this.construction.warehouse;
      if (Q.linked && this.works.built) {
        let C = Math.min(600, A);
        for (; C > 0; ) Q.tick(Math.min(0.25, C), this.works), (C -= 0.25);
      } else Q.tick(Math.min(600, A), this.works);
      return;
    }
    const V = Math.min(600, Math.floor(A)),
      {
        produced: q,
        partsMade: g,
        blocksMade: M,
        crushedCount: B,
      } = this.works;
    for (let Q = 0; Q < Math.round(V / YA); Q++) this.productionTick(!1);
    this.awayReport =
      "Last shift · " +
      V +
      " s · " +
      (this.works.produced - q) +
      " ingots · " +
      (this.works.partsMade - g) +
      " parts · " +
      (this.works.blocksMade - M) +
      " blocks · " +
      (this.works.crushedCount > B
        ? this.works.crushedCount - B + " crushed · "
        : "") +
      this.works.statusAt(this.productionRate);
  }
  works = new lB();
  loadFeeder(A, V, q = !1, g, M, B) {
    const Q = this.collected.items[A];
    if (this.site !== "foundry" || !Q) return 0;
    const C = this.works.load(
      V,
      Q.id,
      Math.min(B ?? (q ? 1 : Q.count), Q.count),
      g,
      M ?? Q.turned,
    );
    return C && this.collected.consume(A, C), C;
  }
  takeStack(A, V, q = !1, g, M) {
    const B = this.works.bin(A)?.slots[V];
    if (this.site !== "foundry" || !B || !Number.isInteger(V)) return 0;
    const Q = this.collected.receive(B.id, q ? 1 : B.count, g, M);
    return Q && this.works.unload(A, V, Q), Q;
  }
  install(A) {
    const V = this.works;
    return A !== "extractor" ||
      this.site !== "foundry" ||
      !this.logs ||
      !V.active ||
      !V.press ||
      V.extractor ||
      this.credits < zQ.extractor ||
      !this.amount(PA)
      ? !1
      : (this.collected.set(PA, this.amount(PA) - 1),
        (this.credits -= zQ.extractor),
        (V.extractor = !0),
        !0);
  }
  productionTick(A = !0) {
    if (
      (A && this.advanceField(YA),
      this.construction.warehouse.tick(YA, this.works),
      !this.works.powered)
    )
      return;
    const V = this.career.outcome === "home" && ++this.bonusTicks === 4;
    V && (this.bonusTicks = 0);
    const q = (this.career.link === 2 ? 2 : 1) + (V ? 1 : 0);
    for (let g = 0; g < q; g++) this.works.tick();
  }
  levels = { drill: 0, pack: 0, scanner: 0, drive: 0 };
  deliveries = 0;
  sales = 0;
  trip = 0;
  network;
  expeditionZone = "ridge";
  expeditionLogged = !1;
  get zone() {
    return this.network ? Bw(this.x / Y) : this.expeditionZone;
  }
  set zone(A) {
    this.expeditionZone = A;
  }
  hasRecord(A) {
    return this.network
      ? this.network.carried.has(A) || this.network.surveyed.has(A)
      : this.expeditionLogged;
  }
  get logged() {
    return this.hasRecord(this.zone);
  }
  set logged(A) {
    this.network
      ? A
        ? this.network.carried.add(this.zone)
        : this.network.carried.delete(this.zone)
      : (this.expeditionLogged = A);
  }
  get chartAvailable() {
    return this.inMine || (!!this.network && this.stage === "done");
  }
  get atStop() {
    return this.network?.at(this);
  }
  makeCheckpoint() {
    return this.craft("checkpoint");
  }
  placeCheckpoint(A) {
    const V = this.network;
    if (!V) return "No checkpoint network.";
    const q = V.target(this, A),
      g = V.error(this, q);
    return (
      g ||
      (V.kits--, V.stops.push({ ...q, name: "" }), (this.tool = "hand"), "")
    );
  }
  rideTo(A) {
    const V = this.network;
    return !V ||
      this.site !== "lift" ||
      !V.stops.includes(A) ||
      !V.safe(this, A)
      ? !1
      : (this.deliver(),
        this.arrive((A.x + 0.5) * Y, A.y),
        this.beginOuting(),
        !0);
  }
  beginOuting() {
    !this.network ||
      this.network.underground ||
      ((this.network.underground = !0), this.trip++);
  }
  deliver() {
    const A = this.network;
    if (!A || this.site !== "lift") return !1;
    this.escort && (this.career.outcome = "home"),
      this.dispatch &&
        ((this.career.outcome = "assigned"),
        (this.career.assignedTrip = Math.max(1, this.trip)));
    for (const V of A.carried) A.surveyed.add(V);
    return (
      (this.logs = A.surveyed.size),
      (this.credits += this.pending),
      (this.pending = 0),
      (this.escort = this.dispatch = !1),
      A.carried.clear(),
      (A.underground = !1),
      !0
    );
  }
  logs = 0;
  pending = 0;
  escort = !1;
  dispatch = !1;
  get atLift() {
    return this.network
      ? this.site === "lift"
      : this.inMine &&
          this.grounded &&
          Math.abs(this.x / Y - (this.cols / 2 + 0.5)) <= 1.5 &&
          this.y === t * Y;
  }
  get toLift() {
    const A =
        (this.network ? Math.floor(AA.lift.x / Y) : this.cols / 2) -
        Math.floor(this.x / Y),
      V = t - Math.round(this.y / Y);
    return this.atLift
      ? "At lift"
      : "Lift " +
          (A ? (A > 0 ? "→" : "←") + Math.abs(A) + " " : "") +
          (V ? (V > 0 ? "↓" : "↑") + Math.abs(V) : "");
  }
  bankWater = wI(this.tiles);
  water = this.bankWater;
  waterTick = 0;
  explored = new Set();
  finds = 0;
  lastFind = 0;
  mapped = -1;
  survey() {
    if ((super.survey(), !this.chartAvailable)) return;
    const A = Math.floor(this.x / Y),
      V = Math.floor(this.y / Y),
      q = V * this.cols + A;
    if (this.mapped !== q) {
      this.mapped = q;
      for (let g = Math.max(0, V - 8); g <= Math.min(this.rows - 1, V + 8); g++)
        for (
          let M = Math.max(0, A - 8);
          M <= Math.min(this.cols - 1, A + 8);
          M++
        )
          (M - A) ** 2 + (g - V) ** 2 <= 64 &&
            this.explored.add(g * this.cols + M);
    }
  }
  get salvageLocker() {
    return this.network?.facilities.nearby(this);
  }
  get lockerAction() {
    const A = this.salvageLocker;
    if (A && !this.atStop && !this.atBench && !this.nearbyStorage()) return A;
  }
  openLocker() {
    const A = this.salvageLocker;
    return A && (A.opened = !0), A;
  }
  get diveWreck() {
    return this.network && this.stage === "done"
      ? this.network.sites[this.zone].wreck
      : this.inMine
        ? RC(this.trip, this.zone)
        : void 0;
  }
  get atWreck() {
    const A = this.diveWreck;
    return (
      !!A &&
      this.grounded &&
      this.y === A.y * Y &&
      Math.abs(this.x / Y - A.x - 0.5) < 2.6
    );
  }
  get foundWreck() {
    const A = this.diveWreck;
    return (
      !!A && (this.atWreck || this.explored.has((A.y - 1) * this.cols + A.x))
    );
  }
  recoverPlan() {
    return !this.atWreck || this.recovered.has(this.zone)
      ? !1
      : (this.recovered.add(this.zone), !0);
  }
  get foundRelay() {
    const A = this.target;
    return (
      !!A &&
      (this.logged ||
        this.atStation ||
        this.explored.has((A.y - 1) * this.cols + A.x))
    );
  }
  get target() {
    return this.network && this.stage === "done"
      ? this.network.sites[this.zone].relay
      : this.inMine
        ? mC(this.trip, this.zone)
        : void 0;
  }
  get atStation() {
    const A = this.target;
    return (
      !!A &&
      this.grounded &&
      this.y === A.y * Y &&
      Math.abs(this.x - (A.x + 0.5) * Y) < 2.6 * Y
    );
  }
  get bearing() {
    if (this.network) {
      if (this.atStop) return "Checkpoint";
      if (this.network.carried.size)
        return this.escort
          ? "Escort Finn · Lift"
          : "Lift · +" + this.pending + " ¤";
      if (this.logged && !this.hasRecord("glass")) return "Glass Hollow →";
      if (this.logged && !this.hasRecord("ridge")) return "← Rootwild";
      if (this.logged) return "Surveys complete";
    }
    const A = this.target;
    if (!A || this.logged || (!this.network && !this.hasOreSpace))
      return this.toLift;
    if (this.atStation)
      return this.distress ? "Voice detected" : "Relay in range";
    const V = A.x - Math.floor(this.x / Y),
      q = A.y - Math.round(this.y / Y),
      g = this.distress ? "SOS" : "Relay";
    if (this.foundRelay) return g + " marked";
    const M = Math.hypot(V, q),
      B = M < 14 ? "strong" : M < 30 ? "faint" : "static",
      Q = Math.abs(V) > Math.abs(q) ? (V > 0 ? "→" : "←") : q > 0 ? "↓" : "↑";
    return g + " " + Q + " " + B;
  }
  logStation() {
    return !this.atStation || this.logged || this.distress
      ? !1
      : ((this.logged = !0), (this.pending += this.target.fee), !0);
  }
  surface;
  drops = [];
  spilled = 0;
  get inMine() {
    return !!this.surface;
  }
  get capacity() {
    return this.collected.capacity;
  }
  lens = !1;
  counterweight = !1;
  collar = false;
  array = false;
  get climbSpeed() {
    return super.climbSpeed * (this.counterweight ? Do : 1) + (this.array ? 8 * Y : 0);
  }
  get scanBonus() {
    return this.lens ? io : 0;
  }
  get radius() {
    return WI(this.levels.scanner) + this.scanBonus;
  }
  amount(A) {
    return this.collected.get(A) ?? 0;
  }
  get hasFreight() {
    return xq.some((item) => freightValue(item, this.amount(item.id)) > 0);
  }
  get hasOreSpace() {
    return (
      this.load < this.capacity ||
      this.collected.items.some(
        (A) => UV.has(A.id) && A.id !== RA && A.count < $(A.id).stack,
      )
    );
  }
  get load() {
    return this.collected.occupied;
  }
  get site() {
    if (
      this.stage !== "done" &&
      this.sheltered &&
      !this.scene &&
      !this.inMine &&
      this.atCabin
    )
      return "quarters";
    if (
      !(
        this.stage !== "done" ||
        !this.grounded ||
        this.inMine ||
        this.y > t * Y ||
        this.y < (t - 4) * Y
      )
    )
      return this.workshopUnlocked && Math.abs(this.x - AA.foundry.x) <= 4 * Y
        ? "foundry"
        : Object.keys(AA).find(
            (A) =>
              A !== "foundry" &&
              (A !== "shop" || (this.niaPresent && !this.scene)) &&
              Math.abs(AA[A].x - this.x) <= 2.5 * Y,
          );
  }
  get atBea() {
    return !this.inMine && this.nearBea;
  }
  get nextGoal() {
    if (this.stage !== "done" || this.inMine) return "";
    if (this.network && this.tool === "checkpoint")
      return this.network.kits
        ? "Click a dry floor · 2 m or deeper"
        : "Make a checkpoint in your pack";
    if (this.depth >= 1300 && returnQuest(this))
      return this.depth >= 1996 ? "2 km · Survey the first crossing" :
        "Violet cables · Use the vibration sensor";
    const coldGoal = refrigerationGoal(this);
    if (coldGoal) return coldGoal;
    // W cuts the ceiling only when both feet and helmet are clear of ladders.
    if (this.depth > 0 && this.depth <= 9 && this.grounded && this.y % Y === 0) {
      const col = Math.floor(this.x / Y), row = this.y / Y;
      const part = this.tile(col, row - 3);
      if ((part === VA || part === oA) && !this.climbing &&
          this.ladderBelow(this.y) < 0 && !this.onLadder(col, row - 1) &&
          !this.onLadder(col, row - 2) && this.blocked(col, row) &&
          !this.townFoundation(col, row - 3) && this.canCut(col, row - 3))
        return $(part).name + " overhead · Stand still and hold W";
    }
    if (this.depth === 9 && !this.rigSalvaged && Math.abs(this.x / Y - hM - 0.5) <= 5) {
      const dx = hM + 0.5 - this.x / Y;
      if (Math.abs(dx) < 1.9) return "Land beside the rig to salvage its parts";
      return dx > 0 ? "Walk right to salvage the rig →" : "← Walk left to salvage the rig";
    }
    if (this.network && this.depth >= 6) return "";
    const A = (g, M) =>
        this.site === g ? "" : this.x < AA[g].x ? M + " →" : "← " + M,
      V = this.bench;
    if (this.bucket === "none" && !this.niaCalled)
      return !V && !this.carryingBench
        ? "Make a folding bench in Field crafting"
        : V
          ? this.amount(VA) >= 3
            ? this.atBench
              ? "Craft a bucket · 3 scrap"
              : this.x < (V.x + 1) * Y
                ? "Craft a bucket →"
                : "← Craft a bucket"
            : "Gather 3 scrap for a bucket"
          : this.tool === "bench"
            ? "Click to place your bench"
            : "Select Bench on the hotbar";
    if (!this.niaPresent)
      return this.bucket === "full" && this.growing < 0
        ? "Equip the bucket · Left-click a dry bed"
        : this.tool === "bucket" && this.growing < 0 && this.site !== "buyer"
          ? "Left-click water to fill the bucket"
          : A("buyer", "Call Nia at freight");
    if (!this.sales && this.amount(HA)) return A("buyer", "Sell gold");
    if (!this.copperDrill && !this.blueprints.has("copper"))
      return this.credits >= nV.copper[0].price
        ? A("shop", "Nia · Copper drill blueprint")
        : A("buyer", "Sell salvage for the drill plan");
    const q = og.find((g) => this.hasPlan(g) && this.hasParts(g));
    if (q) {
      if (!V)
        return this.carryingBench
          ? "Place your folding bench"
          : "Make a folding bench in Field crafting";
      const g = "Craft " + this.nextPlan(q).name;
      return this.atBench ? g : this.x < (V.x + 1) * Y ? g + " →" : "← " + g;
    }
    if (this.hasPlan("tip")) {
      if (this.works.ready(Gg)) return A("foundry", "Collect wolfram plates");
      if (this.amount(yq)) return A("foundry", "Press wolfram plates");
      if (!this.amount(CONTACTS)) return "Press silver contacts";
    }
    if (this.hasPlan("steel")) {
      if (this.works.ready(IRON_INGOT))
        return A("foundry", "Collect iron ingots");
      if (this.amount(IRON) >= 2) return A("foundry", "Smelt iron");
    }
    if (this.works.blocked) return A("foundry", "Belt overflow");
    if (this.works.blocksReady) return A("foundry", "Collect building blocks");
    if (!this.copperDrill) {
      if (this.works.ready(PA)) return A("foundry", "Collect copper ingots");
      if (
        !this.amount(PA) &&
        this.construction.warehouse.stock.items.some((g) => g.id === PA)
      )
        return "Collect a copper ingot from storage";
      if (!this.works.built && this.planks < 6)
        return this.amount(RA)
          ? "Saw planks at your bench"
          : "Chop a tree for planks";
      if (!this.works.built && this.planks >= 6)
        return A("foundry", "Build Verksta");
      if (
        (!this.works.inlet || !this.works.connected || !this.works.outlet) &&
        !this.amount(VA)
      ) {
        if (this.rigSalvaged) return "Mine scrap in the topsoil";
        const g = hM - Math.floor(this.x / Y);
        return Math.abs(g) < 2
          ? "Salvage rig · 10 m deep"
          : g > 0
            ? "Scrap east of Bea · Rig " + g + " m →"
            : "← Salvage rig " + -g + " m";
      }
      return this.amount(VA) &&
        (!this.works.inlet || !this.works.connected || !this.works.outlet)
        ? A("foundry", "Verksta · Complete the line")
        : this.works.hot && !this.works.connected
          ? A("foundry", "Belt from furnace to press")
          : this.amount(CA) >= 2 && this.works.active
            ? A("foundry", "Smelt copper")
            : this.x / Y < DA
              ? "Explore east of Bea →"
              : "Copper from 6 m · Rock at 300–320 m";
    }
    if (RM.some((g) => !this.blueprints.has(g) && this.hasParts(g)))
      return A("shop", "Nia · Protection blueprints");
    if (this.works.ready(wE)) return A("foundry", "Collect gold ingots");
    if (this.works.partsReady) return A("foundry", "Collect parts");
    if (LE.some((g) => this.amount(g.ore)))
      return A("foundry", "Verksta · Components");
    if (this.tomatoes && this.atBeds) return "Hand · Left-click ripe beds";
    if (this.tomatoes)
      return this.x > DA * Y ? "← Tomatoes ready" : "Tomatoes ready →";
    if (
      !this.levels.drill &&
      !this.blueprints.has("drill") &&
      this.credits >= nV.drill[0].price
    )
      return A("shop", "Nia · Motor blueprint");
    if (this.atDesk) return "";
    if (
      this.site === "lift" &&
      this.career.outcome === "home" &&
      !this.career.coffee
    )
      return "Meet Finn at Verksta →";
    if (this.site === "lift" && this.logs && this.career.outcome === "missing")
      return "SOS · Glass Hollow";
    if (!this.works.built && this.planks >= 6)
      return A("foundry", "Build Verksta");
    if (
      this.amount(VA) &&
      (!this.works.inlet || !this.works.connected || !this.works.outlet)
    )
      return A("foundry", "Verksta · Build machines");
    if (this.works.full) return A("foundry", "Output full");
    if (!this.network && this.credits < tE && !this.works.active) {
      if (!this.hasFreight) return "Free digging past Bea →";
      if (
        this.dirt &&
        this.collected.items.every((g) => g.id === mA || !Vg(g.id))
      )
        return A("buyer", "Sell dirt");
    }
    if (
      this.works.active &&
      (this.works.hot || (this.works.ore >= 2 && !this.works.fuel))
    ) {
      if (this.works.hot && this.works.press)
        return A("foundry", "Belt from furnace to press");
      if (!this.works.hot && packFuel(this) > 0)
        return A("foundry", "Fuel furnace");
    }
    return this.network && !this.trip
      ? "Explore east of Bea · G for map →"
      : !this.trip && !this.hasFreight
        ? A("lift", "Mine lift")
        : this.load && packFuel(this) + this.amount(VA) > 0
          ? A("buyer", "Sell salvage")
          : this.amount(CA) >= 2 && !this.deliveries
            ? A("foundry", "Verksta · Smelt copper")
            : this.hasOreSpace
              ? ""
              : this.collected.items.some((g) => g.id !== PA && Vg(g.id))
                ? A("buyer", "Sell cargo")
                : A("buyer", "Sell copper ingots");
  }
  bridge() {
    for (let A = KA + 1; A <= DA; A++) this.tiles[t][A] = iV;
  }
  interact() {
    const A = super.interact();
    return (
      A &&
        this.stage === "done" &&
        (this.bridge(),
        this.network && this.collect(vV, Math.floor(this.x / Y), t - 1),
        (this.tool = "hand")),
      A
    );
  }
  skipIntro() {
    if (this.stage === "offer") {
      (this.arrival = 0),
        this.solo &&
          ((this.solo = !1),
          (this.crash = 0),
          (this.wreck = !1),
          (this.landerRecycled = !1),
          (this.sheltered = !1),
          (this.drillLost = !1),
          (this.hasBluff = !1),
          this.stumps.clear(),
          (this.fallingTree = void 0),
          (this.drops = []),
          (this.broadcasting = !1),
          (this.pantry = "sealed"),
          this.ladders.clear(),
          this.placedSolids.clear(),
          (this.tool = "dirt"),
          (this.tiles = pQ(this.groveSeed, !!this.network)),
          (this.water = this.bankWater = wI(this.tiles)),
          this.network?.carve(this.tiles, this.bankWater),
          this.collected.clear(),
          this.discovered.clear(),
          (this.mined = 0));
      for (let A = t; A < ZA; A++)
        this.tiles[A].fill(0, KA, DA + 1), this.ladders.add(A * CV + KA);
      this.collected.delete(dq),
        (this.stage = "done"),
        (this.tool = "hand"),
        this.benches.push({ x: Fi, y: t });
      for (const A of uV) this.beds.add(A);
      (this.beaX = _E),
        (this.goldX = KA),
        this.collected.set(mA, lQ + TE * oE - 1),
        (this.mined = TE * oE + 1),
        this.bridge(),
        this.arrive(AA.buyer.x - 1.6 * Y);
      for (const [A, V] of [
        [jV, 24],
        [vV, this.network ? 1 : 0],
        [HA, 1],
      ]) {
        const q = V - this.collected.add(A, V);
        q &&
          this.drops.push({
            id: A,
            count: q,
            x: Math.floor(this.x / Y),
            y: t - 1,
          });
      }
    }
  }
  construction = new YM(CV, this.ladders, this.works);
  storageAccess;
  nearbyStorage(A) {
    if (this.stage !== "done" || !this.construction.pieces.size) return;
    const V = this.x / Y,
      q = (this.y - uq / 2) / Y;
    let g,
      M = 2.5;
    for (
      let B = A?.x ?? Math.floor(V) - 3;
      B <= (A?.x ?? Math.floor(V) + 3);
      B++
    )
      for (
        let Q = A?.y ?? Math.floor(q) - 3;
        Q <= (A?.y ?? Math.floor(q) + 3);
        Q++
      ) {
        const C = this.construction.at(B, Q);
        if (C?.key !== "terminal" && C?.key !== "shelf") continue;
        const I = Math.hypot(B + 0.5 - V, Q + 0.5 - q);
        I <= M && ((M = I), (g = C));
      }
    return g;
  }
  restTicks = 0;
  warming = !1;
  get onWalkway() {
    return (
      this.grounded &&
      this.construction.at(Math.floor(this.x / Y), Math.floor(this.y / Y))
        ?.key === "walkway"
    );
  }
  structureError(A, V, q, options = {}) {
    if (this.stage !== "done" || !(options.stock ?? this.amount(XV[A])))
      return "Make more at the crafting bench.";
    if (this.inMine && ["shelf", "terminal", "tube"].includes(A))
      return "Build storage in the permanent mine.";
    for (const g of wM({ key: A, x: V, y: q })) {
      const M = Yo(A) && this.construction.at(g.x, g.y)?.key === "wall",
        B =
          this.spaceError(g.x, g.y, M, A === "tube", options) ||
          this.clearanceError(g.x, g.y);
      if (B) return B;
      if (this.water?.at(g.x, g.y)) return "Build in a dry space.";
    }
    if (A === "brace" && [0, JV, AV, PV, Bq, iV, ICE].includes(this.tile(V, q + 1)))
      return "Anchor the brace on solid ground.";
    if (A === "hearth") {
      for (const g of [V, V + 1])
        if (
          q + 1 >= this.rows ||
          [0, JV, AV, PV, Bq, ICE].includes(this.tile(g, q + 1))
        )
          return "Place the hearth on 2 level, stable blocks.";
    }
    return "";
  }
  clearanceError(A, V) {
    if (frostWheelAt(this, A, V)) return "Keep the compressor wheel clear.";
    if (receiverArea(this, A, V)) return "Keep the receiver clear.";
    if (yardClearance(this, A, V)) return "Keep the loading area clear.";
    if (this.chartAvailable) {
      if (this.network?.facilities.locker(A, V))
        return "Keep the locker clear.";
      const q = this.diveWreck;
      if (q && Math.abs(A - q.x) <= 2 && V < q.y && V >= q.y - 3)
        return "Keep the wreck clear.";
      const g = this.target;
      if (g && Math.abs(A - g.x) <= 2 && V < g.y && V >= g.y - 3)
        return "Keep the console clear.";
      if (
        this.inMine &&
        Math.abs(A - this.cols / 2) <= 1 &&
        V < t &&
        V >= t - 3
      )
        return "Keep the lift clear.";
    }
    return "";
  }
  place(A, V = !1) {
    return !V && IE(this.selectedFill)
      ? this.build(A.x, A.y)
        ? ""
        : this.targetError(A.x, A.y)
      : super.place(A, V);
  }
  targetError(A, V, q = !1) {
    if (this.scene) return "Wait for landing.";
    if (!q && IE(this.selectedFill))
      return this.structureError(this.selectedFill, A, V);
    return super.targetError(A, V, q);
  }
  fillError(tool, x, y, options) {
    return this.clearanceError(x, y) || super.fillError(tool, x, y, options);
  }
  installStructure(tool, x, y) {
    this.construction.add({ key: tool, x, y });
    if (tool === "walkway") this.tiles[y][x] = iV;
    this.collected.set(XV[tool], this.amount(XV[tool]) - 1);
    this.dig = null;
  }
  installFill(tool, x, y) {
    super.installFill(tool, x, y);
    this.discovered.add(y * this.cols + x);
    if (this.water) this.water.cells[y * this.water.width + x] = 0;
    this.network?.loosen(this, x, y);
  }
  build(A, V, q = !1) {
    if (!q && IE(this.selectedFill)) {
      if (this.targetError(A, V)) return false;
      this.installStructure(this.selectedFill, A, V);
    } else {
      if (!super.build(A, V, q)) return false;
      if (q) this.construction.warehouse.revision++;
    }
    return true;
  }
  canBuild(A, V, q = !1, g = !1) {
    return frostWheelAt(this, A, V) ||
      receiverArea(this, A, V) ||
      yardClearance(this, A, V) ||
      animalAt(this, A, V) ||
      this.network?.facilities.locker(A, V) ||
      this.network?.occupied(A, V) ||
      (!q && this.construction.at(A, V))
      ? !1
      : this.inMine
        ? !0
        : this.benchAt(A, V) || this.bedAt(A, V)
          ? !1
          : g && this.works.built && $I(A, V)
            ? !0
            : super.canBuild(A, V);
  }
  jumpSpeed(A) {
    return this.wreck &&
      !this.inMine &&
      Math.floor(this.x / Y) === gA.drill &&
      this.y > gA.deck * Y
      ? Math.max(
          A.jump,
          Math.sqrt(2 * A.gravity * (this.y - gA.deck * Y + 6)) +
            A.gravity * YA,
        )
      : super.jumpSpeed(A);
  }
  stair(A, V, q) {
    return this.inMine
      ? this.isStair(A, V, q)
      : this.solo && V === gA.deck && Math.abs(A - gA.drill) === 1
        ? !0
        : super.stair(A, V, q);
  }
  excavate(A, V, q, g, M = !1) {
    if (this.drillLost) {
      if (q || M || !this.atDrill) {
        this.dig = null;
        return;
      }
      g = { ...g, delay: g.delay * 4, cut: g.cut * 4 };
    }
    const room = this.network?.gallery;
    if (
      room?.bell &&
      !room.opened &&
      room.phase === "idle" &&
      this.x / Y >= room.x - 5 &&
      this.x / Y < room.x + 24 &&
      this.y / Y <= room.y &&
      this.y / Y > room.y - 8 &&
      A >= room.x - 5 &&
      A <= room.x + 24 &&
      V >= room.y - 8 &&
      V <= room.y &&
      this.tile(A, V) === BELLSTONE
    ) {
      this.bellContact = {
        x: (A + 0.5 - q * 0.48) * Y,
        y: (V + (q ? 0.5 : M ? 0.95 : 0.05)) * Y,
        dir: q,
        upwards: M,
      };
    }
    super.excavate(A, V, q, g, M);
  }
  get drillPenetration() {
    return this.wolframDrill ? 30 : this.steelDrill ? 20 : nI(this.copperDrill);
  }
  blockAt(A, V) {
    const q = super.blockAt(A, V);
    if (this.solo || this.stage !== "done") return q;
    const g = this.tile(A, V);
    if (g === DENSE_WOLFRAM || g === VIOLET_CORE || g === yq) return q;
    if (g === SILVER || g === IRON || g === DENSE_IRON) return q;
    return g === OA ||
      g === IV ||
      g === ng ||
      g === zV ||
      g === PV ||
      g === Bq ||
      (V >= t + jE(A, this.groveSeed) && UV.has(g))
      ? { ...q, minPenetration: GB }
      : q;
  }
  canCut(A, V) {
    if (receiverArea(this, A, V - 1) || yardClearance(this, A, V - 1))
      return false;
    if (this.tile(A, V) === HATCH || this.tile(A, V) === BELLSTONE)
      return false;
    if (
      ["hearth", "brace"].includes(this.construction.at(A, V - 1)?.key) ||
      this.network?.stops.some((q) => q.x === A && q.y === V)
    )
      return !1;
    if (this.drillLost) return A === gA.drill && V === gA.deck;
    if ((this.blockAt(A, V).minPenetration ?? 0) > this.drillPenetration) {
      if (this.tile(A, V) === FROST_CASING)
        this.bitWarning = "Casing · Requires a wolfram tip.";
      else if (this.tile(A, V) === FROST_CASE)
        this.bitWarning = "Blasting case · Requires steel.";
      else if (freightCase(this.tile(A, V)))
        this.bitWarning = "Freight case · Requires steel.";
      else if ([RETURN_CASE, RETURN_HATCH].includes(this.tile(A, V)))
        this.bitWarning = "LIVE-D · Requires a wolfram tip.";
      else if (this.tile(A, V) === VIOLET_CORE)
        this.bitWarning = "Violet core · Requires a wolfram tip.";
      else if (this.tile(A, V) === DENSE_WOLFRAM)
        this.bitWarning = "Dense wolfram · Requires steel.";
      else if (this.tile(A, V) === DENSE_IRON)
        this.bitWarning = "Dense iron · Requires a steel drill bit.";
      else if (this.tile(A, V) === SILVER)
        this.bitWarning = "Silver · Requires a copper drill.";
      else if (this.tile(A, V) === IRON)
        this.bitWarning = "Iron · Requires a copper drill.";
      else this.needsCopper = true;
      return false;
    }
    if (this.inMine) return !0;
    if (
      this.solo &&
      this.shortRoute &&
      this.pantry !== "sealed" &&
      this.y === TA.lower * Y &&
      A >= TA.hatch - 5 &&
      A < TA.hatch
    )
      return this.tile(A, V) === VA;
    if (this.solo && this.shortRoute && this.pantry === "open") return false;
    if (this.solo && this.pantry === "open" && A > TA.turn) {
      const q = this.y / Y;
      return (
        (V === q - 1 || V === q - 2) &&
        ((q === TA.upper && A < TA.hatch) || (q === TA.lower && A < TA.locker))
      );
    }
    return this.solo
      ? !this.sheltered ||
        !this.inspectedMast ||
        V < gA.deck + 1 ||
        V > gA.deck + 2
        ? !1
        : this.legacyHatch
          ? A > gA.hatchEnd && A <= gA.end
          : A === gA.drill
            ? V * Y === this.y
            : A > gA.drill && A <= gA.end && this.y === (gA.deck + 3) * Y
      : this.tile(A, V) !== iV && super.canCut(A, V);
  }
  collect(A, V, q) {
    return (
      A === iE && this.network && (this.network.fossil = !0),
      this.collected.add(A)
        ? !0
        : (this.drops.push({ id: A, x: V, y: q, count: 1 }), this.spilled++, !1)
    );
  }
  canDropStack(A) {
    const V = this.collected.items[A];
    return (
      !!V &&
      !this.scene &&
      (this.stage === "done" ||
        (V.id === RA &&
          this.amount(RA) - V.count >=
            (["assemble", "fold", "beds", "ladder", "report"].includes(
              this.stage,
            )
              ? 0
              : DM)))
    );
  }
  dropStack(A) {
    if (!this.canDropStack(A)) return !1;
    const V = this.collected.takeStack(A);
    return V
      ? (this.drops.push({
          id: V.id,
          count: V.count,
          x: Math.floor(this.x / Y),
          y: Math.max(0, Math.ceil(this.y / Y) - 1),
          pickup: "waiting",
        }),
        !0)
      : !1;
  }
  settleDrops() {
    if (!this.drops.length) return 0;
    let A = 0;
    const V = new Map();
    for (const q of this.drops) {
      for (; q.y > 0 && this.tile(q.x, q.y); ) q.y--;
      for (; q.y < this.rows - 1 && !this.tile(q.x, q.y + 1); ) q.y++;
      if (
        Math.abs(this.x / Y - q.x - 0.5) > 1.05 ||
        Math.abs(this.y / Y - q.y - 1) > 1.2
      ) {
        q.pickup === "waiting" && (q.pickup = "reclaimable");
        continue;
      }
      if (q.pickup === "waiting") continue;
      const g = this.collected.add(q.id, q.count);
      // A recovered pack or loose building material has no ore popup.
      if (g) this.loosePickup = true;
      g &&
        ((q.count -= g),
        q.pickup === "reclaimable"
          ? q.id === VA && (A += g)
          : UV.has(q.id) && V.set(q.id, (V.get(q.id) ?? 0) + g));
    }
    return (
      (this.drops = this.drops.filter((q) => q.count)),
      V.size &&
        this.events.push({ type: "reward", loot: V, x: this.x, y: this.y - Y }),
      A
    );
  }
  get looseCount() {
    return this.drops.reduce((A, V) => A + V.count, 0);
  }
  visibleTile(A, V) {
    if ((freightCase(this.tile(A, V)) || this.tile(A, V) === FROST_CASE) &&
        !this.discovered.has(V * this.cols + A) && !this.explored.has(V * this.cols + A))
      return OA;
    if (this.inMine) {
      const q = this.tile(A, V);
      return UV.has(q) && !this.discovered.has(V * this.cols + A)
        ? Lg(A, V, this.zone)
        : q;
    }
    return super.visibleTile(A, V);
  }
  hp = Yq;
  deaths = 0;
  clock = 0;
  scenery = new SurfaceSignal();
  advanceClock() {
    this.clock += YA;
    if (this.fallingTree) this.advanceTreeFall();
    this.scenery.tick(this);
    if (this.scenery.collapse === collapseLength && this.broadcast === undefined)
      ensureBroadcast(this);
  }
  immunity = 0;
  protection = { heat: !1, arc: !1 };
  lastDeath;
  get depth() {
    return Math.max(0, Math.round(this.y / Y) - t);
  }
  get layer() {
    const A = Math.floor(this.x / Y),
      V = this.inMine
        ? Lg(A, t + this.depth, this.zone) === mA
        : this.depth < jE(A, this.groveSeed);
    return NB(this.inMine, this.depth, A, this.groveSeed) || (V ? 1 : 2);
  }
  get threat() {
    return this.layer >= 3
      ? mi(this.tiles, this.x, this.y, this.clock)
      : void 0;
  }
  drinkWater() {
    if (!this.amount(Kq) || this.hp >= Yq) return false;
    this.collected.set(Kq, this.amount(Kq) - 1);
    this.lifetime.drinks++;
    this.hp = Math.min(Yq, this.hp + drinkHP);
    return true;
  }
  eatTomato() {
    return !this.amount(Aq) || this.hp >= Yq
      ? !1
      : (this.collected.set(Aq, this.amount(Aq) - 1),
        this.lifetime.tomatoes++,
        (this.hp = Math.min(Yq, this.hp + 30)),
        !0);
  }
  get lostPack() {
    if (this.inMine) return "";
    const A = this.drops.find((q) => q.cache);
    if (!A) return "";
    const V = A.x - Math.floor(this.x / Y);
    return (
      "Pack · " +
      (V ? (V > 0 ? "→ " : "← ") + Math.abs(V) + " m · " : "") +
      (A.y + 1 - t) +
      " m deep"
    );
  }
  fatalCause;
  recordDamage(A, V = "impact") {
    if (this.stage !== "done") return super.recordDamage(A);
    if (this.immunity > 0) return;
    const q = V === "impact" ? this.collar : this.protection[V],
      g = Math.ceil(A * (1 - yI) * (q ? 1 - UB : 1));
    (this.hp = Math.max(0, this.hp - g)),
      (this.immunity = 1.15),
      super.recordDamage(g),
      this.hp || (this.fatalCause = V);
  }
  dropPack() {
    const A = this.inMine ? this.amount(lV) : 0;
    this.collected.clear(), A && this.collected.add(lV, A);
  }
  respawn(A) {
    this.fatalCause = void 0;
    const V = Math.floor(this.x / Y),
      q = Math.floor((this.y - 0.01) / Y);
    let g = 0;
    for (const M of this.collected.items)
      (g += M.count),
        this.inMine ||
          this.drops.push({
            x: V,
            y: q,
            id: M.id,
            count: M.count,
            cache: !0,
            pickup: "reclaimable",
          });
    this.deaths++,
      (this.lastDeath = {
        cause: A,
        depth: this.depth,
        mine: this.inMine,
        offset: V - Math.floor(AA.lift.x / Y),
        units: g,
      }),
      this.dropPack(),
      this.leave();
  }
  get wading() {
    if (!this.water) return !1;
    const A = Math.ceil(this.y / Y) - 1,
      V = this.water.at(Math.floor(this.x / Y), A);
    return V > 0 && this.y > (A + 1) * Y - V * 2;
  }
  tick(A, V) {
    this.loosePickup = false;
    if (this.instruction) {
      this.story.time += YA;
      if (this.story.time >= fV[this.story.id].end) {
        const next = this.story.next;
        this.story = undefined;
        if (next?.length) {
          this.beginStory(next.shift());
          if (next.length) this.story.next = next;
        }
      }
    } else if (this.story) {
      (this.events.length = 0),
        !fV[this.story.id].manual && (this.story.time += YA),
        (this.vx *= 0.84),
        (this.stepLift = Math.max(0, this.stepLift - 1)),
        (this.squash *= 0.85),
        this.story.time >= fV[this.story.id].end && (this.story = void 0);
      return;
    }
    if (this.scene) {
      this.flightTick(YA);
      return;
    }
    (A.dir || A.down || A.jump || A.pressed || A.up) &&
      (this.chopping = void 0),
      this.productionTick(),
      (this.spilled = 0),
      (this.needsCopper = !1),
      (this.bitWarning = "");
    this.bellContact = null;
    const q = eB(this.levels.drill, this.career.link);
    this.water &&
      ++this.waterTick >= 8 &&
      (this.network?.settle(this),
      this.water.step(this.tiles),
      tickDrowned(this),
      (this.waterTick = 0));
    const yard = this.network?.dispatchYard;
    if (yard && yard.ride !== "none") {
      if (A.pressed) {
        yard.ride = "none";
        yard.ticks = 0;
        this.grace = 0.09;
      } else if (yard.ride !== "waiting") {
        this.events.length = 0;
        this.advanceClock();
        this.vx = this.vy = this.buffer = 0;
        this.dig = null;
        tickDispatch(this);
        this.survey();
        return;
      }
    }
    const g = this.amount(VA),
      M = this.wading,
      B = this.stage === "catch";
    if (
      (M && this.vy > 125 && (this.vy *= 0.91),
      super.tick(A, {
        ...V,
        speed: V.speed * (M ? 0.65 : this.onWalkway ? 1 + qw : 1),
        delay: V.delay * q,
        cut: V.cut * q,
        jump: EC(V.jump, this.levels.drive),
      }),
      this.advanceClock(),
      (this.immunity = Math.max(0, this.immunity - YA)),
      this.stage === "done")
    ) {
      this.hp < Yq && this.hp > 0 && this.site === "lift" && (this.hp = Yq),
        (this.warming =
          this.hp > 0 &&
          this.hp < Yq &&
          !this.immunity &&
          this.grounded &&
          !this.vx &&
          !this.dig &&
          this.construction.nearHearth(this)),
        this.warming
          ? ++this.restTicks >= Math.round(1 / (YA * Ew)) &&
            (this.hp++, (this.restTicks = 0))
          : (this.restTicks = 0);
      tickRoofs(this);
      const C = this.threat;
      if (
        (C &&
          C.phase >= OB &&
          this.recordDamage(C.heat ? KQ.heat : KQ.arc, C.heat ? "heat" : "arc"),
        this.fatalCause)
      ) {
        this.respawn(this.fatalCause);
        return;
      }
    }
    if (
      (B && this.stage === "bench" && (this.tool = "hand"),
      this.swingAxe(),
      this.stage === "done" && !this.rigSalvaged && this.atSalvage)
    ) {
      this.rigSalvaged = !0;
      const C = new Map();
      for (const [I, o] of [
        [VA, 4],
        [CA, 2],
        [oA, 1],
      ]) {
        const i = this.collected.add(I, o);
        i && C.set(I, i),
          i < o &&
            (this.drops.push({ x: hM, y: t + 9, id: I, count: o - i }),
            (this.spilled += o - i));
      }
      C.size &&
        this.events.push({ type: "reward", loot: C, x: this.x, y: this.y - Y });
    }
    this.network &&
      this.stage === "done" &&
      (this.depth >= 6 && this.beginOuting(),
      this.depth === 0 && this.grounded && (this.network.underground = !1),
      this.atLift && this.network.carried.size && this.deliver());
    tickGallery(this, A);
    tickDispatch(this);

    const Q = this.settleDrops();
    this.deliverSteelPlan();
    this.deliverTipPlan();
    markKilometre(this);
    markSecondCrossing(this);
    if (this.network) {
      frostTick(this);
      if (this.network.frost) {
        sumpTick(this);
        clockTick(this);
      }
      if (!this.network.lastSurvey && this.depth >= 2500)
        this.network.lastSurvey = { x: Math.floor(this.x / Y), y: t + 2500 };
    }
    (this.deepestLayer = Math.max(this.deepestLayer, this.layer)),
      !M && this.wading && this.event("splash", 0.72),
      (this.wetTime = M || this.wading ? 3 : Math.max(0, this.wetTime - YA)),
      (this.inMine || this.network?.underground) &&
        this.finds < hg.length &&
        this.lastFind !== this.trip &&
        this.amount(VA) > g + Q &&
        (this.finds++, (this.lastFind = this.trip));
  }
  sell(A, V = !1) {
    const q = xq.find((M) => M.id === A),
      lot = q?.lot ?? 1,
      g = V ? Math.floor(this.amount(A) / lot) * lot : lot;
    return !q || !g || this.amount(A) < g || this.site !== "buyer"
      ? 0
      : (this.collected.set(A, this.amount(A) - g), this.pay(A, g, q));
  }
  deliveryBonus(A) {
    return this.deliveries < 3 && this.deliveries + A >= 3 ? 30 : 0;
  }
  freightQuote(A) {
    let V = 0,
      q = 0;
    if (A && QC.some(({ id: g }) => this.amount(g) !== A.get(g))) return 0;
    for (const g of xq) {
      const M = this.amount(g.id) - (A?.get(g.id) ?? 0);
      if (M < 0) return 0;
      (V += freightValue(g, M)),
        (q += (g.id === PA ? 2 : g.id === CA ? 1 : 0) * M);
    }
    return V + this.deliveryBonus(q);
  }
  get shipment() {
    return this.freightQuote();
  }
  shipPack(A) {
    if (this.site !== "buyer" || !this.freightQuote(A)) return 0;
    if (!A) return xq.reduce((q, g) => q + this.sell(g.id, !0), 0);
    const V = xq.map((q) => ({ g: q, n: this.amount(q.id) - A.get(q.id) }));
    const dirt = V.find((row) => row.g.id === mA);
    const rest = dirt.n % dirt.g.lot;
    dirt.n -= rest;
    // A rearranged full pack may have no free slot for the remainder.
    if (rest && A.add(mA, rest) !== rest) {
      for (const { g, n } of V)
        if (n) this.collected.set(g.id, this.amount(g.id) - n);
    } else this.collected.restore([...A.items]);
    return V.reduce((q, { g, n: M }) => q + (M ? this.pay(g.id, M, g) : 0), 0);
  }
  pay(A, V, q) {
    const g = (A === PA ? 2 : A === CA ? 1 : 0) * V,
      M = freightValue(q, V) + this.deliveryBonus(g);
    return (
      (this.deliveries = Math.min(3, this.deliveries + g)),
      (this.credits += M),
      (this.sales += V),
      (this.lifetime.freight += M),
      M
    );
  }
  recovered = new Set();
  hasPlan(A) {
    const V = this.nextPlan(A);
    return (
      !!V && (V.wreck ? this.recovered.has(V.wreck) : this.blueprints.has(A))
    );
  }
  blueprints = new Set();
  levelOf(A) {
    if (A === "tip") return Number(this.wolframDrill);
    if (A === "steel") return Number(this.steelDrill);
    return A === "copper"
      ? Number(this.copperDrill)
      : A === "heat" || A === "arc"
        ? Number(this.protection[A])
        : this.levels[A];
  }
  nextPlan(A) {
    return nV[A]?.[this.levelOf(A)];
  }
  buyBlueprint(A) {
    const V = this.nextPlan(A);
    return this.site !== "shop" ||
      !V ||
      V.price === undefined ||
      this.blueprints.has(A) ||
      this.credits < V.price
      ? !1
      : ((this.credits -= V.price), this.blueprints.add(A), !0);
  }
  hasParts(A, V) {
    return !!this.nextPlan(A)?.parts.every(([q, g]) => tq(this, q, V) >= g);
  }
  fitted(A) {
    return A === "lining" ? this.works.lined : this[A];
  }
  fittingAvailable(key) {
    return !this.fitted(key) && (!zg[key]?.drawing || !!this.network?.frost?.[key]);
  }
  canFit(A, V) {
    return (
      this.stage === "done" &&
      this.works.built &&
      this.atBench &&
      this.fittingAvailable(A) &&
      zg[A].parts.every(([q, g]) => tq(this, q, V) >= g)
    );
  }
  fit(A, V) {
    if (!this.canFit(A, V) || !fE(this, zg[A].parts, V)) return !1;
    if (A === "lining") {
      this.works.lined = !0;
      for (const q of this.works.furnaces)
        q.heat = Math.min(q.heat, this.works.heatTime - 1);
    } else this[A] = !0;
    return !0;
  }
  craftUpgrade(A, V) {
    return this.stage !== "done" ||
      !this.atBench ||
      !this.hasPlan(A) ||
      !this.hasParts(A, V) ||
      !fE(this, this.nextPlan(A).parts, V)
      ? !1
      : (this.blueprints.delete(A),
        A === "tip"
          ? (this.wolframDrill = true)
          : A === "steel"
            ? (this.steelDrill = true)
            : A === "copper"
              ? (this.copperDrill = !0)
              : A === "heat" || A === "arc"
                ? (this.protection[A] = !0)
                : this.levels[A]++,
        !0);
  }
  craftError(A, V) {
    return this.stage === "saw" && A === "split" && this.atBench
      ? this.amount(RA) >= DM
        ? ""
        : "Need 4 wood"
      : this.stage === "assemble" && A === "ladder" && this.atBench
        ? tq(this, jV, V) >= Pq.ladder.cost
          ? ""
          : "Need 6 planks"
        : this.stage !== "done"
          ? "Finish Bea’s job first"
          : (A === "split" || A === "ladder" || A === "bucket") && !this.atBench
            ? "Use the crafting bench"
            : Object.hasOwn(Pq, A)
              ? DI(A)
                ? So(this, A, V)
                : A === "bucket"
                  ? tq(this, VA, V) >= 3
                    ? ""
                    : "Need 3 scrap"
                  : A === "split"
                    ? tq(this, RA, V)
                      ? ""
                      : "Need 1 wood"
                    : tq(this, jV, V) >= Pq.ladder.cost
                      ? ""
                      : "Need 6 planks"
              : "Use the furnace and press.";
  }
  sawWood(A = 1, V) {
    if (this.craftError("split", V) || !Number.isSafeInteger(A) || A < 1)
      return !1;
    const q = this.stage === "saw";
    if (q && A !== 1) return !1;
    const g = q ? DM : A;
    return g > tq(this, RA, V) ||
      !fE(this, [[RA, g]], V, jV, g * Pq.split.output)
      ? !1
      : (q && (this.stage = "assemble"), !0);
  }
  craft(A, V = 1, q) {
    if (A === "split") return this.sawWood(V, q);
    if (!Number.isSafeInteger(V) || V < 1 || this.craftError(A, q)) return !1;
    if (DI(A)) return Cw(this, A, q, V);
    if (A === "bucket") return fE(this, [[VA, 3 * V]], q, mV, V);
    const g = this.stage === "assemble";
    return (g && V !== 1) ||
      !fE(this, [[jV, Pq.ladder.cost * V]], q, _V, Pq.ladder.output * V)
      ? !1
      : (g && ((this.stage = "fold"), (this.tool = "remove")), !0);
  }
  platformTarget() {
    const A = Math.round(this.y / Y);
    let V = Math.floor(this.x / Y) + this.facing;
    for (; this.tile(V, A) === iV && Math.abs(V - this.x / Y) < 5; )
      V += this.facing;
    return { x: V, y: A };
  }
  platformError({ x: A, y: V }, options = {}) {
    if (this.stage !== "done") return "Finish the greenhouse first.";
    const q = this.spaceError(A, V, false, false, options);
    return (
      q ||
      ((options.stock ?? this.planks)
        ? this.inMine && Math.abs(A - this.cols / 2) <= 1 && V < t && V >= t - 3
          ? "Keep the lift clear."
          : this.water?.at(A, V)
            ? "Build above the water."
            : ""
        : "Need 1 plank.")
    );
  }
  installPlatform(x, y) {
    this.planks--;
    this.tiles[y][x] = iV;
  }
  platform(A) {
    const V = this.platformError(A);
    if (!V) this.installPlatform(A.x, A.y);
    return V;
  }
  removable({ x: A, y: V }, extension = false) {
    if (this.growBedAt(A, V)) return hC(this, { x: A, y: V });
    const q = this.benchAt(A, V);
    return q && (this.stage === "fold" || this.stage === "done")
      ? Math.hypot(q.x + 1 - this.x / Y, q.y - this.y / Y) <= 5
      : !Number.isInteger(A) ||
          !Number.isInteger(V) ||
          A < 0 ||
          A >= this.cols ||
          V < 0 ||
          V >= this.rows ||
          (!extension && !hC(this, { x: A, y: V }))
        ? !1
        : AE(this, { x: A, y: V })
          ? !0
          : this.stage !== "done"
            ? !1
            : this.network?.facilities.locker(A, V) ||
                this.network?.occupied(A, V) ||
                this.construction.at(A, V)
              ? !0
              : !this.inMine &&
                  ((this.pantry !== "sealed" &&
                    A === TA.hatch &&
                    V >= t &&
                    V < t + oC) ||
                    (A >= KA &&
                      A <= DA &&
                      V >= t &&
                      V < ZA &&
                      (A === KA || V === t)) ||
                    (this.sheltered &&
                      A >= gA.ladder &&
                      A <= gA.hatchEnd &&
                      V >= gA.deck &&
                      V <= gA.deck + 2 &&
                      (A === gA.ladder || V === gA.deck)))
                ? !1
                : this.lockerCell({ x: A, y: V }) ||
                  this.tile(A, V) === iV ||
                  this.onLadder(A, V) ||
                  this.placedSolids.has(V * this.cols + A);
  }
  removeTarget() {
    if (this.canStripLocker && this.atLocker)
      return { x: TA.locker, y: TA.lower - 1 };
    const A = this.bench;
    if (A && (this.canUseBench(A) || this.stage === "fold"))
      return { x: A.x, y: A.y - 1 };
    const V = Math.floor(this.x / Y),
      q = Math.floor(this.y / Y);
    let g;
    for (const M of [0, -1, -2, 1, -3, 2, -4, 3])
      for (const B of [
        this.facing,
        0,
        -this.facing,
        this.facing * 2,
        -this.facing * 2,
      ]) {
        const Q = { x: V + B, y: q + M };
        if (this.removable(Q)) {
          if (!AE(this, Q)) return Q;
          g ??= Q;
        }
      }
    return g;
  }
  dismantle(A = this.removeTarget()) {
    if (!A || !this.removable(A)) {
      if (
        A &&
        this.stage === "done" &&
        Number.isInteger(A.x) &&
        Number.isInteger(A.y) &&
        hC(this, A) &&
        solidTool(this.tile(A.x, A.y))
      )
        return "Use the drill on older blocks and natural terrain.";
      return "Move within 5 blocks of something you can dismantle.";
    }
    const bed = this.growBedAt(A.x, A.y);
    if (bed) {
      this.packGrowBed(bed);
      return "";
    }
    const V = AE(this, A);
    if (V) return ri(this, V);
    const tool = removalTool(this, A);
    if (tool) return placeRemovalRun(this, tool, A, A).error;
    const q = this.construction.at(A.x, A.y);
    if (q) {
      const error = this.construction.warehouse.blocked(q);
      if (error) return error;
      if (!this.collected.add(XV[q.key])) return "Backpack full.";
      this.takeStructure(q);
      return "";
    }
    const g = this.network?.facilities.locker(A.x, A.y);
    if (g)
      return !g.opened || g.grid.size
        ? "Empty the locker first."
        : this.collected.add(VA)
          ? ((g.removed = !0), this.network?.loosen(this, g.x, g.y - 3), "")
          : "Make room for 1 scrap.";
    const M = this.network?.occupied(A.x, A.y);
    if (this.network && M)
      return (
        this.network.stops.splice(this.network.stops.indexOf(M), 1),
        this.collect(vV, A.x, A.y),
        ""
      );
    if (this.lockerCell(A)) return this.stripLocker();
    const B = this.benchAt(A.x, A.y);
    if (B)
      return this.collected.add(lV)
        ? this.stage === "fold" && !this.collected.add(fq, uV.length)
          ? (this.collected.set(lV, this.amount(lV) - 1),
            "Make room for the bench and grow beds.")
          : (this.benches.splice(this.benches.indexOf(B), 1),
            this.stage === "fold"
              ? ((this.stage = "beds"), (this.tool = "bed"))
              : (this.tool = "bench"),
            "")
        : "Make room for the folding bench.";
    return "Choose a piece to dismantle.";
  }
  takeStructure(piece) {
    this.construction.remove(piece);
    if (piece.key === "walkway") {
      this.tiles[piece.y][piece.x] = 0;
      this.checkFurnitureSupport(piece.x, piece.y);
    }
    for (const { x, y } of wM(piece)) this.network?.loosen(this, x, y - 1);
    this.grounded = this.supported();
    this.dig = null;
  }
  ground() {
    return {
      drops: this.drops,
      tiles: this.tiles,
      ladders: [...this.ladders],
      ...(this.placedSolids.size
        ? { placedSolids: [...this.placedSolids] }
        : {}),
      structures: [...this.construction.pieces],
      stock: this.construction.warehouse.stock,
      seen: packSurvey(this.discovered, this.cols * this.rows),
    };
  }
  loadGround(A) {
    (this.drops = A.drops),
      (this.tiles = A.tiles),
      (this.ladders = new Set(A.ladders)),
      (this.placedSolids = new Set(A.placedSolids)),
      (this.construction = YM.restore(
        A.tiles,
        A.structures,
        this.ladders,
        A.stock,
        this.works,
      )),
      (this.restTicks = 0),
      (this.warming = !1),
      this.discovered.clear();
    for (const V of unpackSurvey(A.seen, this.cols * this.rows))
      this.discovered.add(V);
  }
  arrive(A, V) {
    this.weakIce = undefined;
    const yard = this.network?.dispatchYard;
    if (yard) {
      yard.ride = "none";
      yard.ticks = 0;
    }
    (this.chopping = void 0),
      (this.wetTime = 0),
      (this.x = A),
      (this.y =
        (V ?? (this.inMine ? t : rA(Math.floor(A / Y), this.groveSeed))) * Y),
      (this.vx = this.vy = this.buffer = this.grace = this.stepLift = 0),
      (this.climbing = this.jet = !1),
      (this.grounded = !0),
      (this.facing = 1),
      (this.seam = undefined),
      (this.dig = null),
      (this.events.length = 0),
      this.survey();
  }
  descend(A = "ridge") {
    if (
      this.network ||
      !this.copperDrill ||
      (A === "glass" && !this.logs) ||
      this.site !== "lift" ||
      !this.hasOreSpace ||
      this.credits < tE
    )
      return !1;
    (this.credits -= tE),
      (this.tool = "hand"),
      (this.zone = A),
      (this.logged = !1),
      (this.surface = this.ground());
    const V = lo(++this.trip, A);
    return (
      (this.water = V.water),
      (this.waterTick = 0),
      (this.mapped = -1),
      this.explored.clear(),
      this.loadGround({ tiles: V.tiles, ladders: [], seen: [], drops: [] }),
      this.arrive((bq + 0.5) * Y),
      !0
    );
  }
  returnHome() {
    return this.network
      ? !this.atStop || !this.network.safe(this, this.atStop)
        ? !1
        : (this.arrive(AA.lift.x), this.deliver(), (this.hp = Yq), !0)
      : this.atLift
        ? (this.escort && (this.career.outcome = "home"),
          this.dispatch &&
            ((this.career.outcome = "assigned"),
            (this.career.assignedTrip = this.trip)),
          this.pending && (this.logs++, (this.credits += this.pending)),
          this.leave(),
          !0)
        : !1;
  }
  rescue() {
    if (
      this.stage !== "done" ||
      this.atLift ||
      (!this.inMine && this.y <= t * Y)
    )
      return !1;
    if (this.network) {
      const A = Math.floor(this.x / Y),
        V = Math.ceil(this.y / Y) - 1;
      for (const { id: q, count: g } of this.collected.items)
        this.drops.push({
          x: A,
          y: V,
          id: q,
          count: g,
          cache: !0,
          pickup: "reclaimable",
        });
    }
    return this.dropPack(), this.leave(), !0;
  }
  leave() {
    (this.hp = Yq),
      (this.immunity = 0),
      (this.pending = 0),
      (this.logged = this.escort = this.dispatch = !1),
      this.surface && this.loadGround(this.surface),
      (this.surface = void 0),
      (this.water = this.bankWater),
      this.network
        ? (this.network.carried.clear(), (this.network.underground = !1))
        : this.explored.clear(),
      this.arrive(AA.lift.x),
      (this.facing = -1);
  }
  serialize(A) {
    return JSON.stringify({
      version: 1,
      network: this.network?.snapshot(),
      build: uQ,
      declines: this.declines,
      deepestLayer: this.deepestLayer,
      codexRead: [...this.codexRead],
      heard: [...this.heard],
      story: this.story,
      hp: this.hp,
      deaths: this.deaths,
      clock: this.clock,
      scenery: this.scenery,
      broadcast: this.broadcast ?? undefined,
      immunity: this.immunity,
      protection: this.protection,
      groveSeed: this.groveSeed,
      stumps: [...this.stumps],
      fallingTree: this.fallingTree,
      copperDrill: this.copperDrill,
      steelDrill: this.steelDrill,
      wolframDrill: this.wolframDrill,
      blueprints: [...this.blueprints],
      recovered: [...this.recovered],
      niaCalled: this.niaCalled,
      growing: this.growing,
      tomatoes: this.tomatoes,
      benches: this.benches,
      beds: [...this.beds],
      growBeds: this.growBeds,
      rigSalvaged: this.rigSalvaged,
      solo: this.solo,
      sheltered: this.sheltered,
      drillLost: this.drillLost,
      hasBluff: this.hasBluff,
      broadcasting: this.broadcasting,
      pantry: this.pantry,
      shortRoute: this.shortRoute,
      outcrops: true,
      streambed: this.network ? true : undefined,
      lockerScrapped: this.lockerScrapped,
      landerRecycled: this.landerRecycled,
      capsuleRecycled: this.capsuleRecycled,
      wreck: this.wreck,
      crash: this.crash,
      arrival: this.arrival,
      bankWater: this.inMine ? this.bankWater.snapshot() : void 0,
      hotbar: this.hotbar,
      pinnedPatterns: this.pinnedPatterns?.length ? this.pinnedPatterns : undefined,
      tool: this.tool,
      pending: this.pending,
      escort: this.escort,
      dispatch: this.dispatch,
      water: this.water?.snapshot(),
      waterTick: this.waterTick,
      weakIce: this.weakIce?.size ? [...this.weakIce] : undefined,
      explored: packSurvey(this.explored, this.cols * this.rows),
      finds: this.finds,
      lastFind: this.lastFind,
      beaX: this.beaX,
      career: this.career,
      bonusTicks: this.bonusTicks,
      savedAt: A,
      works: this.works,
      lens: this.lens,
      counterweight: this.counterweight,
      collar: this.collar,
      array: this.array,
      zone: this.zone,
      logs: this.logs,
      logged: this.logged,
      ground: this.ground(),
      surface: this.surface,
      stage: this.stage,
      x: this.x,
      y: this.y,
      facing: this.facing,
      goldX: this.goldX,
      throwTime: this.throwTime,
      mined: this.mined,
      lifetime: this.lifetime,
      collected: this.collected.items,
      inventoryVersion: 2,
      levels: this.levels,
      deliveries: this.deliveries,
      credits: this.credits,
      sales: this.sales,
      trip: this.trip,
    });
  }
  static restore(A, V) {
    const q = JSON.parse(A);
    if (q?.build !== uQ) throw Error("Incompatible shift");
    if (
      !Number.isInteger(q.groveSeed) ||
      q.groveSeed < 0 ||
      q.groveSeed > 4294967295
    )
      throw Error("Invalid grove");
    const g = new NA(q.groveSeed),
      M = (K) => Number.isSafeInteger(K) && K >= 0;
    if (
      !M(q.hp) ||
      !q.hp ||
      q.hp > Yq ||
      !M(q.deaths) ||
      !Number.isFinite(q.clock) ||
      q.clock < 0 ||
      !Number.isFinite(q.immunity) ||
      q.immunity < 0 ||
      q.immunity > 1.15 ||
      typeof q.protection?.heat != "boolean" ||
      typeof q.protection.arc != "boolean"
    )
      throw Error("Invalid vitals");
    (g.hp = q.hp),
      (g.deaths = q.deaths),
      (g.clock = q.clock),
      (g.immunity = q.immunity),
      (g.protection = q.protection);
    const B = !!q.surface,
      Q = B ? cq : CV,
      C = B ? Go : EM,
      I = (K) => M(K) && K < C * Q,
      o = (K, l = CV, p = EM) =>
        Array.isArray(K?.tiles) &&
        K.tiles.length === p &&
        K.tiles.every(
          (R) =>
            Array.isArray(R) &&
            R.length === l &&
            R.every(
              (j) =>
                M(j) &&
                (j <= iV || j === PV || j === Bq || yE.has(j) || UV.has(j)),
            ),
        ) &&
        validPlacedSolids(K, l, p) &&
        Array.isArray(K.drops) &&
        K.drops.length <= l * p &&
        K.drops.every(
          (R) =>
            FQ(R.id) &&
            (R.cache === void 0 || R.cache === !0) &&
            (R.pickup === void 0 ||
              R.pickup === "waiting" ||
              R.pickup === "reclaimable") &&
            M(R.x) &&
            R.x < l &&
            M(R.y) &&
            R.y < p &&
            M(R.count) &&
            R.count > 0 &&
            R.count <= $(R.id).stack,
        ) &&
        Array.isArray(K.ladders) &&
        K.ladders.every((R) => M(R) && R < l * p) &&
        Array.isArray(K.seen) &&
        K.seen.every((R) => M(R) && R < l * p);
    // Decode the original bitsets before replacing a seal. With the same
    // column count, every existing index still refers to the same square.
    const activeSize = Q * q.ground?.tiles?.length;
    q.explored = unpackSurvey(q.explored, activeSize);
    if (q.ground) q.ground.seen = unpackSurvey(q.ground.seen, activeSize);
    if (q.surface)
      q.surface.seen = unpackSurvey(q.surface.seen, CV * q.surface.tiles?.length);
    const oldGround = q.surface ?? q.ground;
    const upgradeWorks = oldGround?.tiles?.length < t + 2106;
    const upgradeFrost = oldGround?.tiles?.length < EM;
    if (o(oldGround, CV, t + 704 + 2))
      extendKilometre(oldGround.tiles, q.groveSeed);
    if (o(oldGround, CV, t + 1304 + 2))
      extendReturn(oldGround.tiles, q.groveSeed);
    if (o(oldGround, CV, t + 2104 + 2))
      extendRefrigeration(oldGround.tiles, q.groveSeed);
    function i(K, l) {
      const p = l ? cq : CV,
        R = t + (l ? 120 : 214);
      if (!o(K, p, R + 2)) return;
      const j = l ? iw(q.trip, q.zone) : pQ(q.groveSeed, !!q.network);
      if (!l && q.network) {
        const x = new Cg(j);
        if (
          (new GM(q.groveSeed, g.collected).carve(j, x, false),
          Array.isArray(q.water?.wet))
        )
          for (const L of x.snapshot().wet)
            L[0] >= R * p && q.water.wet.push(L);
      }
      const T = new Set(K.seen);
      for (let x = t; x < R; x++)
        for (let L = 0; L < p; L++) {
          const P = K.tiles[x][L];
          if (
            P === PV ||
            P === Bq ||
            P === OA ||
            P === IV ||
            (Pg(P) && !T.has(x * p + L))
          ) {
            const H = l ? Lg(L, x, q.zone) : mA;
            K.tiles[x][L] = H === OA && P === IV ? IV : H;
          }
        }
      K.tiles.splice(R, 2, ...j.slice(R));
    }
    const h = (q.surface ?? q.ground)?.tiles?.length === t + 216;
    if (
      (i(q.surface ?? q.ground, !1),
      B && i(q.ground, !0),
      q.version !== 1 ||
        !o(q.ground, Q, C) ||
        (q.surface && !o(q.surface)) ||
        ![
          "offer",
          "dig",
          "gold",
          "patch",
          "catch",
          "bench",
          "saw",
          "assemble",
          "fold",
          "beds",
          "ladder",
          "report",
          "done",
        ].includes(q.stage) ||
        !Number.isFinite(q.x) ||
        !Number.isFinite(q.y) ||
        q.x < 0 ||
        q.x > Q * Y ||
        q.y < 0 ||
        q.y > C * Y ||
        ![1, -1].includes(q.facing) ||
        !Number.isInteger(q.goldX) ||
        q.goldX < -1 ||
        q.goldX >= CV ||
        !Number.isFinite(q.throwTime) ||
        !q.levels ||
        (q.surface && q.stage !== "done") ||
        (q.planks !== void 0 && !M(q.planks)) ||
        ![q.mined, q.deliveries, q.credits, q.sales, q.trip].every(M) ||
        !Array.isArray(q.collected))
    )
      throw Error("Unreadable shift");
    if (
      !["ridge", "glass"].includes(q.zone) ||
      !M(q.logs) ||
      (!q.network && q.logs > q.trip) ||
      typeof q.logged != "boolean"
    )
      throw Error("Incompatible shift");
    // While on a separate dive the surface is saved directly, bypassing ground().
    if (q.surface && q.surface.seen.length > CV * EM / 20)
      q.surface.seen = packSurvey(new Set(q.surface.seen), CV * EM);
    (g.zone = q.zone), (g.logs = q.logs), (g.logged = q.logged);
    const w = [];
    g.works = lB.restore(q.works, w);
    for (const K of ["lens", "counterweight", "collar", "array"]) {
      if (q[K] !== void 0 && typeof q[K] != "boolean")
        throw Error("Invalid fitting");
      g[K] = q[K] ?? !1;
    }
    if (
      (q.career &&
        q.career.heardFinn === void 0 &&
        typeof q.career.heardKit == "boolean" &&
        (q.career.heardFinn = q.career.heardKit),
      (g.career = RB.restore(q.career)),
      !M(q.bonusTicks) || q.bonusTicks > 3)
    )
      throw Error("Invalid clock");
    (g.bonusTicks = q.bonusTicks),
      g.loadGround(q.ground),
      (q.surface
        ? YM.restore(
            q.surface.tiles,
            q.surface.structures,
            q.surface.ladders,
            q.surface.stock,
            g.works,
          )
        : g.construction
      ).warehouse.restoreFeeders(g.works),
      (g.surface = q.surface),
      (g.stage = q.stage);
    for (const K of [
      "x",
      "y",
      "facing",
      "goldX",
      "throwTime",
      "mined",
      "deliveries",
      "credits",
      "sales",
      "trip",
    ])
      g[K] = q[K];
    if (q.network) {
      if (q.surface) throw Error("Conflicting terrain");
      if (
        ((g.network = GM.restore(g, q.network)),
        g.logs !== g.network.surveyed.size || g.logged !== q.logged)
      )
        throw Error("Invalid survey log");
    }
    g.lifetime = Ui(q.lifetime, g.mined, g.depth);
    for (const K of Object.keys(g.levels)) {
      if (
        !Number.isInteger(q.levels[K]) ||
        q.levels[K] < 0 ||
        q.levels[K] > nV[K].length
      )
        throw Error("Invalid upgrade");
      g.levels[K] = q.levels[K];
    }
    q.works.version === void 0 &&
      q.works.built &&
      q.works.belt === !0 &&
      (g.credits += 75),
      g.collected.restore(q.collected);
    const G = [[jV, q.planks ?? 0]];
    if (
      (h &&
        q.pantry === "seeds" &&
        !["ladder", "report", "done"].includes(q.stage) &&
        !g.amount(dq) &&
        G.push([dq, 1]),
      q.inventoryVersion === void 0)
    ) {
      if (!["none", "empty", "full"].includes(q.bucket))
        throw Error("Invalid bucket");
      G.push(
        [_V, q.kits],
        [vV, q.network ? q.network.kits : 0],
        [
          lV,
          !q.bench &&
          ["bench", "beds", "ladder", "report", "done"].includes(q.stage)
            ? 1
            : 0,
        ],
        [fq, q.stage === "beds" ? uV.length - q.beds?.length : 0],
        [q.bucket === "full" ? RV : mV, q.bucket === "none" ? 0 : 1],
      );
    } else if (q.inventoryVersion !== 2)
      throw Error("Invalid inventory version");
    for (const [K, l] of G) {
      if (!M(l)) throw Error("Invalid supply count");
      if (!l) continue;
      if (g.amount(K)) throw Error("Duplicate supply inventory");
      const p = $(K).stack,
        R = l - g.collected.add(K, l);
      if (g.drops.length + Math.ceil(R / p) > Q * C)
        throw Error("Invalid supply count");
      const j = Math.max(0, Math.min(Q - 1, Math.floor(g.x / Y))),
        T = Math.max(0, Math.min(C - 1, Math.ceil(g.y / Y) - 1));
      for (let x = R; x > 0; x -= p)
        g.drops.push({
          id: K,
          x: j,
          y: T,
          count: Math.min(x, p),
          pickup: "reclaimable",
        });
    }
    for (const K of w) {
      const l = Math.floor(AA.foundry.x / Y),
        p = K.count - g.collected.add(K.id, K.count);
      p &&
        (g.surface ?? g).drops.push({
          id: K.id,
          x: l,
          y: rA(l) - 1,
          count: p,
          pickup: "reclaimable",
        });
    }
    if (
      g.works.built &&
      (q.works.version === 2 || q.works.version === void 0)
    ) {
      const K = q.works.tiles.filter(Boolean).length,
        l = q.works.spares.foundation ?? 0;
      if (!M(l) || l > g.works.tiles.length * 5)
        throw Error("Invalid workshop");
      const p = q.works.version === 2 ? Math.floor((K + l) / 5) : K,
        R = Math.floor(AA.foundry.x / Y),
        j = (g.surface ?? g).drops;
      for (let T = p - g.collected.add(VA, p); T > 0; ) {
        const x = Math.min(T, $(VA).stack);
        j.push({ id: VA, x: R, y: rA(R) - 1, count: x, pickup: "reclaimable" }),
          (T -= x);
      }
    }
    if (!Number.isFinite(q.beaX) || q.beaX < IC || q.beaX > _E)
      throw Error("Invalid farmer position");
    if (
      ((g.beaX = q.beaX),
      !M(q.finds) ||
        q.finds > hg.length ||
        !M(q.lastFind) ||
        q.lastFind > q.trip ||
        !Array.isArray(q.explored) ||
        !q.explored.every(I) ||
        !M(q.waterTick) ||
        q.waterTick >= 8)
    )
      throw Error("Invalid expedition");
    if (g.network) {
      const K = g.network.carried,
        l = [...K].reduce(
          (p, R) =>
            p + (R === "glass" && q.escort ? 0 : g.network.sites[R].relay.fee),
          0,
        );
      if (
        typeof q.escort != "boolean" ||
        typeof q.dispatch != "boolean" ||
        q.pending !== l ||
        K.has("glass") !== (q.escort || q.dispatch) ||
        (q.escort && (q.dispatch || g.career.link === 2)) ||
        g.network.surveyed.has("glass") !== (g.career.outcome !== "missing")
      )
        throw Error("Invalid survey cargo");
    } else if (
      typeof q.escort != "boolean" ||
      typeof q.dispatch != "boolean" ||
      (q.pending !== 0 && q.pending !== g.target?.fee) ||
      ((q.escort || q.dispatch || q.pending) &&
        (!g.inMine || !g.logged || !g.target)) ||
      ((q.escort || q.dispatch) &&
        (g.zone !== "glass" || g.career.outcome !== "missing")) ||
      (q.escort && (q.pending || q.dispatch || g.career.link === 2)) ||
      (q.dispatch && !q.pending)
    )
      throw Error("Invalid return manifest");
    if (
      ((g.pending = q.pending),
      (g.escort = q.escort),
      (g.dispatch = q.dispatch),
      (g.finds = q.finds),
      (g.lastFind = q.lastFind),
      (g.explored = new Set(q.explored)),
      B && (g.water = Cg.restore(g.tiles, q.water)),
      (g.waterTick = q.waterTick),
      typeof q.solo != "boolean" ||
        typeof q.wreck != "boolean" ||
        !Number.isFinite(q.crash) ||
        q.crash < 0 ||
        q.crash > JE ||
        (q.solo && (!q.wreck || g.stage !== "offer")) ||
        (!q.solo && q.crash))
    )
      throw Error("Invalid landing");
    if (
      !M(q.declines) ||
      ![1, 2, 3, 4, 5, 6, 7].includes(q.deepestLayer) ||
      !Array.isArray(q.codexRead) ||
      q.codexRead.length > 100 ||
      q.codexRead.some((K) => typeof K != "string" || K.length > 50)
    )
      throw Error("Invalid field records");
    (g.declines = q.declines), (g.deepestLayer = q.deepestLayer);
    for (const K of q.codexRead) g.codexRead.add(K === "Kit" ? "Finn" : K);
    if (
      ((g.solo = q.solo),
      (g.sheltered = q.sheltered === !0),
      (g.broadcasting = q.broadcasting === !0),
      !["sealed", "open", "seeds"].includes(q.pantry) ||
        (q.pantry !== "sealed" && !g.broadcasting))
    )
      throw Error("Invalid food store");
    (g.pantry = q.pantry),
      (g.shortRoute = q.shortRoute === true),
      (g.lockerScrapped = q.lockerScrapped === !0),
      (g.crash = q.crash),
      (g.wreck = q.wreck);
    for (const K of ["landerRecycled", "capsuleRecycled"]) {
      if (q[K] !== void 0 && typeof q[K] != "boolean")
        throw Error("Invalid pod salvage");
      g[K] = q[K] === !0;
    }
    if (
      ((g.hasBluff = g.wreck && q.hasBluff === !0),
      q.drillLost === void 0 && g.solo && !g.sheltered
        ? g.prepareImpact()
        : (g.drillLost = g.solo && q.drillLost === !0),
      (g.landerRecycled && (!g.wreck || g.drillLost || g.crash)) ||
        (g.capsuleRecycled &&
          (!g.wreck || g.stage !== "done" || !g.broadcasting)))
    )
      throw Error("Invalid pod salvage");
    const U =
      q.benches === void 0 ? (q.bench === void 0 ? [] : [q.bench]) : q.benches;
    if (
      !Array.isArray(U) ||
      U.length > (CV * EM) / 4 ||
      (q.bench !== void 0 && q.benches !== void 0) ||
      (g.stage !== "done" &&
        U.length !== Number(["saw", "assemble", "fold"].includes(g.stage)))
    )
      throw Error("Invalid benches");
    const a = new Set();
    for (const K of U) {
      const { x: l, y: p } = K ?? {};
      if (!M(l) || l + 1 >= CV || !M(p) || p < 2 || p >= EM)
        throw Error("Invalid bench");
      for (const R of [p - 1, p - 2])
        for (const j of [l, l + 1]) {
          const T = R * CV + j;
          if (a.has(T)) throw Error("Overlapping benches");
          a.add(T);
        }
      g.benches.push({ x: l, y: p });
    }
    if (
      !Array.isArray(q.beds) ||
      q.beds.length > uV.length ||
      q.beds.some((K) => !uV.includes(K))
    )
      throw Error("Invalid beds");
    for (const K of q.beds) g.beds.add(K);
    if (
      g.beds.size !== q.beds.length ||
      (g.stage === "beds" && g.beds.size === uV.length)
    )
      throw Error("Invalid beds");
    if (
      typeof q.copperDrill != "boolean" ||
      (q.steelDrill !== undefined && typeof q.steelDrill !== "boolean") ||
      (q.wolframDrill !== undefined && typeof q.wolframDrill !== "boolean") ||
      (q.wolframDrill && !q.steelDrill) ||
      (q.steelDrill && !q.copperDrill) ||
      (g.inMine && !q.copperDrill) ||
      !(
        q.growing === -1 ||
        (Number.isFinite(q.growing) && q.growing >= 0 && q.growing <= BB)
      ) ||
      !M(q.tomatoes) ||
      q.tomatoes > 3 ||
      (q.growing === 0) != q.tomatoes > 0 ||
      typeof q.rigSalvaged != "boolean"
    )
      throw Error("Invalid surface progress");
    if (
      ((g.copperDrill = q.copperDrill),
      (g.wolframDrill = q.wolframDrill ?? false),
      (g.steelDrill = q.steelDrill ?? false),
      !Array.isArray(q.recovered) || q.recovered.length > UM.length)
    )
      throw Error("Invalid wreck log");
    for (const K of q.recovered) {
      if (!UM.includes(K) || g.recovered.has(K))
        throw Error("Invalid wreck log");
      g.recovered.add(K);
    }
    for (const K of UM)
      if (g.levelOf(Cq[K].key) === 2 && !g.recovered.has(K))
        throw Error("Missing wreck log");
    if (!Array.isArray(q.blueprints) || q.blueprints.length > og.length)
      throw Error("Invalid blueprints");
    for (const K of q.blueprints) {
      if (
        !og.includes(K) ||
        g.blueprints.has(K) ||
        (K === "tip"
          ? !g.steelDrill || g.wolframDrill
          : K === "steel"
            ? !g.copperDrill || g.steelDrill
            : g.nextPlan(K)?.price === void 0)
      )
        throw Error("Invalid blueprint");
      g.blueprints.add(K);
    }
    if (
      ((g.niaCalled = q.niaCalled ?? g.bucket !== "none"),
      typeof g.niaCalled != "boolean")
    )
      throw Error("Invalid service call");
    g.hotbar = vi(q.hotbar);
    g.pinnedPatterns = restorePatternPins(q.pinnedPatterns);
    let s = q.tool === "workshop" && !g.workshopUnlocked ? "hand" : q.tool;
    if (
      (g.stage === "done" &&
        Yg(s) &&
        s !== "dirt" &&
        !g.amount(Wq[s]) &&
        (s = "hand"),
      g.stage === "done" &&
        [
          "bench",
          "bucket",
          "bed",
          "sensor",
          "sounding",
          "tomato",
          "drink",
        ].includes(s) &&
        !g.tools.includes(s) &&
        (s = "hand"),
      !g.tools.includes(s))
    )
      throw Error("Invalid tool");
    if (
      ((g.tool = s),
      (g.growing = q.growing),
      (g.tomatoes = q.tomatoes),
      (g.rigSalvaged = q.rigSalvaged),
      !Array.isArray(q.stumps) || q.stumps.length > g.trees.length)
    )
      throw Error("Invalid stumps");
    for (const [K, l] of q.stumps) {
      if (
        !g.trees.some((p) => p.column === K) ||
        g.stumps.has(K) ||
        !Number.isFinite(l) ||
        l <= 0 ||
        l > Ig
      )
        throw Error("Invalid stump");
      g.stumps.set(K, l);
    }
    if (q.fallingTree !== undefined) {
      const { column, direction, ticks } = q.fallingTree ?? {};
      if (
        g.stumps.get(column) !== Ig ||
        (direction !== 1 && direction !== -1) ||
        !Number.isInteger(ticks) ||
        ticks < 0 ||
        ticks >= treeFallTicks
      )
        throw Error("Invalid falling tree");
      g.fallingTree = { column, direction, ticks };
    }
    if (
      !Number.isFinite(q.arrival) ||
      q.arrival < 0 ||
      q.arrival > (g.solo ? iM : XC) ||
      (q.arrival &&
        (g.crash ||
          (g.solo
            ? !g.broadcasting
            : g.stage !== "done" || !g.niaPresent || g.inMine)))
    )
      throw Error("Invalid arrival");
    g.arrival = q.arrival;
    g.scenery = SurfaceSignal.restore(q.scenery, g);
    const S = new Set(Object.keys(fV));
    if (
      (Array.isArray(q.heard) &&
        (q.heard = q.heard.filter((K) => K !== "crops" && K !== "potatoes")),
      ["crops1", "crops2", "crops3", "flub", "potatoes1", "potatoes2"].includes(
        q.story?.id,
      ) && (q.story = void 0),
      q.heard !== void 0)
    ) {
      if (!Array.isArray(q.heard) || q.heard.length > S.size)
        throw Error("Invalid conversations");
      for (const K of q.heard) {
        if (!S.has(K)) throw Error("Invalid encounter");
        if (Object.hasOwn(boatStories, K) && !boatAvailable(g, K))
          throw Error("Invalid town conversation");
        g.heard.add(K);
      }
    }
    if (q.story !== void 0 && !(g.sheltered && q.story?.id === "wood")) {
      const K = q.story?.id;
      if (
        g.scene ||
        typeof K != "string" ||
        !Object.hasOwn(fV, K) ||
        !g.heard.has(K) ||
        (fV[K].manual && (!Number.isInteger(q.story.time) || !boatInReach(g, K))) ||
        !Number.isFinite(q.story.time) ||
        q.story.time < 0 ||
        q.story.time >= fV[K].end
      )
        throw Error("Invalid conversation");
      g.story = { id: K, time: q.story.time };
      const next = q.story.next;
      if (next !== undefined) {
        if (!g.instruction || !Array.isArray(next) || next.length >= beaInstructions.length ||
            new Set(next).size !== next.length ||
            next.some(id => !beaInstructions.includes(id) || g.heard.has(id)))
          throw Error("Invalid instructions");
        g.story.next = next;
      }
    }
    return (
      (g.bankWater = Cg.restore(
        g.surface?.tiles ?? g.tiles,
        g.inMine ? q.bankWater : q.water,
      )),
      g.inMine || (g.water = g.bankWater),
      g.network &&
        (g.network.facilities =
          q.network.facilities === void 0
            ? ZE.migrate(g)
            : ZE.restore(g, q.network.facilities, upgradeWorks)),
      g.restoreGrowBeds(q.growBeds),
      restoreCoalRun(g, q.network?.shafts),
      g.network &&
        !q.network.ironSeams &&
        addIronSeams(g.tiles, g.network.shafts, g.groveSeed, g),
      restoreGallery(g, q.network?.gallery),
      restoreRoofs(g, q.network?.roofs),
      restoreDrowned(g, q.network?.drowned),
      restoreSilver(g, q.network?.silverSeams),
      restoreDispatch(g, q.network?.dispatchYard),
      restoreKilometre(g, q.network?.kilometre),
      restoreSecondCrossing(g, q.network?.second),
      restoreForks(g, q.outcrops),
      restoreStreambed(g, q.streambed),
      restoreFreightLines(g, q.network?.crossings, upgradeWorks),
      restoreRefrigeration(g, q.network?.frost, upgradeFrost),
      restoreWeakIce(g, q.weakIce),
      restoreBroadcast(g, q.broadcast),
      (g.grounded = g.supported()),
      V !== void 0 &&
        Number.isFinite(q.savedAt) &&
        g.away((V - q.savedAt) / 1e3),
      g
    );
  }
}
