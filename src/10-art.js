const EV = "#201927",
  _g = "#42506a",
  Jg = "#9cafbb";
function Ro(E, A) {
  const { box: V } = X(E);
  for (let q = 0; q < 4; q++)
    A[q] &&
      (E.save(),
      E.translate(8, 8),
      E.rotate((q * Math.PI) / 2),
      V(-4, -5, 12, 10, "#20192785"),
      V(-3, -4, 11, 8, "#2d6c80aa"),
      V(-3, -3, 11, 1, "#93e7e8"),
      V(-3, -2, 11, 4, "#16364885"),
      V(0, 2, 8, 1, "#498e99"),
      V(5, -6, 3, 12, EV),
      V(6, -5, 2, 10, "#b45936"),
      V(6, -4, 2, 3, "#ffb553"),
      V(6, -4, 2, 1, "#ffeda1"),
      E.restore());
  V(6, 5, 4, 1, "#8dcad3"), V(6, 6, 4, 4, "#163648");
}
function dQ(E, A, V, q, g = !0) {
  const { box: M, line: B } = X(E);
  switch (A) {
    case "pump":
    case "pipe":
    case "valve":
      plumbingArt(E, A);
      break;
    case "brace":
      M(4, 2, 8, 29, EV);
      M(6, 3, 4, 25, Jg);
      for (let y = 5; y < 15; y += 3) M(6, y, 4, 1, _g);
      M(1, 0, 14, 5, EV);
      M(2, 1, 12, 3, "#ae592b");
      M(2, 1, 12, 1, "#ffcb79");
      M(3, 14, 10, 5, EV);
      M(4, 15, 8, 3, "#c65c2c");
      M(4, 15, 8, 1, "#ffb446");
      M(5, 19, 6, 10, _g);
      M(6, 19, 1, 9, "#a9c5cc");
      M(1, 28, 14, 4, EV);
      M(2, 29, 12, 2, Jg);
      break;
    case "tube":
      Ro(E, [!0, !1, !0, !1]);
      break;
    case "shelf": {
      M(0, 0, 16, 16, EV);
      for (let Q = 0; Q < 4; Q++)
        M(Q * 4 + 1, 1, 3, 12, Q % 2 ? "#492a2b" : "#563133"),
          M(Q * 4 + 1, 1, 1, 12, "#603b32");
      for (const Q of [0, 14])
        M(Q, 0, 2, 15, "#803d2b"),
          M(Q, 1, 1, 12, "#c17b41"),
          M(Q, 2, 1, 1, "#402334");
      M(0, 0, 16, 1, "#d58a48"),
        M(1, 1, 14, 2, "#271b26aa"),
        M(0, 12, 16, 3, "#9b4e2c"),
        M(0, 12, 16, 1, "#ffcf75"),
        M(3 + q, 13, 5, 1, "#cb7640"),
        M(12, 13, 3, 1, "#f1ae55"),
        M(1, 13, 1, 1, EV),
        M(14, 13, 1, 1, EV);
      break;
    }
    case "terminal":
      M(0, 2, 16, 13, EV),
        M(2, 0, 12, 16, EV),
        M(1, 3, 14, 11, _g),
        M(2, 1, 12, 13, "#c16b2c"),
        M(2, 1, 12, 2, "#ffbc4c"),
        M(3, 1, 7, 1, "#fff3b7"),
        M(3, 3, 10, 8, EV),
        M(4, 4, 8, 6, "#204648"),
        M(5, 5, 6, 1, "#67ffca"),
        M(5, 7, 3, 1, "#36b69d"),
        Math.cos(V * 6) > 0 && M(9, 8, 2, 1, "#afffe9"),
        M(3, 11, 10, 1, "#ffe18a"),
        M(3, 12, 10, 3, EV),
        M(4, 12, 8, 1, Jg),
        M(2, 6, 1, 3, "#e88d42"),
        M(13, 5, 1, 4, "#853937");
      break;
    case "wall": {
      M(0, 0, 16, 16, "#412938");
      for (let Q = 0; Q < 4; Q++)
        for (let C = 0; C < 16; C++) {
          const I = (C + 4 * (Q % 2)) % 8;
          if (I === 7) continue;
          const o = (q + Q + Math.floor((C + 4 * (Q % 2)) / 8)) % 4;
          M(C, Q * 4, 1, 3, ["#824139", "#92493d", "#9e5341", "#88433c"][o]),
            M(C, Q * 4, 1, 1, I === 0 ? "#d3855c" : "#b76449"),
            (I + 2 * o) % 7 === 3 && M(C, Q * 4 + 2, 1, 1, "#693339");
        }
      break;
    }
    case "window":
      M(0, 0, 16, 16, EV),
        M(1, 1, 14, 14, "#916449"),
        M(1, 1, 14, 1, "#ffde9d"),
        M(2, 2, 12, 12, "#233c55");
      for (const Q of [3, 9])
        for (const C of [3, 9])
          M(Q, C, 4, 4, "#488595"),
            M(Q, C + 1, 4, 3, "#6bc6c9"),
            B(Q, C + 2, Q + 2, C, "#b3f3e7"),
            M(Q + 3, C + 3, 1, 1, "#93e4eb");
      M(7, 2, 1, 12, "#f1bd76"),
        M(2, 7, 12, 1, "#ffd289"),
        M(0, 14, 16, 1, "#d59a68");
      break;
    case "lantern":
      M(5, 0, 6, 5, EV),
        M(6, 1, 4, 3, Jg),
        M(7, 2, 2, 2, EV),
        M(2, 5, 12, 2, EV),
        M(3, 4, 10, 11, EV),
        M(4, 5, 8, 1, "#e88637"),
        M(5, 7, 6, 5, "#ff9e2b"),
        M(6, 7, 4, 4, "#ffe87b"),
        M(7, 7, 2, 4, "#fffedd");
      for (const Q of [4, 11]) M(Q, 7, 1, 5, _g);
      M(4, 13, 8, 1, "#de7631");
      break;
    case "walkway":
      M(0, 0, 16, 6, EV),
        M(0, 0, 15, 3, "#70819a"),
        M(0, 0, 15, 1, "#d2dee1"),
        M(1, 1, 3, 1, "#9bafc3"),
        M(1, 4, 14, 1, _g);
      for (const Q of [2, 10])
        M(Q, 3, 3, 2, "#e1a237"), M(Q + 1, 3, 3, 1, "#ffdd72");
      break;
    case "hearth":
      M(20, 0, 7, 12, EV),
        M(21, 0, 4, 12, _g),
        M(22, 0, 1, 11, Jg),
        M(19, 1, 9, 3, EV),
        M(20, 1, 7, 1, Jg),
        M(2, 7, 28, 24, EV);
      for (let Q = 0; Q < 4; Q++)
        for (let C = 0; C < 5; C++)
          M(3 + 7 * Q, 9 + 4 * C, 6, 3, (Q + C) % 3 ? "#a44731" : "#853530"),
            M(3 + 7 * Q, 9 + 4 * C, 6, 1, "#e28752");
      for (const Q of [6, 28])
        M(0, Q, 32, 4, EV),
          M(1, Q + 1, 30, 2, _g),
          M(1, Q + 1, 30, 1, Jg),
          M(24, Q + 1, 1, 2, EV);
      if (
        (M(6, 14, 20, 14, EV),
        M(8, 12, 16, 4, EV),
        M(8, 14, 16, 13, "#4e4551"),
        M(10, 15, 12, 10, "#311620"),
        M(12, 10, 8, 4, EV),
        M(13, 10, 6, 3, "#d49150"),
        g)
      ) {
        for (let Q = 0; Q < 12; Q++) {
          const C =
            Math.round(
              4 +
                Math.sin(Q * 1.1 + V * 10) * 1.5 +
                Math.cos(Q * 1.7 - V * 7) * 1.5,
            ) + (Q > 2 && Q < 9 ? 2 : 0);
          M(10 + Q, 25 - C, 1, C, "#db4023"),
            M(
              10 + Q,
              25 - Math.ceil(C * 0.72),
              1,
              Math.ceil(C * 0.72),
              "#ff9032",
            ),
            M(
              10 + Q,
              25 - Math.ceil(C * 0.36),
              1,
              Math.ceil(C * 0.36),
              "#ffeb89",
            );
        }
        M(11, 17, 1, 1, "#ffc25a");
      }
      M(9, 24, 14, 2, EV);
      for (let Q = 10; Q < 23; Q += 3) M(Q, 23, 1, 3, Jg);
      M(23, 18, 3, 2, "#e8ac56");
  }
}
function Fo(E, A) {
  E.save(),
    A === "brace" && (E.translate(4, 0), E.scale(0.5, 0.5)),
    A === "hearth" && E.scale(0.5, 0.5),
    A === "walkway" && (E.translate(0, 3), dQ(E, A, 0, 0), E.translate(0, 5)),
    dQ(E, A, 0, 0),
    E.restore();
}
function Jo(E, A, V, q, preview) {
  const { x: g, y: M, key: B } = V;
  E.save(),
    E.translate(g * Y, (B === "hearth" || B === "brace" ? M - 1 : M) * Y);
  const Q = B !== "hearth" || (!A.water?.at(g, M) && !A.water?.at(g + 1, M));
  if (plumbing(B)) {
    const ports = pipeSteps.map(
      ([x, y]) =>
        preview?.has((M + y) * A.cols + g + x) ||
        plumbing(A.construction.at(g + x, M + y)?.key),
    );
    if (B === "pipe" && ports.filter(Boolean).length === 1) ports[1] = true;
    plumbingArt(E, B, ports.some(Boolean) ? ports : undefined, V.closed);
  } else if (B === "tube") {
    const o = [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ].map(
      ([i, h]) =>
        preview?.has((M + h) * A.cols + g + i) ||
        (i === -1 && g === ME.x && M === ME.y && A.works.built) ||
        !!A.benchAt(g + i, M + h) ||
        !!A.construction.warehouse.freightAt(g + i, M + h),
    );
    o.some(Boolean) || (o[0] = o[2] = !0), Ro(E, o);
  } else dQ(E, B, q, (g + M * 5) % 4, Q);
  const { box: C, glow: I } = X(E);
  if (B === "terminal") {
    const o = A.construction.warehouse.waiting(V);
    o && Qq(o)
      ? (C(4, 12, 8, 3, "#ff8b38"),
        C(5, 12, 6, 1, "#fff6ad"),
        I(8, 13, 12, "#ffb33788"))
      : I(8, 7, 10, "#58ffbb55");
  }
  B === "wall" &&
    (A.construction.at(g, M - 1)?.key !== "wall" && C(0, 0, 16, 1, "#e09a67"),
    A.construction.at(g - 1, M) || C(0, 0, 1, 16, "#642f34"),
    A.construction.at(g + 1, M) || C(15, 0, 1, 16, EV)),
    B === "hearth" &&
      Q &&
      (I(16, 21, 36, "#ff6c2442"),
      I(16, 22, 12 + Math.sin(q * 7), "#ffae3044")),
    E.restore();
}
function Gw(E, A, V, q, g, M, B) {
  if (!A.construction.pieces.size) return;
  const { glow: Q } = X(E),
    C = [];
  for (const I of A.construction.pieces)
    I.x * Y < V - 80 ||
      I.x * Y > V + g + 64 ||
      I.y * Y < q - 80 ||
      I.y * Y > q + M + 80 ||
      (Jo(E, A, I, B), I.key === "lantern" && C.push(I));
  if (C.length) {
    E.save(), (E.globalCompositeOperation = "screen");
    for (const I of C)
      Q(I.x * Y + 8, I.y * Y + 9, Y * 4, "#ffba5259"),
        Q(I.x * Y + 8, I.y * Y + 9, 17, "#ffe38580");
    E.restore();
  }
}
function co(E, A, V, q, g = !1) {
  const { box: M, glow: B } = X(E),
    Q = "#0b1321",
    C = q ? "#74ffdb" : "#ff7961";
  E.save(),
    E.translate(A.x * Y, A.y * Y),
    g &&
      ((E.globalAlpha = 0.76),
      (E.strokeStyle = C),
      E.strokeRect(0.5, -31.5, 15, 31)),
    M(0, -4, 16, 4, Q),
    M(1, -3, 14, 2, "#678096"),
    M(3, -7, 10, 5, Q),
    M(4, -6, 8, 2, "#ef9534"),
    M(5, -23, 6, 17, Q),
    M(6, -15, 2, 8, "#7896ab"),
    M(8, -15, 2, 8, "#354558"),
    M(9, -29, 3, 7, Q),
    M(10, -29, 1, 7, "#96acb6"),
    M(1, -24, 14, 13, Q),
    M(2, -23, 12, 11, "#547087"),
    M(3, -22, 10, 9, "#163446"),
    M(2, -24, 12, 1, "#ffd382"),
    M(7, -21, 2, 7, C);
  for (let o = 1; o <= 3; o++) M(7 - o, -21 + o, 2 + o * 2, 1, C);
  M(8, -31, 5, 4, Q), M(9, -30, 3, 2, "#ffb341");
  const I = Math.sin(V * 5);
  if (
    (I > 0 && M(10, -30, 2, 1, "#fff5b2"),
    B(10, -29, 9 + I * 3, "#ffac4477"),
    B(8, -17, 13, C + "42"),
    !g)
  ) {
    const o = -38 + Math.round(I);
    for (let i = 0; i < 4; i++) M(6 - i, o - i - 1, 5 + 2 * i, 3, Q);
    for (let i = 0; i < 4; i++) M(8 - i, o - i, 1 + 2 * i, 1, C);
  }
  E.restore();
}
function to(E, A, V) {
  const { box: q } = X(E),
    g = [
      "    ######   ",
      "  ##WWWWWH#  ",
      " #WHhhhhhHH# ",
      " #Hhs##sshH# ",
      "#WHs#HHH#shH#",
      "#Hh#HWWhH#hH#",
      "#Wh#Hhs#h#hW#",
      "#Hh#Hh##s#hH#",
      " #Hh#hhh#sh# ",
      " #WHh###shHH#",
      "  #WHhhhhH## ",
      "   ##HHH##   ",
      "     ###     ",
    ],
    M = {
      "#": "#371f30",
      W: "#fffece",
      H: "#f6cd91",
      h: "#cf8a5d",
      s: "#944b40",
    };
  for (let B = 0; B < g.length; B++)
    for (let Q = 0; Q < g[B].length; Q++) {
      const C = M[g[B][Q]];
      C && q(A + 1 + Q, V + 1 + B, 1, 1, C);
    }
}
function Uw(E, A, V, q, g) {
  const { line: M } = X(E),
    B = g ? "#743127" : "#134164",
    Q = g ? "#da682c" : "#078ece",
    C = g ? "#ffbf6b" : "#67edff";
  for (let I = 0; I < 4; I++) {
    if (!(q & (1 << I))) continue;
    const o = I === 0 ? 0 : I === 1 ? 15 : 7,
      i = I === 2 ? 0 : I === 3 ? 15 : 7;
    M(
      A + 6,
      V + 5,
      A + o - (o === 15 ? 2 : 0),
      V + i - (i === 15 ? 2 : 0),
      B,
      3,
    ),
      M(
        A + 6,
        V + 6,
        A + o - (o === 15 ? 1 : 0),
        V + i - (i === 15 ? 1 : 0),
        Q,
        2,
      ),
      M(A + 7, V + 6, A + o, V + i, C);
  }
}
function po(E, A, V, q, g, M) {
  const { box: B, line: Q } = X(E);
  if (A === NV) {
    B(V, q, Y, Y, "#57cced36"), B(V + 1, q + 1, 14, 2, "#b1fdff48");
    for (const C of [0, 5])
      Q(V + 2 + C, q + 8 + C, V + 8 + C, q + 2 + C, "#defeffbd", 2),
        Q(V + 4 + C, q + 9 + C, V + 9 + C, q + 4 + C, "#a8eeff91");
    g & 1 || B(V, q, 2, Y, "#72d7df"),
      g & 2 || B(V + 14, q, 2, Y, "#378fae"),
      g & 4 || B(V, q, Y, 2, "#cfffff"),
      g & 8 || B(V, q + 14, Y, 2, "#56abc0"),
      B(V, q, 1, 1, "#ffffff");
    return;
  }
  if (A === Rq) {
    B(V, q, Y, Y, "#583638");
    for (let C = 0; C < 2; C++) {
      const I = q + C * 8;
      for (const o of C ? [-8, 8] : [0]) {
        const i = Math.max(0, o),
          h = Math.min(16, o + 15),
          w = h - i;
        B(V + i, I, w, 7, "#933923"),
          B(V + i, I, w, 5, (M + C + i / 8) % 2 ? "#c55732" : "#b9492e"),
          B(V + i, I, w, 1, "#f59657"),
          B(V + i + 1, I + 2, 2, 1, "#ef7646"),
          B(V + h - 4, I + 4, 3, 1, "#99351f");
      }
    }
    g & 1 || B(V, q, 1, Y, "#743333"), g & 2 || B(V + 15, q, 1, Y, "#583638");
    return;
  }
  B(V, q, 16, 16, "#283244"),
    B(V, q, 15, 14, "#566379"),
    B(V + 1, q + 1, 13, 11, "#8997a5"),
    B(V + 1, q, 13, 2, "#d0d5ce"),
    B(V, q + 2, 1, 10, "#a8b7c3"),
    B(V + 2, q + 2, 10, 1, "#acbac2"),
    B(V + 3 + M, q + 5, 3, 1, "#738294"),
    B(V + 10 - M, q + 8, 2, 1, "#bcc7cd"),
    B(V + 11, q + 10, 2, 1, "#6c7988"),
    B(V + 2, q + 13, 10, 1, "#424e62");
}
function To(E, A, V, q) {
  const { box: g } = X(E);
  g(A, V, 16, 16, "#27354c"),
    g(A + 1, V + 1, 14, 13, "#506480"),
    g(A + 1, V + 1, 13, 11, "#8297b0"),
    g(A + 1, V + 1, 13, 2, "#c7daea"),
    g(A + 1, V + 3, 2, 7, "#a4bdd2"),
    g(A + 3, V + 1, 5, 1, "#edf5ff"),
    g(A + 11, V + 10, 3, 3, "#506480"),
    g(A + 2, V + 12, 5, 1, "#6a7d95");
  for (let M = 0; M < 4; M++) {
    const B = A + 2 + M * 3,
      Q = V + 9 - M + (q % 3) - 1;
    g(B, Q, 3, 1, "#526780"), M !== 2 && g(B, Q + 1, 2, 1, "#a8c0d5");
  }
  g(A + 5 + q, V + 4, 2, 1, "#627b96"), g(A + 11 - q, V + 10, 1, 1, "#bdcfda");
}
function PQ(E, A, V, q, g, M) {
  const { box: B, line: Q, glow: C } = X(E),
    I = V * Y,
    o = q * Y,
    i = LA(Math.imul(V * 547 + q * 9223, 1909671853));
  if (A === NV || A === Rq || A === Fq) return po(E, A, I, o, g, i(4));
  if (A === HATCH) return B(I, o, 16, 16, EV);
  if (A === BELLSTONE) {
    B(I, o, 16, 16, "#152638");
    B(I + 1, o + 1, 14, 14, "#284356");
    const n = i(3);
    for (let k = 0; k < 3; k++) {
      const v = o + 3 + k * 4;
      Q(I + 1, v, I + 6 + n, v - 2, "#467889");
      Q(I + 6 + n, v - 2, I + 14, v, "#345f73");
    }
    if (i(5) === 0) {
      Q(I + 4, o + 8, I + 8, o + 3, "#a4e7d4");
      Q(I + 8, o + 3, I + 12, o + 8, "#60bdbb");
      Q(I + 4, o + 8, I + 8, o + 13, "#50a3a6");
      Q(I + 8, o + 13, I + 12, o + 8, "#31647b");
      B(I + 7, o + 7, 2, 3, "#ffc774");
    }
    return;
  }
  if (A === RUBBLE) {
    B(I, o, 16, 16, "#302539");
    for (const [x, y, w] of [
      [1, 2, 7],
      [9, 0, 6],
      [6, 7, 9],
      [0, 9, 5],
      [4, 13, 9],
    ]) {
      B(I + x, o + y, w, Math.min(5, 16 - y), "#766481");
      B(I + x + 1, o + y, w - 2, 1, "#c0a08d");
    }
    return;
  }
  if (A === zV) return To(E, I, o, i(5));
  if (A === CE) {
    let G = function (S, K, l, p) {
      Q(I + S, o + K, I + l, o + p, U, 5),
        Q(I + S, o + K, I + l, o + p, "#9b4e29", 3),
        Q(I + S, o + K, I + l, o + p, a);
    };
    const U = "#371a21",
      a = "#da8540",
      s = 4 + i(6);
    if (
      (g & 1 && G(0, 6, 6, s),
      g & 2 && G(6, s, 11, 6),
      g & 4 && G(6, 0, 6, s),
      g & 8 && G(6, s, 6, 11),
      g || G(2, 1, 7, 10),
      Q(I + 7, o + s + 2, I + 2, o + 13, U, 2),
      Q(I + 7, o + s + 2, I + 2, o + 13, "#c97537"),
      M)
    )
      for (let S = 0; S < 3; S++) {
        const K = 8 + i(25),
          l = I + 3 + S * 5;
        for (let p = 0; p < K; p++) {
          const R = Math.round(1.7 * Math.sin((p + S) * 0.39));
          B(
            l + R,
            o + 12 + p,
            p > K / 2 ? 1 : 2,
            2,
            S === 1 ? "#70442c" : "#613325",
          ),
            p % 7 === 4 && B(l + R - 1, o + 12 + p, 2, 2, "#848647");
        }
        S === 1 &&
          (B(l - 1, o + 12 + K, 3, 3, "#52958e"),
          B(l, o + 12 + K, 1, 2, "#afffe0"),
          C(l, o + 13 + K, 13, "#38d4b14a"));
      }
    return;
  }
  const [h, w, D] =
    A === ng
      ? ["#5d5363", "#332f48", "#958595"]
      : A === mq
        ? ["#a24a36", "#732f2c", "#d4794e"]
        : A === AV
          ? ["#675051", "#342838", "#b99878"]
          : A === JV
            ? ["#c98b51", "#9a593b", "#f2c176"]
            : ["#513834", "#2b1d27", "#947341"];
  B(I, o, Y, Y, h);
  for (let G = 0; G < 17; G++) {
    const U = i(15),
      a = i(15);
    B(I + U, o + a, Math.min(16 - U, 1 + i(6)), 1, i(3) ? w + "77" : D + "99");
  }
  if (A === AV)
    for (let G = 0; G < 7; G++) {
      const U = I + i(11),
        a = o + i(13);
      B(U, a + 1, 5, 2, w),
        B(U + 1, a, 3, 2, i(2) ? "#947769" : "#81767b"),
        B(U + 1, a, 2, 1, D);
    }
  else if (A === ng) {
    if (!(g & 4))
      for (let G = 0; G < 16; G += 2) B(I + G, o + 2, 2, 1 + i(3), "#75667a");
    if ((g & 8 || B(I, o + 11, 16, 3, "#49394c"), !i(3))) {
      const G = 4 + i(6);
      Q(I, o + G + 1, I + 8, o + G - 3, w),
        Q(I + 8, o + G - 3, I + 13, o + G + 1, w),
        Q(I + 8, o + G - 2, I + 11, o + G + 1, D),
        Q(I + 8, o + G - 3, I + 5, o + 1, w);
    }
  } else
    for (let G = 0; G < 16; G += 2) {
      const U = Math.round(1.6 * Math.sin((I + G) * 0.13 + q));
      B(I + G, o + 6 + U, 2, A === mq ? 2 : 1, w),
        B(I + G, o + 5 + U, 2, 1, D),
        A === WB && B(I + G, o + 11 + i(3), 2, 1, "#76813f");
    }
  g & 1 || B(I, o, 1, 16, w),
    g & 2 || B(I + 15, o, 1, 16, w),
    g & 4 || B(I, o, 16, 2, D),
    g & 8 || B(I, o + 14, 16, 2, w);
}
function hw(E, A, V, q, g, M, B) {
  if (B <= 0 || M >= g) return;
  const { box: Q, glow: C } = X(E);
  E.save(),
    E.beginPath(),
    E.rect(0, M, q, B - M),
    E.clip(),
    (E.globalAlpha = Math.max(
      0,
      Math.min(1, (g * 0.58 - M) / 76, (B - g * 0.58 + 72) / 80),
    ));
  const I = E.createLinearGradient(0, 0, 0, g);
  I.addColorStop(0, "#120f21b0"),
    I.addColorStop(0.36, "#1b202fa0"),
    I.addColorStop(0.64, "#204849ab"),
    I.addColorStop(1, "#191626c0"),
    (E.fillStyle = I),
    E.fillRect(0, 0, q, g);
  for (const o of [0, 1]) {
    const i = Math.floor(A * (o ? 0.66 : 0.32)),
      h = o ? 113 : 71;
    for (let w = Math.floor(i / h) - 1; w <= (i + q) / h + 1; w++) {
      const D = LA(Math.imul(83 + w + o * 61, 2457618731)),
        G = w * h - i + D(30),
        U = 4 + D(11),
        a = D(124) / 10,
        s = o ? "#21172597" : "#15172b75";
      o || C(G + 29, g * 0.57 + 10 * Math.sin(a), 47, "#3c9e8d36");
      for (let S = 0; S < g; S += 3) {
        const K = S + Math.floor(V * (o ? 0.64 : 0.3)),
          l =
            G +
            Math.round(9 * Math.sin(a + K * 0.035) + 5 * Math.sin(K * 0.061)),
          p = U + Math.round(3 * Math.sin(K * 0.06 + a));
        Q(l, S, p, 3, s),
          D(4) === 1 && Q(l + p - 3, S, 3, 2, "#587a7a28"),
          D(11) === 0 && Q(l - D(6), S, p + 9, 3, s);
      }
    }
  }
  E.restore();
}
function jo(E, A, V = 0, q = 0) {
  const { box: g } = X(E);
  if (A === NV || A === Rq || A === Fq) return po(E, A, V, q, 0, 1);
  if (A === zV) return To(E, V, q, 1);
  const [M, B, Q, C] =
    A === mq
      ? ["#6c2c31", "#bb5035", "#e98151", "#ffb67d"]
      : A === AV
        ? ["#403641", "#726272", "#b19c90", "#f0d0ab"]
        : ["#a65c31", "#da9042", "#f8c46b", "#fff1ad"];
  if (
    (g(V, q + 1, 16, 14, "#111826"),
    g(V + 1, q, 14, 16, "#111826"),
    g(V + 1, q + 1, 14, 14, M),
    g(V + 1, q + 1, 13, 12, B),
    g(V + 1, q + 1, 13, 2, Q),
    g(V + 2, q + 1, 7, 1, C),
    A === AV)
  )
    for (const [I, o, i] of [
      [2, 3, 5],
      [9, 2, 4],
      [6, 7, 4],
      [1, 9, 4],
      [10, 10, 5],
    ])
      g(V + I, q + o, i, 4, M),
        g(V + I, q + o, i - 1, 3, Q),
        g(V + I + 1, q + o, i - 2, 1, C);
  else if (A === mq)
    for (const [I, o, i] of [
      [1, 5, 9],
      [7, 9, 8],
      [2, 12, 4],
    ])
      g(V + I, q + o, i, 1, M), g(V + I, q + o - 1, i - 2, 1, Q);
  else
    for (let I = 0; I < 18; I++)
      g(
        V + 1 + ((I * 7) % 13),
        q + 3 + ((I * 3) % 10),
        1 + (I % 2),
        1,
        [M, Q, C][I % 3],
      );
}
function JC(E, A, V, q) {
  const { box: g, line: M } = X(E),
    B = "#100e23";
  if (A === Lq)
    for (const [Q, C] of [
      [8, 1],
      [1, 6],
    ]) {
      for (const [I, o] of [
        B,
        "#118160",
        "#45f1a4",
        "#12675a",
        "#86ffac",
      ].entries()) {
        const i = 8 - I * 2,
          h = V + Q + I,
          w = q + C + I;
        I === 4
          ? g(h - 1, w - 1, 2, 2, o)
          : (g(h, w + 1, i, i - 2, o), g(h + 1, w, i - 2, i, o));
      }
      g(V + Q + 1, q + C + 1, 3, 1, "#daffe9");
    }
  else if (A === yq)
    for (const [Q, C] of [
      [1, 8],
      [6, 5],
      [9, 9],
    ]) {
      const I = V + Q,
        o = q + C;
      M(I, o + 4, I + 3, o - 3, B, 4),
        M(I, o + 3, I + 3, o - 3, "#587590", 3),
        M(I, o + 3, I + 3, o - 3, "#9cc1e2", 2),
        g(I + 3, o - 3, 2, 2, "#efffff"),
        g(I + 1, o + 2, 1, 2, "#394159");
    }
  else if (A === rq)
    for (const [Q, C] of [
      [2, 8],
      [6, 5],
      [10, 9],
      [1, 3],
    ]) {
      const I = V + Q,
        o = q + C;
      g(I - 1, o - 1, 6, 6, B),
        g(I, o, 4, 4, "#c8791b"),
        g(I, o, 4, 3, "#ffe731"),
        g(I, o, 2, 2, "#ffffb3");
    }
  else
    for (const [Q, C, I] of [
      [3, 13, 7],
      [10, 12, 10],
      [6, 14, 9],
    ]) {
      const o = V + Q,
        i = q + C;
      g(o - 1, i - I, 6, I + 1, B),
        g(o + 1, i - I - 2, 2, 2, B),
        g(o, i - I + 1, 4, I - 1, "#7f37c0"),
        g(o, i - I, 2, I - 2, "#d07aff"),
        g(o + 1, i - I - 1, 2, 3, "#f8cbff"),
        g(o, i - I + 2, 1, 2, "#fffaff");
    }
}
function sw(E, fault = false) {
  const A = oq(512, 512),
    { box: V, line: q, glow: g } = X(A),
    M = LA(E ? 815 : 445),
    B = E
      ? ["#442331", "#522935", "#613039", "#703436", "#8d4036"]
      : fault
        ? ["#362536", "#452e40", "#57384a", "#664657", "#78524d"]
        : ["#20204c", "#232955", "#263461", "#304171", "#375182"];
  V(0, 0, 512, 512, B[1]);
  for (let Q = 0; Q < 3700; Q++) {
    const C = M(540) - 24,
      I = M(540) - 24,
      o = 5 + M(26),
      i = 3 + M(8),
      h = B[M(5)];
    for (let w = 0; w < i; w++)
      V(C + Math.floor(w * (E ? -0.55 : 1.3)), I + w, o, 1, h);
    V(C, I, o, 1, E ? "#ff785225" : "#7aaff628"),
      V(C + M(o), I + i - 1, M(9) + 1, 1, "#14102254");
  }
  for (let Q = 0; Q < 120; Q++) {
    let C = M(512),
      I = M(512);
    const o = !M(4);
    for (let i = 0; i < 3 + M(4); i++) {
      const h = C + M(13) - 5,
        w = I + 1 + M(7);
      q(C, I, h, w, E ? "#331627" : "#191a3a", 2),
        o &&
          (g(h, w, 9, E ? "#ff531a6c" : "#288fff50"),
          q(C, I, h, w, E ? "#ea562c" : "#3988ad"),
          V(h, w, 2, 1, E ? "#ffac49" : "#7ae6da")),
        (C = h),
        (I = w);
    }
  }
  return A.canvas;
}
const MQ = new Map();
function aw(E, A, V, q, g, M) {
  const { box: B, glow: Q, line: C } = X(E),
    I = A === 3 || A === 6 || g === PV;
  MQ.has(A) || MQ.set(A, A === 7 ? frostGneiss() : sw(A === 3 || A === 6, A === 5)),
    E.drawImage(MQ.get(A), V % 512, q % 512, Y, Y, V, q, Y, Y);
  const o = I ? "#fb8350" : "#6dc8d9",
    i = I ? "#ffce83" : "#baffef",
    h = I ? "#351629" : "#171736",
    w = (((V * 13 + q * 71 + (V * q) / 16) / 16) >>> 0) % 17;
  if (g === IV)
    for (let D = 0; D < 3; D++) {
      const G = V + [1, 7, 3][D],
        U = q + [4, 2, 9][D];
      B(G, U, 7, 5, h),
        B(G + 1, U - 1, 5, 5, "#51516a"),
        B(G + 1, U, 4, 2, "#77798d"),
        B(G + 2, U - 1, 2 + (w % 3), 1, "#a4a8ba");
    }
  if (M & 1) {
    B(V, q, 16, 4, h), B(V, q, 16, 2, o), B(V + (w % 9), q, 6, 1, i);
    for (let D = 0; D < 4; D++)
      B(V + ((w + D * 5) % 14), q + 1, 2, 1 + ((w + D) % 3), o);
    if (!I && w % 3 === 0) {
      for (let D = 0; D < 3; D++) {
        const G = V + D * 4 + 1,
          U = 2 + ((w + D * 3) % 8);
        C(G, q - 1, G + 2, q - U, "#3b83ad", 3),
          C(G, q - 1, G + 2, q - U, o),
          B(G + 2, q - U, 2, 2, i);
      }
      Q(V + 6, q - 2, 12, "#42eee854");
    }
  }
  if (
    (M & 2 && B(V, q, 1, 16, o),
    M & 4 && B(V + 15, q, 1, 16, o),
    g === PV || g === Bq)
  ) {
    const D = g === PV;
    E.save(),
      E.translate(V + 8, q + 8),
      D || E.rotate(Math.PI * 0.5),
      B(-8, -8, 16, 14, h);
    for (let G = -7; G <= 5; G += 4) {
      const U = 4 + Math.abs(G);
      B(G, -8, 3, U, D ? "#ce3921" : "#9841e3"),
        B(G, -8, 2, U - 2, D ? "#ff9b23" : "#e784ff");
    }
    B(-6, -8, 12, 2, D ? "#fff67d" : "#fff3ff"),
      C(-4, 2, 0, -2, o, 2),
      C(0, -2, 4, 2, o, 2),
      E.restore();
  } else Pg(g) && (Q(V + 7, q + 7, 15, UV.get(g).color + "68"), JC(E, g, V, q));
}
function Kw(E, A, V, q, g, M) {
  const { box: B, glow: Q } = X(E),
    C = A.inMine ? _A.dive : _A.surface;
  if (!(q + M < (C.rift + t) * Y))
    for (const [low, high, I] of A.inMine
      ? [
          ["rift", "deep", true],
          ["deep", "bottom", false],
        ]
      : [
          ["rift", "deep", true],
          ["deep", "fault", false],
          ["fault", "lower", false],
          ["lower", "cold", true],
          ["cold", "bottom", false],
        ]) {
      const fault = low === "fault";
      const o = Math.max(0, (t + C[low]) * Y - q);
      if (Math.min(M, (t + C[high] + nM) * Y - q) <= o) continue;
      E.save(), E.beginPath();
      for (let G = Math.floor(V / Y); G * Y < V + g; G++) {
        const U = kg(A.inMine, G, A.groveSeed),
          a = U[low];
        E.rect(G * Y - V, (t + a) * Y - q, Y, (U[high] - a) * Y);
      }
      E.clip();
      if (low === "cold") {
        drawColdVault(E, V, q, g, M, A.clock);
        E.restore();
        continue;
      }
      const h = E.createLinearGradient(0, 0, 0, M);
      h.addColorStop(0, fault ? "#181729" : I ? "#210e25" : "#0d0e35"),
        h.addColorStop(0.58, fault ? "#54404d" : I ? "#ad3924" : "#125276"),
        h.addColorStop(1, fault ? "#995038" : I ? "#ff9c36" : "#373473"),
        (E.fillStyle = h),
        E.fillRect(0, 0, g, M);
      const w = Math.floor(V * 0.18);
      for (let G = Math.floor(w / 9) - 2; G < (g + w) / 9 + 1; G++) {
        const U = LA(Math.imul(G, 2654435761) + (I ? 52 : 294)),
          a = G * 9 - w,
          s = Math.floor(Math.sin(G * 0.45 + V * 0.01) * 14);
        if (!I && !fault)
          for (let p = 0; p < 8; p++) {
            const R =
              s +
              Math.round(7 * Math.sin((a + p) * 0.043 + A.clock * 0.8)) +
              M * 0.47;
            B(a + p, R - 55, 1, 55, "#18e6b632"),
              B(a + p, R - 20, 1, 20, "#55ffd834"),
              B(a + p, R - 3, 1, 4, "#9afcda40");
          }
        const S = U(Math.ceil(M * 0.55)),
          K = 5 + U(13);
        for (let p = 0; p < K; p++)
          B(
            a + p,
            0,
            1,
            Math.floor(S * (1 - p / K)),
            I ? "#3a1526ab" : "#12113580",
          );
        const l = M * 0.76 + s - U(Math.ceil(M / 4));
        for (let p = 0; p < K; p++) {
          const R = Math.round(Math.abs(p - K / 2) * (I ? 2 : 6));
          B(a + p, l + R, 1, M, I ? "#36162990" : "#101134a0");
        }
        if (I && !U(7)) {
          const p = U(35);
          B(a, p, 3, M, "#fa572bb0"), B(a, p, 1, M, "#ffb544cc");
          for (let R = 0; R < 6; R++)
            B(a + 1, (A.clock * 52 + R * 21) % M, 1, 6, "#ffe78c");
          Q(a, M * 0.54, 44, "#ff4a1a66");
        }
      }
      const D = LA(I ? 684 : 135);
      for (let G = 0; G < g / 3; G++) {
        const U = (D(g) + Math.sin(A.clock + G) * 3 - V * 0.43 + g * 100) % g,
          a = (D(M) + M * 1e4 - q * 0.33 - (A.clock % 1e4) * (3 + (G % 9))) % M;
        B(U, a, 1, G % 6 ? 1 : 2, I ? "#ffad43" : "#85ffff"),
          G % 7 === 0 && Q(U, a, 6, I ? "#ff6523ab" : "#32ffcfc0");
      }
      E.restore();
    }
}
function Sw(E, A, V, q, g, M) {
  const { box: B, glow: Q, line: C } = X(E),
    I = t + (A.inMine ? _A.dive : _A.surface).rift;
  for (
    let o = Math.max(I, Math.floor(q / Y));
    o <= Math.min(A.rows - 1, Math.ceil((q + M) / Y) + 4);
    o++
  )
    for (
      let i = Math.max(0, Math.floor(V / Y) - 6);
      i <= Math.min(A.cols - 1, Math.floor((V + g) / Y));
      i++
    ) {
      const h = A.tiles[o][i];
      if (h !== Bq && h !== PV) continue;
      const { heat: w, length: D, phase: G } = cQ(A.tiles, i, o, A.clock),
        U = D * Y,
        a = G >= OB;
      E.save(),
        E.translate((i + (w ? 0.5 : 1)) * Y, (o + (w ? 0 : 0.5)) * Y),
        w || E.rotate(Math.PI / 2);
      const s = w ? "#ff6926" : "#b658ff",
        S = w ? "#ffed76" : "#fdc9ff";
      if ((Q(0, 0, a ? 32 : 17, s + "c4"), U && G >= fI)) {
        for (let K = -8; K <= 8; K += 16)
          for (let l = 0; l < U; l += 6) B(K, -l - 3, 1, 3, S);
        if (a) {
          B(-7, -U, 14, U, s + "90");
          const K = LA(Math.floor(A.clock * 18) + i);
          let l = 0;
          for (let p = 0; p < U; p += 4) {
            const R = K(9) - 5;
            w
              ? (B(R - 3, -p - 4, 9, 5, "#ff9b20"),
                B(R, -p - 4, 4, 5, "#fff984"))
              : (C(l, -p, R, -p - 4, "#d778ff", 4),
                C(l + 1, -p, R + 1, -p - 4, "#ffffff", 2),
                (l = R)),
              p % 12 === 0 && Q(0, -p, 24, s + "78");
          }
        } else {
          B(-7, -U, 14, U, s + "54");
          for (let K = 0; K < U; K += 16) {
            const l = -K - (Math.floor(G * 60) % 12);
            C(-3, l, 0, l - 3, S), C(0, l - 3, 3, l, S);
          }
        }
      }
      for (let K = 0; K < 6 && U; K++) {
        const l = (G * 5 + K * 0.27) % 1;
        B(5 * Math.sin(K + G * 18), -l * (a ? U : 14), 1, 2, S);
      }
      E.restore();
    }
}
function kw() {
  const E = vE * Y,
    A = (lM - t) * Y + 40,
    V = oq(E, A),
    { box: q, line: g, glow: M } = X(V),
    B = LA(845),
    Q = V.createLinearGradient(0, 0, 0, A);
  ["#514048", "#204956", "#193651", "#17203d", "#111328"].forEach((o, i) =>
    Q.addColorStop(i / 4, o),
  ),
    (V.fillStyle = Q),
    V.fillRect(0, 0, E, A);
  function C(o, i, h, w, D, G) {
    let U = 0;
    for (let a = 0; a < Math.abs(w); a++) {
      B(6) || (U += B(3) - 1);
      const s = Math.floor(h * (1 - a / Math.abs(w)) ** 1.5),
        S = i + a * Math.sign(w);
      q(o - s + U, S, s * 2 + 1, 1, D), s > 1 && q(o + U, S, s, 1, G);
    }
  }
  for (const [o, i] of [
    [288, 84],
    [665, 172],
    [998, 239],
    [423, 307],
    [850, 448],
  ]) {
    M(o, i, 135, "#45d3bd8f");
    for (let D = 0; D < 40; D++) {
      const G = o - 150 + B(300),
        U = i + 26 + B(42);
      C(G, U, 4 + B(14), -14 - B(47), "#153447", "#245063"),
        q(G - 7, U, 15, 37, "#14283b");
    }
    const h = LA(o),
      w = o + 35;
    for (let D = 0; D < 20; D++) {
      const G = w + h(18),
        U = 36 + h(5);
      q(G, i - 70, 1, 70 + U, "#58bac434"),
        q(G, i - 65 + h(75), 1, 15 + h(24), "#98dcd932"),
        q(G - 3, i + U, 6, 1, "#a6e7dc6d");
    }
    M(w + 7, i + 37, 26, "#78efda56"),
      C(w - 5, i + 46, 17, -67, "#173546", "#215063"),
      C(w + 28, i + 43, 14, -53, "#193648", "#245462");
    for (let D = 0; D < 90; D++)
      q(o - 85 + B(170), i + 34 + B(12), B(15) + 1, 1, "#5abac03e");
  }
  function I(o, i, h, w, D) {
    const G = D ? "#251f2c" : "#101629",
      U = D ? "#422c36" : "#232338",
      a = D ? "#69403c" : "#39405a";
    for (let s = 0; s < w; s++) {
      const S = Math.round(3 * Math.sin(s / 6) + s * 0.18) + B(2);
      q(o + S, i + s, h, 1, G),
        s < w * 0.8 && q(o + S + 1, i + s, h - 3, 1, s < 2 ? a : U);
    }
    for (let s = 0; s < 10; s++)
      q(o + B(h), i + 2 + B(w - 2), 2 + B(8), 1, B(2) ? G : U);
    if (!B(3)) {
      for (let s = 0; s < h; s += 2)
        q(o + s, i - 1 - B(2), 2, 3 + B(4), "#305553"),
          B(2) || q(o + s, i - 1 - B(2), 2, 1, "#659166");
      for (let s = 0; s < 3; s++) {
        const S = o + 4 + B(h - 7),
          K = i - 4 - B(5);
        q(S, K, 1, i - K, "#6ab6a7"),
          q(S - 2, K, 5, 1, "#41b4aa"),
          q(S - 1, K - 1, 3, 1, "#abffe1"),
          M(S, K, 10, "#4dffcf5a");
      }
    }
  }
  for (let o = 0; o < 105; o++) {
    const i = B(E),
      h = 125 + B(A);
    for (let w = 0; w < 3; w++)
      I(i + B(12), h + w * 10, 20 + B(38), 11 + B(12), !1);
    C(i + 12, h + 27, 10, 12 + B(31), "#171b2d", "#1b2338");
  }
  for (let o = 0; o < E; o += 6) {
    const i = Math.round(
      24 + Math.sin(o * 0.035) * 12 + Math.sin(o * 0.087) * 6 + B(6),
    );
    q(o, 0, 8, i, "#332331"),
      B(3) || C(o, i - 3, 6, B(20) + 8, "#2d2533", "#3d3039"),
      B(4) || I(o - 6, i - 12, B(25) + 12, 12, !0);
  }
  for (let o = 0; o < E; o += 25 + B(30)) {
    const i = 14 + B(45);
    let h = o;
    for (let w = 0; w < i; w += 3) {
      const D = h + B(7) - 3;
      g(h, w, D, w + 3, "#211926", w < i * 0.4 ? 4 : 2),
        g(h, w, D, w + 3, "#87513a"),
        B(3) || g(D, w + 2, D + B(17) - 8, w + B(7) + 4, "#653c37"),
        w > i * 0.55 && !B(3) && q(D - 1, w, 3, 2, "#427458"),
        (h = D);
    }
  }
  for (let o = 0; o < 1300; o++) q(B(E), B(A), B(2) + 1, 1, "#95cabb23");
  return V.canvas;
}
const EE = kw();
function Zo(E) {
  const A = vE * Y,
    V = (lM - t) * Y,
    q = oq(A, V),
    { box: g, line: M } = X(q),
    B = LA(E ? 347 : 273),
    Q = E
      ? [
          "#512e25",
          "#502923",
          "#452423",
          "#3e2124",
          "#311b20",
          "#2f1e25",
          "#241b23",
        ]
      : [
          "#91532c",
          "#a4592e",
          "#914829",
          "#824027",
          "#70342a",
          "#60302a",
          "#552d2c",
        ];
  g(0, 0, A, V, Q[0]);
  for (const [I, o] of [15, 34, 63, 92, 141, 190].entries()) {
    let i = 0;
    for (let h = 0; h < A; h += 2) {
      i = Math.max(-4, Math.min(4, i + B(3) - 1));
      const w =
        o + Math.sin(h * 0.063 + I) * 3 + Math.sin(h * 0.022 + I * 4) * 6 + i;
      g(h, w, 2, V, Q[I + 1]), B(4) || g(h, w - B(5), 2, 1, Q[I + 1]);
    }
  }
  for (let I = 0; I < 17500; I++) {
    const o = B(A),
      i = B(V),
      h = 1 + B(5);
    g(o, i, h, 1 + B(2), B(2) ? "#40152625" : "#ffab521e"),
      B(3) || g(o + 1, i + 1, h + 1, 1, "#481c202e"),
      B(2) || g(o - 1, i - 2, 1, 1, B(2) ? "#2a101c5c" : "#ffbd6650");
  }
  for (let I = 0; I < 1850; I++) {
    const o = B(A),
      i = B(V),
      h = 1 + B(4);
    g(o - 1, i + 1, h + 2, 1 + (h % 2), "#3817236b"),
      g(o, i, h, 2, "#672e26a6"),
      g(o, i, h, 1, "#ffa9554f"),
      B(6) ||
        (g(o, i - 1, h + 1, 3, "#49302a"),
        g(o, i - 1, h, 2, "#875849"),
        g(o + 1, i - 2, h, 1, "#bb8260"));
  }
  function C(I, o, i, h, w) {
    for (let D = 0; D < i; D++) {
      const G = B(5) - 2 + h,
        U = 2 + B(3);
      M(I, o, I + G, o + U, "#4e251fc9", w + 1),
        M(I, o, I + G, o + U, "#a06435", w),
        w > 1 && M(I, o, I + G, o + U, "#dfa455"),
        w > 1 && !B(4) && C(I, o, B(6) + 2, B(2) ? 2 : -2, w - 1),
        (I += G),
        (o += U),
        D > i * 0.65 && (w = 1);
    }
  }
  for (let I = 0; I < A; I += 8 + B(25)) C(I, 0, 3 + B(7), B(3) - 1, 1);
  for (const I of [25, 61, 99, 277, 349, 413, 668, 890, 984])
    for (const o of [-1, 1]) C(I, 0, 10 + B(8), o, 2 + B(2));
  if (E) {
    g(0, 0, A, V, "#250e1857");
    const I = q.createLinearGradient(0, 0, 0, 165);
    I.addColorStop(0, "#2c121c80"),
      I.addColorStop(0.24, "#42171b00"),
      I.addColorStop(1, "#230f1b91"),
      (q.fillStyle = I),
      q.fillRect(0, 0, A, V),
      (q.globalCompositeOperation = "destination-out");
  }
  return q.canvas;
}
const UE = Zo(!1),
  cg = Zo(!0);
function lw() {
  const E = vE * Y,
    A = lM * Y,
    V = oq(E, A),
    { box: q, line: g } = X(V),
    M = LA(716),
    B = ["#3c3444", "#4d4050", "#393648", "#45394c", "#343247", "#483a48"];
  q(0, 0, E, A, B[0]);
  for (let Q = -36; Q < A + 24; Q += 5 + M(14)) {
    const C = B[M(B.length)];
    let I = 0;
    for (let o = 0; o < E; o += 2) {
      I = Math.max(-3, Math.min(3, I + M(3) - 1));
      const i =
        Q + Math.sin(o * 0.022 + Q * 0.019) * 12 + Math.sin(o * 0.072) * 4 + I;
      q(o, i, 2, 38, C),
        q(o, i, 2, 1 + M(3), "#120e254e"),
        M(4) || q(o, i - 1, 3, 1, "#dab8ba36");
    }
  }
  for (let Q = 0; Q < 580; Q++) {
    let C = M(E),
      I = M(A);
    const o = M(2) ? 1 : -1;
    for (let i = 0; i < 6; i++) {
      const h = o * (2 + M(8)),
        w = M(6) - 1;
      g(C, I, C + h, I + w, "#16152586", 1 + M(2)),
        M(3) || g(C, I - 1, C + h, I + w - 1, "#b9a7af55"),
        (C += h),
        (I += w);
    }
  }
  for (let Q = 0; Q < 16e3; Q++)
    q(M(E), M(A), 1 + M(4), 1 + M(2), M(2) ? "#1913254f" : "#eec7aa16");
  return V.canvas;
}
const XM = lw();
function mw(E, A, V) {
  const q = oq(Y, Y),
    { box: g, line: M } = X(q),
    B = LA(73 + A * 4223),
    Q = V & 1,
    C = V & 2,
    I = V & 4,
    o = E === bV,
    [i, h, w, D, G] = o
      ? ["#16192a", "#222538", "#31384c", "#506079", "#718aa0"]
      : E === IV
        ? ["#14202c", "#283649", "#465669", "#6b7b88", "#a3b6c0"]
        : ["#101022", "#1d1b32", "#302b46", "#453e5c", "#6a5a72"];
  if (E === iV) {
    g(0, 0, 16, 5, "#412830");
    for (let U = 0; U < 16; U += 8)
      g(U, 0, 7, 4, "#a55932"),
        g(U, 0, 7, 1, "#ffd57b"),
        g(U + 2, 1, 1, 1, "#563832");
    return (
      g(0, 4, Y, 1, "#75442f"),
      g(3, 5, 3, 1, "#482b27"),
      g(11, 5, 3, 1, "#482b27"),
      q.canvas
    );
  }
  if (((o || E === IV || E === lq) && g(0, 0, Y, Y, i), E === lq)) {
    g(0, 0, 16, 2, "#acafab"),
      g(0, 2, 16, 2, "#444a55"),
      g(1, 4, 15, 7, "#242c40");
    for (let U = 0; U < 2; U++) M(U * 8 + 4, 5, U * 8, 9, "#db8733", 3);
    return g(0, 12, 16, 2, "#45495b"), g(2, 13, 2, 1, "#a5a1a1"), q.canvas;
  }
  if (o || E === IV)
    for (let U = 0; U < 24; U++)
      g(B(Y), B(Y), 1 + B(5), 1 + B(3), B(2) ? h : w);
  if (E === IV) {
    for (let U = 0; U < 22; U++) g(1 + B(14), 1 + B(14), 1, 1, B(2) ? G : h);
    M(2, 9, 7, 5, D), M(7, 5, 10, 6, D), M(10, 6, 14, 2, D);
  }
  if (E === HA)
    for (const [U, a, s] of [
      [2, 6, 7],
      [9, 2, 5],
      [10, 10, 4],
    ])
      g(U - 1, a, s + 2, s + 1, i),
        g(U, a + 1, s, s - 2, "#ac5407"),
        g(U + 1, a, s - 2, s, "#db8506"),
        g(U + 1, a + 1, s - 2, s - 3, "#ffcb13"),
        g(U + 2, a, s - 3, 1, "#fff688"),
        g(U + 1, a + 1, 2, 2, "#fffbd6");
  if (E === CA || E === VV) {
    const U =
      E === CA
        ? ["#6f3028", "#be5324", "#f69937", "#ffe199"]
        : ["#103c5b", "#087d99", "#34d9ea", "#d6ffff"];
    for (const [a, s, S] of [
      [3, 4, 5],
      [9, 2, 4],
      [7, 10, 5],
      [12, 8, 3],
      [2, 11, 2],
    ]) {
      const K = a + B(3) - 1,
        l = s + B(3) - 1;
      g(K - 1, l, S + 1, S + 1, i),
        g(K, l, S, S, U[0]),
        g(K + 1, l, S - 1, S - 1, U[1]),
        M(K, l + S - 2, K + S - 2, l, U[2], 2),
        g(K + S - 2, l, 2, 1, U[3]);
    }
  }
  if (
    (C && (g(0, 0, 1, 16, G), g(1, 2, 1, 6, D)), I && g(15, 0, 1, 16, G), Q)
  ) {
    g(0, 0, 16, 2, o ? "#aabccc" : "#a48a84");
    for (let U = 0; U < 16; U += 2)
      g(U, 1, 2, B(3) + 1, D), B(2) && g(U, 0, 2, 1, o ? "#bbd2d9" : "#eec18f");
  }
  if (o) {
    const U = B(5);
    M(0, 10 + U, 6, 6 + U, "#657585"),
      M(6, 6 + U, 11, 7 + U, "#536576"),
      M(11, 7 + U, 15, 3 + U, "#718697"),
      M(6, 7 + U, 3, 12 + U, "#3f5161"),
      g(1, 11 + U, 2, 1, "#91a7ad"),
      Q && g(0, 0, Y, 1, "#a8b7b0");
  }
  return q.canvas;
}
const BQ = new Map();
const platformPreview = mw(iV, 0, 0);
function Rw(E, A, V, q, g, M) {
  const { box: B, glow: Q, line: C } = X(E),
    { tiles: I } = A;
  for (let o = q; o <= M; o++)
    for (let i = V; i <= g; i++) {
      if (!I[o]?.[i]) continue;
      const h = A.visibleTile(i, o),
        w = i * Y,
        D = o * Y,
        G = +!I[o - 1]?.[i] + 2 * +!I[o][i - 1] + 4 * +!I[o][i + 1],
        U = NB(A.inMine, o - t, i, A.groveSeed);
      if (h === FROST_CASING) {
        drawFrostCasing(E, w, D);
        continue;
      }
      if (h === ICE || h === FROST_CASE) {
        drawFrozenTile(E, A, i, o, h);
        continue;
      }
      if (U === 7 && !I[o + 1]?.[i] && h === OA)
        drawSplitIcicles(E, w, D + Y, i + o * 43);
      if (freightCase(h)) {
        drawFreightCase(E, w, D, h - FREIGHT_CASE);
        continue;
      }
      if (h === RETURN_CASE || h === RETURN_HATCH) {
        drawReturnTile(E, h, i, o);
        continue;
      }
      if (h === DENSE_WOLFRAM || h === VIOLET_CORE) {
        aw(E, U, w, D, OA, G);
        drawCore(E, h, w, D);
        continue;
      }
      if (h === SILVER) {
        if (U) aw(E, U, w, D, OA, G);
        else E.drawImage(UE, w % UE.width, D % UE.height, Y, Y, w, D, Y, Y);
        E.save();
        E.translate(w, D);
        silverArt(E, h);
        E.restore();
        continue;
      }
      if (h === IRON || h === DENSE_IRON) {
        E.drawImage(UE, w % UE.width, D % UE.height, Y, Y, w, D, Y, Y);
        E.save();
        E.translate(w, D);
        drawIron(E, h === DENSE_IRON);
        E.restore();
        continue;
      }
      if (h === COAL) {
        if (U) aw(E, U, w, D, OA, G);
        else E.drawImage(UE, w % UE.width, D % UE.height, Y, Y, w, D, Y, Y);
        E.save();
        E.translate(w, D);
        drawFuel(E, h);
        E.restore();
        continue;
      }
      if (
        U &&
        h !== HA &&
        h !== CA &&
        h !== HATCH &&
        h !== BELLSTONE &&
        h !== RUBBLE &&
        h !== CE &&
        h !== NV &&
        h !== Rq &&
        h !== Fq &&
        h !== zV &&
        h !== iV &&
        h !== mA &&
        h !== lq &&
        h !== bV
      ) {
        aw(E, U, w, D, h, G);
        continue;
      }
      if (Pg(h)) {
        const l = (
          A.inMine ? Lg(i, o, A.zone) === mA : o < t + jE(i, A.groveSeed)
        )
          ? UE
          : XM;
        E.drawImage(l, w % l.width, D % l.height, Y, Y, w, D, Y, Y),
          JC(E, h, w, D);
        continue;
      }
      const a = () =>
        +(A.visibleTile(i - 1, o) === h) +
        2 * +(A.visibleTile(i + 1, o) === h) +
        4 * +(A.visibleTile(i, o - 1) === h) +
        8 * +(A.visibleTile(i, o + 1) === h);
      if (h !== CE && yE.has(h)) {
        PQ(E, h, i, o, a(), !I[o + 1]?.[i]);
        continue;
      }
      if (
        h === CE ||
        h === iE ||
        h === mA ||
        h === RA ||
        h === oA ||
        h === VA
      ) {
        const K = A.inMine ? t : A.surfaceRow(i),
          l = D - K * Y,
          p =
            l < 0
              ? 96 + (D % 80)
              : l < UE.height
                ? l
                : 192 + ((l - 192) % (UE.height - 192));
        if ((E.drawImage(UE, w % UE.width, p, Y, Y, w, D, Y, Y), G & 1)) {
          B(w, D, Y, 2, "#e39750");
          for (let R = 0; R < Y; R += 2)
            B(w + R, D + 1, 2, 1 + ((i * 3 + o + R * 2) % 3), "#b56336");
        }
        if (
          (G & 2 && B(w, D + 1, 1, Y - 1, "#ffb7629e"),
          G & 4 && B(w + Y - 1, D + 1, 1, Y - 1, "#f1934e99"),
          I[o + 1]?.[i] || B(w, D + Y - 2, Y, 2, "#481d1e"),
          h === CE && PQ(E, h, i, o, a(), !I[o + 1]?.[i]),
          h === iE && to(E, w, D),
          h === RA)
        )
          for (const [R, j] of [
            [2, 6],
            [4, 12],
          ])
            C(w + R - 1, D + j, w + R + 7, D + j - 4, "#45231a", 5),
              C(w + R, D + j, w + R + 7, D + j - 4, "#b76730", 3),
              C(w + R, D + j, w + R + 7, D + j - 4, "#ffb054"),
              B(w + R, D + j, 3, 3, "#ffda8b"),
              B(w + R + 1, D + j + 1, 1, 1, "#9b4f26");
        if (h === oA) {
          Q(w + 8, D + 8, 15, "#8dda4145");
          for (const [R, j] of [
            [3, 5],
            [9, 3],
            [7, 10],
            [2, 11],
            [11, 8],
          ])
            B(w + R - 1, D + j, 6, 4, "#284734"),
              B(w + R, D + j, 4, 3, "#64ae38"),
              B(w + R + 1, D + j - 1, 3, 2, "#b8e63e"),
              B(w + R + 1, D + j, 1, 1, "#f6ffaf");
        }
        if (
          (h === VA &&
            (C(w + 3, D + 10, w + 11, D + 2, "#40262b", 4),
            C(w + 4, D + 10, w + 11, D + 3, "#e68449", 2),
            B(w + 1, D + 3, 7, 6, "#482b2c"),
            B(w + 2, D + 3, 5, 4, "#a37157"),
            B(w + 2, D + 3, 5, 1, "#ead2a0"),
            B(w + 3, D + 4, 2, 2, "#593e37"),
            C(w + 5, D + 9, w + 12, D + 11, "#443037", 4),
            C(w + 6, D + 9, w + 12, D + 11, "#a2a19a", 3),
            C(w + 6, D + 9, w + 12, D + 11, "#e3f4db"),
            B(w + 10, D + 11, 2, 2, "#884938")),
          A.inMine)
        ) {
          const R = LA((i * 871 + o * 313) * 389);
          if (G & 1)
            for (let j = 0; j < Y; j++) {
              const T = R(4) + 1;
              B(w + j, D - 1, 1, T + 3, "#395033"),
                B(w + j, D - 1, 1, T + 1, "#619039"),
                B(w + j, D - R(3), 1, 2, "#add54e"),
                R(12) ||
                  (C(w + j, D, w + j - 2, D - 5, "#468455"),
                  B(w + j - 3, D - 6, 3, 2, "#fcb256"),
                  B(w + j - 2, D - 6, 1, 1, "#fff797"));
            }
          if (!I[o + 1]?.[i]) {
            for (let x = 0; x < Y; x += 2)
              B(w + x, D + Y - 3, 2, 3 + R(4), "#40232a");
            const j = I[o + 2]?.[i] ? 10 : 22,
              T = 1 + R(3);
            for (let x = 0; x < T; x++) {
              const L = 3 + R(j),
                P = w + R(14);
              for (let H = 0; H < L; H++) {
                const W = P + Math.round(2 * Math.sin(H * 0.4 + x));
                B(W, D + Y + H, 1, 2, x ? "#7f482d" : "#4c7640"),
                  !x &&
                    H % 4 === 0 &&
                    B(W + (H % 8 ? -2 : 1), D + Y + H, 2, 2, "#7caa49");
              }
            }
          }
        }
        continue;
      }
      const s = (i * 17 + o * 31 + i * o * 3) % 19,
        S = h * 1e3 + s * 10 + G;
      if (
        (BQ.has(S) || BQ.set(S, mw(h, s, G)),
        !A.inMine &&
        (h === HA || h === CA || h === VV) &&
        o < t + jE(i, A.groveSeed)
          ? E.drawImage(
              UE,
              w % UE.width,
              Math.min((o - t) * Y, UE.height - Y),
              Y,
              Y,
              w,
              D,
              Y,
              Y,
            )
          : (h === OA || h === HA || h === CA || h === VV) &&
            E.drawImage(XM, w % XM.width, D % XM.height, Y, Y, w, D, Y, Y),
        (h === CA || h === VV) &&
          !A.inMine &&
          o < t + jE(i, A.groveSeed) &&
          Uw(E, w, D, a(), h === CA),
        E.drawImage(BQ.get(S), w, D),
        G & 1 && h === OA && o > 12)
      )
        for (let K = 0; K < 3; K++)
          B(w + ((s * K + 2) % 14), D - 1 - ((s + K) % 2), 2, 2, "#826b70");
      h === HA && Q(w + 8, D + 8, 17, "#ffce253d"),
        (h === VV || h === CA) &&
          Q(w + 8, D + 8, 15, h === CA ? "#ff8b212a" : "#12cfff33");
    }
}
const WA = "#301d31",
  GI = "#733333",
  vM = "#ffb37d",
  Fw = "#e77958",
  sM = "#ffc65b";
function xo(E) {
  const { box: A, line: V } = X(E);
  function q(g, M, B, Q, C) {
    for (let I = -Q; I <= Q; I++) {
      const o = Math.round(B * Math.sqrt(1 - (I * I) / (Q + 0.4) ** 2));
      A(g - o, M + I, 2 * o + 1, 1, C);
    }
  }
  return { box: A, line: V, oval: q };
}
function ro(E) {
  const { box: A, oval: V, line: q } = xo(E),
    g = "#ffbc88",
    M = "#ffdaaa",
    B = "#eb8464",
    Q = "#b34b44",
    C = "#602335",
    I = "#a43229",
    o = "#e95c2b",
    i = "#ffae43",
    h = "#176260";
  function w(D, ...G) {
    let U = 56,
      a = 0;
    for (let s = 1; s < G.length; s += 2)
      (U = Math.min(U, G[s])), (a = Math.max(a, G[s]));
    for (let s = U; s < a; s++) {
      const S = [];
      for (let K = 0; K < G.length; K += 2) {
        const l = (K + 2) % G.length,
          p = G[K + 1],
          R = G[l + 1];
        s >= Math.min(p, R) &&
          s < Math.max(p, R) &&
          S.push(Math.round(G[K] + ((G[l] - G[K]) * (s - p)) / (R - p)));
      }
      S.sort((K, l) => K - l);
      for (let K = 0; K < S.length; K += 2) A(S[K], s, S[K + 1] - S[K], 1, D);
    }
  }
  A(0, 0, 56, 56, "#419b91"),
    V(28, 27, 30, 29, "#a0e3c2"),
    V(34, 35, 28, 25, "#fff09c"),
    V(27, 30, 21, 24, WA);
  for (const [D, G, U] of [
    [15, 30, 10],
    [40, 31, 9],
    [12, 41, 9],
    [44, 41, 8],
    [9, 49, 6],
    [24, 40, 9],
  ])
    V(D, G, U, U + 4, WA),
      V(D, G, U - 1, U + 3, C),
      V(D - 2, G - 2, U - 3, U, I),
      V(D - 4, G - 4, U - 5, U - 4, o),
      q(D - U + 1, G - 4, D - U + 3, G - 7, i);
  w(WA, 0, 56, 4, 48, 18, 44, 22, 39, 34, 41, 36, 44, 50, 47, 56, 56),
    w(Q, 8, 53, 21, 44, 23, 35, 34, 39, 36, 45, 46, 49, 40, 56, 20, 56),
    w(g, 16, 50, 23, 44, 27, 46, 34, 43, 35, 46, 43, 49, 32, 56, 26, 56),
    w(M, 26, 48, 34, 46, 40, 49, 33, 54),
    w("#ffedc1", 1, 56, 6, 48, 17, 45, 28, 55, 34, 55, 42, 46, 49, 48, 55, 56),
    w(h, 8, 56, 14, 46, 18, 45, 23, 56),
    w(h, 38, 56, 42, 46, 47, 47, 48, 56),
    A(14, 52, 4, 3, i),
    A(42, 52, 3, 3, i),
    w(
      WA,
      15,
      15,
      39,
      12,
      45,
      21,
      44,
      33,
      40,
      39,
      34,
      44,
      29,
      44,
      18,
      38,
      15,
      31,
    ),
    w(
      B,
      16,
      16,
      39,
      13,
      44,
      21,
      43,
      33,
      39,
      39,
      34,
      43,
      30,
      43,
      19,
      37,
      16,
      30,
    ),
    w(
      g,
      19,
      24,
      35,
      14,
      42,
      17,
      43,
      25,
      42,
      34,
      37,
      40,
      32,
      42,
      26,
      39,
      21,
      34,
    ),
    w(M, 25, 24, 37, 17, 42, 20, 42, 29, 38, 30, 33, 36, 29, 33, 24, 31),
    V(17, 30, 3, 4, B),
    V(16, 30, 1, 2, Q),
    V(17, 35, 2, 3, WA),
    V(17, 35, 1, 2, "#ffcf53"),
    A(16, 34, 1, 2, "#ffffcd");
  for (const [D, G] of [
    [26, 4],
    [39, 3],
  ]) {
    const a = D > 30 ? 1 : -1;
    q(D - a * 3, 23, D + a, 21, C),
      q(D + a, 21, D + a * G, 22, C),
      q(D - a * 2, 23, D + a, 22, I),
      V(D, 32, 4, 2, "#fd9778"),
      A(D - G, 27, G * 2, 3, "#fff5d5"),
      A(D - 1, 26, 4, 4, WA),
      A(D, 29, 2, 2, "#16806a"),
      A(D + 1, 30, 1, 1, "#7ac795"),
      A(D - 1, 27, 2, 1, "#ffffff"),
      A(D - G, 25, G * 2, 2, WA),
      q(D + a * (G - 1), 26, D + a * (G + 1), 24, WA),
      A(D - a * (G - 1), 25, 1, 1, g),
      A(D + a * G, 27, 1, 1, Q);
    for (const s of [-2, 1, 3])
      A(D + s, 32 + (s === 1 ? 1 : 0), 1, 1, "#cb624b");
  }
  q(33, 28, 35, 32, B),
    A(33, 33, 2, 1, Q),
    A(32, 32, 2, 1, "#fff0c1"),
    q(28, 36, 31, 37, "#982135"),
    A(31, 36, 7, 2, "#a32a39"),
    A(31, 36, 6, 1, "#fff3da"),
    A(32, 38, 4, 1, "#ef5d54"),
    A(32, 39, 3, 1, M),
    A(24, 35, 1, 1, C),
    w(C, 9, 17, 39, 12, 32, 19, 24, 22, 18, 27, 15, 35, 10, 31),
    w(I, 10, 18, 35, 13, 28, 19, 20, 22, 13, 31),
    w(o, 12, 17, 28, 17, 19, 21, 14, 26),
    q(14, 30, 12, 37, I, 2),
    q(12, 37, 16, 41, I),
    q(21, 21, 18, 27, C),
    V(26, 12, 18, 13, WA),
    V(26, 12, 17, 12, "#d58236"),
    V(24, 11, 15, 10, sM),
    A(17, 4, 15, 2, "#fff19b"),
    q(11, 10, 41, 6, "#c13b31", 4),
    q(12, 10, 42, 6, "#fa5841"),
    w(WA, 0, 16, 15, 12, 42, 8, 55, 9, 56, 13, 48, 16, 19, 20, 0, 20),
    w("#bc5d35", 0, 16, 20, 12, 42, 9, 55, 10, 54, 13, 22, 18, 0, 19),
    w(sM, 0, 16, 25, 11, 44, 8, 54, 10, 46, 11, 0, 18),
    q(17, 13, 42, 9, "#fffead");
  for (let D = 0; D < 8; D++)
    V(
      11 + Math.round(4 * Math.sin(D * 0.785)),
      13 + Math.round(4 * Math.cos(D * 0.785)),
      2,
      2,
      "#fff8d5",
    );
  V(11, 13, 3, 3, "#d57827"), V(11, 12, 2, 2, "#ffce38");
}
function Jw(E, A, V) {
  const { box: q, line: g, oval: M } = xo(E);
  const look = boatMotion(A, 1.7, 2.45);
  const cover = boatMotion(A, 2.85, 3.75);
  E.save(),
    E.translate(Math.round(A.beaX), rA(Math.floor(A.beaX / Y)) * Y),
    (A.beaFlight || (A.wreck && A.stage === "offer" && A.x < A.beaX)) &&
      E.scale(-1, 1),
    q(-10, -1, 20, 2, "#301e31a0");
  for (const Q of [-5, 1]) {
    const C =
        A.walking || (A.beaFlight && A.beaTime < fA.hatch + 1.44)
          ? Math.sin(A.beaX * 0.2)
          : 0,
      I = Q + Math.round(C * (Q < 0 ? 3 : -3));
    E.save(),
      E.translate(0, Math.round(-Math.max(0, Q < 0 ? C : -C) * 3)),
      q(I, -10, 5, 10, WA),
      q(I + 1, -9, 3, 6, "#286763"),
      q(I, -5, 5, 1, "#8dc893"),
      q(I, -3, 6, 3, WA),
      q(I + 1, -3, 4, 2, "#9b4931"),
      q(I + 3, -2, 2, 1, "#f99e48"),
      E.restore();
  }
  E.translate(0, Math.sin(V * 2) > 0.62 ? -1 : 0),
    M(-3, -19, 7, 10, WA),
    M(-4, -18, 5, 9, GI);
  for (const [Q, C] of [
    [-6, -20],
    [-7, -16],
    [-8, -12],
    [5, -19],
  ])
    M(Q, C, 3, 4, "#792637"),
      M(Q - 1, C - 1, 2, 3, "#c14329"),
      q(Q - 2, C - 3, 1, 3, "#f88b32");
  M(0, -10, 6, 4, WA),
    M(0, -11, 5, 4, "#20665d"),
    q(-5, -17, 11, 8, WA),
    q(-4, -17, 9, 6, "#fff2c3"),
    M(1, -17, 3, 2, vM),
    q(-4, -16, 2, 6, "#277c6a"),
    q(4, -16, 1, 6, "#277c6a"),
    q(-4, -13, 9, 4, "#318570"),
    q(-2, -13, 4, 2, "#57b38c"),
    q(-4, -10, 9, 1, "#153e43");
  for (const Q of [-3, 4]) q(Q, -14, 1, 2, sM);
  E.save();
  E.translate(0, -Math.round(look * 2));
  M(1, -23, 6, 6, WA),
    M(1, -23, 5, 5, Fw),
    M(2, -23, 4, 5, vM),
    q(0, -24, 7, 4, "#ffd9a1");
  for (const Q of [1, 5])
    q(Q - 1, look > 0.5 ? -25 : -23, 3, 1, WA),
      V % 4 > 0.15 && q(Q, look > 0.5 ? -24 : -22, 2, look > 0.5 ? 2 : 1, "#18473d"),
      q(Q - 1, -21, 2, 1, "#fc9072");
  q(2, -20, 3, 1, "#bd3c41"),
    q(2, -20, 1, 1, "#fff4cd"),
    g(-4, -21, -1, -27, GI, 2),
    g(-6, -19, -3, -26, "#d94a26", 2),
    q(-3, -20, 1, 2, "#ffe878"),
    M(0, -28, 7, 5, WA),
    M(0, -28, 6, 4, sM),
    q(-3, -31, 6, 1, "#fffa8a"),
    g(-6, -28, 6, -30, "#d13b39", 2),
    g(-10, -25, 9, -28, WA, 3),
    g(-10, -25, 9, -28, sM, 2),
    g(-6, -25, 5, -27, "#fff5b0"),
    q(-5, -30, 3, 5, "#fffac1"),
    q(-6, -29, 5, 3, "#fffac1"),
    q(-5, -29, 2, 2, "#ed8032"),
    E.restore(),
    g(-8, -11, -5, -9, WA, 3),
    g(-7, -12, -4, -10, vM, 2),
    M(-6, -15, 3, 3, WA),
    M(-6, -15, 2, 2, "#fff4cb"),
    q(-8, -14, 4, 1, "#f8a456");
  const B = A.beaFlight
    ? Math.abs(A.beaTime - fA.sandwich) < 1
      ? -15
      : -10
    : A.stage === "catch"
      ? -14 - 8 * Math.cos(A.throwTime * 3)
      : A.nearBea
        ? Math.sin(V * 5) * 2 - 20
        : -10;
  if (cover) coverMouth(E, cover);
  else g(6, -13, 9, B, WA, 4),
    g(7, -13, 10, B, vM, 2),
    M(6, -15, 2, 2, "#fff4cb");
  E.save(),
    A.walking && E.translate(20, -7),
    q(-19, -8, 13, 8, WA);
  for (const Q of [-17, -13, -9])
    M(Q, -8, 2, 2, "#d72e2b"),
      q(Q - 1, -9, 1, 1, "#ffb341"),
      q(Q - 1, -11, 3, 1, "#699731");
  for (const Q of [-7, -4])
    q(-18, Q, 11, 2, "#b06037"), q(-18, Q, 11, 1, "#f8b258");
  if (
    (E.restore(), !A.beaFlight && (A.stage === "offer" || A.stage === "report"))
  ) {
    const Q = -46 + Math.round(Math.sin(V * 4));
    M(0, Q, 7, 7, WA),
      M(0, Q, 6, 6, "#ffcc42"),
      q(-1, Q - 4, 3, 5, WA),
      q(-1, Q + 2, 3, 2, WA);
  }
  E.restore();
}
const zE = KA * Y,
  Tg = t * Y;
function cw(E, A, V) {
  const { box: q, line: g, glow: M } = X(E),
    B = LA(7531);
  if (A.stage === "done" && !A.rigSalvaged) {
    const I = (hM + 0.5) * Y,
      o = (t + 10) * Y;
    for (const i of [-1, 1])
      g(I - 2, o - 21, I + 13 * i, o - 3, WA, 4),
        g(I, o - 19, I + 13 * i, o - 2, "#c07634", 2),
        q(I + 13 * i - 4, o - 3, 9, 3, WA);
    q(I - 9, o - 26, 19, 15, WA),
      q(I - 8, o - 24, 17, 11, "#974535"),
      q(I - 8, o - 24, 17, 3, "#ffc056"),
      q(I - 5, o - 20, 11, 6, "#312536");
    for (let i = 0; i < 3; i++) q(I - 4 + i * 3, o - 19, 2, 4, "#59647b");
    g(I - 5, o - 27, I - 10, o - 36, "#948278", 2),
      Math.sin(V * 5) > 0 &&
        (q(I - 11, o - 37, 4, 3, "#ffed91"), M(I - 9, o - 36, 15, "#ff9b3890"));
  }
  if (!A.beds.size && A.stage !== "beds") return;
  for (const [index, x] of uV.entries())
    drawGrowBed(E, V, x, ZA, A.growing, index < A.tomatoes, !A.beds.has(x), B);
}
// Share the original greenhouse pixels and growth animation.
function drawGrowBed(E, V, x, y, growing, ripe, h = false, B = LA(7531)) {
  const { box: q, line: g, glow: M } = X(E);
  const i = x * Y + 2,
    C = y * Y - 13,
    Q = growing < 0 ? 0 : 1 - growing / BB;
  E.save(),
    h &&
      (E.setLineDash([3, 2]),
      (E.strokeStyle = "#7affa9"),
      E.strokeRect(i - 1.5, C - 35.5, 31, 48),
      (E.globalAlpha = 0.32));
  for (const w of [2, 23])
    q(i + w, C - 32, 3, 45, "#162433"),
      q(i + w, C - 32, 1, 44, "#4d7174"),
      q(i + w - 1, C + 10, 5, 3, "#bd7940");
  q(i + 4, C + 6, 20, 4, "#1c3442"),
    q(i + 6, C + 7, 16, 1, growing < 0 ? "#be6531" : "#62e3ed"),
    q(i, C - 34, 28, 3, "#517484"),
    q(i + 2, C - 33, 24, 2, "#fffdbe"),
    M(i + 13, C - 31, 29, "#ffe38466"),
    q(i, C - 2, 29, 8, "#0d2136"),
    q(i, C, 28, 4, growing < 0 ? "#693828" : "#2c8689"),
    q(i + 1, C + 1, 26, 1, growing < 0 ? "#9c6744" : "#71f9ef"),
    q(i - 1, C - 3, 31, 2, "#b0e1ce");
  for (let w = 0; w < 3; w++) {
    const D = i + 5 + w * 9,
      G = 6 + Math.floor(Q * (8 + B(8)));
    g(D, C - 4, D, C - G, "#79bb36", 2);
    for (let U = 6; U <= G; U += 4) {
      const a = U % 8 === 2 ? -4 : 3;
      q(D + a - 1, C - U - 2, 5, 3, "#409747"),
        q(D + a, C - U - 2, 4, 1, "#aeeb50");
    }
    growing >= 0 &&
      q(D, C + 1 - B(2), 1, 1 + Math.round(Math.sin(V * 4 + w)), "#d5fffc");
  }
  if (ripe) {
    const w = i + 10,
      D = C - 15;
    q(w + 1, D, 7, 9, "#80202c"),
      q(w, D + 1, 9, 6, "#ac2430"),
      q(w + 1, D + 1, 7, 6, "#fa4125"),
      q(w + 1, D + 1, 4, 3, "#ff912a"),
      q(w + 2, D + 2, 2, 1, "#ffeeae"),
      q(w + 3, D, 4, 1, "#8bd639"),
      q(w + 4, D - 2, 2, 2, "#b1eb55");
  }
  E.restore();
}
function UI(E, A, V) {
  const { box: q, line: g, glow: M } = X(E);
  E.save(),
    E.translate((A.x + 1) * Y, A.y * Y),
    V &&
      (M(0, -10, 24, V + "55"),
      (E.strokeStyle = V),
      E.setLineDash([3, 2]),
      E.strokeRect(-15.5, -21.5, 31, 21),
      (E.globalAlpha = 0.65));
  for (const B of [-1, 1])
    g(9 * B, -10, 12 * B, -1, WA, 3), g(9 * B, -10, 12 * B, -1, "#c6753f", 2);
  q(-10, -5, 21, 2, "#985131"),
    q(-15, -13, 30, 5, WA),
    q(-14, -12, 28, 3, "#c17239"),
    q(-14, -12, 28, 1, "#ffdb83"),
    q(-11, -16, 6, 8, "#41647e"),
    q(-12, -16, 8, 2, "#a8e7e4"),
    g(3, -13, 10, -20, "#253040", 2),
    g(3, -13, 10, -20, "#ffc460"),
    q(6, -20, 7, 3, "#6e94ac"),
    q(6, -20, 7, 1, "#d7f0e9"),
    E.restore();
}
// Keep the wooden silhouette. The right stile carries a narrow lit pipe.
// Only a real fitting gets a horizontal spur, never a neighbouring bare rung.
function drawFreightRail(game, col, row, box, glow) {
  const x = col * Y,
    y = row * Y;
  const layer = game.construction;
  const left = gB(layer.at(col - 1, row));
  const right = gB(layer.at(col + 1, row));
  box(x + 11, y, 4, Y, "#182837");
  box(x + 12, y, 2, Y, "#337d80");
  box(x + 12, y, 1, Y, "#85d1ba");
  if (left || right) {
    const start = left ? x : x + 12;
    const width = (right ? x + Y : x + 14) - start;
    box(start, y + 6, width, 5, "#172335");
    box(start, y + 7, width, 3, "#337d80");
    box(start, y + 7, width, 1, "#9ef6df");
  }
  box(x + 11, y + 5, 5, 6, "#132632");
  box(x + 12, y + 6, 3, 4, "#3fa496");
  box(x + 12, y + 7, 3, 2, "#96ffda");
  glow(x + 13, y + 8, 6, "#50ffb940");
}
function tw(E, A, V, q, g = !1, view) {
  const { box: M, glow: B } = X(E),
    Q = "#78ffab";
  function C(i, h, w, D) {
    M(i * Y, h * Y, Y, Y, D),
      (E.strokeStyle = w),
      E.strokeRect(i * Y + 0.5, h * Y + 0.5, Y - 1, Y - 1);
  }
  const I = Math.round(1.4 * Math.sin(V * 4));
  if (!A.solo && A.stage !== "done")
    for (const i of [-1, 1]) {
      const h = i < 0 ? zE - 2 : zE + TE * Y + 1;
      M(h - 1, Tg - 28, 3, 28, WA), M(h, Tg - 28, 1, 28, "#ffcb71");
      for (let w = 0; w < 13; w++) {
        const D = h + i * (w + 1),
          G = Tg - 26 + Math.round(Math.sin(w * 0.35 + 4 * V) * w * 0.13);
        M(D, G, 1, 12 - Math.floor(w * 0.65), "#13463b"),
          M(
            D,
            G + 1,
            1,
            9 - Math.floor(w * 0.65),
            w < 4 ? "#64ffa4" : "#39db82",
          );
      }
      M(h - 1, Tg - 29, 3, 3, "#ffdb68");
    }
  if (A.stage === "dig" || (A.stage === "offer" && !A.solo)) {
    (E.strokeStyle = "#94ffb6b0"),
      E.setLineDash([3, 3]),
      E.strokeRect(zE + 0.5, Tg + 0.5, TE * Y - 1, oE * Y - 1),
      E.setLineDash([]);
    const i = Math.floor(A.x / Y);
    if (i >= KA && i <= DA) {
      const h = A.upperClear ? SE : t;
      if (!A.tile(i, h) && !A.tile(i, h + 1))
        for (const w of [-1, 1]) {
          let D = i + w;
          for (; D >= KA && D <= DA && !A.tile(D, h) && !A.tile(D, h + 1); )
            D += w;
          if (D < KA || D > DA) continue;
          const G = D * Y + 8 + w * I;
          for (let U = 0; U < 4; U++)
            M(G + w * U, (h + 1) * Y - 4 + U, 2, 9 - 2 * U, Q);
        }
      else if (!A.lowerStarted) {
        for (let w = h; w < h + 2; w++)
          if (A.tile(i, w)) {
            C(i, w, Q, "#52ff8235");
            for (let D = 0; D < 4; D++)
              M(i * Y + 4 + D, w * Y + 7 + I + D, 9 - 2 * D, 2, "#fbfff4");
          }
      }
      h === t && M(zE, SE * Y - 1, TE * Y, 1, "#73ffb0ca");
    }
  }
  if (A.stage === "gold" || A.stage === "patch") {
    const i = A.stage === "gold" ? "#ffde46" : "#ff785f";
    C(A.goldX, ZA, i, i + "40"),
      B((A.goldX + 0.5) * Y, ZA * Y + 8, 23 + I, i + "70");
  }
  if (A.stage === "catch") {
    const { x: i, y: h, landed: w } = A.bundle;
    E.save(),
      E.translate(Math.round(i), Math.round(h) + (w ? Math.round(I * 0.5) : 0)),
      w || E.rotate(A.throwTime * Math.PI * 2),
      B(0, -2, 18, "#ffbf3e96");
    for (let D = 0; D < 3; D++) {
      const G = D === 1 ? -8 : -7,
        U = -6 + D * 4;
      M(G, U, 16, 5, "#4a201c"),
        M(G + 1, U + 1, 14, 3, "#ca7033"),
        M(G + 1, U + 1, 13, 1, "#ffdf89"),
        M(G + 12, U + 2, 2, 1, "#8a3c15");
    }
    for (const D of [-4, 3])
      M(D, -6, 2, 13, "#362d3b"), M(D, -5, 1, 11, "#8ad6b7");
    M(-10, -9, 12, 9, WA),
      M(-9, -8, 10, 7, "#337e87"),
      M(-9, -6, 10, 1, "#c5eedc"),
      M(-5, -6, 2, 2, "#ffc44c");
    for (let D = 0; D < 3; D++)
      M(5, -6 + 4 * D, 4, 4, "#ffbe64"), M(6, -5 + 4 * D, 2, 2, "#9b4925");
    if (w)
      for (let D = 0; D < 4; D++) M(D - 4, -14 + D, 9 - 2 * D, 2, "#ffdb6a");
    E.restore();
  }
  if (A.stage === "ladder") {
    const i = A.quickTarget(!0);
    A.tool === "ladder" &&
      !A.ladderPlacementError &&
      C(i.x, i.y, Q, "#69ff962e");
    for (let h = t; h <= i.y; h++)
      M(zE + 2, h * Y, 1, Y, "#ffe49272"),
        M(zE + 13, h * Y, 1, Y, "#ffe49272"),
        M(zE + 2, h * Y + 7, 12, 1, "#ffe49272");
  }
  for (const i of A.ladders) {
    const h = (i % A.cols) * Y,
      w = Math.floor(i / A.cols) * Y;
    if (
      h + Y + 6 < view.left ||
      h > view.right ||
      w + Y < view.top ||
      w > view.bottom
    )
      continue;
    for (const D of [3, 11])
      M(h + 2, w + D, 12, 3, WA), M(h + 2, w + D, 12, 2, "#f0a74c");
    for (const D of [1, 12])
      M(h + D, w, 3, Y, "#633635"), M(h + D, w, 2, Y, "#ffe493");
    if (A.works.built) drawFreightRail(A, h / Y, w / Y, M, B);
  }
  if (!A.inMine) for (const i of A.benches) UI(E, i);
  if (!A.inMine)
    for (const bed of A.growBeds)
      drawGrowBed(E, V, bed.x, bed.y, bed.growing, bed.growing === 0);
  if (removeRun) {
    const { tool, start, end } = removeRun;
    const { cells, blocked } = removalPlan(A, tool, start, end);
    for (const { x, y } of cells) {
      C(x, y, "#ffae58", "#ff78005c");
      M(x * Y + 4, y * Y + 6, 8, 4, "#6a3017");
      M(x * Y + 5, y * Y + 7, 6, 2, "#ffe4a3");
    }
    if (blocked) {
      const { x, y } = blocked;
      C(x, y, "#ff786b", "#ff403e55");
      for (let d = 0; d < 5; d++) {
        M(x * Y + 5 + d, y * Y + 5 + d, 2, 2, "#ff9785");
        M(x * Y + 9 - d, y * Y + 5 + d, 2, 2, "#ff9785");
      }
    }
    return;
  }
  if (buildRun && buildRun.tool === A.tool && !g) {
    const { tool, start, end, dragged } = buildRun;
    if (!dragged && stepUpClick(tool, start)) {
      C(start.x, start.y, Q, "#42ff9930");
      return;
    }
    const plan = buildPlan(A, tool, start, end);
    const ports =
      runMode(tool) === "elbow"
        ? new Set(plan.cells.map(({ x, y }) => y * A.cols + x))
        : undefined;
    for (const { x, y, existing } of plan.cells) {
      if (existing) {
        C(x, y, "#8bd6ff", "#76cfff24");
        continue;
      }
      if (tool === "ladder") {
        for (const dx of [2, 12]) M(x * Y + dx, y * Y, 2, Y, "#82ffc7cc");
        for (const dy of [3, 11]) M(x * Y + 4, y * Y + dy, 8, 2, "#b2ffdaaf");
      } else {
        E.save();
        E.globalAlpha *= 0.72;
        if (IE(tool)) Jo(E, A, { x, y, key: tool }, V, ports);
        else if (tool === "platform")
          E.drawImage(platformPreview, x * Y, y * Y);
        else if (tool === "dirt")
          E.drawImage(
            UE,
            (x * Y) % UE.width,
            (y * Y) % UE.height,
            Y,
            Y,
            x * Y,
            y * Y,
            Y,
            Y,
          );
        else PQ(E, Wq[tool], x, y, 0, false);
        E.restore();
      }
      C(x, y, Q, "#42ff9930");
    }
    if (plan.blocked) C(plan.blocked.x, plan.blocked.y, "#ff8e74", "#ff603e55");
    return;
  }
  if (A.tool === "bed" && A.stage === "done" && !g) {
    const target = A.growBedTarget(q);
    const error = A.growBedError(target);
    E.save();
    E.globalAlpha = 0.56;
    drawGrowBed(E, V, target.x, target.y, -1, false);
    E.restore();
    E.strokeStyle = error ? "#ff785f" : Q;
    E.strokeRect(target.x * Y + 0.5, (target.y - 3) * Y + 0.5, 31, 47);
    return;
  }
  if (A.stage === "beds") {
    const i = A.bedTarget(q);
    i !== void 0 &&
      ((E.strokeStyle = A.bedError(i) ? "#ff785f" : Q),
      E.strokeRect(i * Y + 0.5, (ZA - 3) * Y + 0.5, 31, 47));
    return;
  }
  if (A.network && A.tool === "checkpoint" && !g) {
    const i = A.network.target(A, q);
    co(E, i, V, !A.network.error(A, i), !0);
    return;
  }
  if (A.tool === "hand" && !g && q && A.stage === "done" && A.bedAt(q.x, q.y)) {
    const bed = A.growBedAt(q.x, q.y);
    if (bed ? bed.growing === 0 : A.tomatoes > 0) {
      const x = bed?.x ?? uV[0],
        y = bed?.y ?? ZA;
      E.strokeStyle = A.harvestPlan(q).error ? "#ff785f" : Q;
      E.strokeRect(
        x * Y + 0.5,
        (y - 3) * Y + 0.5,
        (bed ? 1 : uV.length) * 2 * Y - 1,
        3 * Y - 1,
      );
    }
    return;
  }
  if (A.tool === "bucket" && !g) {
    q &&
      C(q.x, q.y, A.bucketPlan(q).error ? "#ff785f" : "#72faff", "#69eeff33");
    return;
  }
  if (A.tool === "bench" && !g) {
    const i = A.benchTarget(q);
    UI(E, i, A.benchError(i) ? "#ff785f" : Q);
    return;
  }
  if (g || A.tool === "remove") {
    const i = q ?? A.removeTarget(),
      h = A.stage === "fold" ? A.bench : i && A.benchAt(i.x, i.y);
    const bed = i && A.growBedAt(i.x, i.y);
    if (bed && A.removable(i)) {
      E.strokeStyle = "#ffae73";
      E.strokeRect(bed.x * Y + 0.5, (bed.y - 3) * Y + 0.5, 31, 47);
    } else if (h)
      (E.strokeStyle = "#ffae73"),
        E.strokeRect(h.x * Y + 0.5, h.y * Y - 22.5, 31, 22);
    else if (i && A.removable(i)) {
      const w = A.construction.at(i.x, i.y),
        D = AE(A, i);
      D
        ? ((E.strokeStyle = HB(D) ? "#ff5e55" : "#ffae73"),
          E.strokeRect(D.x * Y + 0.5, D.y * Y + 0.5, D.w * Y - 1, D.h * Y - 1))
        : w?.key === "hearth" || w?.key === "brace"
          ? ((E.strokeStyle = "#ff9271"),
            E.strokeRect(
              w.x * Y + 0.5,
              (w.y - 1) * Y + 0.5,
              w.key === "brace" ? 15 : 31,
              31,
            ))
          : C(i.x, i.y, "#ff9271", "#ff704955");
    }
    return;
  }
  const o = A.nearbyTree;
  if (
    !(
      Yg(A.tool) &&
      q &&
      o &&
      Math.abs(q.x - o.column) <= 1 &&
      q.y < o.row &&
      q.y >= o.row - 5
    )
  ) {
    if (IE(A.tool) && q) {
      const { x: i, y: h } = q,
        w = A.targetError(i, h),
        D = A.tool === "hearth" || A.tool === "brace" ? 2 : 1;
      E.save(),
        (E.globalAlpha = w ? 0.34 : 0.72),
        Jo(E, A, { x: i, y: h, key: A.tool }, V),
        E.restore(),
        (E.strokeStyle = w ? "#ff785f" : Q),
        E.strokeRect(
          i * Y + 0.5,
          (h - D + 1) * Y + 0.5,
          A.tool === "brace" ? 15 : D * Y - 1,
          D * Y - 1,
        );
      return;
    }
    if (
      (A.tool === "platform" && !q && (q = A.platformTarget()),
      q &&
        (A.stage === "done" || A.stage === "dig" || A.stage === "patch") &&
        !A.tile(q.x, q.y) &&
        !A.onLadder(q.x, q.y))
    ) {
      const { x: i, y: h } = q;
      if (Math.hypot(A.x / Y - i - 0.5, A.y / Y - h - 1) < 6) {
        const w =
          A.tool === "platform"
            ? !A.platformError(q)
            : !A.targetError(i, h, A.tool === "ladder");
        w &&
          Yg(A.tool) &&
          A.tool !== "dirt" &&
          (E.save(),
          (E.globalAlpha *= 0.65),
          PQ(E, Wq[A.tool], i, h, 0, !1),
          E.restore()),
          C(i, h, w ? Q : "#ff785f", w ? "#69ff962e" : "#ff706621");
      }
    }
  }
}
const UA = "#19172b",
  yV = "#41233a",
  QB = "#66374a",
  eg = "#c73230",
  Zg = "#ff6938",
  Zq = "#ffbd45",
  LV = "#fff3c9",
  qq = "#84a5b1",
  kE = "#caf4ed",
  KE = "#233749",
  BE = "#17626a",
  Wg = "#39b2a1",
  zq = "#bd5a35",
  QE = "#f59555";
function TV(E, A, V, q, g) {
  const { box: M } = X(E);
  for (let B = -q; B <= q; B++) {
    const Q = Math.floor(Math.sqrt((q + 0.32) ** 2 - B * B));
    M(A - Q, V + B, Q * 2 + 1, 1, g);
  }
}
function pw(E) {
  const { box: A, line: V } = X(E);
  A(0, 0, 56, 56, "#28777f");
  for (let q = -56; q < 56; q += 10) V(q, 55, q + 55, 0, "#37898b", 5);
  TV(E, 32, 28, 25, "#78cab0");
  for (const [q, g, M] of [
    [11, 19, 10],
    [14, 10, 9],
    [23, 9, 8],
    [32, 14, 10],
    [39, 17, 9],
    [18, 26, 12],
    [13, 36, 9],
    [43, 26, 6],
  ])
    TV(E, q, g, M, UA),
      TV(E, q - 1, g - 1, M - 2, yV),
      V(q - M + 2, g - 2, q - 3, g - M + 2, QB, 2),
      A(q - 3, g - M + 1, 5, 2, QB),
      A(q - 2, g - M + 1, 2, 1, "#b85544");
  V(3, 56, 21, 43, UA, 9),
    A(16, 44, 28, 14, UA),
    V(38, 42, 51, 54, UA, 7),
    V(5, 56, 19, 45, BE, 7),
    V(7, 55, 18, 47, Wg, 3),
    V(39, 46, 49, 54, BE, 6),
    V(42, 47, 50, 54, Wg, 2),
    A(21, 39, 16, 14, UA),
    A(23, 39, 13, 12, "#853a30"),
    A(24, 46, 10, 5, zq),
    V(22, 48, 30, 55, Zq, 3),
    V(37, 48, 32, 55, Zg, 3),
    V(15, 42, 22, 55, UA, 5),
    V(16, 43, 23, 55, Wg, 3),
    V(16, 47, 21, 55, BE, 3),
    A(14, 52, 5, 3, Zq),
    A(15, 52, 3, 1, LV),
    A(19, 18, 28, 19, UA),
    A(23, 30, 22, 12, UA),
    A(28, 38, 13, 7, UA),
    A(21, 19, 24, 17, zq),
    A(24, 32, 19, 8, zq),
    A(27, 37, 14, 5, zq),
    A(30, 40, 9, 3, zq),
    A(25, 21, 19, 15, QE),
    A(28, 32, 15, 7, QE),
    A(32, 38, 8, 3, QE),
    A(40, 23, 4, 5, "#ffb773"),
    A(27, 33, 6, 2, "#ee6d45"),
    A(19, 22, 5, 8, yV),
    A(21, 22, 5, 4, yV),
    A(22, 26, 2, 5, QB),
    TV(E, 18, 31, 5, UA),
    TV(E, 18, 31, 3, QE),
    A(17, 30, 3, 3, zq),
    TV(E, 18, 36, 3, Zq),
    TV(E, 18, 36, 1, yV),
    A(16, 34, 2, 1, LV);
  for (const q of [27, 40]) {
    const g = q === 27 ? 7 : 5;
    A(q, 28, g, 4, LV),
      A(q, 27, g, 2, UA),
      A(q + 2, 28, 3, 4, UA),
      A(q + 2, 28, 1, 1, LV),
      A(q - 1, 27, 2, 1, yV);
  }
  V(26, 24, 33, 25, yV, 2),
    V(40, 25, 44, 23, yV, 2),
    A(36, 30, 2, 5, zq),
    A(37, 33, 3, 2, "#ffbd75"),
    A(37, 35, 3, 1, "#963e30"),
    A(31, 37, 10, 2, yV),
    A(30, 36, 2, 2, yV),
    A(33, 37, 7, 1, LV),
    A(34, 39, 5, 1, "#b3392c");
  for (const q of [27, 30, 33, 42]) A(q, 33 + (q % 2), 1, 1, "#ac4c30");
  V(9, 24, 28, 13, UA, 5),
    V(9, 25, 28, 14, eg, 4),
    V(10, 24, 28, 14, Zg, 2),
    V(12, 21, 4, 16, UA, 4),
    V(12, 21, 5, 17, Zg, 2),
    V(13, 23, 4, 28, eg, 3),
    A(10, 21, 5, 4, Zg),
    A(11, 21, 2, 1, Zq),
    A(23, 13, 24, 8, UA),
    A(26, 14, 20, 6, eg);
  for (const [q, g, M] of [
    [28, 16, 8],
    [42, 15, 7],
  ])
    TV(E, q, g, M, UA),
      TV(E, q, g, M - 2, Zq),
      TV(E, q, g, M - 3, KE),
      A(q - 3, g - 2, 6, 5, "#24879a"),
      A(q - 3, g - 2, 6, 2, "#52d7cd"),
      V(q - 3, g + 1, q, g - 2, LV, 2),
      A(q + 2, g, 1, 2, kE),
      A(q - 2, g - M + 2, 5, 1, LV);
  A(36, 14, 2, 3, qq);
}
function Tw(E, A, reaction) {
  const { box: V, line: q } = X(E),
    g = Math.round(Math.sin(A * 2) * 0.6);
  for (const M of [-6, 1])
    V(M, -12, 6, 12, UA),
      V(M + 1, -11, 4, 8, BE),
      V(M + 1, -7, 4, 2, Wg),
      V(M, -4, 8, 4, UA),
      V(M + 1, -3, 6, 2, "#8f4430"),
      V(M + 4, -3, 3, 1, "#e68c4b");
  E.save(),
    E.translate(0, g),
    V(-7, -22, 14, 12, UA),
    V(-6, -21, 12, 9, BE),
    V(-4, -21, 8, 5, Wg),
    V(-2, -22, 6, 4, QE),
    V(0, -19, 2, 7, UA),
    V(-5, -12, 10, 2, yV),
    V(-1, -12, 3, 2, Zq),
    V(-9, -20, 5, 9, UA),
    V(-8, -19, 4, 5, BE),
    V(-8, -17, 4, 1, Wg),
    V(-7, -14, 3, 3, zq),
    V(5, -19, 6, 6, UA),
    V(5, -18, 5, 3, BE);
  if (reaction) lowerWrench(E, reaction);
  else q(8, -11, 13, -23, UA, 3),
    q(9, -11, 14, -23, qq, 1),
    V(12, -24, 5, 4, UA),
    V(12, -24, 4, 3, kE),
    V(14, -24, 1, 2, UA),
    V(8, -17, 4, 4, yV),
    V(8, -17, 3, 2, QE);
  TV(E, -4, -31, 6, UA),
    TV(E, -5, -32, 4, yV),
    V(-7, -35, 4, 1, QB),
    V(-7, -32, 15, 11, UA),
    V(-5, -29, 12, 6, zq),
    V(0, -29, 7, 6, QE),
    V(-1, -24, 7, 2, QE),
    V(-7, -28, 5, 5, yV),
    V(-5, -26, 2, 2, QE),
    V(-4, -24, 1, 2, Zq),
    V(-9, -31, 16, 2, eg),
    V(-9, -31, 9, 1, Zg),
    V(-10, -29, 4, 2, eg);
  const drop = Math.round(5 * tA((reaction - 0.56) * 5));
  if (drop) {
    V(-5, -34, 11, 3, yV);
    V(-6, -32 + drop, 13, 2, UA);
  }
  E.save();
  E.translate(0, drop);
  for (const M of [-1, 5])
    V(M - 1, -34, 6, 6, UA),
      V(M, -33, 4, 4, Zq),
      V(M, -32, 4, 2, BE),
      V(M + 1, -32, 2, 1, LV);
  E.restore();
  if (!drop)
    for (const M of [-1, 5]) V(M + 1, -27, 1, A % 4 < 0.13 ? 1 : 2, UA);
  V(3, -24, 3, 1, yV), V(7, -26, 2, 2, zq);
  pullGoggles(E, reaction);
  E.restore();
}
function jw(E, A, V, reaction) {
  const { box: q, line: g, glow: M } = X(E),
    B = "#af352c",
    Q = "#ec5633",
    C = "#772936";
  q(-34, -15, 87, 10, UA),
    q(-33, -13, 82, 3, KE),
    q(-34, -10, 86, 2, qq),
    q(-32, -42, 53, 30, UA),
    q(-30, -40, 49, 25, B),
    q(-30, -39, 49, 6, LV),
    q(-32, -42, 52, 2, qq),
    q(-31, -42, 47, 1, kE),
    q(-28, -33, 44, 20, UA),
    q(-26, -31, 40, 13, "#6b4038");
  for (let I = -25; I < 14; I += 3)
    for (let o = -30; o < -17; o += 3) q(I, o, 1, 1, yV);
  for (const I of [-24, -19, -4, 1, 6]) {
    const o = -29 + (Math.abs(I) % 3);
    q(I, o, 2, 8, UA),
      q(I, o, 1, 6, qq),
      q(I - 1, o, 3, 2, kE),
      q(I, o, 1, 1, yV),
      q(I, o + 5, 2, 3, I % 2 ? Zg : Zq);
  }
  q(-27, -19, 43, 7, UA);
  for (let I = 0; I < 3; I++)
    q(-24 + I * 13, -18, 11, 5, C),
      q(-24 + I * 13, -18, 11, 2, eg),
      q(-21 + I * 13, -18, 5, 1, LV);
  q(-30, -21, 48, 2, qq),
    q(-29, -21, 46, 1, kE),
    q(7, -24, 6, 3, KE),
    q(8, -25, 4, 2, qq),
    q(-34, -37, 55, 5, UA),
    q(-33, -37, 53, 3, Q),
    q(-33, -37, 51, 1, "#ffa859"),
    q(-25, -33, 37, 1, LV),
    M(-6, -31, 22, "#ffb65745"),
    q(-20, -49, 8, 7, UA),
    q(-19, -48, 5, 6, KE),
    q(-19, -48, 5, 1, kE),
    q(21, -47, 5, 36, UA),
    q(22, -46, 2, 33, qq),
    q(22, -45, 1, 5, kE),
    q(26, -42, 22, 31, UA),
    q(25, -37, 25, 25, UA),
    q(48, -29, 5, 17, UA),
    q(27, -40, 20, 23, Q),
    q(27, -38, 21, 3, LV),
    q(27, -33, 21, 13, UA),
    q(29, -32, 11, 10, "#276078"),
    q(42, -32, 5, 10, "#305771"),
    q(29, -32, 11, 3, "#5097a3"),
    q(42, -32, 5, 3, "#5097a3");
  for (const I of [31, 35, 44]) g(I, -31, I - 3, -26, "#85c9c4");
  q(29, -24, 3, 2, KE),
    q(37, -24, 3, 2, UA),
    q(27, -20, 24, 8, B),
    q(27, -20, 24, 2, LV),
    q(28, -17, 5, 1, UA),
    q(46, -18, 6, 8, UA);
  for (let I = -17; I < -11; I += 2) q(47, I, 5, 1, qq);
  q(45, -28, 9, 1, UA),
    q(51, -30, 3, 7, UA),
    q(52, -29, 1, 4, qq),
    q(25, -35, 26, 2, UA),
    q(25, -36, 25, 1, "#ffd595"),
    q(29, -44, 16, 2, UA),
    q(32, -46, 4, 3, Zq),
    q(39, -46, 4, 3, Zq),
    q(47, -11, 7, 3, LV),
    q(47, -8, 8, 3, KE),
    q(47, -8, 7, 1, qq),
    M(51, -10, 9, "#ffce546a"),
    A % 1.3 < 0.45 && (q(32, -46, 4, 1, LV), M(34, -45, 10, "#ffac29a8")),
    q(-12, -47, 27, 10, UA),
    q(-11, -46, 25, 8, BE),
    lg(E, "NIA", 2, -45, LV);
  for (const I of [-26, -11, 37])
    TV(E, I, -7, 8, UA),
      TV(E, I, -7, 6, KE),
      TV(E, I, -7, 4, qq),
      TV(E, I, -7, 3, UA),
      TV(E, I, -7, 2, "#a96243"),
      q(I - 2, -11, 5, 1, kE),
      q(I - 5, -2, 10, 2, UA);
  q(1, -10, 25, 6, KE), q(2, -10, 23, 2, qq);
  for (const I of [4, 20]) q(I, -10, 2, 6, UA);
  V &&
    (E.save(),
    E.translate(Math.round(31 - 47 * V), Math.round(-7 * (1 - V))),
    Tw(E, A, reaction),
    E.restore());
}
function Zw(E, A, V) {
  const q = xV((A.crash - Eg) / (Og - Eg));
  E.save(),
    E.translate(
      Math.round((iA + 2) * Y + q * 6 * Y),
      Math.round(q ? A.y : (t + 5) * Y),
    ),
    E.rotate(-0.11 + q * 0.44),
    E.scale(0.79, 0.79),
    tC(E, V, !!q),
    E.restore(),
    !q && A.crash && cC(E, (iA + 2) * Y, (t + 5) * Y, Eg - A.crash);
}
function cC(E, A, V, q) {
  if (q < 0 || q > 0.7) return;
  const { box: g } = X(E);
  for (let M = 0; M < 42; M++) {
    const B = q * (60 + M * 7) - 300 * q * q;
    B > 0 &&
      g(
        A + Math.sin(7 * M) * (20 + q * (85 + M)),
        V - B,
        3,
        3,
        M % 3 ? "#ac6238" : "#ffce87",
      );
  }
}
function xw(E, A, V) {
  const { box: q, line: g, glow: M } = X(E),
    B = A.beaFlight - rg;
  if (B > 2.5) return;
  const Q = Math.round(FM * Y),
    C = Math.round(t * Y - 350 * xV(B / 2.5) ** 1.85),
    I = Math.floor(35 * tA((A.beaTime - fA.hatch) / 0.54));
  E.save(), E.translate(Q, C);
  for (const o of [-1, 1])
    E.save(),
      E.scale(o, 1),
      g(10, -19, 18, -3, "#182437", 4),
      q(15, -3, 8, 3, "#14223a"),
      q(15, -25, 6, 16, "#182437"),
      q(16, -24, 4, 9, "#ffb341"),
      q(15, -14, 6, 2, "#90b1be"),
      B > 0 &&
        (q(16, -10, 4, 11 + Math.round(6 * Math.cos(V * 42)), "#ff901d"),
        q(17, -10, 2, 11, "#fff789"),
        M(18, -6, 19, "#ffb34ab0")),
      E.restore();
  for (let o = 0; o < 44; o++) {
    const i = Math.min(16, 7 + o, 54 - o);
    q(-i, o - 45, 2 * i, 1, "#172337"),
      q(
        2 - i,
        o - 44,
        2 * i - 4,
        1,
        o < 4 ? "#f8e6ab" : o < 8 ? "#fb7936" : "#328573",
      );
  }
  q(-11, -36, 22, 35, "#0e2031"),
    q(-10, -34, 20, 32, "#1d3946"),
    q(-7, -33, 14, 2, "#89ffde");
  for (let o = 0; o < 35 - I; o++)
    q(-10, -36 + o, 20, 1, o % 5 ? "#f0e2b9" : "#b0c4ae");
  E.save(),
    E.beginPath(),
    E.rect(-10, -36, 20, 35),
    E.clip(),
    E.translate(0, -I),
    q(-8, -33, 16, 12, "#202d3f"),
    q(-6, -31, 12, 8, "#2397a6"),
    q(-6, -31, 12, 2, "#acf1db"),
    q(-10, -14, 20, 6, "#dd4938"),
    q(-1, -18, 2, 10, "#387450"),
    g(0, -16, 5, -19, "#56ab41", 2),
    E.restore(),
    E.restore(),
    cC(E, Q, C, -B);
}
function tC(E, A, V, q = V) {
  const { box: g, line: M, glow: B } = X(E);
  E.save();
  const Q = "#192237",
    C = "#314057",
    I = "#91a5a9",
    o = "#ffefcb",
    i = "#eed8ab",
    h = "#c13d2a",
    w = "#fc682b",
    D = "#ffb437";
  for (const G of [-1, 1]) {
    if (
      (E.save(),
      E.scale(G, 1),
      M(17, -19, 30, -5, Q, 5),
      M(19, -17, 31, -5, I, 2),
      M(16, -9, 30, -5, Q, 2),
      g(26, -4, 13, 4, Q),
      g(27, -4, 10, 2, D),
      g(28, -7, 5, 4, C),
      g(29, -6, 2, 2, o),
      g(10, -11, 11, 8, Q),
      g(9, -7, 13, 4, Q),
      g(10, -6, 11, 1, I),
      V)
    ) {
      const U = Math.round(17 + 4 * Math.sin(A * 44 + G * 5));
      B(15, 1, 25, "#ffb847b9");
      for (let a = 0; a < U; a++) {
        const s = Math.round(5 * (1 - a / U) + Math.cos(a * 2 + A * 83) * 0.6);
        g(15 - s, a - 3, 1 + 2 * s, 1, w),
          s > 1 && g(16 - s, a - 3, 2 * s - 1, 1, "#ffcd48"),
          s > 2 && g(18 - s, a - 3, 2 * s - 5, 1, "#ffffcb");
      }
      for (let a = 0; a < 6; a++)
        g(
          15 + Math.sin(a * 9 + A * 16) * 6,
          6 + ((A * 61 + 5 * a) % 22),
          1,
          2,
          "#ffef9f",
        );
    }
    E.restore();
  }
  g(-23, -28, 49, 17, Q),
    g(-19, -18, 42, 10, Q),
    g(-17, -12, 35, 2, C),
    g(-11, -37, 29, 25, Q),
    g(-9, -39, 24, 4, Q),
    g(-8, -38, 22, 2, o);
  for (let G = 0; G < 20; G++) {
    const U = 16 + Math.min(15, Math.floor(G * 1.12));
    g(-12, G - 36, U + 14, 1, Q),
      g(-10, G - 36, U + 10, 1, G < 3 ? o : G < 16 ? i : I),
      G >= 4 &&
        G < 15 &&
        (g(2, G - 36, U - 3, 1, Q),
        G >= 6 &&
          G < 13 &&
          (g(
            4,
            G - 36,
            U - 8,
            1,
            G < 8 ? "#58d4ce" : G < 11 ? "#21889c" : "#17516a",
          ),
          g(15 - G, G - 36, 2, 1, "#a0f4e3"),
          g(7 + G, G - 36, 2, 1, C)));
  }
  g(-16, -19, 48, 5, Q),
    g(-14, -18, 44, 3, h),
    g(-14, -18, 44, 1, w),
    g(22, -20, 9, 4, Q),
    g(24, -19, 6, 2, "#fffaaf"),
    B(29, -18, 9, "#ffcc6c75"),
    g(6, -16, 11, 3, Q);
  for (let G = 0; G < 3; G++) M(7 + G * 3, -14, 9 + G * 3, -16, D);
  g(-28, -33, 17, 20, Q),
    g(-25, -36, 12, 25, Q),
    g(-26, -31, 13, 16, h),
    g(-24, -34, 10, 16, w),
    g(-23, -34, 9, 2, "#ffb955"),
    g(-30, -28, 9, 11, Q);
  for (let G = 0; G < 4; G++) g(-29, -27 + G * 2, 7, 1, I);
  if (
    (g(-23, -16, 10, 2, "#762d28"),
    g(-20, -26, 5, 7, i),
    g(-19, -25, 3, 4, h),
    g(-12, -34, 13, 21, Q),
    q)
  )
    g(-11, -33, 11, 18, i),
      g(-10, -32, 9, 1, o),
      g(-10, -29, 9, 6, "#25619e"),
      g(-7, -29, 1, 6, D),
      g(-10, -27, 9, 1, D),
      g(-5, -20, 4, 2, C);
  else {
    for (let G = 0; G < 5; G++) g(-11, -21 + 2 * G, 11, 1, C);
    M(-10, -12, -2, -3, C, 3), M(1, -12, 9, -3, I, 3);
    for (let G = 0; G < 5; G++) g(-10 + G * 2, -11 + G * 2, 12, 1, i);
    for (let G = 0; G < 7; G++) {
      const U = (A * 14 + 7 * G) % 45;
      g(
        -22 + Math.cos(G + A * 2) * 4,
        -35 - U,
        4 + Math.floor(U * 0.15),
        6,
        U < 20 ? "#afcfcea1" : "#9aafb450",
      );
    }
    M(16, -30, 13, -26, o), M(13, -26, 17, -23, o);
  }
  g(-7, -41, 14, 2, Q),
    g(-6, -41, 11, 1, D),
    M(-12, -36, -17, -46, Q, 2),
    g(-19, -48, 5, 4, Q),
    g(-18, -48, 3, 3, h),
    Math.sin(A * 7) > 0 &&
      (g(-18, -48, 3, 2, "#ffcb94"), B(-16, -47, 10, "#ff4725ab")),
    E.restore();
}
function rw(E, A, V, q = 1 / 0) {
  const { box: g, line: M, glow: B } = X(E),
    Q = "#182339",
    C = "#668197",
    I = "#ba583c",
    o = "#c7c6a9";
  E.save(), E.translate(A.mastX, (t - 4) * Y);
  for (const D of [-1, 1])
    M(D * 2, -45, D * 22, -1, "#41474c"),
      g(D * 22 - 2, -4, 5, 4, Q),
      M(D * 7, 0, D * 2, -56, Q, 3),
      M(D * 7 - 1, 0, D * 2 - 1, -56, C);
  for (let D = 0; D < 6; D++) {
    const G = -D * 9 - 1,
      U = 6 - Math.floor(D * 0.8);
    M(-U, G, U, G - 9, C, 2), g(-U - 1, G - 9, 2 * U + 2, 2, D % 2 ? I : Q);
  }
  g(-1, -72, 3, 20, Q), g(-1, -69, 1, 16, o), g(-3, -74, 7, 5, Q);
  const i = A.broadcasting && q >= 1.06,
    h = i ? "#64ffd5" : "#ff7935";
  if (
    (Math.sin(V * (i ? 6 : 3)) > 0 &&
      (g(-2, -73, 5, 3, h), B(0, -72, 13, h + "bb")),
    i)
  )
    for (const D of [-1, 1])
      for (let G = 0; G < 3; G++) {
        const U = D * (7 + G * 4),
          a = -72;
        M(U, a - G - 2, U + D * 2, a, "#b3fff5"),
          M(U + D * 2, a, U, a + G + 2, "#b3fff5");
      }
  E.save(), E.translate(-2, -46);
  const w = A.broadcasting ? tA((q - 0.37) / 0.69) : 0;
  E.rotate(
    1.02 -
      1.65 * w +
      (i && q < 1.44 ? 0.12 * Math.sin(q * 32) * xV(1.44 - q) : 0),
  );
  for (let D = 0; D < 9; D++) {
    const G = 12 - Math.floor((D * D) / 7);
    g(-G, D, 2 * G, 2, Q), g(-G + 1, D, 2 * G - 2, 1, D < 4 ? o : C);
  }
  g(-13, -1, 26, 2, Q),
    g(-12, -1, 24, 1, "#f3dbb0"),
    M(-9, 0, 0, -8, Q),
    M(9, 0, 0, -8, Q),
    g(-2, -10, 5, 4, I),
    E.restore(),
    g(-13, -16, 26, 16, Q),
    g(-11, -14, 22, 12, C),
    g(-10, -13, 20, 3, I),
    g(-9, -9, 10, 6, Q),
    g(-8, -8, 7, 2, h);
  for (let D = 3; D < 10; D += 3) g(D, -8, 1, 4, Q);
  if (q < 1.6) {
    for (let G = 0; G < 33; G++) {
      const U = q - 0.15 - (G % 3) * 0.22;
      if (U > 0 && U < 0.44) {
        const a = 6 + Math.sin(G * 12) * U * 55,
          s = -12 - U * (50 + (G % 5) * 12) + 200 * U * U;
        s < 0 && g(a, s, 2, 1, G % 3 ? "#fffbd1" : "#ffb131");
      }
    }
    q < 0.82 && B(6, -12, 10 + Math.abs(Math.sin(q * 35)) * 19, "#ffcf6fc2");
    const D = xV((q - 0.5) / 0.56);
    g(0, -13 - 58 * D, 2, 58 * D, "#79ffec"),
      B(0, -13 - 58 * D, 14, "#5afff5cb");
  }
  if (i && q < 2.35)
    for (let D = 0; D < 3; D++) {
      const G = (q - 1.06 - D * 0.2) / 0.82;
      if (!(G < 0 || G > 1)) {
        (E.globalAlpha = 1 - G), B(0, -72, 35, "#b6fffed0");
        for (const U of [-1, 1])
          for (let a = -16; a <= 16; a++)
            g(
              U * (7 + G * 57) * Math.cos(a * 0.05),
              -72 + (7 + G * 57) * Math.sin(a * 0.05),
              2,
              2,
              "#aefff5",
            );
      }
    }
  E.restore();
}
function tM(E, A) {
  E.replaceChildren();
  for (const V of A.split(/(\d+(?:\.\d+)?%?)/g))
    if (!/^\d/.test(V)) E.append(V);
    else {
      const q = document.createElement("b");
      (q.className = "itemNumber"), (q.textContent = V), E.append(q);
    }
}
function FB(E, A, V, q) {
  const g = (M, B, Q) => ({ label: M, unit: B, from: Q(q - 1), to: Q(q) });
  switch (V) {
    case "drive":
      return g("Jump height", "blocks", (M) =>
        Math.floor(HI(EC(A.jump, M), A.gravity)),
      );
    case "scanner":
      return g("Scan distance", "blocks", (M) => WI(M) + E.scanBonus);
    case "tip":
      return g("Penetration", "", (level) => (level ? 30 : 20));
    case "steel":
      return g("Penetration", "", (level) => (level ? 20 : 10));
    case "copper":
      return g("Penetration", "", (M) => nI(M > 0));
    case "pack":
      return g("Inventory", "cells", (M) => E.collected.cols * eI(M));
    case "drill":
      return g("Drill speed", "hits/s", (M) =>
        Number(BC(A, eB(M, E.career.link)).toFixed(2)),
      );
    case "heat":
    case "arc":
      return g(
        V === "heat" ? "Vent damage" : "Arc damage",
        "HP",
        (M) => KQ[V] * (1 - M * UB),
      );
  }
}
function aM(E, A, V, q = !1) {
  const g = document.createElement("div");
  g.className = "itemInfo";
  const M = document.createElement("i");
  M.textContent = E;
  const B = document.createElement("div");
  if ((tM(B, A), g.append(M, B), V)) {
    const { label: Q, from: C, to: I, unit: o } = V,
      i = document.createElement("div");
    if (((i.className = "upgradeDelta"), i.append(Q + " "), !q)) {
      const w = document.createElement("s");
      (w.textContent = String(C)), i.append(w, " → ");
    }
    const h = document.createElement("b");
    (h.textContent = String(I)), i.append(h, o ? " " + o : ""), g.append(i);
  }
  return g;
}
function yo(E) {
  const { box: A } = X(E),
    V = "#090e1a";
  for (const [q, g] of [
    [1, 10],
    [3, 6],
    [1, 2],
  ])
    A(q - 1, g - 1, 14, 6, V),
      A(q, g, 12, 4, "#a4522b"),
      A(q, g, 12, 2, "#eea34d"),
      A(q, g, 10, 1, "#ffe39a"),
      A(q + 10, g, 2, 3, "#ffcb70"),
      A(q + 3, g + 1, 3, 1, "#cf7730");
}
function drawIron(ctx, dense = false) {
  const { box } = X(ctx);
  const fragments = dense
    ? [
        [1, 2],
        [6, 0],
        [10, 4],
        [0, 9],
        [6, 8],
        [10, 11],
      ]
    : [
        [1, 6],
        [7, 2],
        [8, 10],
      ];
  for (const [x, y] of fragments) {
    box(x, y + 1, 6, 4, "#332034");
    box(x + 1, y, 4, 5, "#5a3440");
    box(x + 1, y + 1, 4, 3, "#a84f39");
    box(x + 2, y, 3, 2, dense ? "#ede2c5" : "#e48755");
    box(x + 1, y + 1, 2, 2, "#aebfce");
    box(x + 1, y + 1, 1, 1, "#fff8df");
  }
}
function CB(E, A, V = 16) {
  if ([SILVER, CONTACTS, SENSOR].includes(A)) return silverArt(E, A);
  if (A === IRON) {
    drawIron(E);
    return true;
  }
  const { box: q, line: g } = X(E),
    M = "#101627";
  if (A === COAL || A === CHARCOAL) {
    drawFuel(E, A);
    return true;
  }
  if (A === dq)
    return (
      q(2, 0, 12, 16, M),
      q(3, 1, 10, 14, "#e6b967"),
      q(3, 1, 10, 2, "#fff0bb"),
      q(4, 4, 8, 9, "#fff0bb"),
      q(5, 8, 6, 3, "#b53827"),
      q(6, 7, 4, 5, "#ee5030"),
      q(6, 8, 1, 1, "#ffb566"),
      q(7, 6, 2, 2, "#317446"),
      q(5, 5, 3, 1, "#83ba42"),
      q(9, 6, 2, 1, "#83ba42"),
      q(3, 14, 10, 1, "#b77442"),
      !0
    );
  if (A === Kq) {
    q(5, 0, 6, 5, M);
    q(6, 1, 4, 2, "#f8c46c");
    q(3, 4, 10, 11, M);
    q(4, 3, 8, 13, M);
    q(4, 5, 8, 9, "#52849d");
    q(5, 4, 6, 1, "#a4d6db");
    q(4, 7, 8, 6, "#207bb6");
    q(4, 7, 8, 1, "#88f4ef");
    q(5, 5, 1, 7, "#d1ffff");
    q(7, 9, 4, 3, "#f6edd1");
    q(8, 10, 2, 1, "#2580ad");
    q(5, 14, 6, 1, "#79bdcf");
    return true;
  } else if (A === eq)
    return (
      q(3, 5, 10, 10, M),
      q(2, 7, 12, 6, M),
      q(3, 7, 10, 5, "#b44b30"),
      q(4, 6, 8, 8, "#ce6742"),
      q(4, 7, 3, 2, "#ffa362"),
      q(3, 10, 10, 2, "#673846"),
      q(6, 10, 4, 2, "#8de6bd"),
      q(6, 3, 4, 3, "#9b93a5"),
      g(8, 3, 11, 1, "#ffd966"),
      q(11, 0, 2, 2, "#ffefb5"),
      !0
    );
  if (A === lV) {
    for (const B of [2, 11]) q(B, 8, 3, 7, M), q(B + 1, 9, 1, 5, "#dd8547");
    return (
      q(4, 11, 8, 1, "#a35b33"),
      q(0, 6, 16, 4, M),
      q(1, 7, 14, 2, "#c17239"),
      q(1, 7, 14, 1, "#ffdb83"),
      q(2, 4, 4, 3, "#41647e"),
      q(2, 4, 4, 1, "#a8e7e4"),
      g(9, 6, 13, 2, "#ffc460"),
      q(11, 2, 4, 2, "#6e94ac"),
      q(11, 2, 4, 1, "#d7f0e9"),
      !0
    );
  }
  if (A === mV || A === RV)
    return (
      q(3, 2, 10, 7, "#adcece"),
      q(4, 3, 8, 6, M),
      q(2, 7, 12, 7, "#447ea1"),
      q(1, 6, 14, 2, "#9bede9"),
      q(4, 8, 3, 5, "#85c4d2"),
      q(3, 13, 10, 2, "#8293ac"),
      A === RV && q(3, 6, 10, 2, "#2cbaff"),
      !0
    );
  if (A === _V) {
    for (let B = 3; B < V - 1; B += V > 16 ? 8 : 4)
      q(2, B - 1, 12, 4, M),
        q(3, B, 10, 2, "#ba5f2d"),
        q(3, B, 10, 1, "#ffa955");
    for (const B of [1, 11]) {
      q(B, 0, 4, V, M),
        q(B + 1, 1, 2, V - 2, "#df9241"),
        q(B + 1, 1, 1, V - 3, "#ffe7a0");
      for (let Q = 3; Q < V - 1; Q += V > 16 ? 8 : 4)
        q(B + 1, Q, 1, 1, "#60352b");
    }
    return !0;
  }
  if (A === vV)
    return (
      q(2, 5, 12, 10, M),
      q(3, 6, 10, 7, "#287482"),
      q(4, 6, 8, 2, "#70ffdf"),
      q(6, 1, 4, 10, M),
      q(7, 1, 2, 9, "#ffb438"),
      q(6, 0, 4, 2, "#fff2b0"),
      q(1, 13, 14, 2, "#8ca7b7"),
      !0
    );
  if (A === fq) {
    q(0, 8, 16, 7, M), q(1, 9, 14, 4, "#a24e27"), q(1, 9, 14, 1, "#ffbb6c");
    for (const B of [4, 11])
      q(B, 4, 1, 5, "#77c753"),
        q(B - 3, 3, 3, 3, "#70b641"),
        q(B + 1, 2, 3, 3, "#b7e95e");
    return !0;
  }
  return !1;
}
function aq(E, A) {
  const { w: V, h: q } = $(E),
    g = V * 26 - 6,
    M = q * 26 - 6,
    B = oq(A ? M : g, A ? g : M);
  A && (B.translate(M, 0), B.rotate(Math.PI / 2));
  const { box: Q, line: C } = X(B),
    I = "#111826",
    o = "#fff9ce";
  function i(D, G, U, a) {
    for (let s = -U; s <= U; s++) {
      const S = Math.floor(Math.sqrt((U + 0.35) ** 2 - s * s));
      Q(D - S, G + s, 2 * S + 1, 1, a);
    }
  }
  const h = ["#374055", "#63748b", "#92a9ba", "#d1e8ed", "#ffffff"],
    w = ["#773522", "#b85127", "#ee8040", "#ffb96a", "#ffe8a6"];
  if (
    [
      SILVER,
      CONTACTS,
      SENSOR,
      IRON,
      COAL,
      CHARCOAL,
      dq,
      Kq,
      eq,
      _V,
      vV,
      lV,
      mV,
      RV,
      fq,
    ].includes(E)
  )
    B.translate(2, 2), CB(B, E, M - 4);
  else if (E === jV) B.translate(2, 2), yo(B);
  else if (E === RA) {
    for (const [D, G] of [
      [9, 11],
      [5, 7],
      [8, 3],
    ]) {
      Q(D, G, 59, 8, I),
        Q(D + 1, G + 1, 57, 6, "#80402a"),
        Q(D + 1, G + 1, 56, 2, "#d38339");
      for (let U = 0; U < 5; U++) {
        const a = D + 6 + U * 10;
        Q(a, G + 1, 7, 1, "#ffb95d"),
          Q(a - 1, G + 3 + (U % 2), 5, 1, "#b55d2e"),
          Q(a + 3, G + 5, 4, 1, "#51282a");
      }
      i(D, G + 4, 4, I),
        i(D, G + 4, 3, "#ffbe6e"),
        i(D, G + 4, 2, "#ba652f"),
        Q(D - 1, G + 3, 2, 2, "#ffe690");
    }
    for (const D of [18, 51])
      Q(D, 2, 5, 17, I),
        Q(D + 1, 3, 3, 15, h[1]),
        Q(D + 1, 3, 3, 3, h[3]),
        Q(D + 1, 9, 3, 3, h[2]),
        Q(D + 2, 10, 1, 1, h[4]);
  } else if (E === PA || E === wE || E === Gg || E === IRON_INGOT) {
    const D =
      E === wE
        ? ["#87491c", "#d58010", "#ffb900", "#ffdf45", "#ffffbc"]
        : E === PA
          ? w
          : h;
    for (const G of E === Gg ? [8, 4, 0] : [4]) {
      for (let U = 0; U < 12; U++) {
        const a = 2 + Math.max(0, 6 - U);
        Q(a, G + U, 46 - 2 * a, 1, I),
          U &&
            U < 11 &&
            Q(
              a + 1,
              G + U,
              44 - 2 * a,
              1,
              D[U === 1 || U === 6 ? 3 : U < 6 ? 2 : U < 10 ? 1 : 0],
            );
      }
      Q(7, G + 6, 21, 1, D[4]),
        C(10, G + 2, 7, G + 5, D[3], 2),
        Q(34, G + 7, 7, 3, D[0]),
        Q(9, G + 8, 15, 1, D[2]);
    }
  } else if (E === VA) {
    Q(1, 2, 12, 14, I),
      Q(2, 3, 10, 12, "#9b5035"),
      Q(2, 3, 10, 2, "#ed9354"),
      Q(3, 6, 2, 2, I);
    for (let D = 0; D < 8; D++) {
      const G = (D * Math.PI) / 4,
        U = 11 + 6 * Math.cos(G),
        a = 11 + 6 * Math.sin(G);
      Q(U - 2, a - 2, 5, 5, I), Q(U - 1, a - 1, 3, 3, h[2]);
    }
    i(11, 11, 6, h[1]),
      i(11, 10, 5, h[3]),
      i(11, 11, 4, h[1]),
      i(11, 11, 3, I),
      C(1, 16, 6, 11, I, 3),
      C(1, 16, 6, 11, "#e49760", 2),
      C(4, 10, 7, 13, h[3], 2);
  } else if (E === mA) {
    for (const [D, G, U] of [
      [6, 13, 5],
      [14, 12, 4],
      [9, 9, 5],
      [9, 15, 3],
      [16, 16, 1],
    ])
      i(D, G, U, I),
        i(D, G, U - 1, "#783c2b"),
        i(D - 1, G - 1, Math.max(0, U - 2), "#ac6038"),
        Q(D - 2, G - U + 1, 3, 1, "#e39953"),
        Q(D + 1, G, 1, 2, "#582b26");
    Q(3, 7, 2, 2, "#ca7041"), Q(12, 3, 2, 1, "#f3ac66");
  } else if (mM(E)) B.translate(2, 2), Fo(B, mM(E));
  else if (nB(E)) jo(B, E, 2, 2);
  else if (E === oA || E === Aq)
    if (E === Aq)
      i(9, 11, 8, I),
        i(9, 11, 7, "#ad2634"),
        i(9, 10, 6, "#f84737"),
        Q(5, 8, 2, 3, "#ffbc67"),
        Q(6, 7, 2, 1, o),
        C(4, 3, 13, 6, "#457933", 2),
        C(6, 6, 13, 2, "#a5e849", 2),
        Q(9, 1, 2, 4, "#64992d");
    else {
      for (const [D, G, U] of [
        [12, 7, 1],
        [6, 10, -1],
        [13, 13, 1],
      ]) {
        for (let a = -5; a <= 5; a++) {
          const s = Math.min(4, 6 - Math.abs(a)),
            S = D - Math.floor(a * U * 0.6) - s;
          Q(S, G + a, s * 2, 1, I),
            Q(S + 1, G + a, s * 2 - 2, 1, a < 0 ? "#99db40" : "#459442");
        }
        C(D + 3 * U, G - 4, D - 4 * U, G + 5, "#dcff7e");
      }
      C(9, 10, 7, 18, "#c7e652", 2);
    }
  else if (E === Sq || E === pE || E === eM) {
    const D =
      E === pE
        ? w
        : E === Sq
          ? ["#1b2435", "#354554", "#537472", "#9ac4b2"]
          : ["#533778", "#9a7bb6", "#ded5df", "#ffffff"];
    for (let G = 12; G >= 7; G -= E === Sq ? 5 : 2)
      i(9, G, 7, I),
        i(9, G, 6, D[1]),
        i(9, G - 1, 5, D[2]),
        i(9, G - 1, 3, I),
        Q(6, G - 6, 5, 1, D[3]),
        E === pE && C(14, G, 18, G + 3, D[2], 2);
  } else if (E === qE || E === VV) {
    const D =
      E === VV
        ? ["#103979", "#1a71b3", "#30bfee", "#91faff"]
        : ["#562a86", "#9750d8", "#ce93fa", "#f8daff"];
    for (const [G, U, a, s] of [
      [9, 11, 27, -4],
      [35, 9, 28, 5],
      [21, 2, 38, 1],
      [31, 22, 20, 7],
      [13, 24, 17, -4],
    ])
      for (let S = 0; S < a; S++) {
        const K = Math.min(7, S, a - S - 1),
          l = G + Math.round(s * (0.5 - S / a));
        Q(l - K, U + S, 2 * K + 1, 1, I),
          K > 0 &&
            (Q(l - K + 1, U + S, K, 1, D[S < 8 ? 3 : S < a - 5 ? 2 : 1]),
            Q(l + 1, U + S, K - 1, 1, D[S < 8 ? 2 : S < a - 5 ? 1 : 0]),
            K > 4 && Q(l - K + 2, U + S, 1, 1, D[3]));
      }
  } else if (E === Lq) {
    const D = ["#15634c", "#42be79", "#98ffad", "#153c3d"];
    for (const [G, U, a] of [
      [9, 10, 8],
      [13, 13, 5],
      [6, 8, 5],
    ]) {
      i(G, U, a, I);
      for (let s = a - 1; s >= 0; s--) i(G, U, s, D[s % 4]);
    }
  } else {
    const D =
      E === HA
        ? ["#983f0e", "#d8790c", "#ffae14", "#ffe761", o]
        : E === yq
          ? h
          : E === rq
            ? ["#92751d", "#d5aa2c", "#f5e945", "#ffff8b", o]
            : w;
    for (const [G, U, a] of V === 2
      ? [
          [9, 12, 6],
          [31, 10, 8],
          [20, 8, 8],
          [24, 14, 5],
          [39, 13, 4],
        ]
      : [
          [6, 13, 5],
          [12, 8, 6],
          [13, 14, 4],
        ]) {
      for (let s = -a; s <= a; s++) {
        const S = Math.min(a, Math.floor(a * 1.35) - Math.abs(s)),
          K = G - S;
        Q(K, U + s, S * 2 + 1, 1, I),
          Math.abs(s) < a &&
            (Q(K + 1, U + s, S * 2 - 1, 1, D[s < 0 ? 2 : 1]),
            Q(G + S - 2, U + s, 2, 1, D[s < 0 ? 1 : 0]),
            s < 0 && Q(K + 1, U + s, S, 1, D[3]));
      }
      C(G - a + 2, U - 2, G - 2, U - a + 2, D[4], 2);
    }
  }
  return (
    (B.canvas.style.width = B.canvas.width * 2 + "px"),
    (B.canvas.style.height = B.canvas.height * 2 + "px"),
    B.canvas
  );
}
function JB(E) {
  const A = document.createElement("canvas");
  return (
    (A.width = A.height = 16),
    (A.ariaHidden = "true"),
    DE(
      A.getContext("2d"),
      E === "split"
        ? "plank"
        : E === "bed"
          ? fq
          : E === "charcoal"
            ? CHARCOAL
            : E,
    ),
    A
  );
}
function DE(E, A) {
  const { box: V, line: q } = X(E),
    g = "#090e1a",
    M = "#ffefb5",
    B = typeof A == "string" ? (IE(A) ? A : void 0) : mM(A);
  if (B) return Fo(E, B);
  if (!(typeof A == "number" && CB(E, A)))
    if (A === iE) to(E, 0, 0);
    else if (A === "lens")
      V(1, 4, 14, 8, g),
        V(4, 1, 8, 14, g),
        V(2, 3, 12, 10, "#c36836"),
        V(4, 2, 8, 12, "#ffb35a"),
        V(3, 5, 10, 6, "#5f301e"),
        V(5, 3, 6, 10, "#5f301e"),
        V(4, 5, 8, 6, "#47a6c4"),
        V(5, 4, 6, 8, "#82e1ed"),
        q(5, 8, 8, 5, "#fffada", 2),
        V(9, 9, 2, 2, "#357eaa");
    else if (A === "lining") {
      V(0, 2, 16, 13, g);
      for (const Q of [1, 11])
        for (const C of [3, 7, 11])
          V(Q, C, 4, 3, "#c35331"), V(Q, C, 4, 1, "#ffa75a");
      V(6, 11, 4, 3, "#c35331"),
        V(6, 6, 4, 4, "#ff693b"),
        V(7, 4, 2, 5, "#ffc549"),
        V(7, 8, 2, 2, M);
    } else if (A === "collar") {
      V(0, 4, 16, 8, g), V(2, 2, 12, 12, g);
      V(1, 5, 14, 6, "#706598"), V(3, 3, 10, 10, "#ad99ce");
      V(4, 3, 8, 2, "#f1e7ff"), V(4, 6, 8, 5, g);
      V(5, 7, 6, 2, "#ffae3c"), V(1, 7, 2, 2, M), V(13, 7, 2, 2, M);
    } else if (A === "array") {
      V(2, 0, 12, 16, g);
      for (const i of [3, 10]) {
        V(i, 1, 3, 14, "#a35227"), V(i, 1, 1, 14, "#ffab42");
      }
      for (const j of [2, 7, 12])
        V(5, j, 6, 2, "#48bdb6"), V(6, j, 4, 1, "#b0ffef");
    } else if (A === "counterweight") {
      V(5, 0, 6, 6, g),
        V(6, 1, 4, 4, "#f2a64a"),
        V(7, 2, 2, 2, g),
        V(1, 4, 14, 12, g);
      for (const Q of [5, 8, 11])
        V(2, Q, 12, 3, "#526780"), V(2, Q, 11, 1, "#cad4df");
      for (const Q of [4, 10]) V(Q, 5, 2, 10, "#ef9538");
    } else if (A === "checkpoint" || A === "ballast") {
      if (
        (V(1, 12, 14, 4, g),
        V(2, 13, 12, 2, "#8097a4"),
        V(4, 4, 8, 9, g),
        V(5, 5, 6, 7, "#087885"),
        V(6, 6, 4, 2, "#acfff0"),
        V(7, 8, 2, 3, "#acfff0"),
        V(7, 1, 2, 4, "#ffb438"),
        V(6, 0, 4, 2, "#fff2b0"),
        A === "ballast")
      )
        for (const Q of [0, 6, 12])
          V(Q, 12, 4, 4, "#637998"), V(Q, 12, 4, 1, "#c9e6ef");
      return;
    } else if (A === "bench") CB(E, lV);
    else if (typeof A == "number" && Pg(A)) JC(E, A, 0, 0);
    else if (A === Gg)
      for (const Q of [8, 4])
        V(0, Q + 1, 15, 5, g),
          V(1, Q + 1, 13, 4, "#586e98"),
          V(3, Q, 12, 3, "#a6c8e3"),
          V(4, Q, 10, 1, "#e2feff"),
          V(2, Q + 2, 11, 1, "#83adc7"),
          V(3, Q + 3, 1, 1, g),
          V(11, Q + 3, 1, 1, g);
    else if (A === Sq) {
      for (const [Q, C] of [
        [14, g],
        [12, "#dc852c"],
        [10, "#ffc450"],
        [8, "#895131"],
        [6, g],
      ]) {
        const I = (16 - Q) / 2;
        V(I + 2, I, Q - 4, Q, C), V(I, I + 2, Q, Q - 4, C);
      }
      V(5, 2, 6, 1, M), V(2, 5, 1, 5, M);
    } else if (A === pE) {
      V(0, 4, 16, 8, g);
      for (const Q of [1, 12])
        V(Q, 2, 3, 12, "#628b8a"), V(Q, 2, 2, 8, "#90efdb");
      for (let Q = 4; Q < 12; Q += 2)
        V(Q, 4, 2, 8, "#a54b37"), V(Q, 4, 1, 7, "#ff9348"), V(Q, 5, 1, 2, M);
      V(9, 12, 2, 3, "#fb8b42"), V(11, 14, 4, 1, "#ffcb71");
    } else if (A === eM) {
      V(4, 1, 8, 14, g), V(5, 2, 6, 12, "#7864a2");
      for (let Q = 2; Q < 14; Q += 4)
        V(2, Q, 12, 3, "#bc94eb"),
          V(3, Q, 9, 2, "#efe0ff"),
          V(4, Q, 2, 3, "#ffffff");
      V(5, 1, 6, 1, "#cab6f5"), V(6, 2, 4, 1, "#412551");
    } else if (A === "heat" || A === "arc") {
      const Q = A === "heat",
        C = Q ? "#ff8b38" : "#51e9de";
      V(2, 1, 12, 11, g), V(4, 11, 8, 3, g), V(6, 14, 4, 2, g);
      for (let I = 0; I < 5; I++) {
        const o = Math.max(0, I - 2);
        V(3 + o, 2 + I * 2, 10 - 2 * o, 3, "#536888"),
          V(3 + o, 2 + I * 2, 10 - 2 * o, 1, "#97b3cd");
      }
      if ((V(6, 11, 4, 3, C), Q)) for (const I of [4, 7, 10]) V(I, 4, 2, 5, C);
      else q(9, 3, 6, 7, C, 2), q(6, 7, 9, 7, C, 2), q(9, 7, 6, 11, C, 2);
    } else if (A === "plank" || A === jV) yo(E);
    else if (A === RA)
      for (const [Q, C] of [
        [2, 9],
        [7, 10],
        [4, 5],
      ])
        q(Q, C, Q + 4, C - 4, g, 5),
          V(Q, C + 1, 5, 4, "#7c3821"),
          V(Q + 1, C, 3, 5, "#ffbb6c"),
          V(Q, C + 1, 5, 3, "#ef9848"),
          V(Q + 2, C + 2, 1, 1, "#a65026"),
          q(Q + 1, C - 1, Q + 4, C - 4, "#de8847"),
          q(Q + 5, C + 2, Q + 8, C - 1, "#954728");
    else if (A === mA)
      V(1, 2, 14, 12, "#8e4629"),
        V(1, 2, 14, 2, "#d58c4f"),
        V(4, 5, 3, 2, "#bf6736"),
        V(10, 9, 2, 2, "#68331e");
    else if (typeof A == "number" && nB(A)) jo(E, A);
    else if (A === Aq)
      V(2, 5, 12, 8, "#aa2732"),
        V(4, 4, 8, 10, "#c5302c"),
        V(3, 5, 10, 6, "#fa4934"),
        V(4, 6, 3, 2, "#ffb966"),
        V(5, 3, 7, 2, "#6bc449"),
        V(8, 1, 2, 5, "#bde252");
    else if (A === "bucket") CB(E, mV);
    else if (typeof A == "number") {
      const [Q, C, I] =
        A === IRON_INGOT
          ? ["#46586d", "#91a8be", "#f0f8ff"]
          : A === oA
            ? ["#336039", "#8cd13f", "#e3ff66"]
            : A === VA
              ? ["#8e3b24", "#ae8366", "#cfdce1"]
              : A === HA || A === wE
                ? ["#c76a0e", "#ffbd26", "#fff99c"]
                : A === VV
                  ? ["#2779aa", "#44e0fa", "#c8ffff"]
                  : ["#a3462e", "#ed8348", "#ffcb88"];
      if (A === PA || A === wE || A === IRON_INGOT)
        V(2, 7, 13, 6, Q),
          V(3, 5, 11, 5, C),
          V(4, 4, 9, 2, I),
          V(2, 9, 13, 1, I);
      else
        for (const [o, i, h] of [
          [2, 6, 6],
          [8, 2, 6],
          [7, 9, 5],
        ])
          V(o - 1, i + 1, h + 2, h - 1, g),
            V(o, i, h, h, Q),
            V(o + 1, i - 1, h - 2, h, C),
            q(o + 1, i + 2, o + h - 2, i, I),
            V(o + 2, i, 2, 1, "#ffffff");
    } else if (A === "pack")
      V(6, 1, 5, 4, "#9b5135"),
        V(3, 4, 11, 11, "#974535"),
        V(3, 4, 11, 4, "#ffb145"),
        V(4, 9, 9, 4, "#ec8046"),
        V(7, 7, 3, 3, M);
    else if (A === "copper" || A === "steel" || A === "tip") {
      V(0, 4, 5, 9, g), V(1, 5, 4, 7, "#668698"), V(1, 6, 3, 2, "#d7f0ff");
      for (let Q = 0; Q < 6; Q++) {
        const C = 4 + 2 * Q;
        V(C, 2 + Q, 2, 13 - 2 * Q, g),
          V(
            C,
            3 + Q,
            2,
            11 - 2 * Q,
            A === "steel"
              ? Q % 2
                ? "#698ba3"
                : "#adcad8"
              : Q % 2
                ? "#b95a34"
                : "#f18f45",
          ),
          V(
            C,
            4 + Q,
            2,
            Math.min(3, 10 - 2 * Q),
            A === "tip"
              ? "#eaadff"
              : A === "steel"
                ? "#ecffff"
                : Q % 2
                  ? "#ffb35c"
                  : "#ffeba1",
          );
      }
    } else if (A === "drill") {
      V(1, 4, 8, 8, "#d97929"),
        V(1, 4, 8, 4, "#ffd351"),
        V(3, 11, 4, 4, "#748aa5");
      for (let Q = 0; Q < 6; Q++)
        V(
          9 + Q,
          4 + Math.floor(Q / 2),
          1,
          8 - Q,
          Q % 2 ? "#aabdd4" : "#e7eee6",
        );
    } else if (A === "scanner") {
      for (let Q = 0; Q < 3; Q++)
        q(2 + Q * 2, 3 + Q * 2, 7, 7, "#6ceccb"),
          q(8, 7, 14 - Q * 2, 3 + Q * 2, "#6ceccb");
      V(7, 6, 2, 9, "#abc8d0"), V(4, 13, 8, 2, "#7292a1");
    } else if (A === "drive")
      for (let Q = 0; Q < 2; Q++)
        V(1 + Q * 8, 2, 5, 12, "#719bb7"),
          V(2 + Q * 8, 4, 3, 6, M),
          V(1 + Q * 8, 11, 7, 3, "#d47833");
    else {
      for (let Q = 0; Q < 4; Q++) V(3, 2 + Q * 4, 11, 2, "#d9893d");
      for (const Q of [2, 12]) V(Q, 1, 2, 15, A === "rungs" ? "#ff8b57" : M);
    }
}
const pC = {
  sulphur: [
    rq,
    "Sulphur",
    "Yellow crystals with a familiar smell.",
    "Combines with biomass to make rubber seals.",
  ],
  malachite: [
    Lq,
    "Malachite",
    "Green bands of copper mineral.",
    "Processed into copper coils.",
  ],
  wolfram: [
    yq,
    "Wolfram",
    "Unusually dense, even for the bottom of a mine.",
    "Pressed into heat-resistant plates.",
  ],
  fluorite: [
    qE,
    "Fluorite",
    "A brittle crystal with a glassy sheen.",
    "Processed into ceramic sleeves.",
  ],
  ladder: [
    _V,
    "Ladder kit",
    "Flat-packed for the long climb home.",
    "Drag vertically to place one kit per new section. Verksta adds a freight pipe to the right rail.",
  ],
  bench: [
    lV,
    "Folding bench",
    "Bea’s portable workshop.",
    "Unfold on 2 level blocks to craft supplies and upgrades.",
  ],
  bucket: [
    mV,
    "Empty bucket",
    "Still holds water.",
    "Equip and click water to fill it.",
  ],
  drink: [
    Kq,
    "Drinking water",
    "The last mouthful still crunches.",
    "Equip and left-click to recover up to " + drinkHP + " HP.",
  ],
  silver: [
    SILVER,
    "Silver",
    "The company prefers it in small change.",
    "Mine with copper. Smelt and press 2 silver with 1 fuel for contacts.",
  ],
  "silver contacts": [
    CONTACTS,
    "Silver contacts",
    "For internal communication only.",
    "Place between two scrap at the bench for a vibration sensor.",
  ],
  sensor: [SENSOR, OM.sensor.name, OM.sensor.flavor, OM.sensor.effect],
  sounding: [
    eq,
    "Seismic charge",
    "The casing cracks. The whole valley answers.",
    "Use underground to reveal tunnels and deposits within 12 m.",
  ],
  waterBucket: [
    RV,
    "Water bucket",
    "A very small reservoir.",
    "Left-click open air to pour or a dry bed to water. Makes 8 drinks with 2 sand and 1 gravel.",
  ],
  checkpoint: [
    vV,
    "Checkpoint kit",
    "A return ticket to the surface.",
    "Builds an underground travel stop.",
  ],
  seeds: [
    dq,
    "Tomato seeds",
    "Emergency rations. Allow 1 growing season for preparation.",
    "Seeds the last lesson bed or one grow bed at the bench.",
  ],
  bed: [
    fq,
    "Grow bed",
    "A little patch of Mellanland under glass.",
    "Set on 2 level blocks with 3 clear above. Water with a full bucket.",
  ],
  plank: [
    jV,
    "Planks",
    "Timber cut to a standard length.",
    "Builds platforms, ladders, and buildings.",
  ],
  wood: [
    RA,
    "Wood",
    "Locally sourced. Legal status pending.",
    "Saw into 3 planks or burn as furnace fuel.",
  ],
  scrap: [
    VA,
    "Scrap",
    "Reclaimed metal with a few good years left.",
    "Builds machinery, belts, ladders, and rig upgrades.",
  ],
  iron: [
    IRON,
    "Iron",
    "Rust included at no extra charge.",
    "Mine with copper. Smelt 2 iron with 1 fuel for an ingot.",
  ],
  "iron ingot": [
    IRON_INGOT,
    "Iron ingot",
    "Stamped and ready for further stamping.",
    "Use two with coal and scrap for a steel drill bit.",
  ],
  copper: [
    CA,
    "Copper",
    "A reddish metal that conducts heat and electricity.",
    "2 copper smelt into 1 ingot. 1 copper makes 3 ladder kits.",
  ],
  "copper ingot": [
    PA,
    "Copper ingot",
    "Refined copper pressed into a solid bar.",
    "Fits drills, scanners, and other rig upgrades.",
  ],
  sand: [
    JV,
    "Sand",
    "Fine grains from a buried riverbed.",
    "Falls without support. Use for drinking water or fire with 1 fuel in Verksta to make Glass.",
  ],
  gravel: [
    AV,
    "Gravel",
    "Rounded stones worn smooth by running water.",
    "Falls without support. Crush into Sand, or fire with 1 fuel to make a Paver.",
  ],
  clay: [
    mq,
    "Clay",
    "Fine red earth from the banks of an old aquifer.",
    "Holds its shape. Use in seismic charges or fire with 1 fuel in Verksta to make a Brick.",
  ],
  stone: [
    zV,
    "Stone",
    "A solid block with a freshly split face.",
    "Requires a copper bit. Crush into Gravel, or use as checkpoint ballast.",
  ],
  glass: [
    NV,
    "Glass",
    "River sand fused into a clear pane.",
    "Used in framed windows, mine lanterns, brick hearths, and survey lenses.",
  ],
  brick: [
    Rq,
    "Brick",
    "Red clay fired into hard masonry.",
    "Used in wall panels, hearths, and furnace lining.",
  ],
  paver: [
    Fq,
    "Paver",
    "Gravel bonded under heat and pressure.",
    "Used in fast walkways, hearths, and ladder counterweights.",
  ],
  dirt: [
    mA,
    "Dirt",
    "A little piece of Mellanland.",
    "Place 1 block to fill a gap or displace water.",
  ],
  biomass: [
    oA,
    "Biomass",
    "A soft mass of plant fibres.",
    "Fuels furnaces, binds rubber seals, and powers seismic charges.",
  ],
  coal: [
    COAL,
    "Coal",
    "The old shift left the lights on.",
    "One furnace batch per lump. Found in old workings and deep roots.",
  ],
  charcoal: [
    CHARCOAL,
    "Charcoal",
    "Wood with the paperwork burned off.",
    "Make 2 at a folding bench from 2 wood. Burns once per batch.",
  ],
  fuel: [
    "fuel",
    "Fuel",
    "Wood, biomass, coal or charcoal.",
    "Supplies heat to the furnace.",
  ],
  "copper coil": [
    pE,
    "Copper coil",
    "A tightly wound length of copper wire.",
    "Used in drill motors and electrical protection.",
  ],
  "wolfram plate": [
    Gg,
    "Wolfram plate",
    "Dense metal pressed into a heat-resistant sheet.",
    "Used in heat baffles and drill motors.",
  ],
  "rubber seal": [
    Sq,
    "Rubber seal",
    "A flexible gasket made from treated biomass.",
    "Seals the heat baffle against hot gases.",
  ],
  "ceramic sleeve": [
    eM,
    "Ceramic sleeve",
    "An insulating sheath for exposed wiring.",
    "Fits the insulated harness.",
  ],
  "coil shell": [
    iE,
    "Coil shell",
    "A river snail preserved in a tight spiral.",
    "A fossil specimen worth 36 ¤ at freight.",
  ],
  gold: [
    HA,
    "Gold",
    "A dense, soft metal with a yellow lustre.",
    "1 gold smelts into 1 gold ingot.",
  ],
  "gold ingot": [
    wE,
    "Gold ingot",
    "Refined gold pressed into a solid bar.",
    "Worth more as freight than raw gold.",
  ],
  azurite: [
    VV,
    "Azurite",
    "A deep blue mineral prized for its colour.",
    "Sold as unprocessed freight.",
  ],
  tomato: [
    Aq,
    "Tomato",
    "Bea insists it counts as a proper lunch.",
    "Equip and left-click to recover up to 30 HP.",
  ],
};
for (const E of gC) {
  const { flavor: A, effect: V } = PB[E];
  pC[OV[E].toLowerCase()] = [XV[E], OV[E], A, V];
}
const Lo = new Map(Object.values(pC).map((E) => [E[0], E]));
function eo(E) {
  return Lo.get(E)?.[3] ?? $(E).name;
}
let QM;
function sg(E, A, V, q) {
  const g = Lo.get(A);
  if (!g) return;
  const [, M, B, Q] = g,
    C = typeof A == "number" ? $(A) : void 0,
    I =
      q ??
      (C ? "Stack " + C.stack + (C.price ? " · " + freightRate(C) : "") : "");
  E.setAttribute("aria-description", [B, V ?? Q, I].join(" "));
  let o;
  function i() {
    o?.remove(), o === QM && (QM = void 0), (o = void 0);
  }
  function h() {
    if (!E.isConnected) return;
    QM?.remove();
    const w = document.createElement("div");
    (o = QM = w),
      (w.className = "materialTip"),
      (w.popover = "manual"),
      (w.role = "tooltip");
    const D = document.createElement("strong"),
      G = document.createElement("i"),
      U = document.createElement("div");
    if (
      ((D.textContent = M),
      (G.textContent = B),
      tM(U, V ?? Q),
      w.append(D, G, U),
      I)
    ) {
      const S = document.createElement("div");
      (S.className = "itemFoot"), tM(S, I), w.append(S);
    }
    document.body.append(w), w.showPopover();
    const a = E.getBoundingClientRect();
    w.style.left =
      Math.max(
        5,
        Math.min(
          innerWidth - w.offsetWidth - 5,
          a.left + (a.width - w.offsetWidth) / 2,
        ),
      ) + "px";
    const s =
      a.top > w.offsetHeight + 8 ? a.top - w.offsetHeight - 6 : a.bottom + 6;
    w.style.top =
      Math.max(5, Math.min(innerHeight - w.offsetHeight - 5, s)) + "px";
  }
  E.addEventListener("pointerenter", (w) => {
    w.pointerType === "mouse" && !w.buttons && h();
  }),
    E.addEventListener("focus", () => {
      E.matches(":focus-visible") && h();
    });
  for (const w of ["pointerleave", "pointerdown", "blur", "keydown"])
    E.addEventListener(w, i);
}
if (typeof document < "u") {
  const E = () => QM?.remove();
  for (const A of ["scroll", "close", "keydown", "pointerdown"])
    document.addEventListener(A, E, !0);
}
function yw(E, A, V) {
  return A === mA
    ? E.dirt
    : A === "fuel"
      ? packFuel(E) + (V ? E.works.fuel : 0)
      : E.amount(Number(A)) + (V ? E.works.stored(Number(A)) : 0);
}
function cB(E, A, V) {
  const q = document.createElement("canvas");
  (q.className = "material"),
    (q.width = q.height = 16),
    q.setAttribute("role", "img"),
    q.setAttribute("aria-label", A),
    DE(q.getContext("2d"), E === "fuel" ? oA : E);
  const g = document.createElement("span");
  return (
    (g.className = "materialWrap"),
    g.append(q),
    sg(q, E, V),
    (q.tabIndex = 0),
    g
  );
}
function tB(E, A, V, q = !1) {
  const g =
    A +
    "|" +
    [
      V.planks,
      V.dirt,
      V.amount(JV),
      V.amount(AV),
      V.amount(mq),
      V.amount(zV),
      ...LE.flatMap((Q) => [V.amount(Q.ore), V.amount(Q.id)]),
      V.amount(VA),
      V.amount(CA),
      V.amount(IRON),
      V.amount(IRON_INGOT),
      V.amount(oA),
      V.amount(COAL),
      V.amount(CHARCOAL),
      V.amount(RA),
      V.amount(HA),
      V.works.stored(HA),
      V.amount(wE),
      V.amount(PA),
      V.works.stock,
      V.works.fuel,
      V.works.ore,
    ].join();
  if (E.dataset.cost === g) return;
  (E.dataset.cost = g), E.replaceChildren();
  const M = A.indexOf("→");
  let B = 0;
  for (const Q of A.matchAll(
    /\b(\d+) (planks?|wood|scrap|gold ingots?|gold|copper ingots?|iron ingots?|iron|copper coil|wolfram plate|rubber seal|ceramic sleeve|copper|biomass|coal|charcoal|dirt|sand|gravel|clay|stone|fuel|sulphur|malachite|wolfram|fluorite)\b/gi,
  )) {
    const [C, I, , o] =
        pC[
          Q[2]
            .toLowerCase()
            .replace(/^(plank|gold ingot|copper ingot|iron ingot)s$/, "$1")
        ],
      i = yw(V, C, q),
      h = M < 0 || Q.index < M,
      w = document.createElement("span");
    (w.className = "quantity" + (h && i < +Q[1] ? " short" : "")),
      w.append(h ? i + "/" + Q[1] : Q[1], cB(C, I, o)),
      E.append(A.slice(B, Q.index), w),
      (B = Q.index + Q[0].length);
  }
  E.append(A.slice(B));
}
const aA = "#0b1626",
  $V = "#ffc04c",
  vq = "#8dfcdc",
  Tq = "#53677b",
  Hq = "#a5c1c5";
function Lw(E, A, V) {
  const { box: q, line: g, glow: M } = X(E);
  if (!A.built) {
    for (const Q of [-36, 33])
      q(Q, -19, 4, 19, aA),
        q(Q + 1, -18, 2, 17, "#ac6337"),
        q(Q, -19, 4, 4, $V);
    for (let Q = 0; Q < 68; Q += 8) q(-32 + Q, -11, 5, 2, "#ffec9d");
    q(-10, -31, 21, 19, aA),
      q(-8, -29, 17, 15, "#2d595b"),
      q(-5, -23, 11, 3, vq),
      q(-1, -27, 3, 11, vq);
    return;
  }
  const B = A.running || A.pressing || A.transport;
  q(-33, -45, 66, 45, aA), q(-31, -44, 62, 43, "#216364");
  for (let Q = -30; Q < 31; Q += 5)
    q(Q, -42, 2, 41, "#338886"), q(Q + 2, -41, 1, 39, "#184459");
  q(17, -70, 11, 32, aA),
    q(19, -69, 7, 30, "#a24e35"),
    q(19, -69, 2, 26, "#e18045");
  for (let Q = 0; Q < 3; Q++) q(16, -71 + Q * 8, 13, 3, Tq);
  if (B)
    for (let Q = 0; Q < 6; Q++) {
      const C = (V * 12 + 4 * Q) % 24;
      q(
        20 + C * 0.4,
        -73 - C,
        5 + Math.round(C / 5),
        4,
        C < 16 ? "#ffebc99a" : "#ffecc346",
      );
    }
  for (let Q = 0; Q < 15; Q++)
    q(-36 + Q, -43 - Q, 73 - Q * 2, 2, aA),
      Q > 1 &&
        q(-36 + Q, -42 - Q, 73 - Q * 2, 1, Q % 4 === 0 ? "#874436" : "#c95b36");
  q(-22, -59, 45, 3, "#ffac58"),
    q(-37, -44, 75, 4, aA),
    q(-36, -44, 73, 2, "#f38747"),
    q(-14, -38, 29, 38, aA),
    q(-11, -33, 23, 33, "#0e3346");
  for (let Q = 0; Q < 6; Q++) {
    q(-11 + Q, -33 + Q, 23 - 2 * Q, 1, Q % 2 ? "#246574" : "#22808c");
    for (const C of [-1, 1])
      q(C * (11 - Q), -33 + Q, 1, 33 - Q, Q % 2 ? "#265161" : "#206e7d");
  }
  q(-9, -38, 19, 2, vq), M(0, -37, 13, "#43ffc788");
  for (const Q of [-28, 17])
    q(Q, -32, 12, 16, aA),
      q(Q + 2, -30, 8, 11, B ? "#ff9944" : "#81c3cc"),
      q(Q + 2, -30, 8, 3, B ? "#fff095" : "#e0ffeb"),
      q(Q + 5, -30, 2, 12, aA),
      q(Q, -25, 12, 2, aA);
  for (let Q = -13; Q < 12; Q += 6) g(Q, -1, Q + 2, -3, $V, 2);
}
const eA = 32,
  xg = 10;
function IB(E, A, V = 0, q = 0, g = !1) {
  const { box: M, line: B, glow: Q } = X(E);
  if (A === "input" || A === "output") {
    const C = A !== "output",
      I = C ? "#86e783" : "#92ccff";
    M(2, 2, 28, 28, aA),
      M(4, 4, 24, 24, C ? "#2a6053" : "#345683"),
      M(5, 5, 22, 2, I),
      M(6, 9, 20, 15, aA);
    for (const w of [4, 25]) M(w, 24, 3, 3, Hq);
    const o = C ? 7 : 22;
    M(9, o, 14, 4, C ? "#cc773d" : "#bb633e"),
      M(10, o, 12, 2, C ? "#ffd77c" : "#ffb388");
    const i = C ? 21 : 10,
      h = C ? 1 : -1;
    M(14, C ? 12 : 11, 4, 9, I),
      B(10, i - h * 5, 15, i, I, 2),
      B(21, i - h * 5, 16, i, I, 2),
      g && Q(16, 16, 16, I + "70");
  } else if (A === "remove")
    B(6, 5, 23, 22, aA, 5),
      B(6, 22, 23, 5, aA, 5),
      B(7, 6, 24, 23, "#ff8b74", 3),
      B(7, 23, 24, 6, "#ff8b74", 3);
  else if (A === "conveyor") {
    M(0, 7, 32, 18, aA), M(0, 8, 32, 15, Tq), M(0, 10, 32, 11, "#1c2a3a");
    for (let C = -4; C < 29; C += 6) M(C + 4, 11, 3, 9, "#354759");
    B(13, 11, 17, 15, $V, 2), B(17, 15, 13, 19, $V, 2);
  } else if (A === "crusher") {
    M(3, 3, 26, 21, aA), M(4, 4, 24, 7, "#705a91");
    for (let C = 0; C < 5; C++)
      M(5 + C, 5 + C, 22 - 2 * C, 1, "#2d293f"),
        M(4 + C, 5 + C, 2, 1, "#c7a6eb"),
        M(26 - C, 5 + C, 2, 1, "#bb8ecf");
    M(2, 2, 28, 2, "#d7bafa"), M(4, 12, 24, 10, "#392c51");
    for (const C of [10, 22]) {
      const I = q * Math.PI * 8 * (C === 10 ? 1 : -1);
      for (let o = 0; o < 8; o++) {
        const i = (o * Math.PI) / 4 + I;
        M(
          C + Math.round(Math.cos(i) * 5) - 1,
          15 + Math.round(Math.sin(i) * 5),
          3,
          3,
          Hq,
        );
      }
      M(C - 4, 12, 9, 9, Tq),
        M(C - 3, 13, 7, 7, "#9b8cb9"),
        M(C - 2, 14, 5, 5, aA),
        M(C - 1, 15, 3, 3, $V);
    }
    if (q) {
      M(14, 5 + Math.floor(q * 4), 4, 3, Hq);
      for (let C = 0; C < 3; C++)
        M(12 + C * 4, 22 + Math.floor((q * 18 + C) % 4), 2, 2, "#e5cbaa");
    }
    M(5, 26, 22, 4, aA),
      M(6, 27, 20, 2, "#775995"),
      M(6, 27, Math.round(q * 20), 2, $V);
  } else if (A === "furnace") {
    M(3, 8, 26, 22, aA), M(5, 9, 22, 18, "#8b3c2a");
    for (const C of [6, 19])
      M(C, 1, 8, 11, aA),
        M(C + 1, 3, 6, 8, "#b65532"),
        M(C + 1, 3, 2, 6, "#ff8946"),
        M(C - 1, 2, 10, 2, Tq),
        M(C, 1, 8, 1, Hq);
    M(2, 8, 28, 5, aA),
      M(3, 9, 26, 2, "#ffb057"),
      M(5, 12, 22, 13, "#cc5732"),
      M(8, 14, 16, 12, aA),
      M(10, 16, 12, 8, "#50212b");
    for (const C of [5, 25]) M(C, 16, 2, 9, "#783427");
    if (q || g) {
      for (let C = 0; C < 12; C++) {
        const I = Math.round(5 + 3 * Math.sin(V * 13 + C * 5));
        M(10 + C, 24 - I, 1, I, "#fa5726"),
          M(10 + C, 24 - Math.ceil(I / 2), 1, Math.ceil(I / 2), $V);
      }
      Q(16, 21, 15, "#ff853560");
    }
    M(5, 26, 22, 2, Tq),
      M(6, 26, Math.round(q * 20), 2, $V),
      g &&
        (M(9, 24, 14, 5, aA),
        M(10, 24, 12, 3, "#ff8016"),
        M(10, 24, 12, 1, "#fffbab"));
  } else {
    M(3, 4, 26, 26, aA), M(5, 6, 22, 21, "#1d3344");
    for (const I of [5, 24]) M(I, 5, 3, 21, "#468e93"), M(I, 8, 1, 17, Hq);
    const C = Math.round(7 * Math.sin(q * Math.PI));
    M(13, 8, 6, 6 + C, Tq),
      M(14, 8, 2, 5 + C, Hq),
      M(9, 13 + C, 14, 4, aA),
      M(9, 13 + C, 14, 2, "#71d9c3"),
      M(2, 2, 28, 7, aA),
      M(3, 3, 26, 4, "#47b5ac"),
      M(3, 3, 26, 1, vq),
      M(4, 24, 24, 4, Tq),
      M(4, 24, 24, 1, Hq);
    for (let I = 6; I < 26; I += 5) B(I, 27, I + 2, 25, $V, 2);
    q && M(11, 21, 10, 3, "#ff8842");
  }
}
const QQ = {
  rock: "#e1c4ff",
  crushed: "#ffd966",
  feed: vq,
  ore: "#fda069",
  fuel: $V,
  hot: "#ff875a",
  mould: "#ff875a",
  goods: vq,
  store: "#89cfff",
};
function feederColor(destination) {
  return destination === "Fuel"
    ? QQ.fuel
    : destination === "Material"
      ? QQ.ore
      : destination === "Crusher"
        ? QQ.rock
        : QQ.feed;
}
function ew(E, A, V, q, g, M, B = !1, Q = -1, C = 0) {
  const { box: I, line: o, glow: i } = X(E);
  function h(s, S, K) {
    E.beginPath();
    for (const l of Ug(s, K).edges) {
      const { dx: p, dy: R } = l,
        j = ((S % kA) + l.x) * eA - p,
        T = (Math.floor(S / kA) + l.y) * eA - R;
      E.moveTo(j - (R * eA) / 2, T - (p * eA) / 2),
        E.lineTo(j + (R * eA) / 2, T + (p * eA) / 2);
    }
    E.stroke();
  }
  function w(s, S, K = !1, l = 0) {
    const { tiles: p, width: R, height: j, ports: T } = Ug(s, l),
      x = R === 2 && j === 2 && p.length === 4,
      L = x ? 2 * eA : eA,
      P = (S % kA) * eA,
      H = Math.floor(S / kA) * eA,
      W = A.furnaces.find((J) => J.at === S),
      m = A.crushers.find((J) => J.at === S),
      c = A.presses.find((J) => J.at === S),
      Z = A.bin(S),
      r =
        s === "input"
          ? vq
          : s === "output"
            ? "#86c6ff"
            : s === "press"
              ? "#6cdecb"
              : "#ff995d";
    if ((E.save(), E.translate(P, H), x)) {
      I(1, 1, 62, 62, aA),
        I(2, 2, 60, 60, "#566e80"),
        I(3, 3, 58, 58, "#273d50"),
        I(4, 4, 56, 1, Hq),
        I(4, 57, 56, 3, "#152535");
      for (const J of [5, 56])
        for (const n of [6, 54]) I(J, n, 3, 3, aA), I(J, n, 2, 2, Hq);
      for (let J = 12; J < 53; J += 4) I(J, 55, 2, 3, "#0c1826");
    } else
      for (const J of p) {
        const n = J.x * eA,
          d = J.y * eA;
        I(n, d, eA, eA, aA),
          I(n + 1, d + 1, eA - 2, eA - 2, Tq),
          I(n + 2, d + 2, eA - 4, eA - 4, "#273d50");
      }
    E.save(), E.translate(L / 2, L / 2), E.rotate((l * Math.PI) / 2);
    const y = x ? 1.5 : 0.75;
    if (
      (E.scale(y, y),
      E.translate(-16, -16),
      IB(
        E,
        s,
        V,
        W ? W.heat / A.heatTime : c ? c.pressing / uE : m ? m.progress / Jq : 0,
        W?.hot,
      ),
      E.restore(),
      Z && !K)
    ) {
      I(1, 1, 9, 10, aA),
        (E.font = "bold 9px monospace"),
        (E.fillStyle = r),
        E.fillText(A.label(Z).split(" ")[1], 2, 9);
      const J = NM(Z.slots);
      for (let d = 0; d < Z.slots.length; d++)
        I(
          L / 2 - 12 + d * 6,
          T[0].dy === 1 ? 2 : L - 5,
          5,
          3,
          J[d] >= 0 ? r : "#0e1928",
        );
      const n = Z.slots.find((d) => d);
      n &&
        (I(L / 2 - 10, L / 2 - 10, 20, 20, aA),
        E.save(),
        E.translate(L / 2 - 8, L / 2 - 8),
        DE(E, n.id),
        E.restore());
    }
    K ||
      (I(L - 10, 1, 9, 9, aA), I(L - 8, 3, 5, 5, A.online(S) ? vq : "#ff705b"));
    for (const J of T) {
      const { dx: n, dy: d } = J,
        u =
          J.role === "feed" && Z && !K
            ? feederColor(A.destination(S))
            : QQ[J.role],
        QA = ["rock", "ore", "fuel", "mould", "store"].includes(J.role);
      E.save();
      const lA = x ? 10 : 12;
      E.translate((J.x + 0.5) * eA + n * lA, (J.y + 0.5) * eA + d * lA),
        x || E.scale(0.65, 0.65),
        E.rotate(Math.atan2(d, n) + (QA ? Math.PI : 0)),
        I(-6, -8, 12, 16, aA),
        I(-5, -6, 10, 12, u),
        o(-2, -4, 2, 0, aA, 2),
        o(2, 0, -2, 4, aA, 2),
        QA || I(-5, -2, 4, 4, aA),
        E.restore();
    }
    A.jam(S) &&
      !K &&
      (E.translate(L / 2, L - 16),
      I(-7, 0, 14, 15, aA),
      I(-5, 2, 10, 11, "#ff7461"),
      I(-1, 3, 2, 5, aA),
      I(-1, 9, 2, 2, aA)),
      E.restore();
  }
  const D = A.width * eA,
    G = A.height * eA;
  E.save(), E.translate(xg, xg), I(-10, -10, D + 20, G + 20, aA);
  for (const s of [-8, G + 2]) {
    I(-7, s, D + 14, 6, "#314758"), I(-7, s, D + 14, 1, "#617684");
    for (let S = 4; S < D - 5; S += 8)
      S < 40 || S > D - 45
        ? o(S, s + 4, S + 3, s + 1, $V, 2)
        : S % 64 === 4 &&
          (I(S, s + 2, 13, 2, vq), i(S + 6, s + 3, 14, "#5fffee48"));
  }
  for (const s of [-8, D + 2])
    for (let S = 0; S < G; S += 16)
      I(s, S, 6, 15, Tq),
        I(s + 1, S + 1, 3, 14, "#263949"),
        I(s + 1, S + 2, 3, 2, "#70869a");
  const U = new Map();
  for (const s of A.routes())
    for (const S of s)
      for (let K = 1; K < S.length - 1; K++) {
        const l = U.get(S[K]) ?? new Set();
        l.add(S[K + 1] - S[K]), U.set(S[K], l);
      }
  for (let s = 0; s < A.height; s++)
    for (let S = 0; S < A.width; S++) {
      const K = Mg(S, s),
        l = A.tiles[K];
      if (
        (E.save(),
        E.translate(S * eA, s * eA),
        I(0, 0, 32, 32, "#31445a"),
        I(1, 1, 31, 31, (S + s) % 2 ? "#17283a" : "#192b3d"),
        I(1, 1, 2, 1, "#577182"),
        I(1, 1, 1, 2, "#577182"),
        (S + s * 5) % 9 === 3)
      )
        for (let p = 0; p < 4; p++) I(10, 11 + p * 3, 12, 1, "#101f30");
      if (l === "conveyor") {
        I(7, 7, 18, 18, aA);
        for (const [R, j] of [
          [1, 0],
          [kA, 1],
          [-1, 2],
          [-kA, 3],
        ]) {
          const T = A.tiles[K + R];
          !BM(K, K + R) ||
            (T !== "conveyor" && !A.socket(K + R, K)) ||
            (E.save(),
            E.translate(16, 16),
            E.rotate((j * Math.PI) / 2),
            I(0, -9, 16, 18, aA),
            I(0, -8, 16, 16, Tq),
            I(0, -6, 16, 12, "#223447"),
            I(10, -6, 2, 12, "#40556a"),
            E.restore());
        }
        I(9, 9, 14, 14, "#223447");
        const p = U.get(K);
        if (p)
          for (const R of p) {
            E.save(),
              E.translate(16, 16),
              E.rotate(
                ((R === 1 ? 0 : R === -1 ? 2 : R === kA ? 1 : 3) * Math.PI) / 2,
              );
            const j = (Math.floor(V * 9) % 5) + (p.size > 1 ? 6 : -3);
            o(j - 2, -5, j + 2, -1, $V, 2),
              o(j + 2, -1, j - 2, 3, $V, 2),
              E.restore();
          }
        else I(13, 13, 6, 6, Tq), I(14, 14, 4, 4, Hq);
        A.jam(K) &&
          (I(1, 1, 30, 30, "#c12a214d"),
          I(8, 8, 16, 16, aA),
          I(10, 10, 12, 12, "#ff735f"),
          I(15, 11, 2, 6, aA),
          I(15, 18, 2, 2, aA));
      }
      E.restore();
    }
  for (const { at: s, turns: S } of [
    ...A.crushers,
    ...A.furnaces,
    ...A.presses,
    ...A.bins,
  ])
    w(A.tiles[s], s, !1, S);
  if (B) {
    const s = GV(g) && A.fits(g, q, C) ? dV(g, q, C) : [];
    for (const [S, K] of yg) {
      if (dV(K, S).some((R) => s.includes(R) || A.tiles[R])) continue;
      const l = (S % kA) * eA,
        p = Math.floor(S / kA) * eA;
      E.save(),
        (E.globalAlpha = 0.36),
        GV(K)
          ? w(K, S, !0)
          : (E.translate(l, p), IB(E, K), E.translate(-l, -p)),
        (E.globalAlpha = 0.72),
        E.setLineDash([3, 3]),
        (E.strokeStyle = "#9acbda"),
        h(K, S, 0),
        E.restore();
    }
    for (const [S, K, l] of [
      [102, "INPUT", QQ.ore],
      [64, "FUEL", QQ.fuel],
    ]) {
      const p = (S % kA) * eA,
        R = Math.floor(S / kA) * eA;
      A.tiles[S - kA] ||
        (I(p, R - 15, 40, 14, aA),
        (E.font = "bold 10px monospace"),
        (E.fillStyle = l),
        E.fillText(K, p + 4, R - 5));
    }
  }
  for (const s of [Q, q]) {
    if (!A.contains(s)) continue;
    const S = GV(A.tiles[s]),
      K = S ? A.anchor(s) : s,
      l = (K % kA) * eA,
      p = Math.floor(K / kA) * eA,
      R = !A.editError(g, s, C);
    s !== Q &&
      M === void 0 &&
      R &&
      g !== "remove" &&
      (E.save(),
      (E.globalAlpha = 0.83),
      GV(g) ? w(g, s, !0, C) : (E.translate(l, p), IB(E, g)),
      E.restore()),
      (E.strokeStyle =
        s === Q ? $V : (M ?? (g !== "remove" && (R || S))) ? vq : "#ff8776"),
      (E.lineWidth = 2),
      h(S ? A.tiles[K] : g, K, S ? A.turnsAt(K) : C);
  }
  const a = A.cargo.flatMap((s) =>
    s.kind === "input"
      ? [
          {
            kind: "fuel",
            route: s.fuelRoute,
            transport: s.transport,
            product: s.fuel,
          },
        ]
      : [],
  );
  for (const s of [...A.presses, ...A.cargo, ...a]) {
    if (!s.transport || s.transport > Bg(s.route)) continue;
    const S = s.route,
      K = ((s.transport - 1) / Bg(S)) * (S.length - 1),
      l = Math.floor(K),
      p = S[l],
      R = S[l + 1],
      j = ((p % kA) + ((R % kA) - (p % kA)) * (K - l)) * 32 + 16,
      T =
        (Math.floor(p / kA) +
          (Math.floor(R / kA) - Math.floor(p / kA)) * (K - l)) *
          32 +
        16;
    if ((I(j - 7, T - 5, 14, 10, aA), "kind" in s)) {
      E.save(),
        E.translate(Math.round(j) - 8, Math.round(T) - 8),
        DE(E, s.kind === "input" ? s.ore : s.product),
        E.restore();
      continue;
    }
    I(j - 6, T - 4, 12, 7, "#ff6428"),
      I(j - 6, T - 4, 12, 3, "#fff792"),
      i(j, T, 16, "#ffbb454f");
  }
  E.restore();
}
const cA = "#151931",
  Ww = "#81432c",
  Iq = "#ffbc45",
  Dg = "#68edc2";
function nw(E) {
  const { box: A, line: V } = X(E),
    q = "#e9955c",
    g = "#ffc480",
    M = "#66385c";
  A(-7, -15, 15, 16, cA),
    A(-9, -12, 19, 12, cA),
    A(-8, -11, 17, 11, M),
    A(-6, -14, 12, 9, M),
    A(-2, -15, 6, 6, q),
    A(-6, -24, 13, 11, cA),
    A(-4, -24, 11, 9, q),
    A(-3, -21, 10, 5, g),
    A(-1, -18, 6, 4, q),
    A(5, -19, 3, 2, g),
    A(-6, -20, 2, 3, q);
  {
    A(-7, -25, 14, 4, cA),
      A(-9, -27, 14, 3, cA),
      V(-8, -26, 0, -24, "#69607a"),
      V(-7, -24, -3, -23, "#b0a7a4"),
      A(-7, -23, 3, 5, cA),
      A(-4, -21, 12, 1, cA);
    for (const B of [-2, 4])
      A(B, -21, 5, 3, cA), A(B + 1, -20, 2, 1, "#897ca2");
    A(-1, -17, 8, 2, "#432939"),
      A(0, -15, 4, 1, "#fff2bf"),
      A(-2, -13, 7, 10, "#faf1dc"),
      V(-6, -14, 0, -5, cA, 2),
      V(7, -14, 3, -5, cA, 2),
      A(1, -12, 2, 10, "#cb3a37"),
      A(1, -9, 2, 1, Iq);
  }
  for (const B of [-8, 6]) A(B, -4, 4, 4, cA), A(B + 1, -3, 3, 2, g);
}
function TC(E, A) {
  if (A) return pw(E);
  const { box: V } = X(E);
  V(0, 0, 36, 36, "#ffb451");
  for (let q = 0; q < 36; q += 6) V(q, 0, 3, 36, "#ffffff19");
  E.save(), E.translate(17, 35), nw(E), E.restore();
}
function Wo(E, A, game) {
  const { box: V, line: q, glow: g } = X(E);
  E.save(),
    E.translate(AA.buyer.x, rA(Math.floor(AA.buyer.x / Y)) * Y),
    V(-19, -46, 38, 46, cA),
    V(-17, -44, 34, 41, "#345367"),
    V(-15, -41, 30, 10, cA),
    lg(E, "SELL", 0, -39, Dg),
    V(-13, -28, 26, 17, cA),
    V(-17, -12, 34, 4, "#ffad38");
  for (let M = -15; M < 16; M += 6) q(M, -10, M + 2, -12, cA, 2);
  for (let M = 0; M < 3; M++) {
    const B = -27 + M * 5 + (Math.floor(A * 6) % 4);
    q(-4, B, 0, B + 2, Dg), q(0, B + 2, 4, B, Dg);
  }
  V(-15, -48, 4, 5, "#ffa835"),
    q(11, -46, 14, -62, cA, 2),
    V(13, -63, 3, 3, "#ff6553"),
    g(14, -62, 8, "#ff653575"),
    V(-24, -29, 7, 16, cA),
    V(-23, -28, 5, 14, "#925033"),
    V(-23, -27, 5, 5, Iq),
    game && lightHandset(E, game),
    E.restore();
}
function Nw(E, A, V) {
  const { box: q, glow: g } = X(E),
    M = A.niaFlight - cE,
    B = rA(Math.floor(AA.shop.x / Y)) * Y,
    Q = Math.round(B - 335 * xV(M / (JM - cE)) ** 1.8);
  if ((cC(E, AA.shop.x, B, -M), E.save(), E.translate(AA.shop.x, Q), M > -0.48))
    for (const C of [-1, 1]) {
      const I = C * (36 - Math.round(22 * tA(-M / 0.48)));
      q(I - 6, -30, 12, 23, cA),
        q(I - 4, -28, 8, 15, "#cb6137"),
        q(I - 4, -28, 8, 3, Iq),
        q(I - 6, -12, 12, 3, "#83aabe"),
        M > 0 &&
          (q(I - 4, -7, 8, 20 + Math.floor(Math.sin(V * 56) * 6), "#ff7631"),
          q(I - 2, -7, 4, 16, "#fff7b2"),
          g(I, 0, 23, "#ffc448aa"));
    }
  jw(E, V, tA((-M - 0.25) / 0.85), boatMotion(A, 2.2, 5.3)), E.restore();
}
function hI(E, A, V) {
  const { box: q, line: g, glow: M } = X(E);
  E.save(),
    E.translate(A, t * Y),
    q(-22, -62, 44, 62, cA),
    q(-19, -54, 38, 53, "#34445a"),
    q(-15, -45, 30, 45, "#0e1221");
  for (let B = -10; B <= 10; B += 5) q(B, -48, 1, 45, "#534553");
  for (const B of [-23, 17]) {
    q(B, -58, 6, 58, "#6c7378"), q(B, -58, 1, 58, "#d9d4bf");
    for (let Q = 0; Q < 5; Q++) g(B, -50 + Q * 10, B + 4, -44 + Q * 10, cA);
  }
  q(-26, -62, 52, 5, cA);
  for (let B = -24; B < 22; B += 8) g(B, -61, B + 3, -58, Iq, 2);
  q(-17, -56, 34, 10, cA),
    lg(E, "LIFT", 0, -54, "#ffde81"),
    q(-12, -44, 24, 2, "#ffe6a1"),
    M(0, -42, 27, "#ffc15660");
  for (let B = 0; B < 2; B++) {
    const Q = -35 + (Math.round(V * 6) % 5) + B * 6;
    g(-5, Q, 0, Q + 3, Dg, 2), g(0, Q + 3, 5, Q, Dg, 2);
  }
  // One old punch card under the right-hand clip.
  q(11, -41, 22, 16, cA);
  q(12, -40, 20, 14, "#c29b68");
  q(12, -40, 19, 12, "#ebcf95");
  q(12, -38, 19, 1, "#b45c42");
  q(16, -43, 8, 4, cA);
  q(17, -42, 6, 2, "#98a2a3");
  q(12, -27, 18, 1, "#916342");
  for (const x of [13, 16, 22, 25, 28]) q(x, -30, 1, 2, "#5b392f");
  yardStencil(E, "0471", 22, -36, "#502d2a");
  E.restore();
}
function Ow(E, A) {
  const { box: V, line: q, glow: g } = X(E),
    M = "#773e2c",
    B = "#ca8042",
    Q = "#616074";
  E.save(), E.translate(AA.lift.x, t * Y), V(-22, -55, 44, 55, cA);
  for (const C of [-21, 15]) {
    V(C, -54, 6, 54, Q), V(C, -52, 2, 47, M);
    for (let I = 0; I < 5; I++) q(C, -50 + I * 10, C + 4, -44 + I * 10, cA, 2);
  }
  for (let C = -13; C < 15; C += 5) V(C, -39, 2, 38, "#4e4344");
  V(-24, -56, 48, 5, cA);
  for (let C = -22; C < 21; C += 8) q(C, -55, C + 3, -52, B, 2);
  V(-16, -49, 32, 10, M), lg(E, "LIVE A", 0, -47, "#ffe9b2");
  for (const C of [-1, 1])
    q(-15, C > 0 ? -32 : -11, 14, C > 0 ? -10 : -33, M, 4),
      q(-15, C > 0 ? -32 : -11, 14, C > 0 ? -10 : -33, B);
  for (let C = 0; C < 11; C++) {
    const I = C * 4 - 22,
      o = 4 + ((C * 19) % 9);
    V(I, -o, 7, o, "#353441"),
      V(I + 1, -o, 5, 3, Q),
      V(I + 1, -o, 3, 1, "#93847d");
  }
  for (const C of [-24, -21, -18, -16, 16, 19]) {
    const I = 7 + ((C * C) % 17);
    V(C, -56, 3, I, "#275448"),
      V(C, -56, 2, I - 4, "#649a38"),
      V(C, -57, 4, 2, "#9cc242");
  }
  V(-9, -38, 18, 3, cA),
    V(-7, -37, 14, 1, A.copperDrill ? Dg : "#eb7439"),
    A.solo &&
      A.broadcasting &&
      A.pantry === "sealed" &&
      (V(-7, -37, 14, 1, Iq), g(0, -36, 18, "#ffb54588")),
    E.restore();
}
function zw(E, A, V = 1 / 0) {
  const { box: q, line: g, glow: M } = X(E),
    { upper: B, lower: Q, turn: C, locker: I } = TA;
  if (A.shortRoute) {
    const x = (TA.hatch + 0.5) * Y,
      y = (Q - 3) * Y;
    q(x - 42, y - 7, 84, 13, "#171629");
    q(x - 41, y - 6, 82, 1, Iq);
    yardStencil(E, "SCRAP", x - 24, y - 3, "#ffaf58");
    yardStencil(E, "FOOD", x + 24, y - 3, "#7cfbc3");
    for (let i = 0; i < 4; i++) {
      q(x - 40 + i, y - i, 1, 1 + 2 * i, "#ffaf58");
      q(x + 39 - i, y - i, 1, 1 + 2 * i, "#7cfbc3");
    }
  } else {
    q(C * Y - 3, B * Y - 4, 22, 4, cA);
    for (let w = -2; w < 16; w += 6)
      g(C * Y + w, B * Y - 2, C * Y + w + 2, B * Y - 4, Iq, 2);
    M(C * Y + 8, B * Y, 20, "#ffc34766");
  }
  if (A.lockerScrapped) return;
  E.save(), E.translate(I * Y, Q * Y);
  const o = A.pantry === "seeds",
    i = "#944c31",
    h = "#ce7740";
  q(-40, -39, 61, 39, cA),
    q(-38, -37, 57, 35, "#513a35"),
    q(-37, -36, 55, 33, "#281e27"),
    q(-37, -36, 55, 3, i);
  for (let w = 0; w < 4; w++) {
    const D = -36 + w * 14;
    q(D, -33, 1, 31, "#98604a"),
      q(D + 1, -22, 13, 2, "#67473a"),
      q(D + 1, -12, 13, 2, "#79503e"),
      q(D + 1, -11, 13, 1, "#362531");
    for (let s = 0; s < 2; s++) {
      const S = D + 2 + s * 5,
        K = -4 - ((w + s) % 3) * 10;
      q(S, K - 4, 4, 5, "#4e4240"),
        q(S, K - 3, 4, 2, i),
        q(S, K - 5, 4, 1, "#a78264"),
        q(S + 1, K - 5, 2, 1, cA);
    }
    const G = o ? tA((V - 0.41 - w * 0.07) / 0.36) : 0,
      U = Math.round(12 - 10 * G),
      a = w % 2 ? D + 13 - U : D + 1;
    if (
      (q(a, -33, U, 31, "#373030"),
      q(a, -33, U, 28, w % 2 ? "#647066" : "#53665f"),
      q(a, -33, U, 1, "#a19972"),
      q(a, -8, U, 5, i),
      U > 6)
    ) {
      for (let s = 0; s < 3; s++) q(a + 2, -30 + s * 3, U - 4, 2, "#273133");
      q(a + U - 4, -16, 3, 6, cA), q(a + U - 4, -16, 2, 4, Iq);
      for (let s = 0; s < 14; s++) {
        const S = (w * 9 + s * 13) % 31;
        (S < 12 || S > 23 || s % 4 === 0) &&
          q(a + ((s * 7 + w * 2) % (U - 2)), -34 + S, 2, 2, s % 3 ? i : h);
      }
    }
    q(a, -6, 2, 3, h);
  }
  for (let w = 0; w < 8; w++) q(-37 + w * 7, -2, 3, 2, "#382429");
  if (
    (q(-18, -45, 17, 10, cA),
    q(-17, -44, 15, 8, "#894430"),
    q(-13, -43, 7, 6, "#ebc484"),
    q(-12, -42, 5, 1, i),
    q(-12, -39, 5, 1, i),
    (!o || V < 0.47) && (q(10, -38, 6, 2, Iq), M(13, -37, 23, "#ffb53799")),
    o && V > 0.5 && V < 2.1)
  ) {
    const w = V - 0.5;
    for (let D = 0; D < 24; D++) {
      const G = w - (D % 4) * 0.06;
      G > 0 &&
        G < 0.73 &&
        q(
          -35 + D * 2 + Math.sin(D) * G * 24,
          -16 - 16 * Math.sin(G * 4) + (D % 6) * 3 + G * G * 36,
          2,
          2,
          D % 3 ? i : "#c19b77",
        );
    }
  }
  E.restore();
}
function Hw(E, A) {
  const V = A - 0.5;
  if (V < 0.25 || V >= 1.59) return;
  const { box: q, glow: g } = X(E);
  E.save(), E.translate(TA.locker * Y, TA.lower * Y);
  const M = tA((V - 0.25) / 0.49),
    B = tA((1.59 - V) / 0.28);
  (E.globalAlpha = M * B),
    E.translate(-9, Math.round(-20 - 40 * M)),
    g(0, 0, 34, "#ffd979c9");
  for (let Q = 0; Q < 8; Q++) {
    const C = 17 + 4 * Math.sin(V * 6 + Q),
      I = Math.round(Math.cos(Q * 0.785) * C),
      o = Math.round(Math.sin(Q * 0.785) * C);
    q(I - 1, o, 3, 1, "#ffedab"), q(I, o - 1, 1, 3, "#fffada");
  }
  q(-8, -10, 16, 20, cA),
    q(-7, -9, 14, 18, "#ffedaa"),
    q(-6, -8, 12, 3, "#438e5b"),
    q(-6, 6, 12, 2, "#b37135"),
    q(-5, -2, 10, 6, "#b12d23"),
    q(-4, -3, 8, 8, "#f75129"),
    q(-3, -2, 3, 2, "#ffb656"),
    q(-3, -4, 6, 2, "#449547"),
    q(0, -5, 1, 4, "#286239"),
    E.restore();
}
function uw(E, A, V) {
  const { box: q } = X(E);
  if (A.inMine) {
    const g = (A.cols / 2 + 0.5) * Y,
      { line: M, glow: B } = X(E);
    for (const Q of [-17, -10, 9, 16])
      q(g + Q, 4 * Y, 2, 4 * Y + 3, cA),
        q(g + Q, 4 * Y, 1, 4 * Y + 3, "#696776");
    for (const Q of [-119, -68, 68, 119]) {
      const C = g + Q;
      q(C - 1, 4 * Y, 3, 5 * Y, cA),
        q(C - 4, 9 * Y, 9, 2, cA),
        q(C - 2, 9 * Y + 2, 5, 2, "#ffec99"),
        B(C, 9 * Y + 3, 20, "#ffc15690");
      const I = Q > 0 ? -1 : 1;
      for (let o = 0; o < 2; o++) {
        const i = C + I * (o * 6 - 4);
        M(i, 10 * Y, i + I * 3, 10 * Y + 3, "#8dc6c3", 2),
          M(i, 10 * Y + 6, i + I * 3, 10 * Y + 3, "#8dc6c3", 2);
      }
    }
    hI(E, g, V);
    return;
  }
  if (A.stage === "done")
    for (let g = (KA + 1) * Y; g < (DA + 1) * Y; g += Y)
      q(g, t * Y - 10, 2, 10, Ww),
        q(g, t * Y - 8, 16, 2, "#c37c45"),
        q(g, t * Y - 9, 16, 1, "#ffcf81");
  if (
    (A.niaPresent && Nw(E, A, V),
    A.stage === "done" && Wo(E, V, A),
    A.trip || (A.network && A.stage === "done")
      ? hI(E, AA.lift.x, V)
      : Ow(E, A),
    !!A.workshopUnlocked)
  ) {
    if (
      (E.save(),
      E.translate(AA.foundry.x, t * Y),
      Lw(E, A.works, V),
      A.works.built)
    ) {
      q(-20, -53, 40, 11, cA),
        q(-19, -52, 38, 1, Iq),
        lg(E, "VERKSTA", 0, -50, "#fff0bf");
      const g = A.construction.warehouse.linked;
      E.translate(KV.x * Y - AA.foundry.x, (KV.y - t) * Y),
        q(-3, 1, 18, 14, cA),
        q(-2, 2, 15, 12, "#40526a"),
        q(-2, 2, 13, 1, "#93b7bc"),
        q(1, 4, 15, 8, cA),
        q(1, 5, 15, 6, "#174252"),
        q(1, 5, 15, 1, "#8ce2da"),
        q(1, 3, 2, 10, Iq),
        q(11, 2, 4, 12, cA),
        q(12, 3, 2, 10, "#ed9339"),
        q(12, 4, 2, 2, "#ffec92");
      const M = g ? Dg : Iq;
      q(4, 0, 6, 2, cA), q(5, 0, 4, 1, M);
      for (let B = 0; B < 3; B++)
        q(5 + B, 6 + B, 2, 1, M), q(5 + B, 10 - B, 2, 1, M);
      !g && Math.sin(V * 5) > 0 && (q(19, 5, 1, 6, Iq), q(17, 7, 5, 1, Iq));
    }
    E.restore();
  }
}
const dE = {
    "#": "#15182d",
    d: "#27334b",
    s: "#46637a",
    i: "#8faec1",
    w: "#fff8dc",
    r: "#8c3229",
    o: "#d34a20",
    O: "#ff8324",
    y: "#ffbb3c",
    Y: "#ffe28a",
    b: "#532532",
    h: "#923f29",
    a: "#c86b33",
    g: "#f5ae45",
    m: "#b65a41",
    t: "#e98958",
    f: "#ffb578",
    l: "#ffda9d",
    j: "#103549",
    k: "#146168",
    u: "#219897",
    v: "#66d6ba",
  },
  dw = [
    "....................................",
    ".............#########..............",
    "..........###rOOyyOryy##............",
    "........##roOOyyYYyoOYYY##..........",
    ".......#roOyyyOOYYYoyyyyOy#.........",
    "......#rOOyYYyOOyyyO#######.........",
    ".....#roOyyyOOOyyyO#ssiiii#d#.......",
    ".....#roOyoOOOyyyO#ds#YYYY#s#.......",
    "....#roOOoOOOyyOOO#d#Ywwwww#d#......",
    "....#rroooOOOOOOOo#d#Ywwwww#d#......",
    "....##########dddd#d#Ywwwww#d#......",
    "....#ddsssssddddd##ds#YYww#s#.......",
    "...#rooooOOOOOyyyyy#dd####d#y##.....",
    "...#rOOyyyyYYYYYYYYY#######YYyO#....",
    "....######roOOOOOOOOOOOOooooo##.....",
    "....#haggga#########bbbb#####.......",
    "...#hgggaaahhmtttmttttttttb#........",
    "...#haaa#aghmttbbbbbtttfbbb#........",
    "...#ha##d#hhtfbmtttffflttff#........",
    "..#ha#sis#bmtffwww#wfflfww##........",
    "..#hh#sdd#bmtflww#dwtflfw#d#........",
    "...#b#sdd#bmtfffttttfflffft#........",
    "...#h#dsd#hmttttfmtfmltlllft#.......",
    "..#ahh##dbhmtmtmttffftttttm#........",
    "..#hbbhh#d#hmtffffffflfffl#.........",
    "...##bhh#h#d###fbfffffffbh#.........",
    "....#j###bh##ss#tbbbbbbbth#.........",
    "...#jkvuuk#b###mtfftttttf#..........",
    "...#jkuvukdd###mttffffft#...........",
    "....#jkuuvvkdd#bbmmmmmm#k#..........",
    "..###jkkuuvvkk#########vu#..........",
    ".#kvu#jjkkkuuukkk#jkkuuu#d##........",
    "#kuuuk#dd#jjjkkkui#uvvk#dis#u##.....",
    "#kuukj#si#yyyjjkkk#ukk#dii#uvvu#....",
    "juukj#dss#YYYkkkjj#jk#dsi#kyyYyu#...",
    "juukj#ddd#Yyykuukj#jk#ddd#kyyYyu#...",
  ];
function fQ(E, A, V, q) {
  for (const [g, M] of A.entries())
    for (let B = 0; B < M.length; B++)
      M[B] !== "." &&
        ((E.fillStyle = dE[M[B]]), E.fillRect(V + B, q + g, 1, 1));
}
function no(E) {
  const { box: A } = X(E);
  A(0, 0, 36, 36, "#528aa1");
  for (let V = 1; V < 36; V += 6) A(V, 0, 3, 36, "#70aab5");
  fQ(E, dw, 0, 0);
}
const Pw = [
    ".....#sdddddss#.....",
    ".....#sdd##dsd#.....",
    ".....#ddd##ddd#.....",
    ".....#sss##dss#.....",
    ".....#ddd##ddd#.....",
    "....#hbbh#.#hbbh#...",
    "....#haab#.#hhaaab#.",
    "....######.#######..",
  ],
  fw = [
    ".......######.......",
    ".....##oOyOyo##.....",
    "....#rOyYOyyOyy#....",
    "...#rOyOOyyo####....",
    "...#roOOOoo#sYYs#...",
    "...#dddsddd#YwwY#...",
    "..#oOyyyYYY#sYws#y#.",
    "..#rroooOOOO####oo#.",
    "...#aggahhbmtttt##..",
    "...#ah##hmtbbffbb#..",
    "..#ah#is#tfw#lfw##..",
    "..#hh#sd#tfmttftt#..",
    "...#hh##mtttffflft#.",
    "..#abbh#hmtfffttb#..",
    "...##b#j###tfbbbh#..",
    "....##uvuk#mmttt#...",
    "...#d#kkuuv#####u#..",
    "..#ki#s#jkkuk#vk#k#.",
    "..#uk#d#YYjkk#kk#u#.",
    "..#YY#d#yyjkk#kY#y#.",
    "..#kk#d#uujkk#ku#k#.",
    "..#dd#k##########d#.",
    "..#mh##dss#yY#d#hm#.",
    "...##.#########.##..",
  ];
function $g(E, A, V, q, g, spill = 0) {
  const { box: M, glow: B } = X(E),
    Q = Math.round(A) - 10,
    C = Math.round(V) - 32 - Math.round((1 + Math.cos(q * 2)) * 0.5);
  fQ(E, Pw, Q, Math.round(V) - 9),
    g ||
      (M(Q, C + 14, 5, 9, dE["#"]),
      M(Q + 1, C + 15, 3, 7, dE.r),
      M(Q + 1, C + 15, 2, 2, "#ff7261"),
      B(Q + 1, C + 16, 9, "#ff493775")),
    fQ(E, fw, Q, C);
  if (spill) return spillCoffee(E, A, V, spill);
  g
      ? (M(Q + 13, C + 20, 6, 4, dE["#"]),
        M(Q + 12, C + 19, 5, 4, dE.w),
        M(Q + 12, C + 19, 5, 1, dE.h),
        M(Q + 17, C + 20, 1, 2, dE.w),
        M(Q + 14, C + 16, 1, 2, "#ffecc28c"))
      : B(Q + 14, C + 5, 8, "#ffdf7866");
}
function oB(E) {
  const A = document.createElement("span");
  A.className = "numberField";
  for (const V of E) {
    const q = document.createElement("span");
    (q.textContent = V), A.append(q);
  }
  return A;
}
function bQ() {
  const E = document.createElement("details");
  (E.className = "requisition"),
    (E.innerHTML = "<summary>Safety code · Appendix C</summary>");
  for (const [A, V] of [
    ["Incident return", "Kiruna"],
    ["Officer on site", "Bo Ringholm"],
    ["Miners recovered", "0001"],
    ["Telephone · Area code", "0980"],
    ["Equipment returned", "Yes"],
    ["Case status", "Closed"],
  ]) {
    const q = document.createElement("div"),
      g = document.createElement("span");
    (g.textContent = A),
      q.append(g, /^\d{4}$/.test(V) ? oB(V) : V),
      E.append(q);
  }
  return E;
}
function No(E, A) {
  const { box: V, line: q } = X(E);
  if (A === "Bea") return ro(E);
  if (A === "Nia" || A === "Mos") return TC(E, A === "Nia");
  if (A === "Finn") return no(E);
  const g = "#202033",
    M = "#e99a61",
    B = "#833728";
  V(0, 0, 36, 36, "#c58268");
  for (let Q = 0; Q < 36; Q += 5) V(Q, 0, 2, 36, "#f1bc8e52");
  V(5, 28, 26, 8, g),
    V(9, 25, 18, 4, g),
    V(13, 25, 10, 9, "#ffefcc"),
    q(10, 26, 17, 35, "#943656", 2),
    q(25, 26, 18, 35, "#943656", 2),
    V(14, 28, 8, 3, g),
    V(17, 29, 2, 2, "#dd5244"),
    V(9, 8, 18, 15, g),
    V(12, 21, 12, 5, g),
    V(10, 11, 16, 10, M),
    V(13, 19, 10, 6, M),
    V(8, 15, 3, 5, M),
    V(25, 15, 3, 5, M);
  for (const Q of [10, 23]) V(Q, 11, 3, 9, B);
  V(10, 6, 16, 7, B),
    V(13, 4, 10, 3, B),
    V(11, 7, 9, 2, "#ce6d39"),
    V(9, 10, 18, 4, "#0c6054"),
    V(8, 12, 22, 2, "#43c394"),
    V(9, 14, 20, 1, g);
  for (const Q of [13, 20]) V(Q, 15, 4, 3, "#fff2c4"), V(Q, 16, 2, 2, g);
  V(13, 20, 11, 2, B), V(15, 19, 7, 1, B), V(16, 22, 5, 1, "#fff6d5");
}
function bw(E, A, V) {
  const q = aC(E),
    g = document.createElement("div");
  (g.className = "fileIndex"),
    g.setAttribute("role", "group"),
    (g.ariaLabel = "Staff files");
  const M = document.createElement("article");
  (M.className = "personnel"), (M.ariaLive = "polite");
  const B = document.createElement("button");
  (B.textContent = "← Back to desk"), (B.onclick = V), A.append(g, M, B);
  function Q(C) {
    const I = aB(E, C);
    for (const i of g.querySelectorAll("button"))
      i.setAttribute("aria-pressed", String(i.textContent === C));
    const o = C === "Bea" || C === "Nia" ? 56 : 36;
    (M.innerHTML = `
      <div class="fileHead"><b>LIVE-D</b> <span>${C === "Lars" ? "Concession permit" : "Employee record"}</span><b>${I.id}</b></div>
      <div class="filePhoto">
        <canvas width="${o}" height="${o}" aria-hidden="true"></canvas>
        <div><h3>${I.name}</h3><div>${I.role}</div></div>
      </div>
      <dl>
        <dt>${C === "Lars" ? "Trading name" : "Known as"}</dt><dd>${C === "Lars" ? I.name : C}</dd>
        <dt>Duty station</dt><dd>${I.station}</dd>
        <dt>Emergency contact</dt><dd>${I.contact}</dd>
      </dl>
      <div class="fileMemo"><b>${C === "Nia" ? "Employee instructions" : "Internal notes"}</b>${I.memo}</div>
      ${I.status === "Active" ? "" : '<div class="fileFoot">Assignment · ' + I.status + "</div>"}`),
      No(M.querySelector("canvas").getContext("2d"), C);
  }
  for (const C of q) {
    const I = document.createElement("button");
    (I.textContent = C), (I.onclick = () => Q(C)), g.append(I);
  }
  Q(q[0]);
}
function XQ(E, A) {
  const V = document.createElement("details");
  (V.className = "requisition"),
    (V.open = E),
    (V.innerHTML = `<summary>Live-A · Agricultural supplies</summary>
    <div>Requested by <b>Bearnaisesås</b></div>
    <div>Tomato seeds <strong>× 40</strong></div>
    <div><s>Emergency food provisions</s> <strong>× 17</strong></div>
    <p><b>Amendment by procurement</b>Food provisions removed. Seeds classified as equivalent.</p>`),
    A.append(V);
}
function Xw(E) {
  function A(Q, C, I) {
    return tA((E - Q) / I) * tA((C - E) / I);
  }
  const V = A(0, fA.dispatch + 3, 4),
    q = A(6, fA.recognition + 5, 3),
    g = A(fA.dispatch, fA.hatch + 1, 3),
    M = A(fA.impact + 1, fA.meadow + 2, 3),
    B = A(fA.poison - 2, fA.end + 1, 3);
  return {
    zoom: 1 + 0.86 * V + 0.75 * q + 0.37 * g + 1.65 * M + 1.34 * B,
    centre: 15.1 - 0.9 * V + 1.2 * g,
    feet: 0.61 + 0.105 * g + 0.045 * A(fA.meadow, fA.poison, 2),
  };
}
function vw(E, A) {
  const { box: V, line: q, glow: g } = X(E);
  let M = 6,
    B = -12;
  const Q = "#1c1c2a";
  if (A < fA.watch)
    V(6, -18, 6, 9, Q),
      V(7, -17, 4, 6, "#43637a"),
      V(10, -23, 1, 6, Q),
      V(7, -17, 2, 1, "#6cffee"),
      V(7, -15, 4, 1, Q),
      A % 1.3 < 0.68 && g(8, -17, 5, "#4fffee88"),
      A > 6 &&
        A < 31 &&
        (E.save(),
        E.translate(
          11,
          Math.round(-13 - 5 * tA((A - 6) / 0.55) * tA((31 - A) / 0.55)),
        ),
        V(-1, -5, 10, 12, Q),
        V(0, -4, 8, 10, "#fff1c6"),
        V(0, -4, 8, 2, "#b3682d"),
        V(2, 0, 4, 4, "#d63720"),
        V(1, 1, 6, 2, "#fa5c36"),
        V(3, -1, 2, 2, "#588828"),
        V(5, -1, 2, 1, "#76ad38"),
        E.restore());
  else if (A >= fA.sandwich) {
    const C = A - fA.sandwich,
      I = tA((C - 0.37) / 0.86),
      o = A >= fA.cut ? A - fA.end + 2.45 : C,
      i = tA((o - 1.3) / 0.28) * tA((2.3 - o) / 0.34),
      h = 4 * Math.sin(Math.PI * I);
    (M += Math.round(h)),
      (B -= Math.round(h + i * 5)),
      E.save(),
      E.translate(
        Math.round(26 - 16 * I),
        Math.round(-14 - 6 * Math.sin(Math.PI * I) - i * 5),
      );
    const w = A > fA.end - 0.7 ? 5 : C > 1.75 ? 7 : 10;
    if (
      (V(5 - w, -4, w, 8, Q),
      V(4 - w, -3, w, 2, "#fdb957"),
      V(5 - w, -3, w - 1, 1, "#fff1ba"),
      V(5 - w, -1, w, 1, "#a8dc3c"),
      V(4 - w, 0, w, 1, "#d64c32"),
      V(5 - w, 1, w - 1, 2, "#ffd678"),
      o > 1.75 && o < 2.2)
    ) {
      const D = o - 1.75;
      for (let G = 1; G <= 4; G++)
        V(-3 - G * D * 3, 2 + D * D * 60 + G, 1, 1, "#ffec91");
    }
    E.restore();
  }
  q(-1, -11, M, B, Q, 4),
    q(0, -10, M, B + 1, "#dd9132", 2),
    V(M, B, 4, 3, "#ffcc6d");
}
const GA = "#201d2d",
  Mq = "#5a332a",
  KM = "#ffbe77",
  bE = "#bf6845",
  gE = "#668099",
  nq = "#c5d9d2",
  _M = "#ffb91d",
  AM = "#fff291",
  CQ = "#d96a16",
  IQ = "#e53929",
  $M = "#30465f";
function _w(
  E,
  A,
  V,
  q,
  g,
  M,
  B,
  Q,
  C,
  I,
  o,
  i,
  h,
  w = !1,
  D,
  G = !1,
  U = 0,
  a = 0,
) {
  const { box: s, line: S, glow: K } = X(E),
    l = Math.sin(A),
    p = Math.round(
      g * 2 + Math.abs(l) * V + Math.sin(C * 2.7) * 0.53 * (1 - V),
    );
  for (const T of [-1, 1]) {
    const x = Math.round(T * (q ? 5 : 4 * (1 - V) + l * V * 6)),
      L = q
        ? T > 0
          ? 2
          : 5
        : Math.max(0, Math.round(T * Math.cos(A) * V * 4)),
      P = Math.round((x + T * 3) * 0.5 + L * 0.75 + g * 2),
      H = T > 0 ? "#396694" : "#293d5d";
    for (const W of [!0, !1]) {
      const m = W ? 3 : 2,
        c = W ? GA : H;
      S(T * 2 - m, -11 + p - m, P - m, -7 - L - m, c, m * 2),
        S(P - m, -7 - L - m, x - m, -3 - L - m, c, m * 2);
    }
    if (
      (s(x - 3, -5 - L, 8, 5, GA),
      s(x + 4, -4 - L, 2, 4, GA),
      s(x - 2, -4 - L, 5, 2, "#9b522d"),
      s(x - 2, -3 - L, 7, 2, "#653731"),
      s(x + 2, -3 - L, 3, 1, "#ed9844"),
      (T > 0 || I.drive) &&
        (s(P - 2, -8 - L, 5, 3, GA),
        s(P - 1, -8 - L, 3, 2, gE),
        s(P, -8 - L, 2, 1, nq)),
      I.drive &&
        (S(P - 2, -8 - L, x - 2, -4 - L, nq, 2),
        s(P - 1, -7 - L, 3, 1, "#44fff2"),
        s(x - 2, -4 - L, 5, 2, CQ)),
      Q)
    ) {
      const W = 5 + Math.floor(3 * Math.sin(C * 65));
      s(x - 1, -L, 3, W, CQ),
        s(x, -L, 1, W + 2, AM),
        K(x, W - L, 11, "#ffb2318a");
    }
  }
  if (
    (E.save(),
    E.translate(
      B ? 0 : -Math.round(a),
      p + (B ? (w ? 1 : -1) * Math.round(a) : 0),
    ),
    s(-8, -20, 14, 12, GA),
    s(-7, -18, 3, 8, gE),
    s(-7, -17, 2, 3, nq),
    s(-7, -13, 1, 2, "#44fff2"),
    I.pack)
  ) {
    const T = -9 - 2 * I.pack;
    s(T, -17, -5 - T, 11, GA),
      s(T + 1, -16, -7 - T, 9, "#98412b"),
      s(T + 1, -16, -7 - T, 3, "#f19534"),
      s(T + 1, -16, -7 - T, 1, AM);
    for (let x = 0; x < I.pack; x++) s(T + 1 + x * 3, -12, 1, 4, nq);
  }
  s(-5, -19, 12, 9, GA),
    s(-5, -19, 11, 7, "#ad292a"),
    s(-3, -18, 8, 4, "#e3492b"),
    s(-4, -14, 10, 5, "#305886"),
    s(-3, -13, 8, 1, "#5586ac");
  for (const T of [-1, 4])
    s(T, -19, 2, 6, _M),
      s(T, -17, 2, 2, AM),
      s(T, -14, 2, 2, $M),
      s(T, -14, 1, 1, nq);
  s(-4, -10, 10, 2, Mq),
    s(3, -10, 2, 2, "#e5af52"),
    s(-6, -28, 13, 10, GA),
    s(-7, -24, 7, 6, GA),
    s(-6, -25, 7, 6, Mq),
    s(-5, -25, 4, 5, "#c4762c"),
    s(-6, -22, 2, 2, "#ed9f3c"),
    s(-6, -20, 2, 1, "#ffc554"),
    s(-2, -25, 8, 7, bE),
    s(0, -25, 6, 6, KM),
    s(-3, -24, 3, 3, "#f19558"),
    s(-3, -24, 2, 1, KM),
    s(-1, -25, 1, 4, Mq),
    s(2, -25, 4, 1, Mq),
    s(3, -24, 3, 2, "#fffada"),
    s(4, -24, 2, 2, GA),
    s(6, -23, 3, 3, GA),
    s(5, -23, 3, 2, "#ee8351"),
    s(6, -23, 2, 1, "#ffcb83"),
    s(0, -20, 7, 3, GA),
    s(1, -19, 5, 2, "#ce703d"),
    s(3, -19, 3, 1, Mq),
    s(1, -22, 4, 4, Mq),
    s(2, -22, 4, 1, "#d78930"),
    s(2, -21, 6, 1, "#ac5924"),
    s(1, -20, 2, 2, "#97461e"),
    s(2, -21, 3, 1, "#f6ae45"),
    s(-8, -30, 16, 5, GA),
    s(-7, -32, 15, 3, GA),
    s(-5, -33, 12, 2, GA),
    s(-3, -34, 9, 2, GA),
    s(-2, -35, 3, 1, GA),
    s(-7, -29, 8, 3, "#25406a"),
    s(-6, -31, 7, 4, "#28619b"),
    s(-4, -32, 6, 2, "#4388ba"),
    s(-2, -33, 5, 1, "#79b5d7"),
    s(-2, -34, 2, 1, "#3875ae");
  for (let T = 0; T < 3; T++)
    for (let x = 0; x < 3; x++)
      s(-6 + T * 2 + (x % 2), -29 + x, 1, 1, "#193053");
  if (
    (s(1, -33, 4, 6, "#fffbe3"),
    s(0, -32, 6, 5, "#fffbe3"),
    s(-1, -30, 8, 4, "#d9c9ad"),
    s(0, -31, 7, 4, "#fff2d6"),
    s(0, -29, 1, 2, "#ecdbbb"),
    s(1, -31, 5, 1, "#fffbe3"),
    s(7, -28, 3, 1, GA),
    s(0, -27, 11, 2, GA),
    s(6, -26, 7, 2, GA),
    s(10, -25, 4, 2, GA),
    s(0, -27, 9, 1, "#3f91ce"),
    s(1, -26, 10, 1, "#195187"),
    s(9, -26, 3, 1, "#6ab6de"),
    s(11, -25, 2, 1, "#3266a0"),
    I.scanner &&
      (s(-6, -25, 2, 6, gE),
      s(-6, -29, 1, 5, nq),
      s(-7, -30, 3, 2, "#83fff4"),
      K(-6, -29, 7, "#31eeed93")),
    o &&
      (S(-7, -22, -9, -11, GA, 3),
      S(-7, -21, -9, -12, "#50dfda"),
      s(-4, -23, 4, 4, GA),
      s(-3, -22, 2, 2, "#90fff5"),
      o === 2 &&
        (s(-4, -26, 12, 8, GA),
        s(-2, -24, 10, 3, "#31455b"),
        s(2, -23, 6, 1, "#ff815e"),
        s(1, -20, 6, 4, gE),
        s(3, -19, 4, 2, $M),
        K(6, -23, 7, "#ff5a44a0"))),
    s(-6, -18, 6, 6, GA),
    s(-5, -18, 4, 5, "#a22729"),
    s(-5, -17, 4, 2, IQ),
    s(-4, -18, 1, 5, "#742737"),
    s(-5, -16, 4, 1, "#6e2533"),
    s(-5, -14, 5, 2, "#fedb9c"),
    s(-5, -12, 5, 3, GA),
    s(-4, -12, 4, 2, bE),
    s(-3, -12, 3, 1, KM),
    s(-3, -11, 5, 3, GA),
    s(-2, -11, 3, 2, gE),
    s(-2, -11, 2, 1, nq),
    D !== void 0)
  ) {
    vw(E, D), E.restore();
    return;
  }
  if (h) {
    const T = (h.elapsed / bB) % 1,
      x =
        T < 0.45
          ? (-2.25 * T) / 0.45
          : T < 0.77
            ? -2.25 * (1 - ((T - 0.45) / 0.32) ** 2)
            : 0.14 * Math.sin(((T - 0.77) * Math.PI) / 0.23),
      L = Math.max(11, Math.min(25, h.reach - 7));
    E.translate(2 + Math.min(8, Math.max(0, h.reach - 29)), -11),
      E.rotate(x),
      s(-4, -2, L + 7, 4, GA),
      s(-3, -1, L + 4, 2, "#b96535"),
      s(-3, -1, L + 3, 1, "#ffba61"),
      s(0, -2, 5, 5, GA),
      s(1, -1, 3, 3, _M),
      s(L - 3, -4, 6, 8, GA),
      s(L, -6, 5, 12, GA),
      s(L - 2, -3, 6, 6, gE),
      s(L + 1, -5, 3, 10, nq),
      s(L + 3, -5, 1, 10, "#fffada"),
      s(L - 2, -2, 2, 3, IQ),
      E.restore();
    return;
  }
  if (G || U) {
    const T = U ? 10 : M ? 6 + Math.round(2 * Math.sin(C * 40)) : 0,
      x = U ? -8 - Math.round(U * 7) : M ? -4 : -10;
    S(2, -16, T + 2, x, GA, 5),
      S(3, -15, T + 3, x, IQ, 3),
      s(T + 2, x, 6, 6, GA),
      s(T + 3, x + 1, 4, 3, _M),
      s(T + 3, x + 1, 3, 1, AM),
      E.restore();
    return;
  }
  E.translate(2, M ? -12 : -10),
    w
      ? (E.translate(5, -4), E.rotate(-Math.PI / 2))
      : B && (E.translate(-1, -2), E.rotate(Math.PI / 2)),
    E.translate(-Math.round(2 * a), 0),
    s(-2, -2, 10, 5, GA),
    s(1, -3, 6, 7, GA),
    s(1, -2, 5, 5, CQ),
    s(1, -2, 5, 3, _M),
    s(2, -2, 3, 1, AM),
    s(-2, -1, 3, 3, Mq),
    s(6, -2, 1, 5, gE);
  const R = I.drill === 2 ? "#ff8b49" : "#63fafa";
  if (I.drill) {
    s(0, -4, 8, 9, GA),
      s(1, -3, 6, 7, gE),
      s(1, -3, 6, 2, nq),
      s(2, -2, 4, 5, $M);
    for (let T = 0; T < I.drill; T++) s(3 + 2 * T, -2, 1, 5, R);
    s(7, -3, 1, 7, R),
      K(6, 0, M ? 12 : 6, I.drill === 2 ? "#ff882455" : "#36fff963");
  }
  const j = 7 + I.drill;
  for (let T = 0; T < j; T++) {
    const x = Math.floor((j - T) * 0.37);
    s(8 + T, -x - 1, 1, x * 2 + 3, GA),
      s(
        8 + T,
        -x,
        1,
        x * 2 + 1,
        (T + Math.floor(M ? C * (24 + 8 * I.drill) : 0)) % 3
          ? i === "tip"
            ? "#cb87ff"
            : i === "steel"
              ? "#a2cde1"
              : i
                ? "#dd763e"
                : gE
          : i === "tip"
            ? "#cb87ff"
            : i === "steel"
              ? "#547898"
              : i
                ? "#924331"
                : $M,
      ),
      s(
        8 + T,
        -x,
        1,
        1,
        i === "tip"
          ? "#cb87ff"
          : i === "steel"
            ? "#f1ffff"
            : i
              ? "#ffd992"
              : nq,
      );
  }
  E.restore();
}
function jC(E, A = !1) {
  const { box: V, line: q } = X(E);
  E.save(), E.scale(2, 2), V(0, 0, 28, 28, "#60a8bc");
  for (let Q = 0; Q < 28; Q += 5) V(Q, 0, 2, 28, "#97d1ce");
  const g = "#87442c",
    M = "#d57c28",
    B = "#195187";
  V(2, 25, 24, 4, GA),
    V(5, 23, 17, 4, GA),
    V(7, 22, 12, 4, GA),
    V(3, 26, 22, 2, "#ac3423"),
    V(6, 24, 14, 2, "#f6602d");
  for (const Q of [6, 12, 20]) V(Q, 24, 2, 4, "#7f3027");
  V(10, 21, 9, 4, g), V(13, 22, 5, 3, bE);
  for (const Q of [7, 20])
    V(Q, 24, 3, 4, "#234370"),
      V(Q, 24, 2, 3, "#4884b4"),
      V(Q, 27, 2, 1, "#ffee93");
  V(5, 9, 17, 12, GA),
    V(4, 17, 8, 6, GA),
    V(7, 20, 13, 3, GA),
    V(6, 12, 7, 9, Mq),
    V(5, 18, 3, 4, M),
    V(6, 17, 2, 3, "#fba840"),
    V(9, 12, 12, 9, bE),
    V(13, 12, 8, 8, KM),
    V(13, 12, 8, 1, bE),
    V(8, 14, 4, 4, KM),
    V(9, 15, 2, 2, bE),
    V(12, 13, 1, 5, Mq),
    V(14, 13, 4, 1, Mq),
    V(20, 13, 2, 1, Mq),
    A
      ? V(14, 15, 4, 1, Mq)
      : (V(15, 14, 3, 2, "#fffada"), V(16, 14, 2, 2, GA), V(20, 14, 1, 2, GA)),
    V(19, 16, 5, 3, GA),
    V(18, 16, 5, 2, "#ef844c"),
    V(19, 16, 3, 1, "#ffd891"),
    V(13, 19, 10, 3, GA),
    V(14, 20, 7, 2, bE),
    V(14, 18, 9, 2, Mq),
    V(14, 17, 5, 2, M),
    V(13, 18, 3, 3, g),
    V(15, 17, 4, 1, "#ffb341"),
    V(15, 18, 7, 1, M),
    V(21, 19, 2, 2, g),
    V(4, 6, 18, 7, GA),
    V(5, 4, 16, 4, GA),
    V(8, 3, 11, 3, GA),
    V(11, 2, 4, 2, GA),
    V(5, 7, 9, 5, B),
    V(6, 5, 10, 5, "#2873b0"),
    V(9, 4, 6, 2, "#62a2c6");
  for (let Q = 0; Q < 4; Q++)
    for (let C = 0; C < 3; C++) V(5 + 2 * Q + (C % 2), 9 + C, 1, 1, "#183055");
  V(14, 4, 4, 7, "#fff6dd"),
    V(13, 5, 7, 6, "#fff6dd"),
    V(12, 7, 9, 4, "#edd3ae"),
    V(14, 6, 6, 4, "#fff9e4"),
    V(12, 11, 13, 2, GA),
    V(21, 12, 6, 2, GA),
    V(13, 11, 10, 1, "#448ec8"),
    V(20, 12, 5, 1, B),
    q(22, 11, 25, 12, "#72b5dc"),
    E.restore();
}
const pB = { x: 64, y: 120 },
  eV = 280;
function $w() {
  const E = LA(913),
    A = Array.from({ length: 65536 }, () => E(1e4) / 1e4);
  function V(g, M) {
    const B = Math.floor(g),
      Q = Math.floor(M),
      C = tA(g - B),
      I = tA(M - Q),
      o = (B + Q * 256) & 65535;
    return (
      (1 - I) * (A[o] * (1 - C) + A[(o + 1) & 65535] * C) +
      I * (A[(o + 256) & 65535] * (1 - C) + A[(o + 257) & 65535] * C)
    );
  }
  function q(g, M) {
    let B = 0.51,
      Q = 0;
    for (let C = 0; C < 6; C++) {
      (Q += B * V(g, M)), (B *= 0.5);
      const I = g;
      (g = 1.68 * g - 1.29 * M), (M = 1.29 * I + 1.68 * M);
    }
    return Q;
  }
  return (g, M) => {
    const B = (g - (eV - 1) / 2) / (eV / 2 - 2),
      Q = (M - (eV - 1) / 2) / (eV / 2 - 2),
      C = B * B + Q * Q;
    if (C > 1.015) return;
    const I = Math.sqrt(Math.max(0, 1 - C)),
      o = Math.atan2(B, I) * 4 + 18,
      i = Math.asin(Math.max(-1, Math.min(1, Q))) * 4 + 6,
      h = q(o, i),
      w = -0.74 * B - 0.58 * Q + 0.28 * I,
      D = q(
        o * 1.6 + 45,
        i * 4 + V(o * 0.7, i) * 2 + Math.sin(o * 1.32) * 0.65,
      );
    return { y: Q, d: C, h, light: w, cloud: D, grain: V(o * 50, i * 50) };
  };
}
function AY() {
  const E = oq(eV, eV),
    A = E.createImageData(eV, eV),
    V = $w();
  for (let q = 0; q < eV; q++)
    for (let g = 0; g < eV; g++) {
      const M = V(g, q);
      if (!M) continue;
      const { y: B, d: Q, h: C, light: I, cloud: o, grain: i } = M,
        h =
          C > 0.76
            ? 16776416
            : C > 0.69
              ? 11124350
              : C > 0.61
                ? 4425049
                : C > 0.555
                  ? 7779922
                  : C > 0.535
                    ? 13948535
                    : C > 0.51
                      ? 5233344
                      : C > 0.47
                        ? 1481397
                        : C > 0.39
                          ? 1994159
                          : 1590411,
        w =
          o > 0.627 || Math.abs(B) > 0.945
            ? 16776947
            : o > 0.57
              ? 12642541
              : o > 0.548
                ? 8767451
                : h,
        D = tA((I + 0.22) * 1.7),
        G = xV(Q ** 9 * (I + 0.95) * 0.62 + xV((Q - 0.954) * 23));
      for (let U = 0; U < 3; U++) {
        const a =
          ((w >> (16 - 8 * U)) & 255) *
          (0.085 + 0.93 * D) *
          (0.85 + I * 0.23 + i * 0.16);
        A.data[(g + q * eV) * 4 + U] =
          (a + [6, 14, 39][U]) * (1 - G) +
          G * [I > 0.52 ? 245 : 76, 198 + I * 50, 255][U];
      }
      A.data[(g + q * eV) * 4 + 3] = 255;
    }
  return E.putImageData(A, 0, 0), E.canvas;
}
let VY;
function Oo() {
  return (VY ??= AY());
}
function qY(E, A, V) {
  const { width: q, height: g } = E.canvas,
    { box: M, glow: B, line: Q } = X(E),
    C = JE - A.crash,
    I = q < g,
    o = E.canvas.clientWidth >= 900 && !I,
    i = tA(C / 2.5),
    h = 1 + i ** 4 * 3.4,
    w = o ? Math.min(0.36 * g, 0.218 * q) : Math.min(0.35 * g, 0.39 * q),
    D = w * h,
    G = ((pB.x + 0.5) * 2) / eV - 1,
    U = ((pB.y + 0.5) * 2) / eV - 1,
    a = (q * (o ? 0.79 : I ? 0.55 : 0.62) + w * G) * (1 - i) + q * 0.5 * i,
    s = (g * (o ? 0.5 : I ? 0.25 : 0.425) + w * U) * (1 - i) + g * 0.46 * i,
    S = a - D * G,
    K = s - D * U,
    l = q * (o ? 0.58 : I ? 0.145 : 0.2),
    p = g * (o ? 0.78 : I ? 0.205 : 0.47),
    R = (W) => l + (a - l) * W + (I ? q * 0.085 * Math.sin(Math.PI * W) : 0),
    j = (W) =>
      p + (s - p) * W - g * (I ? 0.038 : 0.105) * Math.sin(Math.PI * W),
    T = LA(8421);
  if ((E.save(), (E.imageSmoothingEnabled = !1), C < 2.6)) {
    M(0, 0, q, g, "#060e22"),
      B(0.25 * q, 0.2 * g, q * 0.58, "#214170bb"),
      B(0.78 * q, 0.7 * g, q * 0.46, "#392355aa");
    for (let r = 0; r < 780; r++) {
      const y = T(q),
        J = T(g);
      M(
        y,
        J,
        1,
        1,
        ["#b7fff8", "#88a7be", "#496590", "#3b5174", "#2b4367"][r % 5],
      ),
        r % 43 ||
          (B(y, J, 8, "#70ccff85"),
          Math.sin(V + r) > 0.2 &&
            (M(y - 1, J, 3, 1, "#b3dcfe"), M(y, J - 1, 1, 3, "#ecffff")));
    }
    const W = q * 0.87,
      m = g * 0.23;
    B(W, m, 40, "#8dccff45");
    for (let r = -13; r <= 13; r++) {
      const y = Math.round(Math.sqrt(169 - r * r));
      M(W - y, m + r, 2 * y, 1, "#32466a"),
        M(W - y, m + r, Math.round(y * xV(0.7 - r * 0.062)), 1, "#a4c7df");
    }
    B(S, K, D * 1.43, "#37c4ffa1");
    const c = S - D * 0.78,
      Z = K - D * 0.61;
    if (
      (B(c, Z, D * 0.92, "#7ae8ff"),
      B(c, Z, D * 0.46, "#ffecab"),
      E.drawImage(Oo(), S - D, K - D, D * 2, D * 2),
      B(c, Z, D * 0.22, "#fff8bc"),
      M(c - D * 0.83, Z, D * 1.42, 1, "#ffffcd86"),
      M(c - D * 0.21, Z - 1, D * 0.45, 3, "#ffffd3"),
      C < 1.6)
    ) {
      const r = Math.max(12, Math.floor(Math.hypot(a - l, s - p) / 4));
      for (let J = 0; J < r; J++) {
        const n = (J + ((V * 3) % 1)) / r;
        n < i ||
          (M(R(n) - 1, j(n) - 1, 4, 3, "#20193488"),
          M(R(n), j(n), 2, 1, "#ffec98"));
      }
      const y = Math.round(Math.min(9, D * 0.067) + Math.sin(V * 5));
      B(a, s, y * 1.6, "#ffb51387");
      for (const J of [-1, 1])
        for (const n of [-1, 1])
          Q(a + J * y - 1, s - 1, a - 1, s + n * y - 1, "#482a1d", 3);
      for (const J of [-1, 1])
        Q(a + J * y, s, a, s - y, "#ffdf53"),
          Q(a + J * y, s, a, s + y, "#ffdf53");
      M(a - 2, s - 2, 5, 5, "#542c33"), M(a - 1, s - 1, 3, 3, "#fff08c");
    }
  }
  const x = xV((C - 2.1) / (JE - Og - 2.1));
  if (C > 2.1) {
    E.globalAlpha = tA(x * 5);
    const W = E.createLinearGradient(0, 0, 0, g);
    W.addColorStop(0, "#1b477d"),
      W.addColorStop(0.6, "#42b5e5"),
      W.addColorStop(1, "#ffecca"),
      (E.fillStyle = W),
      E.fillRect(0, 0, q, g);
    for (let m = 0; m < 85; m++) {
      const c = T(q),
        Z = (T(g * 4) - x * 6 * g + 8 * g) % (g * 4);
      if ((M(c, Z, 1, 4 + T(64), "#fffdf77a"), m % 5 === 0))
        for (let r = 0; r < 12; r++)
          M(c - 52 + T(82), Z + T(36), 20 + T(86), 12 + T(19), "#fffbea88");
    }
    E.globalAlpha = 1;
  }
  const L = R(i) - q * 0.27 * x,
    P = j(i) + Math.sin(V * 1.7) * 3,
    H = (I ? 0.52 : o ? 0.76 : 0.93) * (1 - i * 0.5) + x * 0.68;
  if (
    (E.save(),
    E.translate(Math.round(L), Math.round(P)),
    E.rotate(-0.16 + i * 0.48 + Math.sin(V * 15) * x * 0.12),
    E.scale(H, H),
    x)
  ) {
    B(0, -24, 80, "#ffad45b0");
    for (let W = 0; W < 44; W++)
      M(
        T(58) - 29,
        -T(124) - 10,
        2,
        T(20) + 3,
        W % 2 ? "#ffbf57bd" : "#ffffa496",
      );
  }
  E.translate(0, 22),
    tC(E, V, C > 0.08, !0),
    E.restore(),
    (E.globalAlpha = Math.max(
      1 - xV(Math.abs(C - 2.45) / 0.36),
      tA((x - 0.82) / 0.18),
    )),
    M(0, 0, q, g, "#fffef1"),
    E.restore();
}
const sV = document.querySelector("#codex"),
  tg = sV.querySelector("#codexIndex"),
  Nq = sV.querySelector("#codexPage"),
  oQ = sV.querySelector("#codexTabs");
sV.querySelector("button").onclick = () => sV.close();
function gq(E, A, V = "") {
  const q = document.createElement(E);
  return (q.className = V), (q.textContent = A), q;
}
function EY(E, A) {
  const { box: V, glow: q, line: g } = X(E),
    M = LA(471),
    B = ["rift", "deep", "ridge"].includes(A),
    Q = A === "rift" ? "#ff7b32" : A === "deep" ? "#68eafa" : "#7ee6ad";
  V(0, 0, 280, 84, "#09162d");
  for (let C = 0; C < 196; C++)
    V(M(280), M(84), 1, 1, M(3) ? "#486890" : "#b2d8e6");
  if (A === "world") {
    q(200, 45, 95, "#2873b6"),
      q(149, 24, 49, "#ffd891"),
      (E.imageSmoothingEnabled = !1),
      E.drawImage(Oo(), 145, 3, 118, 118);
    const C = 145 + Math.round((118 * (pB.x + 0.5)) / eV),
      I = 3 + Math.round((118 * (pB.y + 0.5)) / eV);
    for (let o = 74; o < C - 8; o += 4)
      V(
        o,
        45 +
          ((I - 45) * (o - 74)) / (C - 74) -
          9 * Math.sin((Math.PI * (o - 74)) / (C - 74)),
        2,
        1,
        "#ffecaf",
      );
    for (const o of [-1, 1])
      for (const i of [-1, 1]) g(C + 7 * o, I, C, I + 7 * i, "#482a1d", 3);
    for (const o of [-1, 1])
      for (const i of [-1, 1]) g(C + 7 * o, I, C, I + 7 * i, "#ffdf53");
    V(C - 1, I - 1, 3, 3, "#ffdf53"),
      E.translate(49, 60),
      E.scale(0.75, 0.75),
      tC(E, 1, !0);
  } else if (A === "spring") {
    q(84, 38, 103, "#ffb28e"), q(84, 38, 20, "#fff5b0");
    for (let C = 0; C < 280; C++) {
      const I = 34 + 8 * Math.sin(C / 16) + 7 * Math.cos(C / 9) + M(3),
        o = 54 + 5 * Math.sin(C / 14) + M(3);
      V(C, I, 1, 84, "#426084"),
        V(C, I, 1, 2 + M(6), "#f4e3df"),
        V(C, o, 1, 50, "#c7e4f4"),
        V(C, o + 4 + M(3), 1, 30, "#85b9da");
    }
    for (let C = 51; C < 84; C++) {
      const I = 2 + (C - 51) * 0.65,
        o = 155 + (C - 51) * 2 * Math.sin(C * 0.28);
      V(o - I, C, I * 2, 1, "#2083db"),
        V(o - I, C, I / 2, 1, "#0e5cbd"),
        V(o + I, C, 5, 1, "#e1faff");
    }
    for (let C = 0; C < 38; C++) {
      const I = M(2) ? M(82) : 230 + M(50),
        o = 62 + M(25),
        i = 7 + M(17);
      for (let h = 0; h < i; h++)
        V(I - h * 0.21, o - i + h, 1 + Math.floor(h * 0.42), 1, "#173754");
    }
  } else if (B) {
    q(142, 69, 150, Q + "99");
    const C = A === "deep";
    for (let I = 0; I < 280; I++) {
      const o = 44 + 12 * Math.sin(I / 31) + 6 * Math.cos(I / 9);
      if (C) {
        const h = 25 + M(15);
        for (let w = 0; w < h; w++)
          V(
            I,
            o - w,
            1,
            1,
            "rgba(100,255,194," + 0.45 * (1 - w / h) ** 2 + ")",
          );
      }
      const i = 48 + 10 * Math.sin(I / 25) + M(4);
      V(I, i, 1, 50, "#122136aa"),
        A === "rift" &&
          (V(I, 57, 1, 25, "#f2612d"),
          V(I, 57, 1, 1, "#ffe387"),
          M(4) || V(I, 58 + M(14), M(16), 1, "#ffd267"),
          M(5) || V(I, 25 + M(30), 1, 1, "#ffe28a"));
    }
    for (let I = 0; I < 280; I++) {
      const o = 9 + 8 * Math.sin(I / 17) + M(6),
        i = 68 + 8 * Math.cos(I / 30) + M(4);
      if (
        (V(I, 0, 1, o, "#101427"),
        V(I, i, 1, 30, "#0b1626"),
        A === "ridge" && !M(9))
      ) {
        const h = M(2) ? 1 : -1;
        let w = I,
          D = o - 5;
        for (let G = 5 + M(5); G > 0; G--) {
          const U = w + h * M(9) - 2,
            a = D + 2 + M(5);
          g(w, D, U, a, "#563c35", Math.ceil(G * 0.55)),
            g(w, D, U, a, "#cf8748"),
            M(2) || g(U, a, U - 8 * h, a + M(12), "#996542"),
            (w = U),
            (D = a);
        }
      } else if (C && !M(9)) {
        const h = 8 + M(27),
          w = (M(7) - 3) * 0.1;
        for (let D = 0; D < h; D++) {
          const G = Math.min(2 + h * 0.09, (h - D) * 0.7),
            U = I + D * w;
          V(U - G, i + 3 - D, G + 1, 1, "#307da3"),
            V(U, i + 3 - D, G, 1, "#83eced"),
            V(U + G, i + 3 - D, 1, 1, "#ceffff");
        }
      } else if (A === "rift" && !M(7)) {
        const h = 7 + M(22);
        V(I, i - h, 7, h + 4, "#291d30"),
          V(I, i - h, 6, 2, "#ffb72f"),
          q(I + 3, i - h, 10, "#ff8b31ad");
      }
    }
  } else {
    q(174, 49, 135, "#f3bf85");
    for (let C = 0; C < 280; C++) {
      const I = 44 + 7 * Math.sin(C / 13) + 5 * Math.cos(C / 29) + M(3);
      V(C, I, 1, 48, "#396477");
      const o = 58 + 6 * Math.cos(C / 21) - M(8);
      V(C, o, 1, 34, "#163945");
    }
    V(0, 63, 280, 21, "#2c8292");
    for (let C = 0; C < 110; C++)
      V(M(280), 63 + M(21), M(20), 1, M(2) ? "#57bfb5" : "#276278");
    for (const C of [-1, 1]) g(67, 14, 67 + 11 * C, 68, "#101b2a", 2);
    for (let C = 1; C <= 6; C++)
      g(67 - C, 10 + C * 8, 68 + C, 18 + C * 8, "#101b2a");
    q(68, 14, 14, "#ff6530"), V(66, 12, 4, 4, "#ffe087");
  }
}
function gY(E, A) {
  const V = gq(E, "");
  for (const q of A.split(/\b(Bosse|Bo)\b/))
    q === "Bo" || q === "Bosse"
      ? V.append(gq("span", q, "name" + q))
      : V.append(q);
  return V;
}
function MY(E, A, V) {
  if ((Nq.replaceChildren(), (Nq.scrollTop = 0), !V)) {
    Nq.append(
      gq("div", "SIGNAL PENDING", "folio"),
      gq("h3", "Undiscovered"),
      gq("p", A.hint),
    );
    return;
  }
  const q = A.person,
    g = q === "Bosse" ? gY : gq,
    M = gq("div", "", "codexHeading");
  let B = A.title;
  if (q) {
    const C = document.createElement("canvas");
    C.width = C.height = q === "Bosse" || q === "Bea" || q === "Nia" ? 56 : 36;
    const I = C.getContext("2d");
    q === "Bosse"
      ? (jC(I), (B = "Bo Ringholm"))
      : (No(I, q), (B = aB(E, q).name)),
      M.append(C);
  }
  if (A.section === "LIVE") {
    const C = document.createElement("canvas");
    (C.width = C.height = 46),
      bi(C.getContext("2d"), A.id),
      M.append(C),
      M.classList.add("liveHeading"),
      M.classList.toggle("retired", A.id !== "live-d");
  }
  if (A.facility) {
    const C =
        E.network?.facilities.rooms.find(
          (i) => i.kind === A.facility && i.bins.some((h) => h.opened),
        ) ?? iC(0, 0, A.facility, 0, 5, 16),
      I = document.createElement("canvas");
    (I.width = C.w * Y), (I.height = C.h * Y);
    const o = I.getContext("2d");
    o.translate(-C.x * Y, (C.h - C.y) * Y),
      Bo(o, C, 0, ["sealed", "sealed"]),
      Nq.append(I);
  }
  if (A.section === "Planet") {
    const C = document.createElement("canvas");
    (C.width = 280),
      (C.height = 84),
      EY(C.getContext("2d"), A.id),
      Nq.append(C);
  }
  const Q = gq("div", "");
  if (
    (Q.append(gq("div", A.source, "folio"), g("h3", B)),
    M.append(Q),
    Nq.append(M),
    q)
  ) {
    const C = gq("dl", ""),
      I = (o, i) => C.append(gq("dt", o), g("dd", i));
    if ((I("Known as", q === "Bosse" ? A.title : q), q !== "Bosse")) {
      const o = aB(E, q);
      I("Station", o.station),
        I("Contact", o.contact),
        o.status !== "Active" && I("Status", o.status);
    } else I("Assignment", "Mellanland · Western uplands");
    Nq.append(C);
  }
  for (const C of A.text) Nq.append(g("p", C));
  A.id === "crawler" && XQ(!0, Nq), A.id === "borer" && Nq.append(bQ());
}
const VM = new WeakSet(),
  sI = "livewire";
function BY(E, A, V) {
  const q = XB(E),
    g = (h) => VM.has(E) || h.unlocked,
    M = (h) => !VM.has(E) && h.unlocked && !E.codexRead.has(h.id);
  let B,
    Q = "";
  function C() {
    const h = q.length,
      w = VM.has(E),
      D = sV.querySelector("#codexCount");
    D.classList.toggle("debug", w),
      (D.textContent = w
        ? "DEBUG · " + h + " / " + h
        : q.filter(g).length + " / " + h + " filed");
  }
  function I(h, w = !0) {
    (B = h), w && M(h) && (E.codexRead.add(h.id), A()), MY(E, h, g(h));
    for (const D of oQ.querySelectorAll("button"))
      D.setAttribute("aria-pressed", String(D.dataset.group === h.section)),
        D.classList.toggle(
          "unread",
          q.some((G) => G.section === D.dataset.group && M(G)),
        );
    for (const D of tg.querySelectorAll("button")) {
      const G = D.dataset.entry === h.id;
      D.setAttribute("aria-pressed", String(G)),
        G && D.classList.toggle("unread", M(h));
    }
  }
  function o(h, w, D = !0) {
    const G = q.filter((U) => U.section === h);
    tg.replaceChildren(),
      G.forEach((U, a) => {
        const s = document.createElement("button");
        (s.dataset.entry = U.id),
          s.classList.toggle("unread", M(U)),
          s.classList.toggle("locked", !g(U)),
          s.append(
            gq("b", String(a + 1).padStart(2, "0")),
            gq("span", g(U) ? U.title : U.hint),
          ),
          (s.onclick = () => I(U)),
          tg.append(s);
      }),
      I(w ?? G.find(M) ?? G.find(g) ?? G[0], D),
      (tg.scrollTop = 0);
  }
  oQ.replaceChildren();
  for (const h of ww) {
    const w = document.createElement("button");
    (w.dataset.group = h),
      (w.textContent = h),
      (w.onclick = () => o(h)),
      oQ.append(w);
  }
  (sV.onkeydown = (h) => {
    if (
      h.ctrlKey ||
      h.altKey ||
      h.metaKey ||
      h.repeat ||
      h.isComposing ||
      h.key.length !== 1 ||
      ((Q = (Q + h.key.toLowerCase()).slice(-sI.length)), Q !== sI)
    )
      return;
    h.preventDefault(),
      (Q = ""),
      VM.delete(E) || VM.add(E),
      C(),
      o(B.section, B, !1);
    const w = tg.querySelector("[aria-pressed=true]");
    w?.focus({ preventScroll: !0 }), w?.scrollIntoView({ block: "nearest" });
  }),
    C();
  const i = q.find((h) => h.id === V && g(h));
  o(i?.section ?? q.find(M)?.section ?? "Planet", i),
    sV.showModal(),
    i &&
      tg
        .querySelector("[aria-pressed=true]")
        ?.scrollIntoView({ block: "nearest" });
}
const DQ = {
    box: "Man is literally box",
    beat: "Unpaid percussion",
    decline: "I’d like to speak to the manager",
  },
  QY = [
    "Promotion is mandatory.",
    "Your preference has been noted. Promotion is mandatory.",
    "The button on the left accepts the promotion.",
    "We have confirmed that the button on the left works.",
    "Your objection has been forwarded to your manager.",
    "Employee 0471, a member of your team is refusing to work.",
    "As their manager, please explain to yourself that promotion is mandatory.",
    "Thank you for taking the time to speak with yourself.",
    "Your meeting has exceeded its allotted time.",
    "Further meetings with yourself must take place during your lunch break.",
  ];
function CY(E) {
  return {
    message:
      QY[E - 1] ??
      `Objections received: ${E}. Employees objecting: 1. No increase in staff dissatisfaction.`,
    award: E === 7,
  };
}
function IY(E = Math.random()) {
  return E < 1 / 500;
}
function oY() {
  const E = document.getElementById("unlocked"),
    A = document.getElementById("trophies"),
    V = Object.keys(DQ),
    q = new Set(),
    g = "gidd-2/achievements";
  try {
    const Q = JSON.parse(localStorage.getItem(g) ?? "[]");
    for (const C of V) Q.includes(C) && q.add(C);
  } catch {}
  function M() {
    A.replaceChildren();
    const Q = document.createElement("b");
    (Q.textContent = "Achievements · " + q.size + "/" + V.length), A.append(Q);
    for (const C of V) {
      const I = document.createElement("div");
      (I.textContent = q.has(C) ? "◆  " + DQ[C] : "◇  Hidden achievement"),
        I.classList.toggle("earned", q.has(C)),
        A.append(I);
    }
  }
  M();
  let B = 0;
  return (Q) => {
    if (!q.has(Q)) {
      q.add(Q);
      try {
        localStorage.setItem(g, JSON.stringify([...q]));
      } catch {}
      M(),
        (E.querySelector("b").textContent = DQ[Q]),
        (E.hidden = !1),
        E.showPopover
          ? E.showPopover()
          : ((
              document.querySelector("#pc[open], #promotionError[open]") ??
              document.body
            ).append(E),
            (E.hidden = !1)),
        clearTimeout(B),
        (B = window.setTimeout(() => {
          E.hidePopover ? E.hidePopover() : (E.hidden = !0);
        }, 3500));
    }
  };
}
function zo() {
  const E = document.querySelector("#saga"),
    A = E.querySelector("canvas"),
    V = A.getContext("2d"),
    q = (B, Q, C, I, o) => {
      (V.fillStyle = o), V.fillRect(Math.round(B), Math.round(Q), C, I);
    },
    g = performance.now();
  function M(B) {
    if (!E.open) return;
    const Q = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 1.65
      : ((B - g) / 1e3) % 4;
    V.clearRect(0, 0, A.width, A.height);
    const C = Math.max(0, Math.min(1, (Q - 0.4) / 0.8)),
      I = Math.max(0, Math.min(1, (Q - 1.2) / 1.1)),
      o = 56 + 48 * C + 48 * I,
      i = 64,
      h = Math.sin(Math.PI * C) * 23 + Math.sin(Math.PI * I) * 35,
      w = Math.max(0, (Q - 2.74) * 60),
      D = i - 8 - h - 14 * (C - I) + w;
    V.globalAlpha = Math.min(1, Q * 5, (4 - Q) * 4);
    for (let a = 0; a < 13; a++)
      (a === 9 && Q >= 2.74) ||
        (q(a * 16, i, 16, 16, "#100f13"),
        q(a * 16 + 1, i + 1, 15, 15, "#a35b03"));
    const G = "#df4caa",
      U = Math.round(i - 14 + Math.max(0, 3 - Math.abs(Q - 1.2) * 26));
    q(97, U, 14, 14, G), q(98, U + 1, 12, 12, "#fff1fb");
    for (const a of [100, 105])
      q(a, U + 4, 3, 1, G), q(a, U + 5, 1, 1, G), q(a, U + 8, 1, 2, G);
    q(103, U + 8, 1, 2, G),
      q(101, U + 10, 5, 1, G),
      V.save(),
      V.translate(Math.round(o), Math.round(D)),
      V.rotate((C + I) * Math.PI),
      q(-8, -8, 16, 16, "#10111c"),
      q(-7, -7, 14, 14, "#838487"),
      V.restore();
    for (const [a, s, S] of [
      [1.2, 104, "#f3a4e7"],
      [2.74, 152, "#ffb440"],
    ]) {
      const K = Q - a;
      if (!(K < 0 || K > 0.52))
        for (let l = -4; l <= 4; l++) {
          const p = (l % 2 ? 110 : 73) * K - 240 * K * K;
          q(s + l * (2 + 19 * K), i - 7 - p, 2, 2, S);
        }
    }
    (V.globalAlpha = 1), requestAnimationFrame(M);
  }
  E.showModal(), requestAnimationFrame(M);
}
