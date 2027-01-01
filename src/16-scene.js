function _D(E) {
  if (E.scene || E.stage === "done" || E.chopping) return;
  const A = (q, g, M = 0) => ({ x: q, y: g, markerHeight: M }),
    V = (q, g) => {
      const M = (q + 0.5) * Y;
      return A(M, Math.floor(E.x / Y) === q ? g * Y : E.y);
    };
  if (E.solo) {
    if (!E.sheltered) {
      if (E.amount(RA) < 4) {
        if (E.fallingTree) return;
        if (!E.heard.has("wood") && !E.atCabin) return A(AA.quarters.x, t * Y);
        const g = (B) => Math.abs(B + 0.5 - E.x / Y),
          M = E.trees
            .filter(
              (B) =>
                B.column >= iA + 11 &&
                B.column < gM &&
                E.hasRoots(B) &&
                !E.stumps.has(B.column),
            )
            .sort((B, Q) => g(B.column) - g(Q.column))[0];
        if (M && !E.nearbyTree) return A((M.column + 0.5) * Y, M.row * Y, 42);
      } else if (!E.houseReady) return A(AA.quarters.x, t * Y, 62);
      return;
    }
    if (E.broadcasting && E.x > (gA.end + 2) * Y) {
      const { turn: g, upper: M, hatch: B, lower: Q, locker: C } = TA;
      if (E.pantry === "sealed")
        return E.atShaft
          ? void 0
          : A(E.shortRoute ? (B + 0.5) * Y : AA.lift.x, t * Y, 72);
      if (E.shortRoute) {
        if (E.pantry === "open")
          return E.atLocker
            ? undefined
            : E.y < Q * Y
              ? V(B, Q)
              : A((C + 0.5) * Y, Q * Y, 36);
        if (E.y > t * Y) return V(B, t);
      }
      if (E.pantry === "open")
        return E.atLocker
          ? void 0
          : E.y < M * Y
            ? V(B, M)
            : E.y < Q * Y
              ? V(g, Q)
              : A((C + 0.5) * Y, Q * Y, 36);
      if (E.y > M * Y) return V(g, M);
      if (E.y > t * Y) return V(B, t);
    }
    if (!E.broadcasting && !E.inspectedMast)
      return E.atMast
        ? void 0
        : A(E.mastX, rA(Math.floor(E.mastX / Y)) * Y, 82);
    const q = E.y > gA.deck * Y;
    if (!E.legacyHatch && !E.broadcasting) {
      const g = (gA.drill + 0.5) * Y;
      if (E.beaconReady && q) return V(gA.drill, gA.deck);
      if (!E.beaconReady && E.y < (gA.deck + 3) * Y)
        return Math.floor(E.x / Y) === gA.drill
          ? A(g, E.y + Y)
          : A(g, gA.deck * Y, 18);
    }
    if (!E.beaconReady && !E.broadcasting) {
      if (!q)
        return $D(E)
          ? A(E.x, (gA.deck + 1) * Y)
          : A(((gA.ladder + gA.hatchEnd + 1) * Y) / 2, gA.deck * Y, 10);
      for (let g = gA.hatchEnd + 1; g <= gA.end; g++)
        for (const M of [gA.deck + 1, gA.deck + 2]) {
          const B = E.tile(g, M);
          if (B === VA || B === oA) return A((g + 0.5) * Y, (gA.deck + 3) * Y);
        }
      return;
    }
    return q
      ? V(gA.ladder, gA.deck)
      : E.broadcasting && E.pantry !== "seeds"
        ? A(AA.lift.x, t * Y, 72)
        : E.broadcasting
          ? E.atCabin
            ? void 0
            : A(AA.quarters.x, t * Y, 62)
          : E.atMast
            ? void 0
            : A(E.mastX, rA(Math.floor(E.mastX / Y)) * Y, 82);
  }
  switch (E.stage) {
    case "offer":
    case "report":
      return E.nearBea
        ? void 0
        : E.y > t * Y && E.onPlot
          ? V(KA, t)
          : A(E.beaX, t * Y, 40);
    case "dig":
      return E.onPlot
        ? void 0
        : A((E.x < KA * Y ? KA + 0.5 : DA + 0.5) * Y, t * Y);
    case "gold":
    case "patch":
      return Math.floor(E.x / Y) !== E.goldX
        ? A((E.goldX + 0.5) * Y, ZA * Y)
        : void 0;
    case "catch":
      return E.bundle.landed ? A(E.bundle.x, ZA * Y) : void 0;
    case "fold":
    case "saw":
    case "assemble":
      return E.bench && !E.atBench
        ? A((E.bench.x + 1) * Y, E.bench.y * Y)
        : void 0;
    case "beds": {
      const q = E.bedTarget();
      return q !== void 0 && E.bedError(q) ? A((q + 1) * Y, ZA * Y) : void 0;
    }
    case "ladder":
      if (E.ladderPlacementError) return A((KA + 0.5) * Y, ZA * Y);
  }
}
function $D(E) {
  const A = Math.floor(E.x / Y);
  return A >= gA.ladder && A <= gA.hatchEnd && E.y === gA.deck * Y;
}
function Ha(E) {
  const A = _D(E);
  if (A) return Math.atan2(A.y - E.y, A.x - E.x);
}
function ua(E) {
  if (!E.scene) {
    if (E.solo) {
      if (!E.sheltered) {
        const q = E.amount(RA),
          g = "STUGA · " + Math.min(q, 4) + "/4 wood";
        if (q < 4 && E.fallingTree) return { title: g };
        return q >= 4
          ? {
              title: g,
              ...(E.houseReady
                ? { action: "Just add wood" }
                : { hint: "Return to the landing site." }),
            }
          : E.heard.has("wood")
            ? { title: g, hint: "Hold left click on any tree trunk." }
            : { title: g, hint: "Move with A and D. Hold W to jump." };
      }
      const A = E.y > gA.deck * Y && E.x < (gA.end + 2) * Y;
      if (!E.inspectedMast && !E.broadcasting)
        return E.atMast
          ? { title: "Damaged antenna", action: "Inspect antenna" }
          : { title: "No signal", hint: "Check the antenna on the ridge." };
      if (A && !E.legacyHatch && (E.broadcasting || E.beaconReady))
        return {
          title: "Return to the antenna",
          hint:
            Math.floor(E.x / Y) === gA.drill
              ? "Hold W and D to jump out."
              : "Go left to the shaft.",
        };
      if (A && (E.broadcasting || E.beaconReady))
        return { title: "Leave the hold", hint: "Hold W to climb the ladder." };
      if (E.broadcasting) {
        if (E.pantry === "sealed")
          return E.atShaft
            ? { title: "Live-A", action: "Open service hatch" }
            : { title: "Trace the supply signal" };
        const q = Math.floor(E.x / Y);
        if (E.pantry === "open") {
          if (E.atLocker && E.load === E.capacity)
            return {
              title: "Pack full",
              hint: "Open Tab and free 1 cell for the seeds.",
            };
          if (E.atLocker)
            return { title: "Emergency supplies", action: "Open locker" };
          if (E.shortRoute)
            return E.y < TA.lower * Y
              ? { title: "Service ladder", hint: "Hold S to climb down." }
              : {
                  title: "Emergency supplies",
                  hint: "← Salvage · Ration lockers →",
                };
          const g = E.y < TA.upper * Y ? TA.hatch : TA.turn;
          return E.y < TA.lower * Y && q === g
            ? { title: "Service ladder", hint: "Hold S to climb down." }
            : E.y < TA.upper * Y
              ? { title: "Find the service ladder" }
              : {
                  title: "Reach the supply locker",
                  hint: "Dig through the cave-in.",
                };
        }
        return E.y > t * Y
          ? {
              title: "Return to the surface",
              hint:
                q === (!E.shortRoute && E.y > TA.upper * Y ? TA.turn : TA.hatch)
                  ? "Hold W to climb."
                  : "",
            }
          : E.atCabin
            ? { title: "Cabin radio", action: "Call Bea" }
            : { title: "Return to the cabin" };
      }
      if (E.beaconReady)
        return E.atMast
          ? { title: "Abandoned antenna", action: "Repair antenna" }
          : { title: "Find the antenna" };
      if (E.drillLost)
        return {
          title: "Drill lost in the crash",
          hint: E.atDrill
            ? "Hold S to dig it out by hand."
            : "Find the drill in the crater to salvage antenna parts.",
        };
      const V =
        "Antenna · " +
        E.amount(VA) +
        "/8 scrap · " +
        E.amount(oA) +
        "/2 biomass";
      return A && E.y >= (gA.deck + 3) * Y
        ? { title: V, hint: "Hold D to drill through the wreckage." }
        : E.wreck &&
            !E.landerRecycled &&
            E.amount(VA) < 8 &&
            Math.floor(E.x / Y) === gA.drill
          ? {
              title: V,
              hint:
                "Hold left click on the lander for " +
                Ao +
                " scrap, or hold S to drill down.",
            }
          : E.legacyHatch
            ? {
                title: V,
                hint: $D(E) ? "Hold S to drop through the hatch." : "",
              }
            : {
                title: V,
                hint:
                  Math.floor(E.x / Y) === gA.drill
                    ? "Hold S to drill down to the wreckage."
                    : "Salvage parts from beneath the crash site.",
              };
    }
    switch (E.stage) {
      case "offer":
        return E.nearBea ? void 0 : { title: "Meet Bea" };
      case "dig":
        return E.onPlot
          ? {
              title: "Hydroponics · " + E.cleared + "/" + TE * oE,
              hint: E.sweepHint
                ? "Clear the top two rows first."
                : E.cleared < 4
                  ? "Hold S for two blocks. Move sideways to dig both rows."
                  : "",
            }
          : { title: "Find the green flags" };
      case "gold":
        return { title: "Gold seam", hint: "Stand over the gold and hold S." };
      case "patch":
        return {
          title: "Seal the floor",
          hint: "Click the hole to plug it with dirt.",
        };
      case "catch":
        return { title: "Collect the wood and bench" };
      case "bench":
        return E.carryingBench
          ? E.tool === "bench"
            ? { title: "Place the bench", hint: "Click a flat two-block spot." }
            : {
                title: "Equip the bench",
                hint: "Select Bench on the hotbar or open your backpack with Tab.",
              }
          : {
              title: "Collect the bench",
              hint: "Make room in your backpack, then walk over the folded bench.",
            };
      case "saw":
      case "assemble":
        return {
          title:
            E.stage === "saw"
              ? "Saw the logs into planks"
              : "Make 6 ladder sections",
          hint: E.atBench ? "" : "Stand beside your bench.",
          action: E.atBench ? "Use bench" : void 0,
        };
      case "fold":
        return {
          title: "Pack up the bench",
          hint: "Right-click or tap the bench to fold it.",
        };
      case "beds":
        return {
          title: "Grow beds · " + E.beds.size + "/" + uV.length,
          hint: "Click a frame to install a bed.",
        };
      case "ladder":
        return {
          title: "Ladder · " + E.sections + "/" + oE,
          hint:
            E.tool !== "ladder"
              ? "Select Ladder on the hotbar."
              : E.ladderPlacementError
                ? "Move closer to the ladder."
                : "Click or tap the lit section.",
        };
      case "report":
        return E.nearBea
          ? void 0
          : {
              title: "Back to Bea",
              hint:
                E.y <= t * Y
                  ? ""
                  : Math.floor(E.x / Y) === KA || E.climbing
                    ? "Hold W to climb."
                    : "Move onto the ladder.",
            };
      case "done":
        return {
          title: "Water the tomatoes",
          hint: "Select Bench on the hotbar, place it, then craft a bucket with 3 scrap in a V.",
        };
    }
  }
}
function da(E, A = !1) {
  if (E.niaFlight && E.niaFlight < cE - 0.5)
    return {
      speaker: "Nia",
      reply: "Skip",
      line: "Mos says you need a better drill. Here, take my Verksta plans. Build it east of the lift and you can press your own ingots.",
    };
  if (E.niaFlight)
    return {
      speaker: "Live-D",
      reply: "Skip",
      line: "Service request accepted. Please clear the landing area.",
    };
  if (E.beaFlight) {
    const V = E.beaTime;
    for (let q = rQ.length - 1; q >= 0; q--) {
      const [g, , M, B] = rQ[q];
      if (V >= g) return { speaker: M, line: B, reply: "Skip" };
    }
    return { speaker: "Live-D", line: "Opening channel…", reply: "Skip" };
  }
  if (E.inOrbit)
    return {
      speaker: "Live-D",
      line: [
        "Congratulations on your successful recovery of 0980 personnel from the Kiirunavaara iron ore mine in Kiruna, Scandinavia AB (formerly Scandinavia), Earth.",
        "Your promotion to Mining Operations Manager has been approved and processed.",
        "A dedicated team has been placed under your supervision for the execution of the following operational duties.",
      ].join(`
`),
      reply: "Accept Promotion",
    };
  if (E.crash > 0)
    return JE - E.crash < fV.promotion.end
      ? VI({ id: "promotion", time: 0 })
      : { speaker: "Live-D", line: "Brace for landing.", reply: "Skip" };
  if (E.story) {
    const line = VI(E.story);
    if (E.instruction) delete line.reply;
    return line;
  }
  if (!E.solo) {
    if (A)
      return {
        speaker: "Bea",
        line: E.career.bea,
        reply:
          E.career.link || E.career.outcome !== "missing"
            ? "See you, Bea"
            : "Our secret",
      };
    switch (E.stage) {
      case "offer":
        return E.nearBea
          ? { speaker: "Bea", line: fV.offer.lines[0].line, reply: "Sure" }
          : void 0;
      case "dig":
        return E.townBlocked && !E.onPlot
          ? { speaker: "Bea", line: fV.town.lines[0].line }
          : void 0;
      case "report":
        return E.nearBea
          ? {
              speaker: "Bea",
              line: "Dry as a bone. You’ve earned the first tomato.",
              reply: "Talk to Bea",
            }
          : void 0;
      case "done":
        return {
          speaker: "Bea",
          line: fV.water.lines.at(-1).line,
          reply: "Thanks, Bea",
        };
    }
  }
}
const hQ = new Map();
function Pa(E, A, V, q, g, M) {
  const B = A.construction.warehouse.stock.items;
  for (const C of B) {
    const I = C.x * Y,
      o = C.y * Y;
    if (I < V - 3 * Y || I > V + g || o < q - 3 * Y || o > q + M) continue;
    const i = C.id * 2 + Number(C.turned);
    hQ.has(i) || hQ.set(i, aq(C.id, C.turned));
    const { w: h, h: w } = hV(C);
    E.drawImage(hQ.get(i), I + 2, o + 2, h * Y - 4, w * Y - 5);
  }
}
function drawCapsules(E, A) {
  const railX = (cell) =>
    cell.x * Y + (A.works.built && A.onLadder(cell.x, cell.y) ? 13 : 8);
  for (const C of A.construction.warehouse.stock.capsules) {
    if (Qq(C)) continue;
    const { path: I, elapsed: o } = C,
      i = (o / Qg(C)) * (I.length - 1),
      h = Math.min(Math.floor(i), I.length - 2),
      w = I[h],
      D = I[h + 1];
    E.save(),
      E.translate(
        Math.round(railX(w) + (i - h) * (railX(D) - railX(w))),
        Math.round(8 + Y * (w.y + (i - h) * (D.y - w.y))),
      ),
      E.rotate(Math.atan2(D.y - w.y, D.x - w.x));
    const { glow: G, box: U } = X(E);
    G(0, 0, 15, "#ffc03888"),
      U(-6, -3, 12, 6, "#472233"),
      U(-5, -2, 10, 4, "#ff7130"),
      U(-3, -2, 6, 4, "#ffcc42"),
      U(-3, -2, 6, 1, "#ffffbe"),
      U(-10, -1, 3, 1, "#fde88c"),
      E.restore();
  }
}
const QV = "#191b2b",
  Hg = "#1f4672",
  _q = "#ffedbe",
  ig = "#75949c",
  ZC = "#ffbe39";
function Ai(E, A, V) {
  const { box: q } = X(E);
  q(A - 12, V, 24, 9, Hg), lg(E, "STUGA", A, V + 2, ZC);
}
function Vi(E, A) {
  const { box: V, line: q } = X(E),
    g = tA((A - 0.62) / 0.26);
  E.save(),
    E.translate(0, Math.round(19 * tA((A - 1.52) / 0.31))),
    V(-32, -15, 64, 15, QV),
    V(-30, -14, 60, 12, "#ba7441"),
    V(-30, -14, 60, 9, "#e1a961"),
    V(-30, -14, 60, 2, "#ffe1a0");
  for (const B of [-1, 1]) {
    const Q = B * 29;
    V(Q - 5 * B - 1, -14, 3, 13, Hg),
      V(Q - 5 * B, -14, 1, 13, ig),
      q(
        Q,
        -15,
        Q - B * 27 * Math.cos(g * 2.35),
        -15 - 9 * Math.sin(g * 2.35),
        QV,
        2,
      );
  }
  Ai(E, -4, -12), V(-21, -8, 5, 1, QV), V(-19, -10, 1, 5, QV);
  const M = Math.round(-16 - 6 * Math.sin(xV(A / 0.85) * Math.PI));
  V(11, M, 11, 14, QV),
    V(12, M, 9, 12, _q),
    V(13, M + 2, 7, 1, Hg),
    q(14, M + 8, 17, M + 5, "#99532e", 3),
    V(14, M + 8, 2, 2, ZC),
    E.restore();
}
function fa(E, A, V, q = 1 / 0) {
  const { box: g } = X(E);
  if ((E.save(), E.translate(AA.quarters.x, t * Y), A)) {
    g(-36, -54, 72, 54, "#10334255");
    for (let I = -36; I < 36; I += 8) g(I, -55, 5, 1, _q);
    for (const I of [-36, 35])
      for (let o = -55; o < 0; o += 8) g(I, o, 1, 5, _q);
  }
  const M = tA(q / 0.48),
    B = V < AA.quarters.x ? 1 : -1,
    Q = (V - AA.quarters.x + B * 33) * (1 - M),
    C = 10 * (1 - M) + 2 * Math.sin(Math.PI * M);
  E.translate(Math.round(Q), -Math.round(C)),
    E.rotate(B * (M - 1) * 0.15),
    Vi(E, q === 1 / 0 ? 0 : Math.min(0.55, Math.max(0, q - 0.45))),
    E.restore();
}
function ba(E, A, V) {
  const { box: q, line: g, glow: M } = X(E);
  q(0, 0, 22, 43, QV),
    q(1, 1, 21, 41, "#a2613a"),
    q(1, 1, 20, 39, "#e1a05a"),
    q(1, 3, 20, 35, "#f3c07d"),
    q(2, 3, 1, 34, _q);
  for (let B = 0; B < 7; B++) {
    const Q = 4 + ((B * 13 + A * 5) % 32);
    q(4 + ((B * 7) % 11), Q, 3 + (B % 3), 1, "#da9b59");
  }
  for (const B of [2, 19]) for (const Q of [2, 39]) q(B, Q, 1, 1, QV);
  if (A === 0) {
    q(2, 8, 18, 20, QV),
      q(3, 9, 16, 18, _q),
      q(4, 10, 14, 16, Hg),
      q(5, 11, 12, 14, V);
    for (let B = 0; B < 4; B++)
      q(5, 11 + B * 2, 12, 1, "#b67244"),
        q(5, 11 + B * 2, 12 - B, 1, "#ffdea2");
    q(1, 27, 20, 2, "#81482e"),
      q(1, 27, 20, 1, _q),
      V !== QV && M(11, 21, 15, V + "45");
  } else if (A === 1) {
    for (let B = 0; B < 3; B++) q(6, 29 + B * 2, 10, 1, "#73422a");
    q(9, 17, 2, 8, QV),
      q(10, 23, 5, 2, QV),
      q(9, 17, 1, 7, ig),
      q(9, 23, 6, 1, ig),
      q(8, 19, 4, 1, _q);
  } else {
    q(1, 5, 20, 38, QV),
      q(2, 6, 18, 36, "#416687"),
      q(3, 7, 16, 35, Hg),
      q(4, 8, 14, 32, "#2a5784"),
      q(5, 10, 12, 12, QV),
      q(6, 11, 10, 10, V),
      g(6, 18, 12, 12, "#fff6d077", 2),
      q(5, 25, 3, 6, QV),
      q(5, 26, 6, 2, ZC);
    for (const B of [11, 33]) q(18, B, 2, 4, ig);
    q(7, 1, 8, 3, QV), q(8, 2, 6, 1, V);
  }
}
function Xa(E, A, V = 1 / 0, q = 1) {
  const { box: g, glow: M } = X(E),
    B = V < nQ ? QV : A.link === 2 ? "#7ce3fa" : "#ffce67";
  if (
    (E.save(),
    E.translate(AA.quarters.x, t * Y),
    E.beginPath(),
    E.rect(-64, -80, 128, 80),
    E.clip(),
    V >= 1.52)
  ) {
    const Q = tA((V - 1.62) / (MM[0] - 1.62)),
      C = Math.round(-10 - 49 * Q + 4 * tA((V - MM[2]) / (qo - MM[2])));
    for (const I of [-35, 30])
      g(I, C + 4, 5, -C - 4, QV), g(I + 1, C + 5, 2, -C - 8, ig);
    for (const [I, o] of MM.entries()) {
      const i = tA((V - o + 0.33) / 0.33);
      E.save(),
        E.translate(22 * I - 33, Math.max(C + 5, Math.round(-47 * i))),
        ba(E, I, B),
        I === 1 && Ai(E, 11, 6),
        E.restore();
    }
    g(-37, -6, 74, 5, QV),
      g(-35, -5, 70, 2, ig),
      g(9, -4, 26, 4, QV),
      g(10, -4, 24, 1, _q),
      g(-37, C, 74, 8, QV),
      g(-36, C + 1, 72, 5, Hg),
      g(-36, C + 1, 72, 1, "#8eb6bf");
    for (let I = -31; I <= 31; I += 4) g(I, C + 2, 2, 3, "#193352");
    g(-36, C + 5, 72, 2, _q);
    for (const I of [-36, 31])
      g(I, C + 2, 5, 7, QV),
        g(I + 1, C + 2, 3, 6, ig),
        g(I + 2, C + 4, 1, 1, QV);
    V >= nQ && M(22, -45, 10, B + "80");
  }
  V < 1.84 && Vi(E, V);
  for (const [Q, C] of Vo.entries()) {
    const I = (V - C + 0.39) / 0.39;
    I < 0 ||
      I > 1 ||
      (E.save(),
      E.translate(
        Math.round(q * (39 * (1 - I) + (Q - 2) * 6 * I)),
        Math.round(-18 - 22 * Math.sin(Math.PI * I)),
      ),
      E.rotate(q * (I * 3 - 0.5)),
      g(-7, -3, 14, 7, QV),
      g(-6, -2, 12, 5, "#98462a"),
      g(-6, -2, 12, 2, "#ee9350"),
      g(2, -2, 4, 5, _q),
      g(3, -1, 2, 3, "#bc7132"),
      E.restore());
  }
  E.restore();
}
function va(E, A) {
  const { box: V, line: q, glow: g } = X(E),
    M = "#141528",
    B = "#7794a1",
    Q = "#ffb337",
    C = "#72ffcc",
    I = tA((A - LQ) / (eQ - LQ)),
    o = A < WQ ? Q : C;
  if ((E.save(), E.translate((TA.hatch + 0.5) * Y, t * Y), I < 1)) {
    const h = Math.ceil(Y * (1 - I));
    E.save(),
      E.beginPath(),
      E.rect(-8, 0, Y, h),
      E.clip(),
      V(-8, 0, Y, Y, M),
      V(-7, 1, 14, 14, "#39495a"),
      V(-6, 2, 12, 10, "#263142");
    for (let w = 4; w < 11; w += 3)
      V(-4, w, 8, 2, M), V(-4, w, 8, 1, "#586474");
    V(-6, 13, 12, 1, B), E.restore();
  }
  for (const h of [-13, 7])
    V(h, -3, 6, 6, M), V(h + 1, -2, 4, 2, B), V(h + 1, 1, 4, 1, o);
  const i = xV((A - eQ) / 0.17);
  E.save(),
    E.translate(9, -1),
    E.rotate(I * 1.78 - 0.13 * Math.sin(i * Math.PI)),
    V(-20, -5, 21, 6, M),
    V(-19, -4, 18, 1, B);
  for (let h = -19; h < -3; h += 5) q(h, -2, h + 2, -4, Q, 2);
  if (
    (V(-14, -7, 8, 2, M),
    V(-13, -6, 6, 1, B),
    V(-21 + Math.round(4 * tA((A - 0.12) / 0.12)), -3, 4, 3, "#9b462a"),
    E.restore(),
    V(7, -4, 5, 5, M),
    V(8, -3, 3, 3, B),
    V(9, -2, 1, 1, M),
    A > 0.39 && A < 1.06)
  ) {
    for (let h = 0; h < 16; h++) {
      const w = xV((A - 0.39 - h * 0.014) / 0.46);
      E.globalAlpha = 0.78 * (1 - w);
      const D = 1 + Math.round(w * 4);
      V(
        (h % 2 ? 7 : -10) * (1 + w * 0.75) + Math.sin(h * 7 + w * 4) * 3,
        -3 - w * (15 + (h % 5) * 4),
        D,
        D,
        "#dcfff4",
      );
    }
    E.globalAlpha = 1;
  }
  for (let h = 0; h < 5; h++) {
    const w = A - WQ - h * 0.094;
    if (w < 0) break;
    for (const D of [-8, 6]) {
      const G = h * 10 + 5;
      V(D, G, 2, 3, M),
        V(D, G, 2, 2, C),
        g(
          D + 1,
          G + 1,
          w < 0.13 ? 13 : 7,
          w < 0.13 ? "#95ffe9ef" : "#3be5b67a",
        );
    }
  }
  E.restore();
}
function cI(E, A, V, q = A.zone) {
  const g = A.network?.sites[q].relay ?? A.target;
  if (!g) return;
  const { box: M, line: B, glow: Q } = X(E),
    C = q === "glass",
    I = "#0b1120",
    o = C ? "#756392" : "#395577",
    i = C ? "#c5a5fd" : "#83adc7",
    h = C ? "#ffa9ff" : "#62ffcb";
  E.save(), E.translate((g.x + 0.5) * Y, g.y * Y), M(-72, -64, 144, 64, I);
  for (let D = -70; D < 70; D += 14) {
    M(D, -62, 13, 61, C ? "#282142" : "#142942"),
      M(D + 1, -53, 11, 45, C ? "#372554" : "#1f3a4b"),
      M(D + 2, -52, 10, 1, o);
    for (let G = 0; G < 4; G++) M(D + 3, -15 + G * 2, 7, 1, I);
  }
  for (const D of [-1, 1]) {
    for (let U = 0; U < 3; U++) B(0, -50 + U, D * 64, -63 + U, I, 2);
    for (let U = 14; U < 68; U += 14)
      B(D * (U - 14), -49, D * U, -49 - Math.round((U * U) / 310), o, 2);
    const G = D * 59;
    M(G - 6, -62, 12, 62, I), M(G - 4, -62, 8, 62, o), M(G - 3, -60, 2, 59, i);
    for (let U = 0; U < 6; U++) M(G - 5, -57 + U * 10, 10, 2, I);
    M(G - 6, -42, 12, 13, I);
    for (let U = 0; U < 3; U++) M(G - 4, -40 + U * 3, 8, 2, h);
    Q(G, -36, 25, h + "51");
    for (let U = 0; U < 4; U++) {
      const a = D * (39 + U * 6),
        s = (C ? 12 : 5) + ((U * 17) % 11);
      B(a, -2, a + D * 3, -s, C ? "#8f5eec" : "#228d94", 4),
        B(a, -2, a + D * 3, -s, h, 2),
        M(a + D * 3, -s - 1, 2, 2, "#eeffff");
    }
  }
  M(-21, -37, 42, 37, I),
    M(-19, -35, 38, 34, o),
    M(-19, -35, 38, 2, i),
    M(-16, -32, 32, 20, I);
  const w = A.hasRecord(q) ? "#fbbb67" : h;
  M(-14, -30, 28, 16, C ? "#562860" : "#095353");
  for (let D = -12; D <= 12; D++) {
    const G = A.hasRecord(q)
      ? 0
      : Math.round(Math.sin(D * 0.8 + V * 4) * 6 * Math.exp((-D * D) / 38));
    M(D, -23 + G, 1, 2, w);
  }
  for (let D = 0; D < 5; D++) M(-15 + D * 3, -9, 2, 3, D < (V * 5) % 6 ? w : I);
  if (
    (M(5, -9, 11, 6, I),
    M(6, -8, 9, 1, i),
    M(-2, -49, 4, 12, o),
    M(-4, -51, 8, 5, I),
    M(-3, -51, 6, 4, w),
    Q(0, -48, 32, w + (A.hasRecord(q) ? "40" : "95")),
    !A.hasRecord(q))
  ) {
    const D = -57 + Math.round(1.5 * Math.sin(V * 4));
    for (let G = -1; G <= 1; G += 2)
      B(0, D - 4, G * 4, D, h, 2), B(G * 4, D, 0, D + 4, h, 2);
  }
  for (let D = 0; D < 24; D++) {
    const G = ((D * 41) % 138) - 69,
      U = -((D * 33 + V * ((D % 4) + 3)) % 60);
    M(G, U, 1, 1, h + "bb");
  }
  E.restore();
}
function tI(E, A, V, q = A.zone) {
  const g = A.network?.sites[q].wreck ?? A.diveWreck;
  if (!g || Math.abs(A.y / Y - g.y) > 32 || Math.abs(A.x / Y - g.x) > 65)
    return;
  const { box: M, line: B, glow: Q } = X(E),
    C = q === "glass",
    I = !A.recovered.has(q),
    o = "#101321",
    i = "#332836",
    h = "#505267",
    w = "#87929e",
    D = C ? "#426f8b" : "#af482b",
    G = C ? "#91c7c9" : "#ef9947";
  E.save(), E.translate((g.x + 0.5) * Y, g.y * Y);
  for (const a of [-1, 1]) {
    const s = a * 32;
    for (let S = 1; S < 20 && !A.tile(g.x + a * 2, g.y + S); S++) {
      const K = S * Y;
      M(s - 5, K, 10, Y, o),
        M(s - 3, K, 6, Y, "#273248"),
        M(s - 3, K, 1, Y, h),
        M(s - 5, K + 2, 10, 3, "#394159"),
        S < 3 && B(s, K + 15, s - a * 16, K - 1, o, 3),
        S === 1 && B(s, K + 15, s + a * 16, K - 1, o, 3);
    }
  }
  B(-37, -34, -54, -54, o, 3),
    B(-36, -35, -53, -54, w),
    B(-54, -53, -59, -49, h, 2),
    M(-58, -53, 7, 3, D),
    M(-55, -15, 66, 15, o),
    M(-58, -11, 72, 8, o);
  for (let a = 0; a < 6; a++) {
    const s = -52 + 10 * a;
    M(s, -12, 9, 10, h),
      M(s - 1, -10, 11, 6, h),
      M(s + 1, -11, 7, 8, i),
      M(s + 3, -9, 3, 4, w);
  }
  for (let a = 0; a < 12; a++) M(-55 + 5 * a, -2, 4, 2, h);
  M(-52, -37, 59, 23, o), M(-54, -30, 62, 14, D), M(-54, -29, 62, 3, G);
  for (let a = 0; a < 5; a++) M(-51 + a * 3, -24, 2, 6, i);
  M(-41, -46, 28, 30, o),
    M(-39, -45, 25, 28, D),
    M(-42, -47, 30, 4, G),
    M(-39, -41, 24, 16, o),
    M(-37, -40, 20, 13, "#25485a"),
    M(-37, -40, 20, 4, "#487587"),
    B(-36, -39, -36, -32, "#94bfbe", 1);
  for (const [a, s] of [
    [-24, -40],
    [-31, -36],
    [-20, -30],
    [-27, -27],
  ])
    B(-25, -34, a, s, "#85a9b5");
  if ((M(-40, -24, 24, 2, G), M(-20, -22, 4, 2, o), C)) {
    M(2, -32, 41, 23, o), M(4, -30, 38, 19, D);
    for (let a = 0; a < 4; a++) M(9 + a * 6, -27, 4, 13, i);
    for (let a = 0; a < 24; a++) {
      const s = 14 - Math.floor(a * 0.55);
      M(38 + a, -17 - s, 1, s * 2, o),
        M(38 + a, -16 - s, 1, s * 2 - 2, a % 7 < 3 ? w : h),
        a % 7 === 0 && M(38 + a, -18 - s, 3, 6, G);
    }
  } else {
    for (const [a, s] of [
      [-12, -36],
      [12, -31],
      [-8, -53],
      [36, -17],
    ]) {
      M(a, s, 23, 18, o),
        M(a + 2, s + 2, 19, 14, "#885139"),
        M(a + 2, s + 2, 19, 3, "#da944f");
      for (const S of [5, 16]) M(a + S, s + 1, 2, 16, i);
      M(a + 9, s + 8, 5, 4, "#eec78d");
    }
    B(31, -29, 46, -45, h, 3),
      B(32, -30, 46, -45, w),
      B(46, -43, 49, -35, h, 2),
      M(4, -15, 32, 12, i),
      M(13, -51, 22, 20, o),
      M(14, -50, 20, 16, "#ad9f83"),
      M(14, -50, 17, 15, "#eee1c0"),
      M(16, -48, 13, 10, o),
      M(17, -47, 11, 8, "#104740"),
      B(18, -46, 20, -44, "#9dffc4"),
      B(18, -42, 20, -44, "#9dffc4"),
      Math.sin(V * 6) > 0 && M(22, -42, 4, 1, "#9dffc4"),
      M(27, -37, 2, 1, "#3c955f"),
      M(12, -33, 18, 2, "#ddd4bd"),
      Q(22, -43, 16, "#4fffad55");
  }
  for (let a = 0; a < 32; a++) {
    const s = ((a * 53) % 124) - 62,
      S = ((a * 17) % 6) + 1;
    M(s, -S, 5, S, a % 3 ? i : h), M(s, -S, 3, 1, a % 3 ? h : w);
  }
  const U = I ? "#ffb438" : "#778796";
  M(-11, -28, 22, 28, o),
    M(-9, -26, 18, 24, h),
    M(-9, -26, 18, 2, w),
    M(-8, -22, 16, 14, o),
    M(-7, -21, 14, 12, I ? "#66341c" : i);
  for (let a = 0; a < 3; a++) M(-5, -19 + a * 3, 10 - a * 2, 1, U);
  if ((M(-5, -6, 10, 2, o), I)) {
    const a = -62 + Math.round(2 * Math.sin(V * 3));
    Q(0, -17, 30, "#ff912680"), Q(0, a, 17, "#ff9b4370");
    for (let s = -6; s <= 6; s++) {
      const S = 6 - Math.abs(s);
      M(-S - 1, a + s, 2 * S + 3, 1, o),
        S > 0 && M(-S + 1, a + s, 2 * S - 1, 1, S > 3 ? "#fff5b3" : U);
    }
    for (let s = 0; s < 8; s++) {
      const S = (s * 7 + V * 16) % 30;
      M(-7 + s * 2, -25 - S, 1, 2, S < 15 ? U : G);
    }
  }
  E.restore();
}
class _a {
  canvas;
  pointer;
  worldPoint(A, V) {
    const q = this.canvas.getBoundingClientRect();
    return {
      x:
        Math.floor(((A - q.left) * this.canvas.width) / q.width) +
        Math.round(this.camX),
      y:
        Math.floor(((V - q.top) * this.canvas.height) / q.height) +
        Math.round(this.camY + Math.sin(this.t * 90) * this.shake),
    };
  }
  cell(A, V) {
    const q = this.worldPoint(A, V);
    return { x: Math.floor(q.x / Y), y: Math.floor(q.y / Y) };
  }
  camX = 0;
  camY = 0;
  t = 0;
  falling;
  lastDark = new WeakMap();
  pulse;
  sounding(A) {
    const V = Ko(A),
      q = Array.from(HQ(A)).filter(
        ({ x: g, y: M, index: B }) =>
          A.discovered.has(B) && UV.has(A.tiles[M][g]),
      );
    this.pulse = {
      x: (V.x + 0.5) * Y,
      y: (V.y + 0.5) * Y,
      start: this.t,
      echoes: q,
    };
  }
  freightTime = 1 / 0;
  moment;
  strike;
  shake = 0;
  particles = [];
  popups = [];
  constructor(A) {
    (this.canvas = A), this.resize();
  }
  recycling;
  removing = !1;
  dive = !1;
  resize() {
    const A = this.canvas.clientWidth / this.canvas.clientHeight,
      V = Gq(448 / A, 195, 322) * 1.5;
    (this.canvas.height = Math.round(V)),
      (this.canvas.width = Math.round(V * A));
  }
  reset() {
    this.seamTally = undefined;
    (this.recycling = void 0),
      (this.pulse = void 0),
      (this.moment = void 0),
      (this.strike = void 0),
      (this.particles = []);
    for (const A of this.popups) A.element.remove();
    (this.popups = []),
      (this.falling = void 0),
      (this.shake = 0),
      (this.camX = this.camY = 0);
  }
  popup(A, V, q, ore) {
    const g = document.createElement("div");
    (g.className = "pickup"),
      (g.textContent = V),
      (g.style.color = q),
      this.canvas.after(g);
    const M = A.x,
      B = A.y - 37;
    for (const Q of this.popups)
      Math.abs(Q.x - M) < 50 && Math.abs(Q.y - B) < 25 && (Q.y -= 12);
    this.popups.push({ element: g, x: M, y: B, age: 0, ore });
  }
  scrapped(A, V) {
    this.popup(A, "+" + V.scrap + " Scrap", "#ffdb91"), (this.shake = 1.4);
    for (let q = 0; q < V.w * 6; q++)
      this.particles.push({
        x: (V.x + Math.random() * V.w) * Y,
        y: (V.y + Math.random() * V.h) * Y,
        vx: (Math.random() - 0.5) * 78,
        vy: -16 - Math.random() * 54,
        life: 0.19 + Math.random() * 0.32,
        color: ["#ffdd8e", "#ec8b42", "#7c9ca3", "#c1ccce"][q % 4],
        glitter: q % 5 === 0,
      });
  }
  effects(A) {
    for (const V of A.events) {
      if (V.type === "ice") {
        if (!signalMotion.matches && (V.cue === "break" || V.cue === "freeze"))
          for (let i = 0; i < (V.cue === "break" ? 9 : 4); i++)
            this.particles.push({
              x: V.x + (Math.random() - 0.5) * 14,
              y: V.y - 7,
              vx: (Math.random() - 0.5) * 66,
              vy: -18 - Math.random() * 38,
              life: 0.18 + Math.random() * 0.18,
              color: ["#92eeff", "#4bace6", "#d0ffff"][i % 3],
              glitter: i % 4 === 0,
            });
        continue;
      }
      if (V.type === "lineSound" || V.type === "lineDone" ||
          V.type === "parcelRelease" || V.type === "icePlan") continue;
      if (V.type === "iceStop" ||
          V.type === "frostCase" || V.type === "frostHatch") continue;
      if (V.type === "knock" || V.type === "burrow")
        this.shake = V.type === "knock" ? 2.2 : 1.3;
      if (V.type === "timber" && V.landed) {
        // The crown vanished at the cut. Only bark and dust hit the ground.
        this.shake = signalMotion.matches ? 0 : 2.3;
        for (let i = 0; i < 18; i++)
          this.particles.push({
            x: V.x + V.force * (10 + Math.random() * 78),
            y: V.y - 5,
            vx: V.force * Math.random() * 46,
            vy: -12 - Math.random() * 48,
            life: 0.18 + Math.random() * 0.26,
            color: ["#e7b269", "#83462f", "#c68347"][i % 3],
          });
        continue;
      }
      if (V.type === "chop" || V.type === "timber") {
        const M = V.type === "timber";
        const leaves = M && !worksiteVisible(A);
        M &&
          (this.falling = {
            column: Math.floor(V.x / Y),
            direction: V.force,
            start: this.t,
          }),
          (this.shake = M ? 2.3 : 1.2);
        for (let B = 0; B < (M ? 34 : 10); B++)
          this.particles.push({
            x: V.x + (M ? (Math.random() - 0.5) * 95 : 0),
            y: V.y - (M ? 45 + Math.random() * 65 : 0),
            vx: M ? V.force * Math.random() * 95 : (Math.random() - 0.5) * 108,
            vy: -Math.random() * (M ? 35 : 60),
            life: M ? 0.7 + Math.random() * 0.5 : 0.25 + Math.random() * 0.24,
            color: (leaves
              ? ["#a7d746", "#e4f775", "#64ad43"]
              : ["#ffc77a", "#cd793b", "#fff0ad"])[B % 3],
          });
        continue;
      }
      if (V.type === "discover") {
        for (let M = 0; M < 7; M++) {
          const B = M * 2.4;
          this.particles.push({
            x: V.x + Math.cos(B) * 7,
            y: V.y + Math.sin(B) * 6,
            vx: Math.cos(B) * 12,
            vy: Math.sin(B) * 10 - 12,
            life: 0.42 + M * 0.06,
            color: M % 2 ? UV.get(V.id).color : "#fffacf",
            glitter: !0,
            discovery: !0,
          });
        }
        continue;
      }
      if (V.type === "reward") {
        this.shake = 2.4;
        for (const [M, B] of V.loot) {
          const Q = UV.get(M);
          if (!A.seam?.level || A.seam.ore !== M)
            this.popup(A, "+" + B + " " + Q.name, Q.color, M);
          for (let C = 0; C < 32; C++) {
            const I = C * 2.4,
              o = 32 + Math.random() * 65;
            this.particles.push({
              x: V.x,
              y: V.y,
              vx: Math.cos(I) * o,
              vy: Math.sin(I) * o - 42,
              life: 0.33 + Math.random() * 0.38,
              color: C % 5 ? Q.color : "#fff8d8",
              glitter: C % 4 === 0,
            });
          }
        }
        continue;
      }
      if (V.type === "impact") {
        this.popup(A, V.damage + " DMG", "#ff8069"), (this.shake = 3);
        continue;
      }
      if (V.type === "jet" || (V.type === "jump" && !A.wetTime)) continue;
      const q = V.type === "cut" || V.type === "chip";
      const boost = signalMotion.matches ? 0 : V.level ?? 0;
      q && (this.strike = { ...V, age: 0 }),
        (V.type === "land" || V.type === "cut") && (this.shake = V.force * 1.6);
      const g =
        V.type === "jump"
          ? 4
          : V.type === "land"
            ? Math.ceil(4 * V.force)
            : V.type === "chip"
              ? 4 + boost * 2
              : Math.round(13 * V.force) + boost * 2;
      for (let M = 0; M < g; M++) {
        const B = q
          ? ["#fff8c7", "#ffcf59", "#ed7933", "#906b62"][M % 4]
          : V.type === "splash" || A.wetTime
            ? "#9df4ff"
            : "#b48047";
        this.particles.push({
          x: V.x + Math.random() * 6 - 3,
          y: V.y - 1,
          vx: (Math.random() - 0.5) * (95 + 12 * boost),
          vy: -Math.random() * (q ? 68 + 12 * boost : 32),
          life: Math.random() * 0.23 + 0.08,
          color: boost && M % 3 === 0 ? "#fff6b8" : B,
          glitter: boost && M < boost,
        });
      }
    }
  }
  draw(A, V) {
    A.inMine !== this.dive && ((this.dive = A.inMine), this.resize());
    const q = A.beaFlight ? Xw(A.beaTime) : void 0,
      g = A.story?.id === "wood" && !A.sheltered ? A.story.time : void 0,
      M = q ? tA(A.beaTime / 0.6) : 0,
      B = this.moment,
      Q = B?.kind === "locker",
      C = B?.kind === "hatch",
      I = B?.kind === "cabin",
      o = B ? tA(B.time / 0.42) * tA((Eo[B.kind] - B.time) / 0.48) : 0,
      i = C
        ? (TA.hatch + 0.5) * Y
        : I
          ? AA.quarters.x
          : Q
            ? TA.locker * Y - 10
            : A.mastX,
      h = Math.max(
        1,
        Math.min(
          C ? 2.25 : I ? 1.9 : Q ? 2.45 : 2.08,
          this.canvas.width / (I ? 146 : 131),
          this.canvas.height / 150,
        ),
      ),
      w = B
        ? 1 + (h - 1) * o
        : q
          ? 1 + M * (Math.max(1, Math.min(q.zoom, this.canvas.width / 122)) - 1)
          : 1,
      D = Math.round(this.canvas.width / w),
      G = Math.round(this.canvas.height / w),
      U = this.canvas.getContext("2d");
    this.t += V;
    const a = this.t,
      { box: s, line: S, glow: K } = X(U);
    if (A.crash > Og) {
      qY(U, A, a);
      return;
    }
    const l = A.niaFlight > vC && A.niaFlight < JM,
      p =
        !A.solo &&
        A.stage !== "done" &&
        A.x >= (KA - 2) * Y &&
        A.x < (DA + 2) * Y,
      R = ((KA + DA + 1) * Y) / 2,
      j = p ? Gq(R - D * 0.5, A.x - D * 0.77, A.x - D * 0.29) : A.x - D * 0.36,
      T = B
        ? j + (i - D / 2 - j) * o
        : l
          ? Math.max(0, AA.shop.x - D / 2)
          : q
            ? j + (Math.max(0, (iA + q.centre) * Y - D / 2) - j) * M
            : Gq(A.inMine ? A.x - D * 0.5 : j, 0, Math.max(0, Y * A.cols - D)),
      x = B
        ? 0.58 + (C ? -0.11 : I ? -0.015 : Q ? 0.115 : 0.16) * o
        : (q?.feet ?? (p ? (D > G ? 0.48 : 0.53) : 0.58)),
      L = p && D > G ? Gq((A.y - t * Y) * 0.5, 0, G * 0.15) : 0,
      P = l
        ? rA(Math.floor(AA.shop.x / Y)) * Y - G * 0.66
        : A.crash
          ? (t + 5) * Y - G * 0.69
          : Gq(
              A.y - G * (A.inMine ? 0.44 : x) - L,
              A.inMine ? 0 : -G * 0.48,
              Y * A.rows - G + (A.inMine ? 0 : 35),
            ),
      H = B ? o : M;
    (A.crash || l || V === 0 || !this.camX) &&
      ((this.camX = T), (this.camY = P)),
      (this.camX += (T - this.camX) * (1 - (1 - H) * Math.exp(-V * 9))),
      (this.camY +=
        (P - this.camY) * (1 - (1 - H) * Math.exp(-V * (A.vy > 120 ? 12 : 6)))),
      (this.shake = Math.max(0, this.shake - V * 14));
    const W = Math.round(this.camX),
      m = Math.round(this.camY + Math.sin(a * 90) * this.shake);
    (U.imageSmoothingEnabled = !1), s(0, 0, D, G, "#090f1d");
    const c = A.inMine ? 0.38 : Gq((A.y - t * Y - 90) / 200, 0, 1);
    if (A.inMine) {
      const F = Math.floor(W * 0.28) % EE.width,
        e = Math.max(0, Math.floor(m * 0.33));
      for (let O = -F; O < D; O += EE.width)
        for (let v = -e; v < G; v += EE.height) U.drawImage(EE, O, v);
      if (A.zone === "ridge") {
        const O = U.createLinearGradient(0, 60 - m, 0, 590 - m);
        O.addColorStop(0, "#2e3e32cc"),
          O.addColorStop(0.42, "#122c23a6"),
          O.addColorStop(0.75, "#40222a99"),
          O.addColorStop(1, "#31223800"),
          (U.fillStyle = O),
          U.fillRect(0, 0, D, G);
      }
      s(0, 0, D, G, A.zone === "glass" ? "#611f7770" : "#10142752");
    } else if (m + G > t * Y) {
      for (let F = -(W % EE.width); F < D; F += EE.width)
        for (let e = t * Y - m; e < G; e += EE.height)
          e + EE.height > 0 && U.drawImage(EE, F, e);
      s(0, 0, D, G, "rgba(8,10,35," + (0.07 + c * 0.18) + ")");
    }
    if (!A.inMine) {
      drawSurfaceSignal(U, A, W, m, D, a);
      drawChannelDiagnostics(U, A, D, G, m);
    }
    if (!A.inMine && m + G > t * Y) {
      const F = (t + _A.surface.rock + nM) * Y - m;
      U.save(), U.beginPath();
      for (let e = Math.floor(W / Y); e * Y < W + D; e++)
        U.rect(
          e * Y - W,
          0,
          Y,
          Math.max(0, (t + kg(!1, e, A.groveSeed).rock) * Y - m),
        );
      U.clip();
      for (let e = -(W % cg.width); e < D; e += cg.width)
        for (let O = t * Y - m; O < Math.min(G, F); ) {
          const v = O === t * Y - m ? 0 : 192,
            sA = Math.min(cg.height - v, F - O);
          O + sA > 0 && U.drawImage(cg, 0, v, cg.width, sA, e, O, cg.width, sA),
            (O += sA);
        }
      A.network && hw(U, W, m, D, G, (t + 16) * Y - m, F), U.restore();
    }
    Kw(U, A, W, m, D, G),
      c > 0 &&
        K(
          A.x - W,
          A.y - m - 16,
          86,
          A.y < (t + 10) * Y ? "#ff9b4635" : "#37bded35",
        );
    const dry = worksiteVisible(A);
    const feed = m < t * Y + 12 ? foliageSignal(A, W, D) : undefined;
    if (dry && m < t * Y) drawAsh(U, W, m, D, A.clock);
    const Z = LA(33);
    for (let F = 0; F < 60; F++) {
      const e = (Z(D) + Math.sin(F + a * 0.45) * 5 - W * 0.3 + D * 4) % D,
        O = (Z(G) - a * (2 + (F % 4)) - m * 0.45 + G * 1e4) % G;
      if (dry && O + m < t * Y) continue;
      s(e, O, 1, 1, O + m < t * Y ? "#fff7b887" : "#adeafe61");
    }
    if (
      (U.save(),
      U.translate(-W, -m),
      !A.inMine && m + G > t * Y - 40 && cw(U, A, a),
      !A.inMine &&
        m < t * Y + 12 &&
        (tG(U, A, W, W + D, a, this.falling, feed),
        A.wreck && rw(U, A, a, B?.kind === "mast" ? B.time : void 0),
        AA.quarters.x + 54 >= W &&
          AA.quarters.x - 45 <= W + D &&
          (!A.solo || A.sheltered
            ? Xa(U, A.career, I ? B.time : void 0, A.x > i ? 1 : -1)
            : (A.heard.has("wood") || A.amount(RA) >= 4) &&
              fa(U, A.amount(RA) >= 4, A.x, g))),
      m < t * Y + 8 && uw(U, A, a),
      !A.inMine && A.wreck && zw(U, A, Q ? B?.time : void 0),
      !A.inMine &&
        A.wreck &&
        !A.capsuleRecycled &&
        A.broadcasting &&
        (!A.solo || A.beaFlight) &&
        xw(U, A, a),
      !A.inMine &&
        (!A.solo || (A.beaFlight && A.beaFlight <= _I)) &&
        m < t * Y + 12 &&
        Jw(U, A, a),
      !A.inMine && this.freightTime < 1.6 && LD(U, this.freightTime, a),
      A.inMine)
    ) {
      if (A.water) {
        const F = FC(A.trip) * Y;
        U.save(), U.translate(F - Y * 2, (t + 8) * Y);
        const e = "#8d7059";
        S(-16, 0, 0, -29, "#31242a", 3), S(1, -29, 24, 0, "#2c2327", 3);
        for (let O = 0; O < 26; O++) {
          const v = 26 - O;
          s(O, -v, 1, v, "#643328"),
            s(
              O,
              -v,
              1,
              Math.max(1, v - 6 - ((O * 7) % 5)),
              O % 9 ? "#b06431" : "#7a3a22",
            ),
            s(O, -v + 1, 1, 2, "#e0924d");
        }
        S(-15, 0, 0, -29, e),
          S(0, -29, 41, -2, e),
          S(0, -32, 0, -2, "#b39164"),
          s(-3, -34, 3, 8, "#bc512b"),
          s(-8, -33, 6, 4, "#a13e2d"),
          s(-15, -10, 12, 10, "#251924"),
          s(-14, -9, 10, 7, "#765139"),
          s(-15, -10, 12, 2, "#d28a43");
        for (const O of [-13, -7]) s(O, -9, 1, 8, "#433239");
        s(21, -10, 14, 10, "#201e26"),
          s(22, -9, 12, 7, "#52514b"),
          s(23, -8, 6, 3, "#211d28");
        for (const O of [24, 26, 28]) s(O, -4, 1, 1, "#b9b19a");
        S(32, -10, 35, -20, "#b49874"),
          Math.sin(a * 3) > 0.4 &&
            (s(31, -8, 2, 2, "#ffb04a"), K(32, -7, 11, "#ff842675")),
          U.restore();
      }
      cI(U, A, a),
        tI(U, A, a),
        A.escort && $g(U, A.x - 15 * A.facing, A.y, a, !1),
        A.distress &&
          A.target &&
          $g(U, (A.target.x + 2.55) * Y, A.target.y * Y, a, !1);
    }
    if (A.network && A.stage === "done") {
      drawGallery(U, A, a);
      drawDrowned(U, A);
      drawDispatch(U, A);
      drawKilometre(U, A);
      if (A.depth >= 1280) {
        if (A.network.plants?.length && A.depth >= 1960)
          drawRefrigeration(U, A, a, W, m, D, G);
        drawReturnBackdrop(U, A, a, W, m, D, G);
        drawFreightLines(U, A, a, W, m, D, G);
      }
      for (const shaft of A.network.shafts)
        if (
          shaft.x * Y < W + D &&
          (shaft.x + 17) * Y > W &&
          shaft.y * Y > m &&
          (shaft.y - 6) * Y < m + G
        )
          drawCoalRun(U, A, shaft, a);
      for (const F of A.network.facilities.rooms) {
        if (
          F.recycled ||
          F.y * Y < m ||
          (F.y - F.h) * Y > m + G ||
          (F.x + F.w) * Y < W ||
          F.x * Y > W + D
        )
          continue;
        if (!WE(A, F)) {
          this.lastDark.set(F, a);
          continue;
        }
        if (F.works) drawReturnRoom(U, A, F, a);
        else Bo(U, F, a, F.bins.map(bI));
        const e = this.lastDark.get(F);
        if (e !== void 0) {
          const O = tA((a - e) / 0.48);
          O >= 1
            ? this.lastDark.delete(F)
            : s(
                F.x * Y,
                (F.y - F.h) * Y,
                F.w * Y,
                F.h * Y,
                "rgba(7,12,31," + 0.83 * (1 - O) + ")",
              );
        }
      }
      for (const F of $E) {
        const e = A.network.sites[F].relay;
        A.explored.has((e.y - 1) * A.cols + e.x) &&
          (cI(U, A, a, F),
          F === "glass" &&
            A.career.outcome === "missing" &&
            !A.hasRecord(F) &&
            $g(U, (e.x + 2.55) * Y, e.y * Y, a, !1));
        const O = A.network.sites[F].wreck;
        A.explored.has((O.y - 1) * A.cols + O.x) && tI(U, A, a, F);
      }
      A.escort && $g(U, A.x - 15 * A.facing, A.y, a, !1);
    }
    !A.inMine &&
      A.career.outcome === "home" &&
      $g(U, (iA + 60.3) * Y, t * Y, a, !0, boatMotion(A, 3.45, 4.65)),
      Rw(
        U,
        A,
        Math.floor(W / Y),
        Math.max(0, Math.floor(m / Y)),
        Math.floor((W + D) / Y),
        Math.floor((m + G) / Y),
      );
    for (
      let F = Math.max(0, Math.floor(m / Y));
      F <= Math.min(A.rows - 1, Math.floor((m + G) / Y));
      F++
    )
      for (
        let e = Math.max(0, Math.floor(W / Y));
        e <= Math.min(A.cols - 1, Math.floor((W + D) / Y));
        e++
      ) {
        const O = A.tiles[F][e];
        (O === mA || O === OA || O === IV || yE.has(O) || UV.has(O)) &&
          !A.discovered.has(F * A.cols + e) &&
          s(e * Y, F * Y, Y, Y, "#060a1a33");
      }
    if (A.network && A.stage === "done") {
      // Mask structural tiles drawn in the terrain pass as well as the room art.
      for (const room of A.network.facilities.rooms) {
        if (
          room.recycled ||
          room.y * Y < m ||
          (room.y - room.h) * Y > m + G ||
          WE(A, room)
        )
          continue;
        for (let j = room.y - room.h; j < room.y; j++)
          for (let i = room.x; i < room.x + room.w; i++) {
            U.drawImage(
              UE,
              (i * Y) % UE.width,
              (j * Y) % UE.height,
              Y,
              Y,
              i * Y,
              j * Y,
              Y,
              Y,
            );
            s(i * Y, j * Y, Y, Y, "#060a1a33");
          }
      }
      drawSpans(U, A, a);
      if (A.network.plants?.length && A.depth >= 1960) {
        drawFrostPipe(U, A, W, m, D, G);
        drawFrostGalleries(U, A, W, m, D, G, a);
        drawSump(U, A, W, m, D, G, a);
      }
      for (const F of A.network.facilities.rooms)
        if (!F.recycled && !((F.y - 2) * Y > m + G || F.y * Y < m))
          for (const e of F.leads)
            e.x * Y > W + D ||
              (e.x + 1) * Y < W ||
              !zB(A, e) ||
              A.construction.at(e.x, e.y) ||
              (F.works ? drawReturnLead : Wi)(U, e, a, !!A.tile(e.x, e.y));
    }
    if (A.inMine && A.zone === "glass") {
      U.save(), (U.globalCompositeOperation = "screen");
      const F = U.createLinearGradient(0, m, 0, m + G);
      F.addColorStop(0, "#1c053a60"),
        F.addColorStop(1, "#46158780"),
        (U.fillStyle = F),
        U.fillRect(W, m, D, G),
        U.restore();
    }
    if (!A.inMine && m < t * Y + Y) {
      if (feed) feed.turf(U, A);
      else pG(U, A, W, W + D);
    }
    if (c > 0) {
      const F = U.createRadialGradient(A.x, A.y - 14, 24, A.x, A.y - 14, 150);
      F.addColorStop(0, "#06082000"),
        F.addColorStop(1, "rgba(6,8,32," + c * 0.48 + ")"),
        (U.fillStyle = F),
        U.fillRect(W, m, D, G),
        K(A.x + A.facing * 14, A.y - 18, 34, "#ffd56a25");
    }
    if (A.stage === "done") drawBroadcast(U, A, a, W, m, D, G);
    if (
      (Gw(U, A, W, m, D, G, a),
      Pa(U, A, W, m, D, G),
      Sw(U, A, W, m, D, G),
      A.wreck && !A.landerRecycled && !A.inMine && Zw(U, A, a),
      A.legacyHatch && !A.beaFlight)
    ) {
      const F = gA.deck * Y;
      for (let e = (gA.ladder + 1) * Y; e < (gA.hatchEnd + 1) * Y; e += 8)
        s(e, F, 8, 4, "#291c2c"), S(e, F + 3, e + 3, F, "#ffca4b", 3);
    }
    const r = B ? void 0 : _D(A);
    if (r?.markerHeight && Math.abs(A.x - r.x) < 12 * Y) {
      const F = r.x,
        e = r.y - r.markerHeight - Math.round(1.5 * Math.sin(a * 4));
      for (const O of [-1, 1]) S(F + O * 4, e - 4, F, e, "#142333", 5);
      for (const O of [-1, 1]) S(F + O * 4, e - 4, F, e, "#ffda61", 2);
    }
    for (const [F, e] of A.drops.entries()) {
      const { x: O, y: v } = WD(e, F, a);
      if (O < W - 10 || O > W + D + 10 || v < m - 10 || v > m + G + 10)
        continue;
      if (e.id === mA) {
        s(O - 5, v - 1, 10, 5, "#311f22"),
          s(O - 4, v - 2, 8, 4, "#a2522f"),
          s(O - 3, v - 3, 5, 2, "#e69652"),
          s(O + 1, v, 2, 1, "#733822");
        continue;
      }
      const sA =
        UV.get(e.id)?.color ??
        yE.get(e.id)?.color ??
        (e.id === Aq ? "#ff8466" : "#ffbf90");
      s(O - 4, v - 3, 9, 7, "#22192c"),
        s(O - 3, v - 2, 7, 5, sA),
        s(O - 2, v - 2, 3, 2, "#fffada"),
        K(O, v, 13, sA + "66"),
        Math.sin(a * 4 + F) > 0.45 &&
          (s(O - 1, v - 7, 3, 1, "#fff9ce"), s(O, v - 8, 1, 3, "#fff9ce"));
    }
    if (A.network)
      for (const F of A.network.stops)
        F.x * Y >= W - Y &&
          F.x * Y <= W + D &&
          F.y * Y >= m &&
          F.y * Y <= m + G + 32 &&
          co(U, F, a, A.network.safe(A, F));
    if (
      ((!A.solo || A.sheltered) &&
        tw(
          U,
          A,
          a,
          !B &&
            this.pointer &&
            !A.chopping &&
            (this.removing ||
              Yg(A.tool) ||
              [
                "checkpoint",
                "hand",
                "bucket",
                "platform",
                "remove",
                "ladder",
                "bed",
                "bench",
              ].includes(A.tool))
            ? this.cell(this.pointer.x, this.pointer.y)
            : void 0,
          this.removing,
          { left: W, top: m, right: W + D, bottom: m + G },
        ),
      drawCapsules(U, A),
      !A.inMine &&
        A.wreck &&
        va(U, C ? B.time : A.pantry === "sealed" ? 0 : 1 / 0),
      this.recycling)
    ) {
      const { target: F, hits: e } = this.recycling,
        O = (F.x + F.w / 2) * Y,
        v = F.y * Y;
      (U.strokeStyle = "#ffb754"),
        U.strokeRect(F.x * Y + 0.5, v + 0.5, F.w * Y - 1, F.h * Y - 1),
        s(O - 20, v - 8, 40, 6, "#0e1626"),
        s(
          O - 19,
          v - 7,
          Math.round((38 * e) / (F.room || F.yard || F.receiver ? 15 : 3)),
          4,
          "#ffb754",
        );
    }
    const y = A.dig,
      J = this.strike,
      n = J ? J.force * (1 - J.age / 0.09) ** 2 : 0;
    if (y) {
      const F = y.blocked ? "#ff6953" : "#ffdd72";
      for (const e of y.dir ? [y.y, y.y - 1] : [y.y]) {
        if (!A.tile(y.x, e)) continue;
        const O = y.x * Y,
          v = e * Y;
        if (
          ((U.strokeStyle = F),
          U.strokeRect(O + 0.5, v + 0.5, 15, 15),
          y.landed)
        ) {
          const sA = y.landed / y.hits,
            FA = y.dir < 0 ? 1 : 14,
            nA = 15 - FA;
          S(O + FA, v + 2, O + 8, v + 7, "#100d1c"),
            S(O + 8, v + 7, O + 10, v + 8, "#100d1c"),
            sA > 0.25 && S(O + 10, v + 8, O + 6, v + 13, "#100d1c"),
            sA > 0.55 && S(O + 8, v + 7, O + nA, v + 4, "#100d1c"),
            sA > 0.75 && S(O + 10, v + 8, O + 14, v + 12, "#100d1c");
          const uA = Math.round(sA * Y);
          s(O, v + 14, Y, 2, "#241822"),
            s(y.dir > 0 ? O + Y - uA : O, v + 14, uA, 2, "#fff3ad");
        }
        y.blocked &&
          (S(O + 5, v + 5, O + 10, v + 10, F),
          S(O + 10, v + 5, O + 5, v + 10, F));
      }
    }
    U.save();
    const d = C
        ? i - 24
        : I
          ? i + (A.x > i ? 46 : -46)
          : Q
            ? i - 43
            : i + (A.x > i ? 20 : -20),
      u = B && !I && B.time < (C ? 0.39 : Q ? 0.55 : 0.86),
      QA = (I || C) && o > 0 && o < 1 && Math.abs(d - A.x) > 6;
    U.translate(
      Math.round(A.x + (d - A.x) * o),
      Math.round(A.y + A.stepLift + (u ? Math.sin(a * 35) * 1.5 : 0)),
    );
    const lA = g === void 0 ? 0 : 1 - tA(g / 0.58);
    if (
      (U.scale(
        g !== void 0
          ? A.x < AA.quarters.x
            ? 1
            : -1
          : o > 0.35
            ? d < i
              ? 1
              : -1
            : A.facing,
        1,
      ),
      A.grounded && s(-8, 0, 16, 1, "#100d1c99"),
      A.crash <= 0 &&
        _w(
          U,
          QA ? a * 18 : A.step,
          QA ? 1 : A.grounded ? Math.min(1, Math.abs(A.vx) / 82) : 0,
          A.grounded ? 0 : 1,
          q && Math.abs(A.beaTime - fA.impact) < 0.32 ? 1 : A.squash,
          !!u || !!y?.engaged || !!n || !!this.recycling,
          (y?.dir ?? J?.dir) === 0 ||
            (!A.grounded &&
              A.vy > 0 &&
              A.solid(A.x + 3, A.y) &&
              A.solid(A.x - 3, A.y)),
          A.jet,
          a,
          A.levels,
          A.career.link,
          A.wolframDrill ? "tip" : A.steelDrill ? "steel" : A.copperDrill,
          A.chopping && {
            elapsed: A.chopping.elapsed,
            reach: Math.abs((A.chopping.tree.column + 0.5) * Y - A.x),
          },
          y?.upwards ?? J?.upwards,
          q && (A.beaTime < fA.proposal || A.beaTime >= fA.cut)
            ? A.beaTime
            : void 0,
          A.drillLost,
          lA,
          n,
        ),
      U.restore(),
      A.drillLost && !A.crash)
    ) {
      const F = (gA.drill + 0.5) * Y,
        e = gA.deck * Y;
      U.save(),
        U.translate(F, e),
        U.rotate(0.22),
        s(-6, -11, 12, 10, "#161b2c"),
        s(-4, -9, 8, 6, "#567282"),
        s(-3, -8, 6, 4, "#1c2433"),
        s(-7, -5, 14, 9, "#17192a"),
        s(-6, -4, 12, 7, "#cc5520"),
        s(-6, -4, 12, 3, "#ffb32a"),
        s(-4, -4, 6, 1, "#fff0a1"),
        s(2, -3, 3, 2, "#83ffff"),
        U.restore();
      for (const O of [-9, -5, 1, 6])
        s(F + O, e - 1, 5, 4, "#763622"), s(F + O, e - 1, 4, 2, "#ba6437");
      K(F + 2, e - 3, 10, "#ffbc4166");
    }
    if (A.chopping) {
      const F = (A.chopping.tree.column + 0.5) * Y - 15,
        e = A.chopping.tree.row * Y - 45,
        O = A.chopping.elapsed / bB + 0.23;
      s(F - 1, e - 1, 31, 5, "#101828");
      for (let v = 0; v < 3; v++)
        s(F + 10 * v, e, 9, 3, "#584838"),
          s(
            F + 10 * v,
            e,
            Math.round(9 * Gq(O - v, 0, 1)),
            3,
            O >= v + 1 ? "#98f8b2" : "#ffce50",
          );
    }
    if (A.water)
      for (
        let F = Math.max(0, Math.floor(m / Y));
        F <= Math.min(A.rows - 1, Math.floor((m + G) / Y));
        F++
      )
        for (
          let e = Math.max(0, Math.floor(W / Y));
          e <= Math.min(A.cols - 1, Math.floor((W + D) / Y));
          e++
        ) {
          const O = A.water.at(e, F);
          if (!O) continue;
          const v = e * Y,
            sA = (F + 1) * Y - O * 2;
          if (!A.tile(e, F + 1) && A.water.at(e, F + 1) < 8) {
            const FA = Math.min(12, O * 2 + 1),
              nA = v + 8 - Math.floor(FA / 2);
            s(nA, F * Y, FA, Y, "#28badd9f"),
              s(
                nA + 1,
                F * Y + Math.floor((a * 115 + e + F * 5) % 11),
                1,
                5,
                "#bfffff",
              );
            continue;
          }
          s(v, sA, Y, O * 2, "#129ac397"),
            A.water.at(e, F - 1)
              ? O < 7 && s(v + 6, sA - 4, 2, 4, "#a2f5fc")
              : (s(v, sA, Y, 1, "#71e6e9"),
                s(v + 3 + Math.sin(a * 3 + e) * 3, sA - 1, 5, 1, "#bafdf8"),
                O > 3 && s(v + 8, sA + 3, Y / 3, 1, "#66dadba0"));
        }
    if (this.pulse) {
      const { x: F, y: e, start: O } = this.pulse,
        v = a - O;
      if (v >= 1.35) this.pulse = void 0;
      else {
        const sA = fB * Y;
        U.save();
        for (const FA of [0, 0.12]) {
          const nA = (v - FA) / 0.88;
          nA < 0 ||
            nA > 1 ||
            ((U.globalAlpha = (1 - nA * nA) * (FA ? 0.34 : 0.87)),
            (U.strokeStyle = FA ? "#60d7ff" : "#83ffde"),
            (U.lineWidth = FA ? 3 : 1.5),
            U.beginPath(),
            U.arc(F, e, sA * nA, 0, Math.PI * 2),
            U.stroke());
        }
        for (const { x: FA, y: nA } of this.pulse.echoes) {
          const uA = UV.get(A.tiles[nA][FA]);
          if (!uA) continue;
          const $A = (FA + 0.5) * Y,
            jA = (nA + 0.5) * Y,
            qV = Math.hypot($A - F, jA - e),
            pA = v - (0.88 * qV) / sA;
          pA < 0 ||
            pA > 0.47 ||
            ((U.globalAlpha = 1 - pA / 0.47),
            K($A, jA, Y, uA.color + "bd"),
            s($A - 3, jA, 7, 1, "#fffae8"),
            s($A, jA - 3, 1, 7, "#fffae8"));
        }
        U.restore();
      }
    }
    if ((B?.kind === "locker" && Hw(U, B.time), J)) {
      if (J.age < 0.056) {
        const F = Math.ceil(4 * J.force * (1 - J.age / 0.056));
        K(J.x, J.y, 4 * F, "#ffb72a9a"),
          s(J.x - F, J.y, 2 * F + 1, 1, "#ffdb5b"),
          s(J.x, J.y - F, 1, 2 * F + 1, "#ffdb5b"),
          s(J.x - 1, J.y - 1, 3, 3, "#fffee2");
      }
      (J.age += V), J.age >= 0.09 && (this.strike = void 0);
    }
    for (const F of this.particles)
      if (
        ((F.life -= V),
        (F.x += F.vx * V),
        (F.y += F.vy * V),
        F.discovery || (F.vy += 200 * V),
        F.glitter && F.life > 0.12)
      ) {
        K(F.x, F.y, 7, F.color + "70");
        const e = F.discovery
          ? 1 + Math.round(3 * Math.sin(F.life * 11) ** 2)
          : F.life > 0.3
            ? 2
            : 1;
        s(F.x - e, F.y, e * 2 + 1, 1, F.color),
          s(F.x, F.y - e, 1, e * 2 + 1, F.color),
          s(F.x, F.y, 1, 1, "#ffffff");
      } else s(F.x, F.y, F.life > 0.2 ? 2 : 1, 1, F.color);
    drawBoatMarkers(U, A, a);
    const run = A.dig?.seam ?? A.seam;
    if (run?.level && run.rate) this.seamTally = { run, age: 0 };
    else if (A.dig || A.scene) this.seamTally = undefined;
    if (this.seamTally) {
      const tally = this.seamTally;
      tally.age += V;
      if (tally.age > 1) this.seamTally = undefined;
      else drawSeamTally(U, A, tally.run, Math.min(1, (1 - tally.age) * 3));
    }
    if (
      ((this.particles = this.particles.filter((F) => F.life > 0)),
      U.restore(),
      (this.popups = this.popups.filter((F) => {
        // The running total replaces the first face's floating pickup.
        if (F.ore && F.ore === this.seamTally?.run.ore) {
          F.element.remove();
          return false;
        }
        if (((F.age += V), F.age >= 1.35)) return F.element.remove(), !1;
        const e = F.element.style;
        return (
          (e.left = Gq(((F.x - W) / D) * 100, 15, 85) + "%"),
          (e.top = Gq(((F.y - m - 16 * F.age) / G) * 100, 17, 90) + "%"),
          (e.opacity = String(Math.min(1, (1.35 - F.age) / 0.5))),
          (e.transform =
            "translate(-50%, -50%) scale(" +
            (1 + 0.22 * Math.max(0, 1 - F.age / 0.22)) +
            ")"),
          !0
        );
      })),
      (A.niaFlight || A.crash) &&
        (U.save(),
        (U.globalAlpha = A.crash
          ? xV(1 - (Og - A.crash) / 0.25)
          : xV(
              1 -
                Math.min(
                  Math.abs(A.niaFlight - JM),
                  Math.abs(A.niaFlight - vC),
                ) /
                  0.19,
            )),
        s(0, 0, D, G, A.crash ? "#fffef1" : "#070d1f"),
        U.restore()),
      m + G > t * Y)
    ) {
      const F = U.createLinearGradient(0, Math.max(G * 0.72, t * Y - m), 0, G);
      F.addColorStop(0, "#06091500"),
        F.addColorStop(1, "#060915af"),
        (U.fillStyle = F),
        U.fillRect(0, 0, D, G);
    }
    w > 1 &&
      U.drawImage(
        this.canvas,
        0,
        0,
        D,
        G,
        0,
        0,
        this.canvas.width,
        this.canvas.height,
      );
  }
}
