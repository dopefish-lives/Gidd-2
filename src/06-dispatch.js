// Floor-relative coordinates. The 17 roller cells span 16 centre-to-centre steps.
const yardDwell = 300,
  yardTravel = 540,
  yardTransfer = 78,
  yardHalf = yardDwell + yardTravel;
function placeDispatch(map, water, net, shift) {
  const roll = LA(Math.imul(net.seed ^ 6, 0x9e3779b1) ^ 0x10f),
    offset = roll(108 * 56);
  search: for (let n = 0; n < 108 * 56; n++) {
    const pos = (n + offset) % (108 * 56),
      x = so + 3 + (pos % 108),
      y = t + 620 + Math.floor(pos / 108);
    const ores = [];
    for (let j = y - 7; j <= y + 5; j++)
      for (let i = x; i < x + 37; i++) {
        const index = j * CV + i,
          id = map[j][i];
        if (water.at(i, j)) continue search;
        if (Pg(id)) {
          ores.push(id);
          if (ores.length > 37) continue search;
        } else if (![0, OA, IV, PV, Bq].includes(id)) continue search;
        if (
          shift &&
          (shift.tile(i, j) !== id ||
            shift.water.at(i, j) ||
            shift.explored.has(index) ||
            shift.discovered.has(index) ||
            shift.construction.at(i, j) ||
            shift.onLadder(i, j) ||
            shift.bedAt(i, j) ||
            shift.benchAt(i, j) ||
            shift.network.stops.some(
              (p) => p.x === i && Math.abs(p.y - j) <= 2,
            ) ||
            shift.drops.some((p) => p.x === i && p.y === j) ||
            (Math.abs(shift.x / Y - i) < 2 && Math.abs(shift.y / Y - j) < 3))
        )
          continue search;
      }
    const tiles = shift?.tiles ?? map,
      liquid = shift?.water ?? water;
    for (let i = 0; i < 37; i++) {
      const belt = i >= 10 && i <= 26;
      for (let j = -7; j <= 5; j++) {
        const trench = belt && j > 0 && j < 5;
        tiles[y + j][x + i] =
          belt && j === 0 ? iV : trench || (j < 0 && j > -7) ? 0 : OA;
        if (trench) liquid.cells[(y + j) * CV + x + i] = mB;
      }
    }
    ores.forEach((id, i) => (tiles[y + 5][x + i] = id));
    return {
      x,
      y,
      phase: 0,
      park: false,
      archive: false,
      board: false,
      scrapped: false,
      ride: "none",
      ticks: 0,
      from: 0,
    };
  }
  return null;
}
function restoreDispatch(game, r) {
  if (!game.network) return;
  if (r === undefined) {
    const map = pQ(game.groveSeed, true),
      water = wI(map),
      net = new GM(game.groveSeed, game.collected);
    net.carve(map, water, true, false);
    game.network.dispatchYard = placeDispatch(map, water, net, game);
    return;
  }
  if (r !== null) {
    const inRange = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
    if (
      !r ||
      !inRange(r.x, so + 3, so + 110) ||
      !inRange(r.y, t + 620, t + 675) ||
      !inRange(r.phase, 0, 2 * yardHalf - 1) ||
      ![r.park, r.archive, r.board, r.scrapped].every(
        (v) => typeof v === "boolean",
      ) ||
      !["none", "waiting", "boarding", "riding", "leaving"].includes(r.ride) ||
      !inRange(r.ticks, 0, yardTransfer - 1) ||
      !Number.isFinite(r.from) ||
      (r.ride === "riding" && r.phase >= yardHalf) ||
      (r.ride === "boarding" && r.phase >= yardDwell) ||
      (r.ride === "leaving" &&
        (!r.board ||
          r.phase < yardHalf ||
          r.phase >= yardHalf + yardTransfer)) ||
      ((r.ride === "none" || r.ride === "waiting" || r.ride === "riding") &&
        r.ticks !== 0) ||
      (r.scrapped && (!r.archive || !yardParked(r))) ||
      (r.ride !== "none" &&
        (r.park ||
          Math.abs(game.x / Y - r.x - 18) > 15 ||
          Math.abs(game.y / Y - r.y) > 3 ||
          Math.abs(r.from / Y - r.x - 7.5) > 2)) ||
      (!r.scrapped &&
        Array.from({ length: 17 }, (_, i) => game.tile(r.x + 10 + i, r.y)).some(
          (id) => id !== iV,
        ))
    )
      throw Error("Invalid Dispatch Yard");
  }
  game.network.dispatchYard = r;
}
function loaderX(r) {
  const fraction = Math.max(0, ((r.phase % yardHalf) - yardDwell) / yardTravel);
  return (r.x + 10.5 + 16 * (r.phase < yardHalf ? fraction : 1 - fraction)) * Y;
}
function yardParked(r) {
  return r.park && r.phase % yardHalf < yardDwell;
}
function yardNearby(game) {
  const r = game.network?.dispatchYard;
  return r &&
    !r.scrapped &&
    Math.abs(game.x / Y - r.x - 18.5) < 20 &&
    Math.abs(game.y / Y - r.y) < 6
    ? r
    : null;
}
function yardControl(game, r) {
  if (r.ride !== "none" || !game.grounded || game.y !== r.y * Y) return;
  const x = game.x / Y - r.x;
  if (Math.abs(x - 7.5) < 1.8) return "pigeonhole";
  if (Math.abs(x - 33.5) < 1.8) return "archive";
  if (Math.min(Math.abs(x - 3.5), Math.abs(x - 29.5)) < 1.8) return "isolator";
}
function useYard(game) {
  const r = yardNearby(game);
  if (!r) return;
  if (r.ride !== "none") return "Space · Leave freight";
  switch (yardControl(game, r)) {
    case "archive":
      r.archive = true;
      return "Archive copied · C for Dispatch register";
    case "isolator":
      r.park = !r.park;
      return !r.park
        ? "Loader running"
        : yardParked(r)
          ? "Loader parked"
          : "Parking at next stop";
    case "pigeonhole":
      if (r.park) return "Release the maintenance isolator first";
      r.ride = "waiting";
      r.from = game.x;
      return "Freight accepted · Remain by the pigeonhole";
  }
}
function yardHint(game, r) {
  if (r.ride === "waiting") return "Registered · Await loader";
  if (r.ride !== "none") return "Freight · Space to jump off";
  switch (yardControl(game, r)) {
    case "archive":
      return r.archive
        ? "Archive copied · C to read"
        : "E · Copy dispatch archive";
    case "pigeonhole":
      return "E · Register as freight";
    case "isolator":
      return r.park ? "E · Restart loader" : "E · Isolate loader";
  }
  if (r.archive && yardParked(r)) return "Hold on track · 10 scrap";
  if (r.park)
    return yardParked(r) ? "Parked · Office east →" : "Parking at next stop";
  return "Pigeonhole west · Office east";
}
function yardTrack(game, x, y) {
  const r = game.network?.dispatchYard;
  if (r && !r.scrapped && y === r.y && x >= r.x + 10 && x <= r.x + 26) return r;
}
function yardClearance(game, x, y) {
  const r = game.network?.dispatchYard;
  return (
    r && !r.scrapped && x >= r.x + 2 && x <= r.x + 35 && y >= r.y - 4 && y < r.y
  );
}
function yardSalvage(r) {
  return {
    x: r.x + 10,
    y: r.y,
    w: 17,
    h: 1,
    scrap: 10,
    name: "Dispatch Yard",
    yard: r,
  };
}
function yardLock(r) {
  return !r.archive
    ? "Copy the east office archive first."
    : !yardParked(r)
      ? "Park the loader at the isolator first."
      : "";
}
function tickDispatch(game) {
  const r = game.network?.dispatchYard;
  if (!r || r.scrapped) return;
  const old = loaderX(r);
  if (!yardParked(r)) r.phase = (r.phase + 1) % (2 * yardHalf);
  const x = loaderX(r),
    floor = r.y * Y;
  if (r.ride === "waiting") {
    if (
      Math.abs(game.x / Y - r.x - 7.5) >= 1.8 ||
      game.y !== floor ||
      !game.grounded
    )
      r.ride = "none";
    else if (r.phase <= yardDwell - yardTransfer) {
      r.from = game.x;
      r.ride = "boarding";
    }
  }
  if (r.ride === "boarding" || r.ride === "leaving") {
    const board = r.ride === "boarding",
      p = ++r.ticks / yardTransfer;
    const u = p * p * (3 - 2 * p);
    game.x = board ? r.from + (x - r.from) * u : x + 2 * Y * u;
    game.y = floor - Y * (board ? u : 1 - u);
    if (r.ticks === yardTransfer) {
      r.ticks = 0;
      r.ride = board ? "riding" : "none";
    }
    game.grounded = r.ride === "none";
  } else if (r.ride === "riding") {
    game.x = x;
    game.y = floor - Y;
    game.grounded = false;
    if (r.phase === yardHalf) {
      r.board = true;
      r.ride = "leaving";
    }
  } else if (
    x !== old &&
    game.grounded &&
    game.y === floor &&
    Math.abs(game.x - x) < 1.35 * Y
  ) {
    // Follow behind the pallet or be nudged ahead. Never move a miner
    // through the loader to the opposite side.
    const side = Math.sign(game.x - old) || Math.sign(x - old);
    const pushed = x + side * 1.35 * Y;
    if (!game.solid(pushed, floor)) game.x = pushed;
  }
}
