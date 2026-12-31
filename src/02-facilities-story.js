const eE = {
    mess: "Mess hall",
    pump: "Pump room",
    repair: "Repair bay",
    dispatch: "Dispatch office",
    time: "Time office",
    air: "Compressor hall",
    cold: "Cold store",
  },
  wC = (E) => (E.works ? "D-" : "A-") + String(E.id + 1).padStart(2, "0"),
  bI = (E) =>
    E.removed
      ? "removed"
      : E.opened
        ? E.grid.items.length
          ? "open"
          : "empty"
        : "sealed",
  fC = {
    time: [
      "The card says IN on both sides. Somebody’s tried turning it upside down.",
      "If you hear the bell, your break is over. We’re still waiting for a start bell.",
    ],
    air: [
      "Fan 2 is rattling again. The spanner’s in the other locker.",
      "The spanner’s holding Fan 1 together.",
    ],
    cold: [
      "The little red bulb means it’s safe to open. It went out in March.",
      "Found a mitten frozen to the switch. Left it there. It’s the only insulation.",
    ],
    mess: [
      "Your lunch break began at dispatch.",
      "Leave the kettle on. The last lift is still down there.",
      "Please return all cutlery, including the spoon holding the fuse in.",
      "Soup of the day has been extended until Thursday.",
      "One lunch per employee. If you have 2 jobs, eat slowly.",
      "Someone’s drawn a window on the inside of the door. It’s snowing outside.",
    ],
    pump: [
      "If the red light goes out, tap the bulb before telling anyone the leak is fixed.",
      "The blue pipe is drinking water. The other blue pipe used to be.",
      "Flood level marks run up the door. The last one is on the ceiling.",
      "Please leave the mop upstairs. It floats away down here.",
      "Pressure test passed. Replacement gauge on order.",
      "When you hear 2 knocks, shut off the pump. I’m going in.",
    ],
    repair: [
      "The spare key to this locker is on the top shelf of this locker.",
      "Take the good wrench. Leave the one that fits the lift.",
      "The last 3 pages of the safety manual have been folded into a shim.",
      "Tool returns are up 100% since we bolted the tools to the bench.",
      "If it starts on the first try, switch it off and get me.",
      "Someone has filed a little brass key to fit the emergency stop.",
    ],
    dispatch: [
      "Last cage up. Leave the gate open until you hear the kettle.",
      "Please advise the surface that their missing lift is here.",
      "The passenger list is in pencil. The freight list is engraved.",
      "All departures are final. All departure times are provisional.",
      "The stamp says RECEIVED. The handle says SEND HELP.",
      "There’s a pair of dry socks here, wrapped in a map of the way out.",
    ],
  };
function bC(E, A) {
  const V = LA(E ^ Math.imul(A.id + 1, 1423514145)),
    q = A.lockers.map(({ x: g, y: M }, B) => {
      const Q = new $q(() => 2, 4);
      function C(o, i = 1) {
        if (Q.add(o, i) !== i) throw Error("Locker manifest exceeds capacity");
      }
      switch (A.kind) {
        case "time":
          B ? (C(VA, 3), C(_V, 4)) : (C(Kq, 2), C(jV, 4));
          break;
        case "air":
          B ? (C(CA, 3), C(VA, 2)) : (C(eq), C(XV.tube, 3));
          break;
        case "cold":
          B ? (C(yq, 2), C(Kq, 2)) : (C(SILVER, 2), C(VA, 3));
          break;
        case "mess":
          B
            ? (C(XV.lantern), C(jV, 2 + V(3)))
            : (C(Aq, 1 + V(2)), C(oA, 2 + V(3)));
          break;
        case "pump":
          B
            ? (C(XV.tube, 3 + V(4)), C(VA, 1 + V(2)))
            : (C(Kq, 1 + V(2)), C(NV, 1 + V(2)));
          break;
        case "repair":
          B
            ? (C(CA, 2 + V(3)), C(XV.walkway, 2 + V(2)))
            : (C(_V, 3 + V(4)), C(VA, 1 + V(2)));
          break;
        case "dispatch":
          B
            ? (C(_V, 2 + V(4)), C(XV.tube, 4 + V(4)))
            : (C(eq), C(XV.shelf, 2 + V(3)));
          break;
      }
      const I = fC[A.kind][(2 * Math.floor(A.id / 4) + B) % fC[A.kind].length];
      return {
        x: g,
        y: M,
        grid: Q,
        opened: !1,
        removed: !1,
        note: I,
        code: wC(A) + (B ? " / 02" : " / 01"),
        title: eE[A.kind],
      };
    });
  return { ...A, bins: q, recycled: !1 };
}
function WE(E, A) {
  return (
    A.bins.some((V) => V.opened) ||
    A.lockers.some((V) => E.explored.has((V.y - 1) * E.cols + V.x)) ||
    E.explored.has((A.y - 3) * E.cols + A.x + Math.floor(A.w / 2))
  );
}
function zB(E, A) {
  const V = A.y * E.cols + A.x;
  return E.discovered.has(V) || (!E.tile(A.x, A.y) && E.explored.has(V));
}
function XI(E) {
  if (E.kind === "violet")
    return E.dir > 0 ? "LIVE-D · Violet cable →" : "← LIVE-D · Violet cable";
  const A = E.kind === "pipe" ? "LIVE-A service pipe" : "LIVE-A power cable";
  return E.dir > 0 ? A + " →" : "← " + A;
}
class ZE {
  rooms = [];
  byRow = new Map();
  byLine = new Map();
  index(A) {
    if ((this.rooms.push(A), !A.recycled)) {
      for (let V = A.y - A.h; V < A.y; V++) this.byRow.set(V, A);
      for (const V of A.leads) {
        let q = this.byLine.get(V.y);
        q || this.byLine.set(V.y, (q = new Map())), q.set(V.x, V);
      }
    }
  }
  recycle(A) {
    if (
      !this.rooms.includes(A) ||
      A.recycled ||
      A.bins.some((V) => !V.opened || V.grid.size)
    )
      return !1;
    A.recycled = !0;
    for (const V of A.bins) V.removed = !0;
    for (let V = A.y - A.h; V < A.y; V++)
      this.byRow.delete(V), this.byLine.delete(V);
    return !0;
  }
  static generate(A, V, q, g) {
    const M = new ZE();
    for (const B of Ti(A, V, q, g)) M.index(bC(q, B));
    for (const room of returnLayout(q)) M.index(bC(q, room));
    return M;
  }
  static migrate(A) {
    const V = new Set(A.drops.map((q) => q.y * A.cols + q.x));
    for (const q of [...A.benches, ...(A.network?.stops ?? [])])
      V.add(q.y * A.cols + q.x);
    return ZE.generate(A.tiles, A.water, A.groveSeed, (q, g) => {
      const M = g * A.cols + q;
      return (
        V.has(M) ||
        A.discovered.has(M) ||
        A.explored.has(M) ||
        A.ladders.has(M) ||
        !!A.construction.at(q, g) ||
        (Math.abs(q - A.x / Y) < 2 && Math.abs(g - A.y / Y) < 3)
      );
    });
  }
  docket(A, V) {
    if (V.works) return returnBearing(this.rooms, V);
    if (!V.bins.every((B) => B.opened)) return "";
    const q = this.rooms.find((B) => !B.works && B.id > V.id);
    if (!q || WE(A, q)) return "";
    const g = q.x + q.w / 2 - V.x - V.w / 2,
      M = Math.abs(g) < 6 ? "below " : g < 0 ? "west of " : "east of ";
    return (
      "Service docket · " +
      eE[q.kind] +
      " · " +
      (q.y - t) +
      " m deep · " +
      M +
      wC(V)
    );
  }
  lead(A, V) {
    return this.byLine.get(V)?.get(A);
  }
  room(A, V) {
    const q = this.byRow.get(V);
    if (q && A >= q.x && A < q.x + q.w) return q;
  }
  locker(A, V) {
    return this.byRow
      .get(V)
      ?.bins.find((g) => g.x === A && V >= g.y - 2 && !g.removed);
  }
  nearby(A) {
    if (A.stage !== "done" || !A.grounded) return;
    const V = A.y / Y,
      q = this.byRow.get(V - 1);
    if (!q || q.y !== V) return;
    const g = Math.floor(A.x / Y);
    return q.bins.find(
      (M) =>
        !M.removed &&
        Math.abs(A.x / Y - M.x - 0.5) <= 2.5 &&
        !A.tile(Math.floor((g + M.x) / 2), V - 1) &&
        !A.tile(Math.ceil((g + M.x) / 2), V - 1),
    );
  }
  sounded = new Set();
  signal(A) {
    if (A.stage !== "done" || A.scene || A.depth < 45 ||
        (A.depth > 300 && A.depth < 1300)) return;
    const V = Math.floor(A.x / Y),
      q = Math.floor(A.y / Y - 0.5);
    for (let g = q - 2; g <= q + 2; g++) {
      const M = this.lead(V, g);
      if (!M || !zB(A, M)) continue;
      const B = M.y * 2 + +(M.dir > 0);
      if (!this.sounded.has(B)) return this.sounded.add(B), M;
    }
  }
  snapshot() {
    return this.rooms.map(
      ({ id: A, kind: V, x: q, y: g, w: M, bins: B, recycled: Q }) => ({
        id: A,
        kind: V,
        x: q,
        y: g,
        w: M,
        recycled: Q,
        bins: B.map((C) => ({
          opened: C.opened,
          removed: C.removed,
          items: C.grid.items,
        })),
      }),
    );
  }
  static restore(A, V, upgrade) {
    if (!Array.isArray(V) || V.length > TQ + 3) throw Error("Invalid facilities");
    const q = new ZE();
    const works = returnLayout(A.groveSeed);
    let restored = 0;
    let g = -1,
      M = 0;
    for (const {
      id: B,
      kind: Q,
      x: C,
      y: I,
      w: o,
      bins: i,
      recycled: h = !1,
    } of V) {
      const station = works.find((r) => r.kind === Q);
      if (station && (station.id !== restored++ || station.id !== B ||
          station.x !== C || station.y !== I || station.w !== o))
        throw Error("Invalid return station");
      if (
        ![B, C, I, o].every(Number.isInteger) ||
        (!station && (restored || B <= g || B >= TQ || !_B.includes(Q) ||
          o < 13 || o > 16 || I < t + 55 || I > t + 290)) ||
        C < 1 ||
        C + o >= A.cols ||
        I < M + 9 ||
        typeof h != "boolean" ||
        !Array.isArray(i) ||
        i.length !== 2
      )
        throw Error("Invalid facility");
      (g = B), (M = I);
      const w = bC(A.groveSeed, station ?? iC(A.groveSeed, B, Q, C, I, o, A.cols));
      (w.recycled = h),
        w.bins.forEach((D, G) => {
          const { opened: U, removed: a, items: s } = i[G];
          if (
            typeof U != "boolean" ||
            typeof a != "boolean" ||
            (h && !a) ||
            !Array.isArray(s) ||
            (a && (!U || s.length))
          )
            throw Error("Invalid locker");
          const S = [...D.grid.items];
          if (
            (D.grid.restore(s),
            s.some((K) => !S.some((l) => l.id === K.id)) ||
              S.some((K) =>
                U ? D.grid.get(K.id) > K.count : D.grid.get(K.id) !== K.count,
              ))
          )
            throw Error("Invalid locker contents");
          if (((D.opened = U), (D.removed = a), !a)) {
            for (const K of [I - 1, I - 2])
              if (
                A.tile(D.x, K) ||
                A.onLadder(D.x, K) ||
                A.construction.at(D.x, K) ||
                A.benchAt(D.x, K) ||
                A.network?.occupied(D.x, K)
              )
                throw Error("Blocked locker");
          }
        }),
        q.index(w);
    }
    if (upgrade && !restored) {
      for (const room of works) q.index(bC(A.groveSeed, room));
    } else if (restored !== works.length) throw Error("Missing return stations");
    return q;
  }
}
const HE = {
    recognition: 25.38,
    dispatch: 57.86,
    house: 65.675,
    watch: 70.565,
    impact: 74.405,
    hatch: 77.145,
    hello: 77.845,
    sandwich: 80.395,
    meadow: 89.535,
    poison: 96.685,
    proposal: 103.345,
    cut: 117.085,
    end: 122.565,
  },
  xQ = [
    [0.96, 6.09, "Bea", "Ja, hallå? Agricultural services, Bea speaking."],
    [
      6.09,
      10.61,
      "Bosse",
      "Ah, hello. I found your number on a packet of tomato seeds.",
    ],
    [10.61, 13.3, "Bea", "Oh, lovely! How are they doing?"],
    [13.3, 15.94, "Bosse", "They’re still in the packet."],
    [15.94, 17.53, "Bea", "Right."],
    [17.64, 19.65, "Bea", "And where’d you find those?"],
    [19.65, 22.38, "Bosse", "An old Live-A storage locker."],
    [22.38, 25.31, "Bosse", "Supposed to be emergency rations."],
    [25.31, 28.04, "Bea", "Live-A? Oh, good heavens."],
    [28.04, 30.21, "Bea", "How many of you are there down there?"],
    [30.21, 32.1, "Bosse", "It’s just me."],
    [32.1, 34.19, "Bea", "And when did you last eat?"],
    [34.19, 37.6, "Bosse", "Does the snuff from the landing capsule count?"],
    [37.6, 40.84, "Bea", "Did… did you say “stuff” or “snuff”?"],
    [40.84, 43.79, "Bosse", "Erm… yes?"],
    [43.79, 46.88, "Bea", "Either way, no. No, I guess it doesn’t."],
    [46.88, 49.35, "Bea", "Oh well, I guess there’s not that much to it."],
    [
      49.35,
      53.91,
      "Bea",
      "I’ll get on down there straight away. Bring you a couple of sandwiches, at least.",
    ],
    [53.91, 57.43, "Bosse", "Oh, yes. Sounds… sounds good, I guess."],
    [57.79, 60.28, "Live-D", "Agricultural specialist dispatched."],
    [
      60.28,
      63.67,
      "Live-D",
      "Associated travel expenses have been added to your account.",
    ],
    [63.67, 65.605, "Bosse", "Oh, hang on a second. What? I didn’t—"],
    [65.605, 69.435, "Bea", "Åh, herregud! Is that your house? It’s so cute!"],
    [69.435, 70.495, "Bosse", "Uh…"],
    [70.495, 72.975, "Bea", "Now watch yourself! Don’t make me land on you!"],
    [72.975, 74.395, "Bosse", "Hmm."],
    [74.395, 75.725, "Bosse", "Oof!"],
    [75.725, 77.495, "Bea", "Ah, helvete."],
    [77.775, 80.325, "Bea", "Ah, well, look at you!"],
    [80.325, 81.895, "Bea", "Here you go. Eat this."],
    [81.895, 83.785, "Bosse", "Mmm. What’s in it?"],
    [83.785, 85.365, "Bea", "It’s just a sandwich."],
    [85.365, 89.425, "Bosse", "Yeah, but… oh, well. Thanks, I guess."],
    [89.465, 92.365, "Bea", "Oh, it’s quite a nice place though, isn’t it?"],
    [
      92.365,
      96.615,
      "Bea",
      "Look at all that sunshine and all that lovely soil.",
    ],
    [96.615, 99.165, "Bea", "It’s absolutely poisonous, of course, but…"],
    [99.165, 101.845, "Bosse", "Hmm? The soil’s poison?"],
    [101.845, 103.035, "Bea", "Mm-hmm."],
    [103.275, 105.265, "Bea", "Anyway! You’ve got a drill."],
    [
      105.265,
      109.985,
      "Bea",
      "I’ve got some hydroponic beds, and apparently we’ve got tomato seeds.",
    ],
    [109.985, 111.325, "Bea", "So…"],
    [111.325, 113.105, "Bea", "Dig me a little cellar, won’t you?"],
    [
      113.105,
      117.015,
      "Bea",
      "Somewhere warm, and I’ll get us something growing.",
    ],
    [117.015, 119.615, "Bosse", "And, uh… what’s my cut?"],
    [119.705, 122.565, "Bea", "Oh, darling. You’re already eating it."],
  ],
  ji = [
    ["breeze-0", 0, 9.4],
    ["connect", 0.06, 0.89],
    ["key-on", 0.939, 0.113],
    ["01-radio", 1.03, 4.95],
    ["key-off", 5.927, 0.113],
    ["02-gidd", 6.16, 4.517],
    ["breeze-1", 7.8, 9.4],
    ["key-on", 10.589, 0.113],
    ["03-radio", 10.68, 2.47],
    ["key-off", 13.097, 0.113],
    ["04-gidd", 13.37, 2.197],
    ["breeze-0", 15.6, 9.4],
    ["key-on", 15.919, 0.113],
    ["05-radio", 16.01, 1.04],
    ["bird", 17.6, 0.29],
    ["06-radio", 17.71, 1.8],
    ["key-off", 19.457, 0.113],
    ["07-gidd", 19.72, 2.787],
    ["08-gidd", 22.45, 2.557],
    ["breeze-1", 23.4, 9.4],
    ["key-on", 25.289, 0.113],
    ["09-radio", 25.38, 2.72],
    ["10-radio", 28.11, 1.98],
    ["key-off", 30.037, 0.113],
    ["11-gidd", 30.28, 1.547],
    ["breeze-0", 31.2, 9.4],
    ["key-on", 32.079, 0.113],
    ["12-radio", 32.17, 1.72],
    ["key-off", 33.837, 0.113],
    ["13-gidd", 34.26, 3.217],
    ["key-on", 37.579, 0.113],
    ["14-radio", 37.67, 2.8],
    ["breeze-1", 39, 9.4],
    ["key-off", 40.417, 0.113],
    ["15-gidd", 40.91, 2.767],
    ["key-on", 43.769, 0.113],
    ["16-radio", 43.86, 2.94],
    ["breeze-0", 46.8, 9.4],
    ["17-radio", 46.95, 2.46],
    ["18-radio", 49.42, 4.41],
    ["key-off", 53.777, 0.113],
    ["19-gidd", 53.98, 3.047],
    ["breeze-1", 54.6, 9.4],
    ["terminal", 57.06, 0.633],
    ["20-dispatch", 57.86, 2.44],
    ["21-dispatch", 60.35, 3.29],
    ["breeze-0", 62.4, 9.4],
    ["22-gidd", 63.74, 2.037],
    ["key-on", 65.584, 0.113],
    ["23-radio", 65.675, 3.68],
    ["approach", 69.105, 5.31],
    ["key-off", 69.302, 0.113],
    ["24-gidd", 69.505, 1.057],
    ["breeze-1", 70.2, 9.4],
    ["key-on", 70.474, 0.113],
    ["25-radio", 70.565, 2.45],
    ["key-off", 72.962, 0.113],
    ["26-gidd", 73.045, 0.957],
    ["impact", 74.405, 1.2],
    ["27-gidd", 74.465, 1.287],
    ["28-pod", 75.795, 1.27],
    ["hatch", 77.145, 0.95],
    ["29-bea", 77.845, 2.457],
    ["breeze-0", 78, 9.4],
    ["30-bea", 80.395, 1.517],
    ["wrapper", 81.085, 0.63],
    ["31-gidd", 81.965, 1.717],
    ["32-bea", 83.855, 1.497],
    ["33-gidd", 85.435, 3.587],
    ["breeze-1", 85.8, 9.4],
    ["34-bea", 89.535, 2.967],
    ["bird", 89.735, 0.29],
    ["35-bea", 92.435, 3.827],
    ["breeze-0", 93.6, 9.4],
    ["bird", 95.435, 0.29],
    ["36-bea", 96.685, 2.477],
    ["37-gidd", 99.235, 2.557],
    ["breeze-1", 101.4, 9.4],
    ["38-bea", 101.915, 0.717],
    ["39-bea", 103.345, 1.817],
    ["40-bea", 105.335, 4.757],
    ["breeze-0", 109.2, 9.4],
    ["bird", 109.945, 0.29],
    ["41-bea", 110.055, 1.097],
    ["42-bea", 111.395, 1.697],
    ["43-bea", 113.175, 3.627],
    ["breeze-1", 117, 9.4],
    ["44-gidd", 117.085, 2.127],
    ["45-bea", 119.775, 2.347],
  ],
  jg = xQ.find(([E]) => Math.abs(E - HE.meadow) < 0.1)[0],
  YC = [
    [0, 2.85, "Bea", "By the way, my name is Bea. Nice to meet you."],
    [
      2.85,
      7.55,
      "Bosse",
      "Oh, uh… I’m employee number one thousand something, uh…",
    ],
    [
      7.55,
      11.68,
      "Bosse",
      "Forty-four, maybe, uh… But you can just call me Bo.",
    ],
    [11.68, 14.1, "Bea", "Ah! Bosse. Got it."],
  ],
  vI = [
    ["47-name-1", 0.07, 2.39],
    ["56-number", 2.85, 4.7],
    ["56-bo", 7.55, 3.86],
    ["56-bosse", 11.68, 2.17],
  ],
  Zi = YC.at(-1)[1],
  mE = (E) => Math.round((E + Zi) * 1e3) / 1e3,
  fA = {
    ...HE,
    meadow: mE(HE.meadow),
    poison: mE(HE.poison),
    proposal: mE(HE.proposal),
    cut: mE(HE.cut),
    end: mE(HE.end),
  },
  rQ = [
    ...xQ.filter(([E]) => E < jg),
    ...YC.map(([E, A, V, q]) => [jg + E, jg + A, V, q]),
    ...xQ.filter(([E]) => E >= jg).map(([E, A, V, q]) => [mE(E), mE(A), V, q]),
  ],
  xi = [
    ...ji
      .filter(([E]) => !E.startsWith("breeze-"))
      .map(([E, A, V]) => [E, A < jg ? A : mE(A), V]),
    ...vI.map(([E, A, V]) => [E, jg + A, V]),
    ...Array.from({ length: Math.ceil(fA.end / 7.8) }, (E, A) => [
      "breeze-" + (A % 2),
      A * 7.8,
      9.4,
    ]),
  ].sort((E, A) => E[1] - A[1]),
  JE = 6.2,
  Og = 1.6,
  Eg = 0.58,
  iM = fA.end,
  rg = iM - fA.impact,
  _I = iM - fA.hatch - 0.5,
  FM = iA + 17.8,
  XC = 9.25,
  cE = 5.98,
  JM = 8.12,
  vC = 0.45,
  xV = (E) => Math.max(0, Math.min(1, E)),
  tA = (E) => {
    const A = xV(E);
    return A * A * (3 - 2 * A);
  },
  GC = (E) => Math.min(400, E * E * 176),
  gA = {
    drill: iA + 5,
    ladder: iA + 3,
    hatchEnd: iA + 6,
    end: iA + 16,
    deck: t + 5,
  },
  TA = {
    hatch: iA + 54,
    turn: iA + 40,
    locker: iA + 59,
    upper: t + 7,
    lower: t + 14,
  },
  AA = {
    quarters: { x: (iA + 14.5) * Y, title: "Cabin" },
    foundry: { x: (iA + 62.5) * Y, title: "Enter Verksta" },
    buyer: { x: (iA + 26.5) * Y, title: "Sell cargo" },
    shop: { x: (iA + 37) * Y, title: "Nia · Blueprints" },
    lift: { x: (iA + 51) * Y, title: "Mine lift" },
  },
  KV = { x: Math.floor(AA.foundry.x / Y) + 3, y: t - 3 },
  ME = { x: KV.x + 1, y: KV.y },
  $I = (E, A) => A === ME.y && E >= ME.x && E <= iA + 69,
  Ao = 4,
  _C = {
    x: iA,
    y: gA.deck - 2,
    w: 4,
    h: 2,
    name: "Crashed lander",
    scrap: Ao,
    pod: "landerRecycled",
  },
  $C = {
    x: Math.floor(FM) - 1,
    y: t - 3,
    w: 3,
    h: 3,
    name: "Bea’s drop pod",
    scrap: 2,
    pod: "capsuleRecycled",
  },
  AI = (E, A, V) => A >= E.x && A < E.x + E.w && V >= E.y && V < E.y + E.h;
function AE(E, { x: A, y: V }) {
  if (E.scene || E.inMine || E.drillLost) return;
  if (receiverArea(E, A, V)) return receiverTarget(E.broadcast);
  const yard = yardTrack(E, A, V);
  if (yard) return yardSalvage(yard);
  const q = E.network?.facilities.room(A, V);
  let g;
  if (E.wreck && !E.landerRecycled && AI(_C, A, V)) g = _C;
  else {
    if (E.stage !== "done" || E.solo) return;
    if (q && WE(E, q)) {
      if (E.network?.facilities.locker(A, V)) return;
      g = {
        x: q.x,
        y: q.y - q.h,
        w: q.w,
        h: q.h,
        name: (q.works ? "LIVE-D · " : "LIVE-A · ") + eE[q.kind],
        scrap: 4 + q.bins.filter((M) => !M.removed).length,
        room: q,
      };
    } else if (E.wreck && E.broadcasting && !E.capsuleRecycled && AI($C, A, V))
      g = $C;
    else return;
  }
  if (
    !(
      E.tile(A, V) ||
      E.onLadder(A, V) ||
      E.benchAt(A, V) ||
      E.construction.at(A, V) ||
      E.network?.occupied(A, V)
    )
  )
    return g;
}
function salvageFacility(target) {
  return target?.room || target?.yard || target?.receiver;
}
function HB(E) {
  if (E.receiver)
    return E.receiver.inspected ? "" : "Inspect the receiver at the centre desk first.";
  if (E.yard) return yardLock(E.yard);
  return E.room?.bins.some((A) => !A.opened || A.grid.size)
    ? "Empty both lockers first."
    : "";
}
function UC(E) {
  return E.stage !== "done" || E.tool === "hand";
}
function yQ(E, A) {
  const V =
    salvageFacility(A)
      ? "Hold to recycle · 15 strikes"
      : UC(E)
        ? "Hold left click to recycle"
        : "Use Remove to recycle";
  return A.name + " · " + (HB(A) || V + " · +" + A.scrap + " scrap");
}
function ri(E, A) {
  if (A.yard || A.receiver) {
    const r = A.receiver ? broadcastUnit(E) : E.network?.dispatchYard;
    if (!r || r !== (A.receiver || A.yard) || r.scrapped) return "Already recycled.";
    const lock = HB(A);
    if (lock) return lock;
    if (!E.collected.fabricate([], VA, 10)) return "Make room for 10 scrap.";
    r.scrapped = true;
    if (A.receiver) {
      for (let x = A.x; x < A.x + A.w; x++) E.network?.loosen(E, x, A.y - 1);
    }
    return "";
  }
  const { scrap: V, room: q, pod: g } = A;
  if (q ? q.recycled || !E.network?.facilities.rooms.includes(q) : !g || E[g])
    return "Already recycled.";
  const M = HB(A);
  if (M) return M;
  if (!E.collected.fabricate([], VA, V))
    return "Make room for " + V + " scrap.";
  if (q) {
    const B = q.bins.filter((Q) => !Q.removed);
    E.network.facilities.recycle(q);
    for (const Q of B) E.network.loosen(E, Q.x, Q.y - 3);
  } else g && (E[g] = !0);
  return "";
}
function hC(E, A) {
  return Math.hypot(A.x + 0.5 - E.x / Y, A.y + 0.5 - E.y / Y + 0.8) <= 5;
}
function oV(E, ...A) {
  let V = 0;
  const q = A.map(([g, M, , , B]) => {
    V += B ?? 0;
    const Q = [g, V, M];
    return (V += M), Q;
  });
  return {
    speaker: E,
    sounds: q,
    end: V + 0.27,
    lines: A.map(([, , g, M], B) => ({
      start: q[B][1],
      line: g,
      speaker: M ?? E,
    })),
  };
}
const fV = {
    ...boatStories,
    promotion: oV("Live-D", [
      "47-promotion-1",
      2.3,
      "Congratulations on your promotion.",
    ]),
    planet: oV("Live-D", ["47-planet-1", 1.76, "Welcome to Mellanland."]),
    wood: oV("Bosse", [
      "47-wood-1",
      2.67,
      "Okay… it says, uh, “Just add wood.”",
      "Bosse",
      0.55,
    ]),
    serial: oV("Bosse", [
      "47-serial-1",
      3.09,
      "Huh. Someone’s filed off the serial number.",
    ]),
    vouchers: oV(
      "Live-D",
      ["47-vouchers-1", 2.45, "Employee 0471."],
      ["47-vouchers-2", 3.12, "Managers are ineligible for meal vouchers."],
      [
        "47-vouchers-3",
        4.41,
        "Please collect emergency rations at the nearby Live-A facility.",
      ],
      ["fan-1", 1.34, "Fan…", "Bosse", 0.43],
    ),
    shaft: oV(
      "Bosse",
      ["47-shaft-1", 2.05, "Well, this says Live-A."],
      ["47-shaft-2", 2.09, "Shaft’s plugged with rock."],
      [
        "47-shaft-3",
        2.86,
        "Might still be some food in the service tunnels, though.",
      ],
    ),
    expiry: oV(
      "Bosse",
      ["47-expiry-1", 1.91, "Ah, here we go. Emergency rations."],
      ["47-expiry-2", 2.51, "Best before… Oh."],
      ["47-expiry-3", 2.26, "Yeah, I’m not eating that."],
    ),
    lunch: oV("Bosse", [
      "47-lunch-1",
      4.38,
      "Tomato seeds? Uh, right. How long till lunch, then?",
    ]),
    call: oV(
      "Bosse",
      ["47-call-1", 2.31, "Oh, these seeds say something on the back."],
      ["47-call-2", 1.98, "“Crop failure? Call Bea.”"],
      [
        "47-call-3",
        3.67,
        "Well, uh, nothing’s growing, so I guess I’d better.",
      ],
    ),
    offer: oV("Bea", [
      "56-offer",
      4.07,
      "A little cellar then, Bosse? Just deep enough to keep the frost out.",
    ]),
    sure: oV("Bosse", ["56-sure", 0.93, "Sure."]),
    town: oV("Bea", [
      "56-town",
      2.16,
      "Hey, love! Keep the drill off in town, please.",
    ]),
    seam: oV(
      "Bea",
      ["55-gold-1", 1.55, "Oh my gosh, what’s that?"],
      ["55-gold-2", 1.8, "Is that GOLD?"],
      ["55-gold-3", 2.38, "Oh, go on, love. It’s yours."],
    ),
    hole: oV(
      "Bea",
      [
        "55-hole-1",
        4.64,
        "Ah, that’s great. But now you’ve put a hole where my new garden’s gonna be.",
      ],
      ["55-hole-2", 1.28, "Go ahead and fix that."],
    ),
    toss: oV(
      "Bea",
      ["55-throw-1", 2.24, "Ah, good enough for government work."],
      ["55-throw-2", 1.08, "Heads up, love!"],
    ),
    unpack: oV("Bea", [
      "55-bench-1",
      3.17,
      "That there’s a crafting bench. Go ahead and place it down.",
    ]),
    rungs: oV(
      "Bea",
      [
        "55-planks-1",
        4.95,
        "You might have those fancy jumping skills, but the rest of us are gonna need a way to get down there, so…",
      ],
      [
        "55-planks-2",
        4.81,
        "Go ahead and turn some of those logs into planks. Then make a few ladder pieces.",
      ],
    ),
    packBench: oV(
      "Bea",
      ["55-fold-1", 1.49, "Ah, nice job, love."],
      [
        "55-fold-2",
        3.58,
        "Now get that crafting bench out of there. It’s gonna be in the way.",
      ],
    ),
    beds: oV(
      "Bea",
      ["55-keep-1", 2.94, "Yeah, you can keep it. Just put it somewhere else."],
      ["55-beds-1", 1.76, "All right. Three beds."],
      [
        "55-beds-2",
        4.53,
        "One for the sauce, one for soup, and one for eating on the way home.",
      ],
    ),
    planted: oV(
      "Bea",
      ["55-seeds-1", 1.91, "Oh wow, that looks really good!"],
      [
        "55-seeds-2",
        5.07,
        "I have no idea how you managed to plant those seeds so quickly. I didn’t even see you do it.",
      ],
    ),
    water: oV(
      "Bea",
      ["55-water-1", 2.12, "Next up, these beds need some water."],
      ["55-water-2", 1.71, "My tomatoes are counting on you."],
    ),
  },
  yi = {
    gold: "seam",
    patch: "hole",
    catch: "toss",
    bench: "unpack",
    saw: "rungs",
    fold: "packBench",
    beds: "beds",
    ladder: "planted",
  };
function Li(E) {
  return !E.solo && E.stage === "offer" && E.nearBea
    ? "offer"
    : E.stage === "dig" && E.townBlocked && !E.onPlot
      ? "town"
      : yi[E.stage];
}
function VI({ id: E, time: A }) {
  const V = fV[E];
  let q = V.lines[0];
  for (const g of V.lines) g.start <= A && (q = g);
  const reply = V.manual ? (q === V.lines.at(-1) ? "Done" : "Next") : "Skip";
  return { speaker: q.speaker, line: q.line, reply };
}
function sC(E) {
  if (!(!E.solo || E.scene || E.chopping)) {
    // Let the pending wood and its impact cue arrive before a cutscene
    // takes over the simulation and clears its events.
    if (E.fallingTree || E.events.some((event) => event.landed)) return;
    if (!E.sheltered && E.atCabin && !E.heard.has("wood")) return "wood";
    if (E.broadcasting) {
      if (E.pantry === "sealed")
        return E.atShaft ? "shaft" : E.atMast ? "vouchers" : void 0;
      if (E.atLocker) return E.pantry === "open" ? "expiry" : "lunch";
      if (E.pantry === "seeds" && E.atCabin) return "call";
    }
  }
}
const Vo = [1.01, 1.18, 1.35, 1.52],
  LQ = 0.53,
  eQ = 1.12,
  WQ = 1.29,
  MM = [1.95, 2.12, 2.29],
  qo = 2.45,
  nQ = 2.62,
  Eo = { mast: 2.42, locker: 2.42, hatch: 1.92, cabin: 3.48 },
  ei = {
    mast: [
      [0.15, "arc"],
      [0.37, "arc"],
      [0.43, "slew"],
      [0.59, "arc"],
      [1.06, "lock"],
      [1.21, "carrier"],
      [1.56, "mast"],
    ],
    locker: [
      [0.16, "latch"],
      [0.36, "latch"],
      [0.5, "doors"],
      [0.74, "tin"],
      [0.91, "tin"],
      [1.08, "paper"],
    ],
    hatch: [
      [0.24, "latch"],
      [0.39, "vent"],
      [LQ, "hinge"],
      [eQ, "slam"],
      [WQ, "switch"],
    ],
    cabin: [
      [0.08, "paper"],
      [0.62, "unpack"],
      ...Vo.map((E) => [E, "timberFit"]),
      [1.62, "ratchet"],
      ...MM.map((E) => [E, "panel"]),
      [qo, "lock"],
      [nQ, "switch"],
    ],
  };
function oq(E, A) {
  const V = document.createElement("canvas");
  return (V.width = E), (V.height = A), V.getContext("2d");
}
function X(E) {
  function A(g, M, B, Q, C) {
    (E.fillStyle = C), E.fillRect(Math.round(g), Math.round(M), B, Q);
  }
  function V(g, M, B, Q, C, I = 1) {
    const o = Math.max(Math.abs(B - g), Math.abs(Q - M), 1);
    for (let i = 0; i <= o; i++)
      A(g + ((B - g) * i) / o, M + ((Q - M) * i) / o, I, I, C);
  }
  function q(g, M, B, Q) {
    const C = E.createRadialGradient(g, M, 0, g, M, B);
    C.addColorStop(0, Q),
      C.addColorStop(1, Q.slice(0, 7) + "00"),
      (E.fillStyle = C),
      E.fillRect(g - B, M - B, 2 * B, 2 * B);
  }
  return { box: A, line: V, glow: q };
}
function lg(E, A, V, q, g) {
  const M = {
      " ": "00000",
      K: "101101110101101",
      B: "111101111101111",
      U: "101101101101111",
      Y: "101101010010010",
      R: "110101110101101",
      I: "111010010010111",
      G: "111100101101111",
      S: "111100111001111",
      M: "1000111011101011000110001",
      N: "10011101101110011001",
      E: "111100110100111",
      O: "111101101101111",
      L: "100100100100111",
      T: "111010010010010",
      F: "111100110100100",
      A: "010101111101101",
      V: "101101101101010",
    },
    { box: B } = X(E);
  let Q =
    V - Math.floor([...A].reduce((C, I) => C + M[I].length / 5 + 1, 0) / 2);
  for (const C of A) {
    const I = M[C],
      o = I.length / 5;
    for (let i = 0; i < I.length; i++)
      I[i] === "1" && B(Q + (i % o), q + Math.floor(i / o), 1, 1, g);
    Q += o + 1;
  }
}
const BA = "#101421",
  FV = "#526178",
  WV = "#91a5ad",
  YE = "#ffc465",
  gg = "#fff2bd",
  go = {
    mess: {
      panel: "#44333c",
      edge: "#715054",
      stripe: "#a4523d",
      lamp: "#ffb759",
    },
    pump: {
      panel: "#1c353f",
      edge: "#346069",
      stripe: "#268084",
      lamp: "#70faf2",
    },
    repair: {
      panel: "#303544",
      edge: "#515667",
      stripe: "#ac7136",
      lamp: "#ffcc61",
    },
    dispatch: {
      panel: "#272840",
      edge: "#4d4d70",
      stripe: "#655797",
      lamp: "#b3aeff",
    },
  };
function Wi(E, A, V, q) {
  const { box: g, line: M, glow: B } = X(E),
    Q = A.x * Y,
    C = A.y * Y + 10,
    I = A.dir,
    o = (A.x + A.y) % 3,
    i = A.kind === "pipe",
    h = (Math.floor(V * 3) - A.x * I + A.y) % 9 === 0;
  if (i) {
    if (
      (g(Q, C - 2, Y, 6, "#2b1d28"),
      g(Q, C - 1, Y, 4, "#914732"),
      g(Q, C - 1, Y, 1, "#e19258"),
      g(Q, C, Y, 1, "#bb6538"),
      g(Q + ((A.x * 7) % 12), C - 1, 3, 1, "#854730"),
      o === 1)
    ) {
      g(Q + 5, C - 3, 6, 8, BA),
        g(Q + 6, C - 2, 4, 6, "#646275"),
        g(Q + 6, C - 2, 4, 2, "#c2b9a2"),
        g(Q + 7, C, 2, 2, "#393643");
      const w = (V + A.x * 0.39) % 2.7;
      !q && w < 1 && g(Q + 7, C + 4 + w * w * 14, 1, 2, "#88e9fe");
    }
  } else {
    const D = C + (o === 1 ? 1 : o === 2 ? -1 : 0),
      G = C + (o === 1 ? -1 : o === 2 ? 0 : 1);
    for (const [U, a] of [
      [-2, BA],
      [-1, "#e6ab41"],
      [0, BA],
      [2, BA],
      [3, "#4e9fbd"],
      [4, BA],
    ])
      M(Q, D + U, Q + 15, G + U, a);
    o === 1 &&
      (g(Q + 6, C - 4, 4, 10, BA),
      g(Q + 7, C - 3, 2, 8, FV),
      g(Q + 7, C - 3, 2, 1, WV),
      !q &&
        h &&
        V % 0.2 < 0.09 &&
        (g(Q + 8, C - 3, 2, 2, "#dcffff"),
        g(Q + 11, C - 6, 1, 2, "#8de8ff"),
        B(Q + 9, C - 3, 8, "#5ccfffaa")));
  }
  if (!o) {
    const w = i ? "#7df8ee" : YE;
    g(Q + 3, C - 4, 10, 9, BA), g(Q + 4, C - 3, 8, 7, "#263141");
    for (const D of [-1, 1])
      M(Q + 7 - I, C + 2 * D, Q + 7 + I, C, h ? gg : w, 2);
    h && B(Q + 8, C, 9, w + "6f");
  }
}
const ni = {
  A: [2, 5, 7, 5, 5],
  C: [7, 4, 4, 4, 7],
  D: [6, 5, 5, 5, 6],
  E: [7, 4, 6, 4, 7],
  H: [5, 5, 7, 5, 5],
  I: [7, 2, 2, 2, 7],
  M: [17, 27, 21, 17, 17],
  P: [6, 5, 6, 4, 4],
  R: [6, 5, 6, 5, 5],
  S: [7, 4, 7, 1, 7],
  T: [7, 2, 2, 2, 2],
  U: [5, 5, 5, 5, 7],
};
function Ni(E, A) {
  const { box: V } = X(E),
    q = { mess: "MESS", pump: "PUMPS", repair: "REPAIR", dispatch: "DISPATCH" }[
      A.kind
    ],
    g = (Q) => (Q === "M" ? 5 : 3),
    M = [...q].reduce((Q, C) => Q + g(C) + 1, 0);
  V(-35, -70, 70, 15, BA),
    V(-34, -69, 68, 1, FV),
    V(-33, -67, 27, 9, YE),
    lg(E, "LIVE A", -19, -65, "#382432"),
    V(-15, -63, 2, 1, "#382432");
  let B = 14 - Math.floor(M / 2);
  for (const Q of q) {
    const C = g(Q);
    ni[Q].forEach((I, o) => {
      for (let i = 0; i < C; i++)
        I & (1 << (C - 1 - i)) && V(B + i, o - 65, 1, 1, gg);
    }),
      (B += C + 1);
  }
}
function Oi(E) {
  const { box: A, line: V, glow: q } = X(E),
    g = "#b14736",
    M = "#f18654",
    B = "#eac18a";
  A(-36, -49, 72, 39, BA), A(-34, -46, 68, 28, "#593932");
  for (let Q = 0; Q < 7; Q++)
    A(-34, -46 + Q * 3, 68, 2, "#785750"),
      A(-34, -46 + Q * 3, 68, 1, "#977362");
  A(-34, -26, 68, 7, BA);
  for (let Q = 0; Q < 9; Q++) {
    const C = -36 + Q * 8;
    A(C, -49, 8, 6, Q % 2 ? B : g),
      A(C, -48, 8, 1, Q % 2 ? gg : M),
      A(C + 1, -43, 6, 2, Q % 2 ? "#ad805c" : "#783834");
  }
  A(-39, -19, 78, 4, BA), A(-38, -19, 76, 2, B), A(-38, -17, 76, 1, g);
  for (let Q = 0; Q < 3; Q++) A(14 - Q, -25 + Q * 2, 13, 1, WV);
  for (const Q of [-23, 18])
    A(Q - 2, -11, 5, 10, BA),
      A(Q - 1, -10, 2, 8, FV),
      A(Q - 6, -13, 13, 5, BA),
      A(Q - 5, -12, 11, 3, g),
      A(Q - 4, -12, 8, 1, M),
      A(Q - 4, -3, 9, 2, BA);
  A(-18, -24, 8, 4, B),
    A(-17, -23, 6, 2, BA),
    A(-18, -25, 6, 6, gg),
    A(-18, -24, 6, 1, g),
    A(-64, -40, 23, 39, BA),
    A(-62, -38, 19, 35, g),
    A(-62, -38, 2, 33, M),
    A(-60, -36, 15, 13, "#441e2a"),
    A(-58, -32, 11, 4, B),
    A(-56, -31, 8, 2, "#441e2a"),
    A(-58, -32, 8, 5, gg),
    A(-57, -26, 9, 1, B),
    A(-56, -35, 1, 2, B),
    A(-53, -35, 1, 2, B),
    A(-59, -18, 12, 12, BA),
    A(-56, -17, 6, 2, FV),
    A(-48, -21, 3, 1, "#8affab"),
    q(-52, -30, 18, "#ffaa5245"),
    A(42, -39, 20, 17, BA),
    A(43, -38, 18, 15, "#90513b");
  for (const [Q, C] of [
    [45, -36],
    [53, -33],
    [47, -28],
  ])
    A(Q, C, 6, 7, B), A(Q + 1, C + 2, 4, 1, "#966649");
  A(44, -10, 15, 8, BA),
    A(45, -9, 13, 6, "#538087"),
    V(46, -11, 56, -16, "#6dabad", 2),
    A(46, -8, 11, 1, "#91bdab");
}
function zi(E) {
  const { box: A, line: V, glow: q } = X(E);
  for (const g of [-57, -23, 14, 47]) {
    A(g, -52, 9, 51, BA), A(g + 2, -52, 5, 49, FV), A(g + 2, -52, 2, 48, WV);
    for (let M = 0; M < 3; M++) A(g - 1, -49 + 17 * M, 11, 3, "#303e4d");
  }
  for (const g of [-37, 37]) {
    A(g - 7, -47, 14, 45, BA),
      A(g - 12, -43, 24, 37, BA),
      A(g - 10, -41, 20, 34, "#38727b"),
      A(g - 7, -44, 14, 4, "#55969a"),
      A(g - 8, -40, 3, 31, "#579296"),
      A(g + 6, -40, 4, 31, "#235265"),
      A(g - 4, -38, 8, 26, BA),
      A(g - 2, -36, 4, 22, "#173244");
    const M = g < 0 ? -25 : -32;
    A(g - 2, M, 4, -14 - M, "#3493a4"), A(g - 2, M, 4, 1, "#93fff5");
    for (let B = -36; B < -12; B += 4) A(g + 5, B, 2, 1, "#9ccbc5");
    for (const B of [-42, -12]) {
      A(g - 13, B, 26, 4, BA), A(g - 12, B + 1, 24, 2, FV);
      for (let Q = -11; Q < 13; Q += 5) A(g + Q, B + 1, 1, 1, WV);
    }
    q(g, M, 12, "#55ffe850");
  }
  A(-26, -19, 52, 11, BA),
    A(-26, -17, 52, 6, "#356573"),
    A(-26, -17, 52, 1, "#8cbfbd"),
    A(-3, -34, 6, 20, BA),
    A(-8, -39, 16, 11, BA),
    A(-6, -41, 12, 15, BA),
    A(-6, -38, 12, 9, "#b8ccbc"),
    A(-4, -40, 8, 12, "#dde1b9"),
    A(3, -38, 3, 3, "#d66339"),
    V(0, -32, -4, -36, BA, 2);
  for (const g of [-1, 1]) {
    A(-6, -14 + 8 * g, 13, 3, "#dc5032"), A(8 * g - 1, -18, 3, 11, "#dc5032");
    for (const M of [-1, 1]) V(0, -13, 6 * g, -13 + 6 * M, "#ba372b", 2);
  }
  A(-5, -22, 10, 1, "#ffb359"), A(-2, -15, 5, 5, "#d7afb0");
}
function Hi(E) {
  const { box: A, line: V, glow: q } = X(E);
  A(1, -46, 61, 26, BA), A(3, -44, 57, 22, "#413e46");
  for (let g = 5; g < 60; g += 4)
    for (let M = -42; M < -22; M += 4) A(g, M, 1, 1, "#262635");
  for (const g of [10, 21, 31]) {
    const M = Math.floor(g / 6);
    A(g - 1, -37, 3, 13 - M, FV),
      A(g - 1, -37, 1, 11 - M, WV),
      A(g - 3, -38, 7, 3, WV),
      A(g - 3, -41, 2, 4, WV),
      A(g + 2, -41, 2, 4, WV);
  }
  for (const g of [43, 51])
    A(g, -40, 2, 13, WV), A(g - 1, -34, 4, 8, g === 43 ? "#b54a34" : YE);
  A(-2, -20, 67, 20, BA),
    A(0, -18, 63, 2, WV),
    A(4, -15, 20, 12, "#a35b2e"),
    A(27, -15, 31, 12, "#37384a");
  for (const g of [5, 28])
    for (const M of [-14, -8])
      A(g, M, 16, 1, BA), A(g + 4, M + 1, 9, 1, "#a29c85");
  A(-65, -55, 62, 6, BA), A(-64, -54, 60, 2, FV);
  for (let g = -61; g < -5; g += 8) V(g, -52, g + 3, -55, "#da8f37", 2);
  for (let g = -49; g < -35; g += 3) A(-40, g, 2, 3, WV), A(-29, g, 2, 3, FV);
  A(-46, -37, 26, 15, BA),
    A(-44, -35, 22, 10, "#aa5725"),
    A(-43, -34, 18, 5, "#d9942d"),
    A(-44, -34, 2, 9, YE);
  for (let g = -38; g <= -27; g += 4) A(g, -34, 2, 5, "#472f31");
  A(-42, -24, 18, 3, FV);
  for (let g = 0; g < 5; g++) {
    const M = -41 + g * 2;
    A(M, -21 + g * 3, 17 - g * 4, 3, "#ad5036"),
      V(M, -20 + g * 3, -M - 66, -22 + g * 3, "#ffb467", 2);
  }
  q(-36, -21, 19, "#ff982d35");
  for (let g = 0; g < 3; g++)
    A(-64, -6 - g * 5, 14, 5, BA), A(-62, -5 - g * 5, 10, 2, FV);
}
function ui(E) {
  const { box: A, line: V, glow: q } = X(E);
  A(-63, -49, 56, 32, BA),
    A(-61, -47, 52, 28, FV),
    A(-60, -46, 50, 26, "#283147"),
    A(-57, -43, 36, 20, "#0f202c");
  for (const g of [-39, -33, -27]) A(-54, g, 29, 1, "#367472");
  for (const g of [-52, -40, -28])
    A(g, -39, 1, 13, "#367472"), A(g - 1, -34, 3, 3, "#6bdec3");
  A(-40, -40, 3, 3, YE), q(-39, -34, 19, "#4df3e02c");
  for (let g = 0; g < 5; g++)
    A(-18, -43 + g * 4, 5, 2, g === 2 ? "#f2846a" : BA);
  A(-65, -21, 61, 5, BA), A(-63, -20, 55, 2, WV), A(-60, -16, 50, 15, BA);
  for (let g = 0; g < 5; g++) A(-56, -14 + g * 2, 16, 1, FV);
  A(-29, -15, 12, 12, "#dabb97");
  for (let g = 0; g < 4; g++) A(-27, -13 + g * 3, 5 + g, 1, "#8a6c58");
  A(2, -11, 64, 10, BA);
  for (let g = 4; g < 65; g += 6) A(g, -10, 4, 5, FV), A(g + 1, -9, 2, 3, BA);
  for (const [g, M] of [
    [5, -28],
    [35, -28],
    [31, -45],
  ]) {
    A(g, M, 27, 17, BA),
      A(g + 1, M + 1, 25, 15, "#995739"),
      A(g + 1, M + 1, 25, 3, "#d48856"),
      A(g + 2, M + 5, 23, 1, "#512f32");
    for (const B of [4, 20]) A(g + B, M + 1, 3, 15, "#423248");
    A(g + 11, M + 4, 7, 7, "#ecdbb9");
    for (const B of [12, 14, 15]) A(g + B, M + 6, 1, 3, "#645764");
  }
  V(8, -39, 19, -39, "#b9afe5", 2);
  for (const g of [-1, 1]) V(14, -39 + 5 * g, 19, -39, "#b9afe5", 2);
}
function di(E, A, V, q) {
  const { box: g, line: M, glow: B } = X(E),
    Q = q === "sealed",
    C = q === "empty",
    I = C ? "#798595" : Q ? YE : "#65ffdc";
  if ((g(A - 7, -48, 14, 13, BA), g(A - 6, -47, 12, 11, "#273446"), C))
    M(A - 3, -44, A + 2, -39, I, 2), M(A - 3, -39, A + 2, -44, I, 2);
  else {
    const o = A + (Q ? -3 : 1);
    g(o, -45, 6, 4, I),
      g(o + 1, -44, 4, 3, BA),
      Q || g(o + 4, -42, 2, 1, BA),
      g(A - 4, -42, 8, 5, I),
      g(A - 1, -41, 2, 3, BA),
      B(A, -41, 11 + 3 * Math.sin(V * 3), I + "55");
  }
  if (
    (g(A - 9, -34, 18, 34, BA),
    g(A - 8, -33, 16, 31, C ? "#3d4753" : "#596b7c"),
    g(A - 8, -33, 16, 1, WV),
    g(A - 7, -31, 14, 27, BA),
    Q)
  ) {
    g(A - 6, -30, 12, 25, "#47617a"),
      g(A - 6, -30, 1, 25, "#9bb5b7"),
      g(A + 4, -30, 2, 25, "#354556");
    for (let o = -28; o < -22; o += 2) g(A - 4, o, 8, 1, BA);
    g(A - 5, -20, 10, 4, "#df8c37"),
      g(A - 6, -12, 12, 7, "#925437"),
      g(A - 6, -13, 3, 3, "#925437"),
      g(A + 1, -19, 4, 7, BA),
      g(A + 2, -18, 2, 4, gg);
  } else {
    for (const i of [-21, -12]) g(A - 6, i, 12, 2, "#4c4a55");
    C ||
      (g(A - 4, -18, 8, 6, "#bb663a"),
      g(A - 4, -18, 8, 1, YE),
      g(A + 1, -18, 2, 6, BA),
      g(A - 3, -26, 6, 5, WV));
    const o = A + (A < 0 ? -12 : 7);
    g(o, -32, 5, 30, BA),
      g(o + 1, -31, 3, 27, "#526175"),
      g(o + 1, -30, 1, 26, WV);
  }
  g(A - 4, -33, 8, 2, I), C || B(A, -31, 14, I + "66");
}
function Pi(E, A, V) {
  const { box: q, line: g } = X(E);
  for (const C of [-1, 1]) {
    const I = (A - 12 - V(20)) * C;
    for (let o = 0; o < 10; o++) {
      const i = I + V(11) - 5,
        h = 2 + V(15);
      q(i, -73, 1, h, o % 2 ? "#ad542e72" : "#361a246a"),
        q(i, -73 + h, 1, 1, "#e58a5157");
    }
    for (let o = 0; o < 10; o++) {
      const i = C * (A - 6 - V(28));
      q(i, -4 - V(5), 1 + V(4), 2 + V(4), "#351b2580");
    }
  }
  const M = V(2) ? 1 : -1,
    B = (A - 34) * M;
  g(B, -73, B, -64, BA, 2), g(B, -64, B - 4 * M, -59, BA, 2);
  for (let C = 0; C < 3; C++) {
    const I = B + M * (C * 3 - 7),
      o = -54 + V(5);
    g(B - M * 4, -59, I, o, C === 1 ? "#925137" : BA),
      q(I, o + 1, 1, 1, "#be8354");
  }
  const Q = V(2) ? 1 : -1;
  for (let C = 0; C < 14; C++) {
    const I = Q * (A - 4 - V(33)),
      o = -2 - V(Math.abs(I) > A - 11 ? 9 : 3);
    q(I - 2, o + 1, 5, 2, BA),
      q(I - 1, o, 3, 2, "#774437"),
      q(I - 1, o, 2, 1, "#b67248");
  }
}
const Mo = new WeakMap();
function fi(E) {
  const A = (E.w * Y) / 2,
    V = E.h * Y,
    q = oq(2 * A, V);
  q.translate(A, V);
  const { box: g, line: M, glow: B } = X(q),
    Q = go[E.kind],
    C = LA(E.x * 17 + E.y);
  g(-A, -V, A * 2, V, BA);
  for (let o = -A + 1; o < A; o += 16) {
    g(o, -V + 3, 15, V - 5, Q.panel),
      g(o, -V + 10, 1, V - 13, Q.edge),
      g(o, -35, 15, 5, Q.stripe),
      g(o, -28, 15, 1, Q.edge);
    for (const i of [-68, -38, -25, -5])
      g(o + 2, i, 1, 2, BA), g(o + 2, i, 1, 1, Q.edge);
    for (let i = 0; i < 5; i++)
      g(o + C(13), -V + C(62) + 10, 2, 1 + C(4), "#140f204a");
  }
  for (let o = 0; o < 2; o++) {
    const i = o === 0 ? 1 : -1,
      h = E.leads.find((D) => D.dir === i);
    if (
      (q.save(),
      q.scale(i, 1),
      q.translate(-A, 0),
      g(0, -V, 6, V, BA),
      g(2, -V + 4, 3, V - 7, Q.edge),
      g(2, -V + 4, 1, V - 7, FV),
      M(2, -53, 26, -77, BA, 5),
      M(3, -54, 25, -76, FV, 2),
      h)
    ) {
      const D = (h.y - E.y) * Y + 10,
        G = h.kind === "pipe";
      g(0, D - 3, 13, 6, BA),
        g(0, D - 2, 12, 4, G ? "#97452c" : "#3a5774"),
        g(0, D - 1, 12, 1, G ? "#c97648" : YE),
        g(8, -58, 6, D + 61, BA),
        g(9, -57, 4, D + 59, G ? "#97452c" : "#3a5774"),
        g(9, -57, 1, D + 59, G ? "#c97648" : YE);
      for (let U = -57; U < D; U += 12) g(7, U, 8, 2, "#4e4b54");
    }
    const w = A - 52;
    for (let D = 0; D < w; D++) {
      const G =
        -71 + Math.floor(Math.sin((D * Math.PI) / w) * (o === 0 ? 16 : 9));
      g(D + 18, G, 1, 2, BA), g(D + 18, G - 2, 1, 1, "#774733");
    }
    q.restore();
  }
  g(-A, -V, A * 2, 9, BA),
    g(-A + 3, -V + 2, A * 2 - 6, 4, Q.edge),
    g(-A + 4, -V + 2, A * 2 - 8, 1, FV);
  for (let o = -A + 5; o < A - 7; o += 12)
    g(o, -V + 3, 2, 2, BA), g(o, -V + 3, 2, 1, WV);
  for (const o of [-53, 53])
    g(o - 15, -72, 30, 5, BA),
      g(o - 13, -71, 26, 2, FV),
      B(o, -65, 35, Q.lamp + "42");
  Ni(q, E);
  const I = { mess: Oi, pump: zi, repair: Hi, dispatch: ui }[E.kind];
  I(q), g(-A, -2, 2 * A, 2, BA);
  for (let o = -A + 4; o < A - 8; o += 5 + C(9))
    g(o, -2 - C(2), 1 + C(4), 2, Q.edge);
  return Pi(q, A, C), Mo.set(E, q.canvas), q.canvas;
}
function Bo(E, A, V, q) {
  const { box: g, glow: M } = X(E),
    B = (A.w * Y) / 2,
    Q = go[A.kind];
  E.save(),
    E.translate(A.x * Y + B, A.y * Y),
    E.drawImage(Mo.get(A) ?? fi(A), -B, -A.h * Y);
  for (const C of [-53, 53]) {
    const I = (V + A.id * 2.7 + C + 54) % 9,
      o = I < 0.08 || (I > 0.15 && I < 0.28);
    g(C - 11, -69, 22, 2, o ? Q.edge : gg), o || M(C, -66, 23, Q.lamp + "83");
    for (let i = 0; i < 4; i++)
      g(
        C + 11 * Math.sin(V + i * 7),
        -65 + ((V * 6 + i * 13 + 61) % 45),
        1,
        1,
        Q.lamp + "7a",
      );
  }
  A.lockers.forEach((C, I) => {
    q[I] !== "removed" && di(E, (C.x - A.x + 0.5) * Y - B, V, q[I]);
  }),
    E.restore();
}
function bi(E, A) {
  const { box: V, line: q, glow: g } = X(E),
    M = "#091224",
    B = A === "live-d" ? "#70ffcb" : "#ffc669",
    Q = A === "live-d" ? "#258e85" : "#ad6935";
  V(0, 0, 46, 46, M),
    V(1, 1, 44, 43, "#354658"),
    V(1, 1, 44, 2, "#8596a1"),
    V(3, 3, 40, 38, "#546a78"),
    V(4, 4, 38, 33, M),
    V(6, 6, 34, 29, "#11192a"),
    g(23, 20, 19, B + "23");
  for (let I = 8; I < 40; I += 4) V(I, 7, 1, 27, "#91aac011");
  for (let I = 9; I < 35; I += 4) V(7, I, 32, 1, "#91aac011");
  for (const I of [3, 41]) V(I, 39, 2, 2, M);
  for (let I = 8; I < 29; I += 3) V(I, 39, 1, 4, M);
  const C = A === "live-d" ? B : "#ff634e";
  if (
    (V(32, 38, 7, 5, M),
    V(33, 39, 5, 2, C),
    g(35, 40, 6, C + "69"),
    A === "live-a")
  ) {
    for (const I of [-1, 1])
      for (const o of [-1, 1]) {
        const i = 22 + I * 12,
          h = 20 + o * 10;
        q(i, h, i - 5 * I, h, B, 2), q(i, h, i, h - 4 * o, B, 2);
      }
    q(22, 9, 22, 32, Q), q(9, 20, 36, 20, Q);
    for (let I = 0; I < 8; I++) {
      const o = Math.floor(I * 0.82);
      V(23 - o, 15 + I, 2 * o + 1, 1, B);
    }
    V(21, 23, 5, 3, Q), V(23, 24, 1, 4, B);
  } else if (A === "live-b") {
    for (const I of [-1, 1])
      q(22, 9, 22 + I * 11, 14, B, 2),
        q(22, 19, 22 + I * 11, 14, B, 2),
        q(22, 30, 22 + I * 11, 25, Q, 2),
        V(22 + I * 11, 14, 2, 12, B);
    q(17, 12, 28, 17, Q, 2),
      V(28, 17, 2, 5, B),
      V(22, 19, 2, 12, B),
      V(15, 21, 4, 2, B);
  } else if (A === "live-c")
    for (const I of [14, 26])
      for (let o = 0; o < 27; o++) {
        const i = [
          0, 0, 1, 0, 2, 1, 3, 5, 2, 4, 2, 1, 0, 1, 0, 0, 2, 4, 1, 3, 2, 1, 1,
          0, 1, 0, 0,
        ][o];
        V(10 + o, I - i, 1, 2 * i + 1, I === 14 ? B : Q);
      }
  else {
    for (const I of [17, 29])
      for (let o = -8; o <= 8; o++) {
        const i = Math.round(Math.sqrt(64 - o * o));
        V(I + o, 20 - i, 1, 2 * i + 1, Q);
      }
    for (const I of [17, 29])
      V(I - 5, 16, 11, 9, M),
        V(I - 4, 15, 9, 11, M),
        V(I - 2, 18, 5, 5, B),
        V(I - 1, 18, 2, 2, "#e1fff8"),
        g(I, 20, 8, B + "7f");
  }
  for (let I = 7; I < 35; I += 2) V(6, I, 34, 1, "#00000022");
}
function Xi(E, A) {
  const V = E.career;
  if (A === "shop" && E.site === "shop" && !V.metNia) V.metNia = !0;
  else if (A === "buyer" && E.site === "buyer" && !V.metMos) V.metMos = !0;
  else if (
    (A === "map" || A === "relay") &&
    E.atStation &&
    E.distress &&
    !V.heardFinn
  )
    V.heardFinn = !0;
  else return !1;
  return !0;
}
function aC(E) {
  const A = [];
  return (
    E.stage !== "done" ||
      (A.push("Bea"),
      E.career.metNia && A.push("Nia"),
      E.career.metMos && A.push("Mos"),
      (E.career.heardFinn || E.career.outcome !== "missing") && A.push("Finn"),
      E.logs && A.push("Lars")),
    A
  );
}
function aB(E, A) {
  const V = E.career;
  switch (A) {
    case "Bea":
      return {
        id: "C-014",
        name: "Bearnaisesås",
        role: "Hydroponics Supervisor",
        status: "Active",
        station: "East Meadow · Greenhouse 01",
        contact: "Hollandaisesås (Sister)",
        memo: "The west end of the walkway must remain open. Someone left a ladder there for a reason.",
      };
    case "Nia":
      return {
        id: "B-730",
        name: "Scania R730 V8",
        role: "Senior Mechanical Technician",
        status: "Active",
        station: "Surface depot · Mobile service",
        contact: "Volvo FH16 (Father)",
        memo: "Call twice. Dad drives nights and won’t pick up an unfamiliar number the first time.",
      };
    case "Mos":
      return {
        id: "B-028",
        name: "Potatismos",
        role: "Freight Controller",
        status: "Active",
        station: "Freight chute · Remote operations",
        contact: "Rotmos (Brother)",
        memo: "Has requested a second pneumatic tube for lunch. Request denied. Use the existing tube between shipments.",
      };
    case "Finn":
      return {
        id: "A-017",
        name: "Finn Vägen",
        role: "Survey Technician",
        status:
          V.outcome === "assigned"
            ? "Reclassified"
            : V.outcome === "home"
              ? "Active"
              : "Missing",
        station:
          V.outcome === "home"
            ? "Surface · Verksta"
            : "Glass Hollow · Survey crew",
        contact:
          V.outcome === "assigned"
            ? "Removed by Dispatch"
            : "Visa Vägen (Mother)",
        memo:
          V.outcome === "assigned"
            ? "Payroll closed. Transfer the remaining balance to equipment maintenance."
            : V.outcome === "home"
              ? "Mother notified of safe return. Employee requests that future calls go to him first."
              : "Voice contact confirmed. Return transport has not been authorised.",
      };
    case "Lars":
      return {
        id: "A-021",
        name: "Lars Vegas",
        role: "Recreation Concessionaire",
        status: "Archived",
        station: "Expedition camp · Recreation hall",
        contact: "Lars Vegas (Proprietor)",
        memo: "Applicant has confirmed that the name of the establishment and the name of the applicant are both correct.",
      };
  }
}
