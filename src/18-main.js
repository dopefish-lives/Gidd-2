const f = (E) => document.getElementById(E),
  MA = new _a(document.querySelector("canvas")),
  VK = f("shipping").getContext("2d"),
  PE = f("blockTip");
function qK() {
  const E = (buildRun ?? removeRun)?.cursor ?? MA.pointer,
    A =
      E && !k.scene && !MA.moment && !zA && !EA.open && !nE.open && !sV.open
        ? BK(MA.worldPoint(E.x, E.y))
        : "";
  PE.hidden = !A;
  if (!E || !A) return;
  if (PE.textContent !== A) tM(PE, A);
  PE.style.left =
    Math.max(6, Math.min(E.x + 15, innerWidth - PE.offsetWidth - 6)) + "px";
  // Leave the entire end tile visible, including the thin top of a platform.
  if (buildRun || removeRun) {
    const gap = Math.ceil((Y * MA.canvas.clientHeight) / MA.canvas.height) + 4;
    const above = E.y - gap - PE.offsetHeight;
    PE.style.top = (above < 6 ? E.y + gap : above) + "px";
  } else PE.style.top = (E.y < 40 ? E.y + 20 : E.y - 34) + "px";
}
const hA = new AK(),
  cV = new sa(hA),
  xC = oY();
let qi = !1;
const bg = ma((E) => {
    E && xC("box"), kq("dll");
  }, yM),
  FE = new wG();
const score = new DescentScore();
function pM() {
  const E = !EA.open && !nE.open && !sV.open && !document.hidden;
  const audible = !zA && !hA.muted && !document.hidden;
  const enabled = audible && !k.crash;
  const speaking =
    cV.volume > 0 &&
    (!!cV.active?.source || FE.speaking(hA.context?.currentTime));
  score.sync(hA.context, k, enabled, speaking);
  relayBird.sync(hA.context, k, enabled, speaking);
  millSound.sync(hA.context, k, enabled, speaking);
  remoteSound.sync(hA.context, k, enabled, speaking, E && !k.scene);
  worksSound.sync(hA.context, k, enabled, speaking, relayBird.warningUntil, E && !k.scene);
  iceSound.sync(hA.context, k, enabled && E && !k.scene, speaking);
  systemSound.sync(hA.context, k, enabled && E);
  // Bo's landing can break the feed before the score or meadow starts.
  if (audible && hA.context && ((k.crash && !k.inOrbit) || k.beaFlight))
    meadowBirds.warm(hA.context);
  const stuck = birdRepeat.sync(hA.context, k, audible && E, meadowBirds);
  meadowBirds.sync(hA.context, k, enabled && !stuck, speaking);
  if (
    (hA.pauseMusic(qi && zA && E, () => xC("beat")),
    zA || !E || hA.muted || !hA.context)
  ) {
    FE.stop();
    return;
  }
  k.beaFlight
    ? FE.sync(hA.context, xi, k.beaTime, cV.volume)
    : k.story && !fV[k.story.id].manual
      ? FE.sync(hA.context, fV[k.story.id].sounds, k.story.time, cV.volume)
      : k.crash && !k.inOrbit
        ? FE.sync(hA.context, fV.promotion.sounds, JE - k.crash, cV.volume)
        : FE.stop();
}
let TM = new zD(),
  jM = !1;
function rE(E) {
  if (!k.beginStory(E)) return;
  if (!k.instruction) Vq();
  cV.stop();
  SA("");
  yA();
}
function kq(E) {
  k.story ||
    k.beaFlight ||
    ((E === "rant" || E === "shout") && TM.recovered(), cV.play(E));
}
const xB = f("saga"),
  previousShiftKey = "gidd-2/restored/connected-" + uQ,
  coalShiftKey = previousShiftKey + "-coal",
  ironShiftKey = previousShiftKey + "-iron",
  suppliesKey = previousShiftKey + "-supplies",
  galleryKey = previousShiftKey + "-gallery",
  roofKey = previousShiftKey + "-roof",
  bellstoneKey = previousShiftKey + "-bellstone",
  rationsKey = previousShiftKey + "-rations",
  drownedKey = previousShiftKey + "-drowned",
  silverKey = previousShiftKey + "-silver",
  dispatchKey = previousShiftKey + "-dispatch",
  kilometreKey = previousShiftKey + "-kilometre",
  outcropsKey = previousShiftKey + "-outcrops",
  descentKey = previousShiftKey + "-descent",
  biomesKey = previousShiftKey + "-biomes",
  townKey = previousShiftKey + "-town",
  laddersKey = previousShiftKey + "-ladders",
  freightKey = previousShiftKey + "-freight",
  buildingKey = previousShiftKey + "-building",
  reclaimKey = previousShiftKey + "-reclaim",
  signalKey = previousShiftKey + "-signal",
  surfaceKey = previousShiftKey + "-surface",
  pieceKey = previousShiftKey + "-piece",
  broadcastKey = previousShiftKey + "-broadcast",
  deadwoodKey = previousShiftKey + "-deadwood",
  ashfallKey = previousShiftKey + "-ashfall",
  mothsKey = previousShiftKey + "-moths",
  millKey = previousShiftKey + "-mill",
  lakeKey = previousShiftKey + "-lake",
  repeatKey = previousShiftKey + "-repeat",
  boatKey = previousShiftKey + "-boat",
  channelKey = previousShiftKey + "-channel13",
  systemKey = previousShiftKey + "-system",
  airKey = previousShiftKey + "-air",
  surfKey = previousShiftKey + "-surf",
  sleeperKey = previousShiftKey + "-sleeper",
  clockKey = previousShiftKey + "-clock",
  linesKey = previousShiftKey + "-lines",
  seamKey = previousShiftKey + "-seam",
  frostKey = previousShiftKey + "-frost",
  clockInKey = previousShiftKey + "-clockin",
  Ei = previousShiftKey + "-wires";
let k = NA.landing(),
  rC = !0,
  oM,
  ZM = !0,
  sQ = 0;
try {
  const E =
    localStorage.getItem(Ei) ??
    localStorage.getItem(clockInKey) ??
    localStorage.getItem(frostKey) ??
    localStorage.getItem(seamKey) ??
    localStorage.getItem(linesKey) ??
    localStorage.getItem(clockKey) ??
    localStorage.getItem(sleeperKey) ??
    localStorage.getItem(surfKey) ??
    localStorage.getItem(airKey) ??
    localStorage.getItem(systemKey) ??
    localStorage.getItem(channelKey) ??
    localStorage.getItem(boatKey) ??
    localStorage.getItem(repeatKey) ??
    localStorage.getItem(lakeKey) ??
    localStorage.getItem(millKey) ??
    localStorage.getItem(mothsKey) ??
    localStorage.getItem(ashfallKey) ??
    localStorage.getItem(deadwoodKey) ??
    localStorage.getItem(broadcastKey) ??
    localStorage.getItem(pieceKey) ??
    localStorage.getItem(surfaceKey) ??
    localStorage.getItem(signalKey) ??
    localStorage.getItem(reclaimKey) ??
    localStorage.getItem(buildingKey) ??
    localStorage.getItem(freightKey) ??
    localStorage.getItem(laddersKey) ??
    localStorage.getItem(townKey) ??
    localStorage.getItem(biomesKey) ??
    localStorage.getItem(descentKey) ??
    localStorage.getItem(outcropsKey) ??
    localStorage.getItem(kilometreKey) ??
    localStorage.getItem(dispatchKey) ??
    localStorage.getItem(silverKey) ??
    localStorage.getItem(drownedKey) ??
    localStorage.getItem(rationsKey) ??
    localStorage.getItem(bellstoneKey) ??
    localStorage.getItem(roofKey) ??
    localStorage.getItem(galleryKey) ??
    localStorage.getItem(suppliesKey) ??
    localStorage.getItem(ironShiftKey) ??
    localStorage.getItem(coalShiftKey) ??
    localStorage.getItem(previousShiftKey);
  E &&
    ((k = NA.restore(E, Date.now())), (rC = !1), (jM = !!k.awayReport), yA());
} catch {
  ZM = !1;
}
function yA() {
  if (ZM)
    try {
      localStorage.setItem(Ei, k.serialize(oM ?? Date.now()));
    } catch {
      ZM = !1;
    }
}
window.addEventListener("pagehide", yA);
function bA(E) {
  if (EA.open || MA.moment) return;
  // Leave the simulation paused underneath the existing survey dialog.
  if (E === "map") {
    if (!k.chartAvailable || (zA && !f("trophies").hidden)) return;
    if (zA) f("pausedMap").focus();
  } else if (zA) return;
  if ((Vq(), f("panel").hidden || dg(), SA(""), E === "locker")) {
    const g = k.openLocker();
    if (!g) return;
    hA.mechanism(g.grid.size ? "doors" : "hinge"), yA();
  }
  Xi(k, E) && yA();
  const A = jG(k, E);
  A && kq(A);
  let V = -1 / 0,
    q = k.credits;
  za(
    k,
    E,
    (g) => {
      yA(),
        g === "pulse" &&
          (MA.sounding(k),
          hA.sounding(),
          SA("Survey complete · " + fB + " m · G for map")),
        E === "buyer" &&
          k.credits > q &&
          ((q = k.credits), (MA.freightTime = 0), hA.boost());
      const M = performance.now();
      g !== "cargo" &&
        E !== "pack" &&
        M - V > (g ? 65 : 130) &&
        (g ? hA.build(!1, g === "lift") : hA.chime(), (V = M)),
        gV(),
        g === "receiver" && (MA.draw(k, 0), pM()),
        EA.open || (MA.reset(), MA.effects(k), MA.draw(k, 0));
    },
    oK,
    ZM,
    oi,
    kq,
    (g, M) => hA.cargo(g, M),
    () => {
      cV.stop(), f("bootPC").focus({ preventScroll: !0 }), bg.boot();
    },
    nC,
    ZV,
  );
}
f("leave").onclick = () => EA.close();
EA.addEventListener("close", gV);
f("pausedMap").onclick = () => bA("map");
f("bag").onclick = () => bA("pack");
const zM = f("skip"),
  pI = 0.78;
let Ag;
function gi() {
  (Ag = void 0), zM.style.removeProperty("--held");
}
function Mi() {
  zA ||
    !k.scene ||
    k.inOrbit ||
    (Vq(), cV.stop(), k.skipScene(), FE.stop(), yA(), gV(), MA.draw(k, YA));
}
zM.onclick = () => {
  if (!zA) {
    if (k.scene && !k.inOrbit) return Mi();
    k.stage === "offer" &&
      (Vq(), cV.stop(), k.skipIntro(), (DV = !1), gV(), MA.draw(k, 0), yA());
  }
};
let zA = !1;
const ZV = { ...LM },
  xM = new Set(),
  rB = new Map();
let rM = !1,
  yB = !1;
const Eq = (E) => xM.has(E) || [...rB.values()].includes(E),
  EK = [
    "KeyB",
    ...Array.from({ length: 8 }, (E, A) => "Digit" + (A + 1)),
    "KeyW",
    "KeyA",
    "KeyD",
    "KeyS",
    "Space",
    "ArrowLeft",
    "ArrowRight",
    "ArrowDown",
    "ArrowUp",
  ],
  wg = () => Eq("Space"),
  qB = f("toggleKeys"),
  EB = f("keyTray");
qB.onclick = () => {
  (EB.hidden = !EB.hidden),
    qB.setAttribute("aria-expanded", String(!EB.hidden)),
    (qB.ariaLabel = qB.title = EB.hidden ? "Show controls" : "Hide controls");
};
const aQ = f("hotbar");
function yC(E) {
  cancelRun();
  if (!E) return bA("pack");
  if (!dB(k, E)) {
    SA(uB[E] + " · None in backpack");
    return;
  }
  (k.tool = E), SA(""), gV(), yA();
}
function gK(E = 1) {
  const A = _i(k);
  if (!A.length) return;
  const V = A.indexOf(k.tool);
  yC(A[V < 0 ? 0 : (V + E + A.length) % A.length]);
}
window.addEventListener(
  "wheel",
  (E) => {
    k.scene ||
      zA ||
      sV.open ||
      EA.open ||
      E.ctrlKey ||
      !E.deltaY ||
      !f("panel").hidden ||
      k.tools.length < 2 ||
      (E.preventDefault(), gK(Math.sign(E.deltaY)));
  },
  { passive: !1 },
);
const LC = document.querySelectorAll("[data-key]"),
  hE = f("portrait");
let TI = 0,
  jI = !1;
function MK(E) {
  hE.hidden = !["Bea", "Nia", "Bosse", "Finn", "Mos"].includes(E);
  if (hE.hidden) return;
  const A = hE.dataset.speaker !== E;
  const size = E === "Mos" || E === "Finn" ? 36 : 56;
  if (
    (A && ((hE.dataset.speaker = E), (hE.width = hE.height = size), (TI = MA.t)),
    E === "Bosse")
  ) {
    const V = (MA.t - TI) % 3.1 > 2.96;
    (A || V !== jI) && jC(hE.getContext("2d"), V), (jI = V);
  } else if (A) {
    const V = hE.getContext("2d");
    No(V, E);
  }
}
let DV = k.stage !== "done",
  SM = !1,
  LB = 0,
  YB = 0;
function SA(E) {
  kV("note", E), (f("note").hidden = !E), (YB = E ? 1.35 : 0);
}
function Bi(E) {
  const A = k.nearbyTree;
  if (
    A &&
    (k.solo || !DV) &&
    Math.abs(E.x - A.column) <= 1 &&
    E.y < A.row &&
    E.y >= A.row - 5
  )
    return A;
}
function runCount(tool, count, placed = false) {
  let unit = IE(tool) ? "piece" : "block";
  if (tool === "platform") unit = placed ? "platform" : "plank";
  if (tool === "ladder") unit = placed ? "rung" : "kit";
  return count + " " + unit + (count === 1 ? "" : "s");
}
// A single click underfoot may lift the miner onto a solid block.
// The same space stays blocked when the player drags a line through it.
function stepUpClick(tool, start) {
  return (
    Yg(tool) &&
    !IE(tool) &&
    k.canStepUp(start) &&
    k.amount(Wq[tool]) > 0 &&
    !k.spaceError(start.x, start.y) &&
    !k.clearanceError(start.x, start.y)
  );
}
function BK(E) {
  if (removeRun) {
    const { tool, start, end } = removeRun;
    const { cost, error } = removalPlan(k, tool, start, end);
    return (
      "Remove · " +
      uB[tool] +
      " · " +
      runCount(tool, cost) +
      " · " +
      (error || "Release to recover · Esc to cancel")
    );
  }
  if (buildRun) {
    const { tool, start, end, shelf, dragged } = buildRun;
    if (shelf && !dragged)
      return k.nearbyStorage(start)
        ? "Wooden shelf · Release to open · Drag to extend"
        : "Wooden shelf · Drag to extend · Move closer to open";
    if (!dragged && stepUpClick(tool, start))
      return uB[tool] + " · 1 block · Release to step up";
    const { cost, error } = buildPlan(k, tool, start, end);
    return (
      uB[tool] +
      " · " +
      runCount(tool, cost) +
      " · " +
      (error || "Release to place · Esc to cancel")
    );
  }
  const A = hG(k, E, MA.t, MA.freightTime);
  if (A || k.inMine) return A;
  const V = JG(k, E, MA.t);
  if (!V || typeof V == "string") return V ?? "";
  const q = Bi({ x: Math.floor(E.x / Y), y: Math.floor(E.y / Y) });
  return q === V && !k.chopping
    ? "Tree · Hold left click · " + ko(q) + " wood"
    : "Tree";
}
let eC;
function Qi() {
  (eC = void 0), (k.chopping = void 0);
}
// Capture the original button and tool. A Shift drag stays a removal even
// when the modifier is released before the pointer.
function captureRun(event, start, tool) {
  event.preventDefault();
  MA.canvas.setPointerCapture(event.pointerId);
  const origin = { x: event.clientX, y: event.clientY };
  SA("");
  return {
    tool,
    selected: k.tool,
    start,
    end: start,
    button: event.button,
    pointer: event.pointerId,
    origin,
    cursor: origin,
    dragged: false,
  };
}
function beginBuildRun(event, start) {
  const { tool } = k;
  const { error, cells } = buildPlan(k, tool, start, start);
  if (error && !stepUpClick(tool, start)) return SA(error);
  buildRun = captureRun(event, start, tool);
  buildRun.shelf = tool === "shelf" && cells[0]?.existing;
}
function beginRemovalRun(event, start) {
  const tool = removalTool(k, start);
  if (!tool) return hq(start, false, true);
  const { error } = removalPlan(k, tool, start, start);
  if (error) return SA(error);
  removeRun = captureRun(event, start, tool);
}
function cancelRun() {
  const run = buildRun ?? removeRun;
  if (!run) return;
  buildRun = undefined;
  removeRun = undefined;
  if (MA.canvas.hasPointerCapture(run.pointer))
    MA.canvas.releasePointerCapture(run.pointer);
}
function updateRun(run, event) {
  // Keep taps on their original tile even when the camera is moving.
  const { top, bottom, left, right } = MA.canvas.getBoundingClientRect();
  const x = Math.max(left, Math.min(event.clientX, right - 1));
  const y = Math.max(top, Math.min(event.clientY, bottom - 1));
  const { start, origin } = run;
  run.cursor = { x, y };
  const end =
    Math.hypot(x - origin.x, y - origin.y) < 4 ? start : MA.cell(x, y);
  if (end.x !== start.x || end.y !== start.y) run.dragged = true;
  run.end = end;
}
function finishRemovalRun({ tool, start, end, dragged }) {
  if (!dragged) {
    // A moved block must not expose a different target to a held click.
    if (removalTool(k, start) !== tool) return SA("The target has changed.");
    return hq(start, false, true);
  }
  const { cost, error } = placeRemovalRun(k, tool, start, end);
  if (!cost) return SA(error || "Nothing to recover.");
  hA.build(false, true);
  yA();
  gV();
  SA(runCount(tool, cost) + " recovered" + (error ? " · " + error : ""));
}
function finishRun(run, event) {
  updateRun(run, event);
  const removing = run === removeRun;
  cancelRun();
  if (
    event.button !== run.button ||
    zA ||
    EA.open ||
    k.scene ||
    MA.moment ||
    k.stage !== "done" ||
    k.tool !== run.selected
  )
    return;
  if (removing) return finishRemovalRun(run);
  if (event.shiftKey || ug()) return;
  const { tool, start, end, shelf, dragged } = run;
  if (!dragged) {
    if (!shelf) return hq(start, true, false);
    const storage = k.nearbyStorage(start);
    if (storage?.key !== "shelf")
      return SA("Stand beside the shelf to open it.");
    k.storageAccess = storage;
    return bA("warehouse");
  }
  const { cost, error } = placeBuildRun(k, tool, start, end);
  if (!cost) return SA(error || uB[tool] + " already in place.");
  hA.build(tool === "ladder");
  if (tool === "ladder") kq("hupp");
  else if (tool !== "platform" && !IE(tool)) kq("done");
  yA();
  gV();
  SA(runCount(tool, cost, true) + " placed" + (error ? " · " + error : ""));
}
for (const E of ["pointerup", "pointercancel", "lostpointercapture"])
  MA.canvas.addEventListener(E, (A) => {
    const run = buildRun ?? removeRun;
    if (run && run.pointer === A.pointerId) {
      if (E === "pointerup") finishRun(run, A);
      else cancelRun();
    }
    eC === A.pointerId && Qi(),
      MA.recycling?.pointer === A.pointerId && (MA.recycling = void 0);
  });
function QK(E) {
  const A = MA.recycling;
  if (!A) return;
  const { cell: V, target: q } = A,
    g = AE(k, V);
  if (
    E ||
    (!salvageFacility(q) && !UC(k)) ||
    k.scene ||
    !g ||
    g.room !== q.room ||
    g.yard !== q.yard ||
    g.receiver !== q.receiver ||
    g.pod !== q.pod ||
    !hC(k, V)
  ) {
    MA.recycling = void 0;
    return;
  }
  const M = Math.floor(A.hits);
  if (
    ((A.hits += YA * BC(ZV, eB(k.levels.drill, k.career.link))),
    Math.floor(A.hits) === M)
  )
    return;
  const B = (V.x + 0.5) * Y,
    Q = (V.y + 0.5) * Y;
  (k.facing = B < k.x ? -1 : 1),
    k.events.push({
      type: "chip",
      x: B,
      y: Q,
      force: 1,
      dir: k.facing,
      upwards: !1,
    }),
    A.hits >= (salvageFacility(q) ? 15 : 3) &&
      ((MA.recycling = void 0), hq(V, !1, !0, true));
}
function $Q(E) {
  SA(""), Vq(), cV.stop(), (MA.moment = { kind: E, time: 0 }), yA(), gV();
}
function CK() {
  const E = MA.moment,
    A = E.time;
  E.time += YA;
  for (const [V, q] of ei[E.kind])
    A >= V ||
      V > E.time ||
      (q === "mast" ? kq(q) : hA.mechanism(q),
      (q === "lock" || q === "doors" || q === "slam") && (MA.shake = 2.3));
  E.time >= Eo[E.kind] && Ci();
}
function Ci() {
  MA.moment?.kind === "cabin" && SA("Cabin built · No signal"),
    (MA.moment = void 0),
    Vq(),
    rE(sC(k)),
    yA();
}
function updateGuide() {
  const pet = animalNear(k) && k.network.gallery.quest !== "none";
  const roof = k.network?.roofs.find(
    (p) =>
      !p.fallen && Math.abs(k.x / Y - p.x) < 6 && Math.abs(k.y / Y - p.y) < 4,
  );
  const station = k.network?.drowned;
  const near =
    station &&
    Math.abs(k.x / Y - station.x) < 15 &&
    Math.abs(k.y / Y - station.y) < 10;
  const yard = yardNearby(k);
  const receiver = broadcastUnit(k);
  const wall =
    receiver &&
    !atReceiver(k) &&
    k.x / Y >= receiver.x &&
    k.x / Y < receiver.x + 19 &&
    k.y / Y <= receiver.y &&
    k.y / Y > receiver.y - 8;
  f("drillGuide").hidden =
    !(pet || roof || near || yard || wall) || zA || EA.open;
  if (f("drillGuide").hidden) return;
  let title, detail;
  if (wall) {
    title = "LIVE-D · BROADCAST STATION";
    detail = receiver.inspected
      ? "Hold on the monitors · 10 scrap"
      : "Receiver at the centre desk";
  } else if (yard) {
    title = "LIVE-B · DISPATCH YARD";
    detail = yardHint(k, yard);
  } else if (near) {
    title = "LIVE-B · PUMP 04";
    detail = station.opened
      ? "Service hatch open"
      : "Pressure " +
        Math.ceil((tankVolume(k, station) * 100) / tankCapacity) +
        "% · Drain to 75%";
  } else if (pet) {
    title = "ROOM FOR TWO";
    detail =
      k.network.gallery.quest === "fed"
        ? "Build a nest in the cabin"
        : "Hand · Click or E to " +
          (k.network.gallery.quest === "nest"
            ? "invite home"
            : "give a tomato");
  } else if (roof) {
    title = "FRACTURED CEILING";
    detail = roof.ticks
      ? "Rockfall! Clear the striped span"
      : braced(k, roof)
        ? "Span supported"
        : "Fit a brace beside the pillar";
  }
  kV("guideTitle", title);
  kV("guideStep", detail);
}
function inspectReceiver() {
  if (!atReceiver(k)) return SA("Move closer to the centre desk.");
  k.broadcast.inspected = true;
  hA.mechanism("latch");
  yA();
  bA("receiver");
  gV();
}
function interactAnimal() {
  const message = visitAnimal(k);
  if (!message) return false;
  yA();
  gV();
  SA(message);
  return true;
}
function offerBoatCall() {
  if (zA || DV || MA.moment || MA.recycling || buildRun || removeRun ||
      EA.open || nE.open || sV.open || !f("panel").hidden) return;
  return boatNearby(k);
}
function startBoatCall() {
  const id = offerBoatCall();
  if (!id) return;
  rE(id);
  gV();
}
f("boatCall").onclick = startBoatCall;
function workStation(station) {
  const error = useLineStation(k, station);
  if (error) return SA(error);
  if (station === "parcel") {
    SA("Ladder array · Drawing recovered · Install at a bench");
    hA.mechanism("latch");
    YB = 4;
  } else SA("");
  yA();
  gV();
}
function turnCompressor(plant) {
  if (!toggleWheel(k, plant)) return SA("Stand on the floor beside the wheel.");
  SA(plant.name + (plant.mode === "heat" ? " · Heat on" : " · Cold on"));
  yA();
  gV();
}
function Kg(E) {
  if (zA) return;
  if (!k.scene && !MA.moment && interactAnimal()) return;
  if (MA.moment) {
    MA.moment.kind === "cabin" && Ci();
    return;
  }
  if (k.scene) {
    if (k.inOrbit && VE && !VE.done) {
      VE.finish();
      return;
    }
    k.inOrbit
      ? k.setDown() && (Vq(), cV.stop(), hA.boost(), yA(), gV())
      : (k.advanceCall(),
        k.scene || (Vq(), cV.stop()),
        FE.stop(),
        pM(),
        gV(),
        yA());
    return;
  }
  if (k.chopping) return;
  const wheel = nearWheel(k);
  if (wheel && !E) return turnCompressor(wheel);
  const station = nearLineStation(k);
  if (station && !E) return workStation(station);
  if (atReceiver(k)) return inspectReceiver();
  const yardMessage = useYard(k);
  if (yardMessage) {
    SA(yardMessage);
    YB = 3;
    hA.mechanism("latch");
    yA();
    gV();
    return;
  }
  if (!DV && k.lockerAction) return bA("locker");
  const A = k.nearbyStorage();
  if (!DV && A && !k.fieldAction && !k.atStop)
    return (k.storageAccess = A), bA("warehouse");
  if (
    k.atBench &&
    (E || !k.nearbyCart) &&
    (["saw", "assemble"].includes(k.stage) || (!DV && k.stage === "done"))
  )
    return (k.benchAccess = E ?? k.bench), bA("bench");
  if (k.solo) {
    if (k.houseReady) return hq();
    if (k.sheltered && !k.broadcasting && k.atMast && !k.inspectedMast)
      rE("serial"), gV();
    else if (k.repairMast()) $Q("mast");
    else if (k.searchStores()) $Q(k.pantry === "seeds" ? "locker" : "hatch");
    else if (k.signal()) Vq(), cV.stop(), pM(), yA(), gV();
    else if (k.atDesk) return bA("quarters");
    return;
  }
  if (k.atDesk && k.stage !== "done" && !k.nearBea) return bA("quarters");
  if (k.stage === "done") {
    if (!DV && k.fieldAction) {
      const V = k.useField();
      SA(V),
        V.includes("Lockers dismantled")
          ? hA.mechanism("doors")
          : V.startsWith("+") && hA.chime(),
        yA(),
        gV();
      return;
    }
    if (!DV && k.atStop) return bA("lift");
    if (!DV && k.chartAvailable) {
      if (k.atWreck) return bA("wreck");
      if (k.atStation && !k.logged) return bA("relay");
      if (k.atLift) return bA("lift");
      if (k.inMine) return SA(k.toLift + " · Return on foot");
    }
    if (!DV && k.site) return bA(k.site);
    (DV || k.atBea) && ((DV = !DV), (SM = DV), DV && kq(TM.visit(k)));
  } else
    k.interact() &&
      (k.walking ? rE("sure") : rE("water"), yA(), (DV = !0), hA.chime());
  gV();
}
function kV(E, A) {
  const V = f(E);
  V.textContent !== A && (V.textContent = A);
}
function IK(E) {
  const A = f("hint");
  if (A.textContent === E) return;
  const V = E.split(/\b(Tab|[WASD1])\b/);
  A.replaceChildren(
    ...V.map((q, g) => {
      if (g % 2 === 0) return q;
      const M = document.createElement("kbd");
      return (M.textContent = q), M;
    }),
  );
}
const ZI = f("compass");
let VE;
function gV() {
  !k.scene && !EA.open && DV && !SM && rE(Li(k));
  const E = Ha(k);
  (ZI.hidden = E === void 0), E !== void 0 && (ZI.style.rotate = E + "rad");
  const A = k.knowsLadders,
    V = DV && !SM && !MA.moment ? ua(k) : void 0,
    q = !!V?.action && k.solo;
  f("tutorial").classList.toggle("nearby", q),
    q &&
      f("tutorial").style.setProperty(
        "--actor",
        (100 * (k.x - MA.camX)) / MA.canvas.width + "%",
      ),
    (f("tutorial").hidden = !V);
  const g = f("checklist");
  if (((g.hidden = !k.solo), V && k.solo)) {
    const w = k.broadcasting ? 2 : k.sheltered ? 1 : 0;
    Array.from(g.children).forEach((D, G) => {
      D.classList.toggle("checked", G < w),
        D.classList.toggle("current", G === w);
    });
  }
  kV("objective", V?.title ?? ""),
    IK(V?.hint ?? ""),
    kV("actionName", V?.action ?? ""),
    (f("taskAction").hidden = !V?.action);
  const M = k.scene || (!MA.moment && DV) ? da(k, SM) : void 0;
  (f("planetName").hidden = f("terminal").hidden = !k.inOrbit),
    (f("radio").hidden = !M || k.inOrbit),
    (aQ.hidden =
      zA ||
      k.solo ||
      k.scene ||
      !!MA.moment ||
      EA.open ||
      sV.open ||
      nE.open ||
      (k.tools.length === 1 && k.tool === "dirt")),
    aQ.hidden || eD(aQ, k, (w, D) => yC(D)),
    f("radio").classList.toggle("machineText", M?.speaker === "Live-D"),
    kV("chapter", k.inOrbit ? "The saga continues" : "Short Rations"),
    kV("speaker", M?.speaker === "Bosse" ? k.playerName : (M?.speaker ?? "")),
    MK(M?.speaker);
  f("radio").classList.toggle("instruction", k.instruction);
  const B = M?.line ?? "";
  k.inOrbit
    ? (VE ??= nG(B, (w) => hA.terminal(w)))
    : (VE?.finish(), (VE = void 0), kV("line", B)),
    kV("reply", M?.reply ?? ""),
    (f("talk").hidden = !M?.reply),
    document.body.classList.contains("cinema") !== k.scene &&
      document.body.classList.toggle("cinema", k.scene),
    (MA.removing = ug()),
    (f("tool").parentElement.hidden = k.solo && k.broadcasting),
    kV("tool", ug() ? "Remove" : k.solo && k.sheltered ? "Beacon" : uB[k.tool]);
  const Q = k.scene && !k.inOrbit;
  (zM.hidden = Q
    ? !!k.story && fV[k.story.id].lines.length === 1
    : !k.scene && (k.stage !== "offer" || k.solo)),
    kV("skip", Q ? "Skip all  ·  Hold E" : "Skip to settlement →"),
    (f("bag").hidden = k.scene),
    (f("openCodex").hidden = f("pausedCodex").hidden = k.scene),
    kV("balance", k.credits + " ¤"),
    kV("cells", k.load + "/" + k.capacity),
    f("bag").classList.toggle("full", k.load >= k.capacity);
  const C = k.nearbyStorage(),
    wheel = nearWheel(k),
    station = nearLineStation(k),
    I = wheel ? wheelLabel(wheel) : station ? stationLabel(k, station) : k.atStop
      ? "Checkpoint · Ride up"
      : C
        ? C.key === "terminal"
          ? "Pneumatic terminal"
          : "Warehouse wall"
        : k.atWreck
          ? k.recovered.has(k.zone)
            ? k.zone === "ridge"
              ? "Wreck log & computer"
              : "Read wreck log"
            : "Search wreck"
          : k.atStation && !k.logged
            ? k.distress
              ? "Answer distress call"
              : "Read relay"
            : k.inMine
              ? k.atLift
                ? "Ride up"
                : ""
              : k.site
                ? k.site === "foundry" && !k.works.built
                  ? "Build Verksta"
                  : k.atDesk
                    ? "Enter cabin"
                    : AA[k.site].title
                : k.atBea
                  ? "Talk to Bea"
                  : "",
    o = k.lockerAction,
    i = o
      ? (o.grid.size
          ? o.opened
            ? "Reopen locker"
            : "Search locker"
          : "Empty locker") +
        " · " +
        o.code
      : atReceiver(k)
        ? k.broadcast.inspected
          ? "Review Line 13"
          : "Inspect receiver"
        : k.fieldAction || I;
  (f("call").hidden =
    k.scene ||
    !!MA.moment ||
    (DV && (!k.atDesk || !!V?.action || k.nearBea)) ||
    !i),
    kV("call", i + " · E");
  const id = offerBoatCall();
  f("boatCall").hidden = !id;
  if (id) kV("boatCall", (id === "boatMos" ? "Call Mos" : "Ask " + fV[id].speaker) + " · F");
  const h = k.lostPack || k.nextGoal;
  (f("route").hidden = k.scene || DV || !h),
    kV("route", h),
    document.body.classList.contains("built") !== A &&
      document.body.classList.toggle("built", A);
}
const kM = f("promotionError");
f("decline").onclick = () => {
  if (zA || !k.inOrbit || !VE?.done || kM.open) return;
  const E = CY(++k.declines);
  (kM.querySelector("#errorReason span").textContent = E.message),
    hA.terminal("stop"),
    kM.showModal(),
    E.award && xC("decline"),
    yA();
};
f("land").onclick =
  f("taskAction").onclick =
  f("call").onclick =
  f("talk").onclick =
    () => Kg();
function ug() {
  return (
    k.stage === "fold" ||
    (k.stage === "done" &&
      (k.tool === "remove" || Eq("ShiftLeft") || Eq("ShiftRight")))
  );
}
function hq(E, A = !1, V = ug(), finished = false) {
  if (V && !finished) {
    const target = AE(k, E ?? k.removeTarget() ?? {});
    if (target?.receiver) return SA(HB(target) || "Hold on the monitors to recycle.");
    if (target?.yard) return SA(HB(target) || "Hold on the track to recycle.");
    if (target?.room) return SA("Hold on the room to recycle.");
  }
  if (zA || MA.moment || k.scene) return;
  if (V || (k.stage === "done" && k.tool === "platform")) {
    const B = V ? (E ?? k.removeTarget()) : void 0,
      Q = B && AE(k, B),
      C = V && k.canStripLocker,
      I = V && E && k.construction.at(E.x, E.y),
      packedBed = V && B && k.growBedAt(B.x, B.y),
      o = k.benches.length,
      i = k.network?.kits,
      h = V ? k.dismantle(B) : k.platform(E ?? k.platformTarget());
    if (h) return SA(h);
    Q && (MA.scrapped(k, Q), hA.mechanism("doors")),
      SA(
        packedBed
          ? "Grow bed recovered"
          : Q
            ? Q.name + " recycled"
            : I
              ? OV[I.key] + " packed"
              : i !== k.network?.kits
                ? "Checkpoint packed"
                : C && k.lockerScrapped
                  ? "+2 scrap · Lockers dismantled"
                  : k.benches.length < o
                    ? "Bench packed"
                    : "",
      ),
      hA.build(!1, V),
      yA(),
      gV();
    return;
  }
  if (k.solo) {
    if (k.sheltered) {
      ((!k.broadcasting &&
        k.atMast &&
        (!E || Math.abs(E.x + 0.5 - k.mastX / Y) < 2)) ||
        (k.broadcasting &&
          k.atCabin &&
          (!E || Math.abs(E.x + 0.5 - AA.quarters.x / Y) < 2.5))) &&
        Kg();
      return;
    }
    if (
      k.crash > 0 ||
      (E && !k.houseReady) ||
      (E && (E.x < iA + 12 || E.x > iA + 16 || E.y < t - 4 || E.y > t))
    )
      return;
    if (!k.buildHouse()) return SA("Press and hold the trunk to chop.");
    $Q("cabin");
    return;
  }
  if (k.stage === "offer" || (k.stage === "dig" && E)) return;
  if (k.stage === "done" && k.tool === "bed") {
    const error = k.plantGrowBed(E);
    if (error) return SA(error);
    hA.build(false);
    yA();
    gV();
    SA("Grow bed planted · Left-click with a full bucket");
    return;
  }
  if (k.stage === "beds") {
    const B = k.placeBed(E);
    if (B) return SA(B);
    SA(""), hA.build(!1), k.beds.size === uV.length && hA.chime(), yA(), gV();
    return;
  }
  if (k.tool === "checkpoint") {
    const B = k.placeCheckpoint(E);
    if (B) return SA(B);
    hA.build(!1),
      hA.chime(),
      SA("Checkpoint linked · E nearby to ride up"),
      yA(),
      gV();
    return;
  }
  if (k.tool === "bucket") {
    if (!E) return SA("Left-click water, open air or a dry bed.");
    const result = k.useBucket(E);
    if (result.error) return SA(result.error);
    hA.chime();
    yA();
    gV();
    SA(result.message);
    return;
  }
  if (k.tool === "bench") {
    const B = k.benchTarget(E);
    if (!k.placeBench(B)) return SA(k.benchError(B));
    SA(""), hA.build(!1), yA(), gV();
    return;
  }
  if (
    k.stage === "saw" ||
    k.stage === "assemble" ||
    k.tool === "stuga" ||
    k.tool === "hand"
  )
    return;
  if (k.tool === "workshop") {
    if (E && (E.x < iA + 59 || E.x > iA + 66 || E.y < t - 5 || E.y > t))
      return SA("Use the plot east of the lift.");
    const B = k.buildWorkshop();
    if (B) return SA(B);
    hA.build(!1), kq("wonderful"), SA("Verksta built · E to enter"), yA(), gV();
    return;
  }
  const q = k.tool === "ladder",
    g = k.stage,
    M = k.place(E ?? k.quickTarget(q), q);
  if (M) {
    A || SA(M);
    return;
  }
  SA(""),
    IE(k.tool) && yA(),
    hA.build(q),
    g !== k.stage && gV(),
    g === "ladder" && k.stage === "report" && (hA.chime(), kq("clever")),
    g === "done" && !IE(k.tool) && kq(q ? "hupp" : "done");
}
MA.canvas.onpointermove = (E) => {
  const run = buildRun ?? removeRun;
  if (run && run.pointer === E.pointerId) updateRun(run, E);
  MA.pointer =
    E.pointerType === "mouse" ? { x: E.clientX, y: E.clientY } : void 0;
};
MA.canvas.onpointerleave = () => {
  (MA.pointer = void 0), (PE.hidden = !0);
};
MA.canvas.oncontextmenu = (E) => E.preventDefault();
MA.canvas.onpointerdown = (E) => {
  if (
    buildRun ||
    removeRun ||
    zA ||
    MA.moment ||
    k.scene ||
    (E.button !== 0 && E.button !== 2)
  )
    return;
  const A = MA.cell(E.clientX, E.clientY);
  MA.recycling = void 0;
  const V = AE(k, A);
  const removing = E.button === 2 || E.shiftKey || ug();
  if (V?.receiver && !removing && UC(k) && !V.receiver.inspected)
    return inspectReceiver();
  if (salvageFacility(V) && (removing || UC(k))) {
    E.preventDefault();
    const why = HB(V);
    if (why) return SA(why);
    if (!hC(k, A)) return SA("Move within 5 blocks to recycle.");
    MA.canvas.setPointerCapture(E.pointerId);
    MA.recycling = { target: V, cell: A, pointer: E.pointerId, hits: 0 };
    return;
  }
  if (k.stage === "done" && removing && !V) return beginRemovalRun(E, A);
  if (E.button === 2 || (E.shiftKey && V)) {
    E.preventDefault(),
      (V || k.stage === "done" || k.stage === "fold") && hq(A, !1, !0);
    return;
  }
  if (
    (!V && k.stage === "fold") ||
    (k.stage === "done" && (E.shiftKey || ug()))
  )
    return hq(A, !1, !0);
  const piece = k.construction.at(A.x, A.y);
  if (k.tool === "hand" && piece?.key === "valve") {
    if (!hC(k, A)) return SA("Move within 5 blocks.");
    piece.closed = !piece.closed;
    yA();
    return SA(piece.closed ? "Valve closed" : "Valve open");
  }
  if (k.tool === "tomato" || k.tool === "drink") {
    const food = k.tool === "tomato",
      id = food ? Aq : Kq,
      before = k.hp;
    if (!k.amount(id)) {
      k.tool = "hand";
      gV();
      yA();
      return;
    }
    if (!(food ? k.eatTomato() : k.drinkWater())) return SA("Health full");
    if (!k.amount(id)) k.tool = "hand";
    if (!food || Math.random() < 0.25) kq("snack");
    gV();
    yA();
    return SA(
      (food ? "Tomato" : "Drinking water") + " · +" + (k.hp - before) + " HP",
    );
  }
  if (k.tool === "sensor") {
    SA(readSensor(k));
    YB = 4;
    if (k.depth && k.amount(SENSOR)) hA.sounding();
    return;
  }
  if (k.tool === "sounding") {
    const error = Iw(
      k,
      k.collected.items.findIndex((p) => p.id === eq),
    );
    if (error) return SA(error);
    if (!k.amount(eq)) k.tool = "hand";
    MA.sounding(k);
    hA.sounding();
    yA();
    gV();
    return SA("Survey complete · " + fB + " m · G for map");
  }
  if (k.tool === "hand") {
    const wheel = frostWheelAt(k, A.x, A.y);
    if (wheel) return turnCompressor(wheel);
    const station = lineStationAt(k, A.x, A.y);
    if (station) return workStation(station);
    if (animalAt(k, A.x, A.y) && interactAnimal()) return;
    const result = k.harvest(A);
    if (result?.error) return SA(result.error);
    if (result) {
      hA.chime();
      yA();
      gV();
      return SA(result.message);
    }
  }
  if (k.tool === "bucket" || (k.stage === "done" && k.tool === "bed"))
    return hq(A);
  const q = k.network?.facilities,
    g = q?.room(A.x, A.y),
    M = g && WE(k, g) && q.locker(A.x, A.y);
  if (M)
    return k.salvageLocker === M
      ? bA("locker")
      : SA("Stand beside the locker.");
  if (k.stage === "done" && k.tool === "shelf" && piece?.key === "shelf")
    return beginBuildRun(E, A);
  const B = k.nearbyStorage(A);
  if (B) return (k.storageAccess = B), bA("warehouse");
  if (k.tool === "checkpoint") return hq(A);
  if (k.network?.occupied(A.x, A.y))
    return k.atStop === k.network.occupied(A.x, A.y)
      ? bA("lift")
      : SA("Stand beside the checkpoint.");
  const Q = k.benchAt(A.x, A.y);
  if (Q) return k.canUseBench(Q) ? Kg(Q) : SA("Stand beside the bench.");
  if (
    k.stage !== "done" &&
    k.atDesk &&
    Math.abs(A.x + 0.5 - AA.quarters.x / Y) <= 2 &&
    A.y >= t - 4 &&
    A.y < t
  )
    return bA("quarters");
  if (k.tool === "tube" && k.works.built && $I(A.x, A.y))
    return k.stage === "done" ? beginBuildRun(E, A) : hq(A);
  if (Bi(A)) {
    k.startChop() &&
      (MA.canvas.setPointerCapture(E.pointerId), (eC = E.pointerId), gV());
    return;
  }
  if (V && UC(k)) {
    const C = HB(V);
    if (C) return SA(C);
    if (!hC(k, A)) return SA("Move within 5 blocks to recycle.");
    MA.canvas.setPointerCapture(E.pointerId),
      (MA.recycling = { target: V, cell: A, pointer: E.pointerId, hits: 0 });
    return;
  }
  if (k.stage === "bench" && k.tool === "hand") return bA("pack");
  if (k.solo || k.tool === "workshop" || k.tool === "bench" || k.tool === "bed")
    return hq(A);
  if (
    k.site === "foundry" &&
    A.x >= iA + 59 &&
    A.x <= iA + 66 &&
    A.y >= t - 5 &&
    A.y < t
  )
    return bA("foundry");
  if (k.stage === "done" && !k.inMine && A.y >= t - 8 && A.y < t) {
    const C = Object.values(AA).find(
      (I) =>
        (I !== AA.foundry || k.workshopUnlocked) &&
        (I !== AA.shop || k.niaPresent) &&
        Math.abs((A.x + 0.5) * Y - I.x) <= 2 * Y,
    );
    if (C) {
      k.site && C === AA[k.site]
        ? bA(k.site)
        : SA("Walk closer to " + C.title.split(" · ")[0] + ".");
      return;
    }
  }
  if (
    k.atBea &&
    Math.abs((A.x + 0.5) * Y - k.beaX) < Y &&
    A.y < t &&
    A.y >= t - 4
  )
    return Kg();
  if (k.stage === "done" && runMode(k.tool)) return beginBuildRun(E, A);
  if (k.tool !== "hand") hq(A, !0);
};
function Ii(E) {
  if (
    ((E === "KeyW" || E === "ArrowUp") && (yB = !0), !(k.scene || MA.moment))
  ) {
    if (E.startsWith("Digit")) {
      const A = SC(k)[Number(E.slice(-1)) - 1];
      if (A || k.stage === "done") return yC(A);
    }
    if (E === "KeyB" && !buildRun && !removeRun) {
      if (k.tool === "hand" && !ug()) return bA("pack");
      hq(), (LB = 0.22);
    }
  }
}
function Vq() {
  cancelRun();
  (MA.recycling = void 0),
    gi(),
    Qi(),
    xM.clear(),
    rB.clear(),
    (yB = !1),
    (rM = !1);
  for (const E of LC) E.classList.remove("held");
}
function Sg(E, A = !1) {
  E !== zA && (qi = E && !A && IY()),
    (zA = E),
    zA && cV.stop(),
    pM(),
    Vq(),
    (f("paused").hidden = !zA),
    NC(!1),
    f("pause").classList.toggle("changed", zA),
    (f("pause").ariaLabel = zA ? "Resume" : "Pause"),
    (f("pause").title = f("pause").ariaLabel + " (P)");
}
function oK() {
  oi(NA.landing()), zo();
}
function oi(E) {
  score.reset();
  relayBird.reset();
  millSound.reset();
  remoteSound.reset();
  worksSound.reset();
  iceSound.reset();
  systemSound.reset();
  meadowBirds.reset();
  birdRepeat.reset();
  FE.stop(),
    VE?.finish(),
    (VE = void 0),
    (k = E),
    (WC = new mo(XB(k))),
    (jq.hidden = !0),
    (VC = 0),
    (jM = !1),
    (TM = new zD()),
    cV.reset(),
    (ZM = !0),
    yA(),
    (DV = k.stage !== "done"),
    (LB = 0),
    (SM = !1),
    SA(""),
    MA.reset(),
    gV(),
    Sg(!1);
}
function yM() {
  (hA.muted = !hA.muted),
    hA.muted || hA.unlock(),
    pM(),
    hA.muted && cV.stop(),
    f("audio").classList.toggle("changed", hA.muted),
    (f("audio").ariaLabel = hA.muted ? "Unmute" : "Mute"),
    (f("audio").title = f("audio").ariaLabel + " (M)");
}
function dg() {
  cancelRun();
  const E = f("panel");
  (E.hidden = !E.hidden),
    (f("tune").ariaExpanded = String(!E.hidden)),
    E.hidden &&
      document.activeElement instanceof HTMLElement &&
      document.activeElement.blur();
}
const nE = yG(cV, hA, yM, () => {
    Vq(), f("panel").hidden || dg();
  }),
  jq = f("codexUpdate");
setupMusicSettings(cV, pM);
let WC = new mo(XB(k));
function Di() {
  const E = WC.sync(XB(k), k.codexRead);
  f("openCodex").classList.toggle("unread", E > 0),
    (f("openCodex").title =
      "Field codex (C)" + (E ? " · " + E + " unread" : ""));
}
function DK(E) {
  const V =
    k.scene ||
    MA.moment ||
    zA ||
    EA.open ||
    nE.open ||
    bg.open ||
    sV.open ||
    document.hidden ||
    !f("panel").hidden
      ? void 0
      : WC.advance(E);
  if (!V) {
    jq.hidden || (jq.hidden = !0);
    return;
  }
  (jq.dataset.entry !== V.id || jq.hidden) &&
    ((jq.dataset.entry = V.id), kV("discovery", V.title), (jq.hidden = !1));
}
function nC() {
  if (k.scene || MA.moment || sV.open || nE.open || bg.open) return;
  Vq(), f("panel").hidden || dg(), cV.stop();
  const E = jq.hidden ? void 0 : jq.dataset.entry;
  (jq.hidden = !0), BY(k, yA, E);
}
jq.onclick = f("openCodex").onclick = f("pausedCodex").onclick = nC;
sV.onclose = Di;
function NC(E) {
  (f("trophies").hidden = f("backToPause").hidden = !E),
    (f("resume").hidden =
      f("showStatistics").hidden =
      f("showTrophies").hidden =
        E),
    (f("pausedMap").hidden = E || !k.chartAvailable),
    (f("pausedCodex").hidden = E || k.scene);
}
f("showStatistics").onclick = () => zG(k, ZV);
f("showTrophies").onclick = () => {
  NC(!0), f("backToPause").focus();
};
f("backToPause").onclick = () => {
  NC(!1), f("showTrophies").focus();
};
f("pause").onclick = () => Sg(!zA);
f("resume").onclick = () => Sg(!1);
f("audio").onclick = yM;
f("reset").onclick = () => bA("reset");
f("close").onclick = f("tune").onclick = dg;
window.addEventListener("keydown", (E) => {
  if ((buildRun || removeRun) && E.code === "Escape") {
    E.preventDefault();
    cancelRun();
    return;
  }
  if (!f("statistics").open) {
    if (sV.open) {
      E.code === "KeyC" && !E.ctrlKey && !E.metaKey && !E.repeat && sV.close();
      return;
    }
    if (kM.open) {
      E.code === "KeyE" && (E.preventDefault(), E.repeat || kM.close());
      return;
    }
    if (xB.open) {
      ["KeyE", "Space", "Enter", "NumpadEnter"].includes(E.code) &&
        (E.preventDefault(), E.repeat || xB.close());
      return;
    }
    if (
      !(nE.open || bg.open) &&
      !(
        EA.open &&
        E.target instanceof HTMLInputElement &&
        E.target.type === "text"
      )
    ) {
      if (zA && !f("trophies").hidden && E.code === "Escape") {
        E.repeat || f("backToPause").click();
        return;
      }
      if (
        E.code === "KeyC" &&
        !E.ctrlKey &&
        !E.metaKey &&
        !E.altKey &&
        (!EA.open || EA.dataset.screen === "pack")
      ) {
        E.repeat || nC();
        return;
      }
      if (
        E.code === "Tab" &&
        !E.shiftKey &&
        !E.altKey &&
        !E.ctrlKey &&
        !E.metaKey &&
        !zA &&
        !k.scene &&
        f("panel").hidden &&
        (!EA.open || EA.dataset.screen === "pack")
      ) {
        E.preventDefault();
        if (E.repeat) return;
        const field = EA.querySelector('[data-pack-action="field"]');
        if (!EA.open) bA("pack");
        else if (field && k.stage === "done") field.click();
        else EA.close();
        return;
      }
      if (EA.open && E.code === "KeyM" && !E.repeat) {
        yM();
        return;
      }
      if (EA.open) {
        if (
          EA.dataset.screen === "pack" &&
          /^Digit[1-8]$/.test(E.code) &&
          !E.altKey &&
          !E.ctrlKey &&
          !E.metaKey
        ) {
          E.preventDefault(),
            E.repeat ||
              EA.querySelector(
                '[data-hotkey="' + (Number(E.code.slice(-1)) - 1) + '"]',
              )?.click();
          return;
        }
        const A = EA.querySelector("#bootPC");
        if (
          A &&
          !E.ctrlKey &&
          !E.metaKey &&
          (E.code === "KeyC" ||
            (E.target === A &&
              ["Space", "Enter", "NumpadEnter"].includes(E.code)))
        ) {
          E.preventDefault(), E.repeat || A.click();
          return;
        }
        if (A && E.code === "Escape") {
          E.preventDefault(), E.repeat || EA.close();
          return;
        }
        const V = EA.querySelector("#rideHome, #copyPlan");
        if (
          V &&
          ["KeyE", "Space", "Enter", "NumpadEnter", "Escape"].includes(E.code)
        ) {
          E.preventDefault(),
            E.repeat || (E.code === "Escape" ? EA.close() : V.click());
          return;
        }
        if (
          E.code === "KeyR" &&
          !E.ctrlKey &&
          !E.altKey &&
          !E.metaKey &&
          !E.repeat &&
          !EA.querySelector(".rackGhost") &&
          aa(EA)
        ) {
          E.preventDefault();
          return;
        }
        EA.dataset.screen === "foundry" && Oa(E),
          !E.repeat &&
            (E.code === "KeyE" || E.code === "KeyI" || E.code === "KeyG") &&
            EA.close();
        return;
      }
      if (
        !(
          E.ctrlKey ||
          E.altKey ||
          E.metaKey ||
          (E.target instanceof HTMLTextAreaElement && E.code !== "Escape")
        )
      ) {
        if ((hA.unlock(), E.code === "Escape" && !zA && f("panel").hidden)) {
          if (E.repeat) return;
          if (
            (k.stage === "done" || k.stage === "bench") &&
            k.tool !== "hand"
          ) {
            (k.tool = "hand"), SA(""), gV(), yA();
            return;
          }
        }
        if (
          !(
            E.target instanceof HTMLInputElement && E.code.startsWith("Arrow")
          ) &&
          !(
            E.code === "Space" &&
            E.target instanceof HTMLButtonElement &&
            E.target.matches(":focus-visible")
          )
        ) {
          if (E.code === "ShiftLeft" || E.code === "ShiftRight") {
            if (buildRun) cancelRun();
            xM.add(E.code);
            return;
          }
          if (EK.includes(E.code)) {
            if ((E.preventDefault(), !zA && !E.repeat)) {
              const A = wg();
              xM.add(E.code), Ii(E.code), !A && wg() && (rM = !0);
            }
          } else
            E.repeat ||
              (E.code === "KeyG" && k.chartAvailable && bA("map"),
              E.code === "KeyF" && startBoatCall(),
              E.code === "KeyE" &&
                !zA &&
                (E.preventDefault(),
                k.scene && !k.inOrbit && !zM.hidden ? (Ag = 0) : Kg()),
              E.code === "KeyR" && bA("reset"),
              E.code === "KeyI" && !k.scene && bA("pack"),
              E.code === "KeyP" && Sg(!zA),
              E.code === "KeyT" && dg(),
              E.code === "KeyM" && yM(),
              E.code === "Escape" && (f("panel").hidden ? Sg(!zA) : dg()));
        }
      }
    }
  }
});
window.addEventListener("keyup", (E) => {
  xM.delete(E.code),
    E.code === "KeyE" &&
      Ag !== void 0 &&
      (gi(), !zA && k.scene && !k.inOrbit && Kg());
});
window.addEventListener("blur", Vq);
document.addEventListener("visibilitychange", () => {
  if (document.hidden)
    cV.stop(), (oM = Date.now()), yA(), !EA.open && !xB.open && Sg(!0, !0);
  else if (oM !== void 0) {
    const E = (Date.now() - oM) / 1e3;
    (oM = void 0),
      E >= 30 && !k.solo && (jM = !0),
      k.away(E),
      EA.open && EA.dataset.screen === "warehouse" && ZB?.(!1),
      yA(),
      E >= 30 &&
        k.works.powered &&
        (EA.open && !bg.open && EA.close(), SA("Foundry report in backpack"));
  }
  pM();
});
function ii() {
  hA.unlock(),
    jM &&
      !zA &&
      !nE.open &&
      !sV.open &&
      !bg.open &&
      ((jM = !1), k.solo || kq("absence"));
}
window.addEventListener("pointerdown", ii, !0);
window.addEventListener("keydown", ii, !0);
for (const E of LC)
  (E.onpointerdown = (A) => {
    if ((A.preventDefault(), zA)) return;
    E.setPointerCapture(A.pointerId);
    const V = wg();
    rB.set(A.pointerId, E.dataset.key),
      Ii(E.dataset.key),
      !V && wg() && (rM = !0);
  }),
    (E.onlostpointercapture =
      E.onpointercancel =
      E.onpointerup =
        (A) => rB.delete(A.pointerId));
document.querySelectorAll("button").forEach((E) =>
  E.addEventListener("click", (A) => {
    A.detail && E.blur();
  }),
);
const AC = [
  ["speed", "Run speed", 50, 170, 1, "px/s"],
  ["accel", "Acceleration", 150, 1e3, 10, "px/s²"],
  ["brake", "Braking", 120, 1200, 10, "px/s²"],
  ["air", "Air control", 10, 100, 5, "%"],
  ["jump", "Jump speed", 140, 420, 2, "px/s"],
  ["gravity", "Gravity", 260, 900, 10, "px/s²"],
  ["delay", "Dig delay", 0, 400, 10, "ms"],
  ["cut", "Rock break time", 80, 3e3, 10, "ms"],
];
for (const [E, A, V, q, g] of AC) {
  const M = document.createElement("label");
  (M.innerHTML =
    A +
    '<output id="' +
    E +
    'Value"></output><input aria-label="' +
    A +
    '" type="range" id="' +
    E +
    '" min="' +
    V +
    '" max="' +
    q +
    '" step="' +
    g +
    '">'),
    f("sliders").append(M);
  const B = M.querySelector("input");
  (B.onpointerup = () => B.blur()),
    (B.oninput = () => {
      (ZV[E] = B.valueAsNumber), vB();
    });
}
const wi = ["thrust", "damage"];
for (const E of wi) {
  const A = f(E);
  A.onchange = () => {
    (ZV[E] = A.checked), vB(), A.blur();
  };
}
function vB() {
  for (const [E, , , , , A] of AC) {
    const V = f(E);
    (V.value = String(ZV[E])), (f(E + "Value").textContent = ZV[E] + " " + A);
  }
  for (const E of wi) {
    const A = f(E);
    A.checked = ZV[E];
  }
  f("impacts").hidden = !ZV.damage;
  for (const [E, A] of Object.entries({ standard: LM, heavy: OI }))
    f(E).classList.toggle(
      "active",
      AC.every(([V]) => ZV[V] === A[V]),
    );
  document.querySelector("textarea").hidden = !0;
}
function OC(E) {
  Object.assign(ZV, E), vB();
}
f("defaults").onclick = () => OC(LM);
f("standard").onclick = () =>
  OC({ ...LM, thrust: ZV.thrust, damage: ZV.damage });
f("heavy").onclick = () => OC({ ...OI, thrust: ZV.thrust, damage: ZV.damage });
f("copy").onclick = async () => {
  const E = JSON.stringify(ZV);
  try {
    await navigator.clipboard.writeText(E),
      (f("copy").textContent = "Copied!"),
      setTimeout(() => (f("copy").textContent = "Copy preset"), 1600);
  } catch {
    const A = document.querySelector("textarea");
    (A.value = E), (A.hidden = !1), A.select();
  }
};
vB();
function iK() {
  MA.resize(), MA.draw(k, 0);
}
window.addEventListener("resize", iK);
let VC = 0,
  xI = performance.now(),
  sE = 0;
function qC(E) {
  if (EA.open && EA.dataset.screen === "receiver") updateReceiver(E / 1e3);
  const A = Math.max(0, Math.min(0.075, (E - xI) / 1e3));
  (xI = E),
    !k.scene && E >= VC && !sV.open && (Di(), (VC = E + 250)),
    DK(A),
    (MA.freightTime += A),
    EA.open && EA.dataset.screen === "buyer" && YG(VK, MA.freightTime, E / 1e3),
    qK();
  const V = EA.open && EA.dataset.screen === "warehouse",
    q = V || (EA.open && EA.dataset.screen === "foundry");
  if (!zA && !nE.open && !sV.open && !document.hidden && (!EA.open || q)) {
    Ag !== void 0 &&
      ((Ag += A),
      zM.style.setProperty("--held", Math.min(100, (100 * Ag) / pI) + "%"),
      Ag >= pI && Mi()),
      !xB.open && f("panel").hidden && VE?.tick(A),
      (sQ += A),
      sQ >= 1.5 && ((sQ = 0), yA());
    const g = k.construction.warehouse.waiting(KV),
      M = k.works.completed,
      B = k.works.blocksReady,
      Q = k.works.partsReady;
    if (q) {
      for (sE += A; sE >= YA; ) k.productionTick(), (sE -= YA);
      M !== k.works.completed && hA.chime(),
        V ? ZB?.(!1) : Na(),
        pM(),
        MA.draw(k, A),
        requestAnimationFrame(qC);
      return;
    }
    const C = Eq("KeyA") || Eq("ArrowLeft"),
      I = Eq("KeyD") || Eq("ArrowRight"),
      o = Eq("KeyS") || Eq("ArrowDown"),
      i = Eq("KeyW") || Eq("ArrowUp"),
      h = { KeyW: i, KeyB: Eq("KeyB"), KeyA: C, KeyD: I, KeyS: o, Space: wg() };
    for (const a of LC) a.classList.toggle("held", h[a.dataset.key]);
    for (sE += A; sE >= YA; ) {
      if (MA.moment) {
        CK(), (sE -= YA);
        continue;
      }
      if (
        (YB > 0 && (YB -= YA) <= 0 && SA(""),
        !buildRun &&
          !removeRun &&
          !ug() &&
          k.tool === "ladder" &&
          k.knowsLadders &&
          Eq("KeyB") &&
          (LB -= YA) <= 0)
      ) {
        const L = k.quickTarget(!0);
        L.y >= t && hq(L, !0), (LB = 0.16);
      }
      const lastBoard = k.network?.dispatchYard?.board;
      const lastTree = k.fallingTree;
      const lastPhase = k.network?.gallery?.phase;
      const crossed = k.network?.kilometre,
        second = k.network?.second,
        lastSurvey = k.network?.lastSurvey,
        hadTip = k.hasPlan("tip");
      const hadSteelPlan = k.hasPlan("steel"),
        a = k.finds,
        s = k.rigSalvaged,
        S = k.planks,
        K = k.stage,
        l = k.scene && k.story,
        p = k.drillLost,
        R = k.crash,
        j = k.beaFlight,
        T = k.niaFlight,
        x = k.deaths;
      if (
        (k.tick(
          { up: i || yB, dir: +I - +C, down: o, jump: wg(), pressed: rM },
          ZV,
        ),
        QK(C || I || o || i || wg() || k.deaths !== x),
        p &&
          !k.drillLost &&
          (SA("Drill recovered"), hA.mechanism("latch"), yA()),
        k.deaths !== x)
      ) {
        (sE = 0),
          MA.reset(),
          MA.draw(k, 0),
          TM.recovered(),
          hA.boost(),
          yA(),
          bA("death");
        break;
      }
      if (!lastSurvey && k.network?.lastSurvey) {
        SA("2,500 m · Crossing charted · C for End of the line");
        YB = 4;
        hA.chime();
        yA();
        gV();
      } else if (!second && k.network?.second) {
        SA("2,000 m · Crossing charted · C for The lighting crew");
        YB = 4;
        hA.chime();
        yA();
        gV();
      } else if (!crossed && k.network?.kilometre) {
        SA("1,000 m · Crossing charted · Violet cores in sensor range");
        YB = 4;
        hA.chime();
        yA();
        gV();
      }
      if (!hadTip && k.hasPlan("tip")) {
        SA("Nia · Wolfram tip blueprint delivered · Craft at your bench");
        YB = 4;
        hA.chime();
        yA();
        gV();
      }
      if (!lastBoard && k.network?.dispatchYard?.board) {
        SA("Departure board copied · C for Seat 17");
        YB = 4;
        hA.chime();
        yA();
      }
      for (const event of k.events)
        if (event.type === "lineDone" || event.type === "icePlan" || event.type === "parcelRelease") {
          if (event.type === "icePlan")
            SA("Impact collar · Drawing recovered · Install at a bench");
          else if (event.type === "parcelRelease")
            SA(k.network.frost.basin ? "Maintenance parcel released · Below the grate" :
              "Maintenance parcel released · Upper ledge");
          else if (event.kind === "punch") SA("0471 · Shift recorded");
          else if (event.kind === "listen") SA("End plate · Three knocks recorded");
          if (event.type !== "lineDone") hA.mechanism("latch");
          YB = 3;
          yA();
          gV();
        } else if (event.type === "iceStop" || event.type === "frostCase" || event.type === "frostHatch") {
          if (event.type === "iceStop")
            SA(event.blocked
              ? "Lift blocked · Clear the landing and run another cycle"
              : event.plant.name + " · Town lift connected");
          else if (event.type === "frostHatch")
            SA("Service ladder · " + event.length + " m" + (event.blocked ? " · Obstructed" : ""));
          else {
            SA("Blasting case · " + frostLoad(event.plant).label +
              (event.overflow ? " · " + event.overflow + " left behind" : " recovered"));
            hA.mechanism("latch");
          }
          YB = 3;
          yA();
          gV();
        } else if (event.type === "freightCase") {
          SA("Freight case · " + freightLoads[event.id].label +
            (event.overflow ? " · " + event.overflow + " left on the ledge" : " recovered"));
          YB = 3;
          hA.mechanism("latch");
          yA();
          gV();
        } else if (event.type === "crack" || event.type === "collapse") {
          if (
            Math.abs(k.x - event.x) < 9 * Y &&
            Math.abs(k.y - event.y) < 6 * Y
          ) {
            SA(
              event.type === "crack"
                ? "Cracked support · Get clear!"
                : "Rockfall!",
            );
            k.event("burrow", 1, event.x, event.y);
          }
          yA();
        }
      const room = k.network?.gallery;
      if (room && room.phase !== lastPhase) {
        if (
          Math.abs(k.x / Y - room.x - 11) < 16 &&
          Math.abs(k.y / Y - room.y) < 8
        ) {
          if (room.phase === "warning")
            SA("Something’s digging back. Step aside!");
          if (room.phase === "feed") SA("The Second Drill · A way through");
        }
        yA();
      }
      if (
        !room?.bell &&
        room?.phase === "listen" &&
        room.ticks === 68 &&
        k.events.some((e) => e.type === "knock")
      )
        SA("Two knocks from the other side…");
      ((R > 2.7 && k.crash <= 2.7) || (T > JM && k.niaFlight <= JM)) &&
        hA.boost(),
        ((R > Eg && k.crash <= Eg) ||
          (j > rg && k.beaFlight <= rg) ||
          (T > cE && k.niaFlight <= cE)) &&
          ((MA.shake = R ? 8 : 4), j || hA.boost(!0)),
        T > cE - 0.5 && k.niaFlight <= cE - 0.5 && kq("mechanic"),
        (l || j || T || R) &&
          !k.scene &&
          (R && rE("planet"),
          Vq(),
          T &&
            SA(
              "Verksta plans received · Build east of the lift with 6 planks.",
            ),
          yA()),
        K !== k.stage &&
          (k.stage === "bench" && hA.chime(),
          k.stage === "patch" && (k.tool = "dirt"),
          k.stage === "ladder" && (k.tool = "ladder")),
        !s &&
          k.rigSalvaged &&
          (kq("jackpot"),
          yA(),
          SA(
            k.spilled
              ? "Survey rig emptied · Loose salvage on ground"
              : "Live-A survey rig · Salvage collected",
          )),
        k.finds > a && SA(hg[k.finds - 1][0] + " · Read in pack"),
        !hadSteelPlan &&
          k.hasPlan("steel") &&
          (SA(
            "Nia · Steel drill bit blueprint delivered · Craft at your bench",
          ),
          hA.chime(),
          yA(),
          gV()),
        k.bitWarning && SA(k.bitWarning),
        k.needsCopper &&
          SA(
            k.niaPresent
              ? k.blueprints.has("copper")
                ? "Grey rock · Craft a copper drill at your bench with 3 copper ingots."
                : "Grey rock · Buy the copper drill blueprint from Nia."
              : k.bucket !== "none"
                ? "Grey rock · Call Nia at freight for a drill upgrade."
                : "Grey rock · Craft a bucket at your bench.",
          ),
        k.townBlocked &&
          k.stage === "done" &&
          SA("Town foundations · No digging"),
        (lastTree !== k.fallingTree || k.events.some((L) => L.type === "timber")) && yA(),
        k.spilled &&
          YB <= 0 &&
          SA(
            (k.load === k.capacity ? "Pack full" : "No space that fits") +
              " · Make room and walk back for loose items.",
          ),
        k.planks > S &&
          (SA(""),
          hA.chime(),
          MA.popup(k, "+" + (k.planks - S) + " Planks", "#ffdf87")),
        (yB = !1),
        (rM = !1),
        !l && !j && !T && !R && !k.scene && (rE(sC(k)), TM.tick(k, kq)),
        MA.effects(k),
        hA.play(k.events, k),
        (sE -= YA);
    }
    updateGuide();
    const w = k.network?.facilities.signal(k);
    w && (hA.serviceSignal(w.kind, w.dir), SA(XI(w)));
    const D = k.construction.warehouse.waiting(KV);
    D && D !== g && !k.spilled
      ? (hA.cargo(D.item.id, "launch"),
        SA("Verksta → Shelves · " + $(D.item.id).name + " × " + D.item.count))
      : M < k.works.completed &&
        (hA.chime(),
        k.spilled ||
          SA(
            k.works.blocksReady > B
              ? "Verksta · Building blocks ready"
              : k.works.partsReady > Q
                ? "Verksta · Components ready"
                : "Verksta · " +
                  k.works.stock +
                  (k.works.stock === 1 ? " ingot ready" : " ingots ready"),
          ));
    const G = f("vitals");
    if (((G.hidden = k.stage !== "done" || !!k.scene), !G.hidden)) {
      kV("health", k.hp + " HP"),
        (f("lifebar").style.width = k.hp + "%"),
        kV("region", k.layer + " · " + JQ[k.layer]),
        (G.dataset.layer = String(k.layer)),
        G.classList.toggle("hit", k.immunity > 0.8),
        G.classList.toggle("critical", k.hp <= 36);
      const a = k.threat;
      f("danger").classList.toggle("benefit", !a),
        kV(
          "danger",
          a
            ? (a.phase >= OB ? "! " : "⚠ ") +
                (a.heat ? "Heat vent · Step aside" : "Arc · Get clear")
            : k.warming
              ? "Hearth · +2 HP/s"
              : k.onWalkway && k.vx
                ? "Walkway · +40% speed"
                : "",
        );
    }
    const U =
      k.depth +
      " m" +
      (k.network && k.stage === "done" && k.depth >= 6
        ? k.zone === "ridge"
          ? " · Rootwild"
          : " · Glass Hollow"
        : k.inMine
          ? " · Dive " + k.trip
          : "");
    f("depth").textContent !== U && (f("depth").textContent = U),
      f("damageTotal").textContent !== String(k.damage) &&
        (f("damageTotal").textContent = String(k.damage)),
      gV(),
      MA.draw(k, A);
  }
  pM(), requestAnimationFrame(qC);
}
rC && zo();
!rC && !k.scene && rE(sC(k));
k.scene && !k.inOrbit && Sg(!0, !0);
gV();
k.awayReport && SA("Foundry report in backpack");
MA.draw(k, 0);
requestAnimationFrame(qC);
