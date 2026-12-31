const fB = 12,
  drinkHP = 5; // Provisional. Only the old filter healing amount survived.
function OE(E, A, V, q, g, M, B) {
  const Q = V.map(([I, o]) => o + " " + $(I).name.toLowerCase()).join(" + "),
    C = q + " " + $(g).name.toLowerCase() + (q > 1 ? "s" : "");
  return {
    name: E,
    icon: A,
    parts: V,
    output: q,
    result: g,
    flavor: M,
    effect: B,
    desc: Q + " → " + C,
  };
}
const OM = {
    charcoal: OE(
      "Charcoal",
      CHARCOAL,
      [[RA, 2]],
      2,
      CHARCOAL,
      "Wood with the paperwork burned off.",
      "Each piece fuels one furnace batch.",
    ),
    bed: OE(
      "Grow bed",
      "bed",
      [
        [dq, 1],
        [jV, 2],
        [VA, 1],
      ],
      1,
      fq,
      "A little patch of Mellanland under glass.",
      "Place on 2 level blocks with 3 clear above. Water with a full bucket.",
    ),
    bench: OE(
      "Folding bench",
      "bench",
      [
        [RA, 1],
        [VA, 2],
      ],
      1,
      lV,
      "Bea’s design. The legs fold on purpose.",
      "Unfold on 2 level blocks to craft supplies and upgrades.",
    ),
    salvage: OE(
      "Salvaged ladder",
      VA,
      [[VA, 1]],
      1,
      _V,
      "A few of the rungs still match.",
      "Makes 1 ladder kit.",
    ),
    rungs: OE(
      "Copper rungs",
      "rungs",
      [[CA, 1]],
      3,
      _V,
      "Conducts electricity all the way up.",
      "Makes 3 ladder kits.",
    ),
    checkpoint: OE(
      "Checkpoint",
      vV,
      [[VA, Qw]],
      1,
      vV,
      "A lift call button with a very long wire.",
      "Makes 1 reusable checkpoint for the town lift.",
    ),
    sensor: OE(
      "Vibration sensor",
      SENSOR,
      [
        [VA, 2],
        [CONTACTS, 1],
      ],
      1,
      SENSOR,
      "Picks up everything except calls for help.",
      "Equip and left-click underground for a bearing. More bars mean closer. Reusable.",
    ),
    sounding: OE(
      "Seismic charge",
      eq,
      [
        [mq, 2],
        [oA, 1],
      ],
      1,
      eq,
      "The casing cracks. The whole valley answers.",
      "Equip and left-click underground to map tunnels and reveal deposits within " +
        fB +
        " m. Leaves blocks intact.",
    ),
    drink: {
      ...OE(
        "Drinking water",
        Kq,
        [
          [JV, 2],
          [AV, 1],
          [RV, 1],
        ],
        8,
        Kq,
        "The last mouthful still crunches.",
        "Returns the empty bucket. Equip and left-click for up to " +
          drinkHP +
          " HP per drink.",
      ),
      desc: "2 sand + 1 gravel + 1 full bucket → 8 drinks + 1 empty bucket",
      returns: mV,
    },
    ballast: OE(
      "Ballasted checkpoint",
      "ballast",
      [
        [zV, 4],
        [AV, 2],
        [VA, 1],
      ],
      1,
      vV,
      "Stone footings leave just enough metal for the call button.",
      "Makes 1 reusable checkpoint. Saves 1 scrap.",
    ),
  },
  DI = (E) => Object.hasOwn(OM, E);
function Ko(E) {
  return { x: Math.floor(E.x / Y), y: Math.ceil(E.y / Y) - 1 };
}
function* HQ(E) {
  const A = Ko(E),
    V = fB;
  for (let q = Math.max(0, A.y - V); q <= Math.min(E.rows - 1, A.y + V); q++)
    for (let g = Math.max(0, A.x - V); g <= Math.min(E.cols - 1, A.x + V); g++)
      (g - A.x) ** 2 + (q - A.y) ** 2 <= V * V &&
        (yield { x: g, y: q, index: q * E.cols + g });
}
function So(E, A, V) {
  if (E.stage !== "done") return "Finish Bea’s job first";
  if ((A === "bed" || A === "charcoal" || A === "sensor") && !E.atBench)
    return "Use the crafting bench";
  const q = OM[A];
  if (q.result === vV && !E.network) return "No checkpoint network";
  for (const [g, M] of q.parts)
    if (tq(E, g, V) < M) return "Need " + M + " " + $(g).name.toLowerCase();
  return "";
}
function craftReturns(recipe, sets) {
  return recipe.returns === undefined ? [] : [[recipe.returns, sets]];
}
function Cw(E, A, V, sets) {
  if (So(E, A, V)) return !1;
  const q = OM[A];
  return fE(
    E,
    q.parts.map(([id, n]) => [id, n * sets]),
    V,
    q.result,
    q.output * sets,
    craftReturns(q, sets),
  );
}
function Iw(E, A) {
  const V = E.collected.items[A]?.id;
  if (E.stage !== "done" || V !== eq) return "Select a seismic charge first.";
  if (!E.chartAvailable || !E.depth) return "Use underground";
  const cells = Array.from(HQ(E));
  if (
    !cells.some(
      ({ x, y, index }) =>
        !E.explored.has(index) || (E.tiles[y][x] && !E.discovered.has(index)),
    )
  )
    return "Area already scanned";
  E.collected.consume(A, 1);
  for (const { x, y, index } of cells) {
    E.explored.add(index);
    if (E.tiles[y][x]) E.discovered.add(index);
  }
  return "";
}
const Ig = 180,
  bB = 0.36;
function ow(E) {
  const A = LA(E ^ 2842);
  return {
    column: iA + 17,
    row: t,
    id: A(4294967296),
    height: 133 + A(20),
    width: 130 + A(19),
    flip: !!A(2),
    starter: !0,
  };
}
function iI(E, A) {
  return [-1, 0, 1].every((V) => A[E.row][E.column + V] === mA);
}
function ko(E) {
  return E.starter ? 4 : 4 + Math.floor((E.height - 133) / 24);
}
function Dw(E) {
  const A = LA(E),
    V = [
      ...Object.values(AA).map((g) => [g.x / Y, 3.3]),
      [iA + 33, 2.1],
      [iA + 56, 1.8],
      [IC / Y, 1.7],
      [_E / Y, 1.7],
    ],
    q = [];
  for (const [g, M] of [
    [iA + 1, iA + 95],
    [1, iA + 1],
    [iA + 95, CV - 1],
  ]) {
    const B = [];
    for (let Q = g; Q < M; Q++)
      (Q >= KA - 1 && Q <= DA + 3) ||
        rA(Q - 1, E) !== rA(Q, E) ||
        rA(Q + 1, E) !== rA(Q, E) ||
        V.some(([C, I]) => Math.abs(Q + 0.5 - C) < I) ||
        B.push(Q);
    for (; B.length; ) {
      const Q = B.splice(A(B.length), 1)[0];
      q.some((C) => Math.abs(C.column - Q) < 7) ||
        q.push({
          column: Q,
          row: rA(Q, E),
          id: A(4294967296),
          height: 133 + A(69),
          width: 129 + A(65),
          flip: !!A(2),
        });
    }
  }
  return q;
}
class RB {
  link = 0;
  assignedTrip = 0;
  outcome = "missing";
  recycled = !1;
  placed = !1;
  coffee = !1;
  metNia = !1;
  metMos = !1;
  heardFinn = !1;
  get humanity() {
    return this.recycled
      ? "Severed"
      : ["Intact", "Fading", "Detached"][this.link];
  }
  get title() {
    return ["Employee", "Certified operator", "Extraction platform"][this.link];
  }
  get photo() {
    return this.recycled
      ? "A clean rectangle in the dust. I keep moving the mug around it."
      : this.link === 2
        ? "Four unidentified individuals. Cellulose composite. Estimated yield 1 × biomass."
        : this.link === 1
          ? "I know the woman in the blue coat. Give me a moment."
          : "Mom made us take six of these. In the first five, Dad had his eyes shut. In this one he’s winking.";
  }
  get bea() {
    return this.coffee
      ? "He took his coffee black until I showed him where Mos hides the sugar."
      : this.outcome === "home"
        ? "Finn came by to ask how I grow tomatoes. Stayed two hours. I think he wanted the company."
        : this.outcome === "assigned"
          ? "They sent Finn’s boots back. He was still wearing them when I spoke to him yesterday."
          : this.link === 2
            ? "I asked how you were, Bosse. You gave me a percentage."
            : this.link === 1
              ? "You used to hum when you worked. I could tell how deep you were by the tune."
              : "Bosse, if Live-D asks, all we found down there was dirt.";
  }
  static restore(A) {
    if (
      ![0, 1, 2].includes(A.link) ||
      !Number.isSafeInteger(A.assignedTrip) ||
      A.assignedTrip < 0 ||
      A.assignedTrip > 0 != (A.outcome === "assigned") ||
      !["missing", "home", "assigned"].includes(A.outcome) ||
      [A.placed, A.recycled, A.coffee].some((q) => typeof q != "boolean") ||
      (A.coffee && A.outcome !== "home") ||
      (A.recycled && (!A.placed || A.link !== 2))
    )
      throw Error("Invalid personnel file");
    const V = new RB();
    for (const q of ["metNia", "metMos", "heardFinn"]) {
      if (typeof A[q] != "boolean") throw Error("Invalid personnel file");
      V[q] = A[q];
    }
    return (
      (V.link = A.link),
      (V.assignedTrip = A.assignedTrip),
      (V.outcome = A.outcome),
      (V.placed = A.placed),
      (V.recycled = A.recycled),
      (V.coffee = A.coffee),
      V
    );
  }
}
const nV = {
    tip: [
      {
        name: "Wolfram tip",
        flavor:
          "Nia stamped her initials on the tip. It cost her a perfectly good stamp.",
        effect:
          "Cuts violet cores. Penetration 30. Motor speed stays the same.",
        parts: [
          [Gg, 2],
          [VA, 1],
          [CONTACTS, 1],
        ],
      },
    ],
    steel: [
      {
        name: "Steel drill bit",
        flavor: "Approved for the material it was made from.",
        effect: "Cuts dense iron. Motor speed stays the same.",
        parts: [
          [IRON_INGOT, 2],
          [COAL, 1],
          [VA, 1],
        ],
      },
    ],
    copper: [
      {
        name: "Copper drill",
        price: 5,
        flavor: "Stamped “SURFACE USE ONLY” on the underside.",
        effect: "Cuts through grey rock at 300–320 m.",
        parts: [[PA, 3]],
      },
    ],
    drill: [
      {
        name: "Drill motor I",
        price: 45,
        flavor: "The extra screws are for the bits that shake loose.",
        effect: "Increases the drill’s strike rate.",
        parts: [[VA, 2]],
      },
      {
        name: "Drill motor II",
        wreck: "glass",
        flavor: "The warning label vibrated off during testing.",
        effect: "Increases the drill’s strike rate again.",
        parts: [
          [Gg, 1],
          [pE, 1],
        ],
      },
    ],
    pack: [
      {
        name: "Cargo harness I",
        price: 65,
        flavor: "The straps still say “travel light.”",
        effect: "Adds 2 backpack rows.",
        parts: [[VA, 4]],
      },
      {
        name: "Cargo harness II",
        wreck: "ridge",
        flavor: "The waist strap now goes round the outside of the cabin.",
        effect: "Adds 2 more backpack rows.",
        parts: [
          [VA, 6],
          [PA, 2],
        ],
      },
    ],
    scanner: [
      {
        name: "Geological scanner",
        price: 75,
        flavor: "It knows exactly where you left your keys. On Earth.",
        effect: "Reveals buried deposits farther away.",
        parts: [
          [VA, 2],
          [PA, 1],
        ],
      },
    ],
    drive: [
      {
        name: "Hydraulic legs",
        price: 90,
        flavor: "The return trip is gravity’s department.",
        effect: "Hold Jump to reach full height.",
        parts: [
          [VA, 3],
          [PA, 1],
        ],
      },
    ],
    heat: [{ ...Ng.heat, price: 50 }],
    arc: [{ ...Ng.arc, price: 65 }],
  },
  og = Object.keys(nV),
  Cq = {
    ridge: {
      key: "pack",
      name: "Live-A · Freight crawler 17",
      note: "“Added a second frame. I can carry the whole crew’s luggage now. Still waiting for the crew.”",
    },
    glass: {
      key: "drill",
      name: "Live-B · Boring rig 04",
      note: "“The motor held for eleven hours. We broke through at 03:16. Someone had already dug this side.”",
    },
  },
  UM = Object.keys(Cq);
function Lg(E, A, V) {
  const q = kg(!0, E, 0).rock - (V === "glass" ? 54 : 0);
  return A - t < q ? mA : OA;
}
function FC(E) {
  return bq + (E % 2 ? 7 : -7);
}
function lo(E, A) {
  let V = Math.imul(E + 31, 2654435761);
  function q(h) {
    return (
      (V = (Math.imul(V, 1664525) + 1013904223) >>> 0),
      Math.floor((V * h) / 4294967296)
    );
  }
  const g = t + _A.dive.rift,
    M = A === "glass",
    B = Array.from({ length: Go }, (h, w) =>
      Array.from({ length: cq }, (D, G) => {
        if (!G || G === cq - 1 || !w || w >= g - 1) return bV;
        const U = Lg(G, w, A);
        return U === OA && !q(26) ? IV : U;
      }),
    ),
    Q = new Cg(B);
  function C(h, w, D, G) {
    for (let U = -G; U <= G; U++)
      for (let a = -D; a <= D; a++) {
        const s = h + a,
          S = w + U;
        s < 1 ||
          s >= cq - 1 ||
          S < t + 4 ||
          S >= g - 2 ||
          ((a / D) ** 2 + (U / G) ** 2 < 0.88 + q(24) * 0.01 && (B[S][s] = 0));
      }
  }
  for (let h = 0; h < 57; h++) {
    let w = 5 + q(cq - 10),
      D = t + 7 + q(g - t - 10);
    const G = q(2) ? 1 : -1;
    for (let U = 0; U < 5; U++)
      C(w, D, 4 + q(5), U % 3 === 0 ? 3 + q(4) : 2),
        (w += G * (3 + q(5))),
        (D += q(7) - 3);
  }
  for (let h = 0; h < 78; h++)
    C(4 + q(cq - 8), t + 7 + q(g - t - 11), 2 + q(4), 2 + q(3));
  for (let h = 1; h < cq - 1; h++) {
    const w = Math.min(
      8,
      5 + Math.round(1.7 * Math.sin(h * 0.22) + Math.sin(h * 0.47)) + q(2),
    );
    for (let D = w; D < t; D++) B[D][h] = 0;
  }
  for (let h = 0; h < 1020; h++) {
    const w = t + q(g - t - 2),
      D = 1 + q(cq - 4),
      G = w - t,
      U =
        G < (M ? 6 : 18)
          ? [oA, oA, oA, VA][q(4)]
          : G < (M ? 12 : 30)
            ? CA
            : q(6) === 0
              ? HA
              : q(5) < (M ? 4 : 2)
                ? VV
                : CA,
      a = 1 + q(3);
    for (let s = 0; s < a; s++) {
      const S = B[w + q(2)];
      (S[D + s] === OA || S[D + s] === mA) && (S[D + s] = U);
    }
  }
  const I = E % 2 ? 1 : -1,
    o = FC(E),
    i = (h, w, D) => {
      C(h, w + 6, D + 3, 4);
      for (let G = -D - 1; G <= D + 1; G++) {
        const U = h + G,
          a = Math.abs(G) === D || (G === D - 1 && D > 4) ? 1 : 2;
        for (let s = -4; s <= 3; s++) {
          const S = -4 + Math.floor((G / D) ** 2 * 2) + (G === -2 ? 1 : 0),
            K = (Math.abs(G) > D && s >= -1) || s >= a || s < S;
          (B[w + s][U] = K ? Lg(U, w + s, A) : 0),
            !K && s >= 0 && (Q.cells[(w + s) * cq + U] = mB);
        }
      }
    };
  i(o, t + 8, 4), i(bq - I * 23, t + 16, 6), i(bq - I * 43, t + 35, 5);
  for (const h of [-1, 0, 1]) B[t][bq + h] = lq;
  return (
    (B[t + 1][bq + I * 3] = oA),
    (B[t + 2][bq + I * 3] = oA),
    (B[t + 2][o] = VA),
    (B[t + 6][o - I * 5] = VA),
    PI(B, !0, E ^ (M ? 531 : 0)),
    ho(B, E, A),
    Uo(B, E, A),
    { tiles: B, water: Q }
  );
}
function iw(E, A = "ridge") {
  return lo(E, A).tiles;
}
