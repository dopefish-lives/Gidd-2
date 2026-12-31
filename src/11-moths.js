// The four insects keep the meadow's flight loops. Use the same sample in
// the hover test and the draw pass, even with reduced motion enabled.
function flightTime(seconds, offset, dry) {
  return dry && signalMotion.matches ? offset : seconds + offset;
}

// Broken forewings, rust eyespots and a trailing scrap of hindwing.
// Bake the three poses once at the game's native resolution.
const sootMothFrames = (() => {
  const ink = {
    x: "#221c2b",
    s: "#665160",
    a: "#ad9692",
    d: "#e2ccb3",
    p: "#fff1d2",
    r: "#d37547",
    o: "#ffc763",
  };
  return [
    [
      "....x.....x....",
      ".xx..x...x.....",
      "xppxx.xpx..xxx.",
      "xdpdxxodoxxppdx",
      ".xsraxdadxaasx.",
      "xadxssxaxsrxdx.",
      ".xxasdxsxdaax..",
      "..xsdaxaxasx...",
      "..xdxx.x.xsdx..",
      "..xx......xx...",
    ],
    [
      "...x.......x...",
      "..x.x.....x.x..",
      ".xpx.x...x.xpx.",
      ".xdax.xax.xdax.",
      "..xsaxodoxasx..",
      "..xrdxdadxdax..",
      "...xxsxaxsxx...",
      "...xadxsxdax...",
      "....xsxaxsx....",
      "...xdx.x.xx....",
      "....x..........",
    ],
    [
      "....xx...xx....",
      "....xpx.xdx....",
      "....xdx.xax....",
      ".....xsxax.....",
      "....xxodoxx....",
      ".....xdadx.....",
      ".....xsasx.....",
      ".....xdsdx.....",
      "......xax......",
      "......xxx......",
    ],
  ].map((rows) => {
    const ctx = oq(15, 11);
    const { box } = X(ctx);
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        if (row[x] !== ".") box(x, y, 1, 1, ink[row[x]]);
      }
    });
    return ctx.canvas;
  });
})();

function drawSootMoth(ctx, x, y, time) {
  const { a, b } = OD(x, y, time);
  const beat = Math.sin(time * 16 + Math.sin(time * 3));
  const frame = signalMotion.matches || beat < 0 ? 0 : beat < 0.8 ? 1 : 2;
  ctx.drawImage(sootMothFrames[frame], a - 7, b - 5);
}

// Dark petals would register as grass in the old brightness test. Read the
// final pixels so clipping at a ledge or a later stem also clips the label.
const wiltedInk = [
  "#3e2238",
  "#93465b",
  "#d98270",
  "#a07682",
  "#ebbf91",
  "#f2b25f",
];
const wiltedColors = new Set(
  wiltedInk.map((color) => parseInt(color.slice(1), 16)),
);
function isWiltedPetal(pixels, i) {
  return wiltedColors.has(
    (pixels[i] << 16) | (pixels[i + 1] << 8) | pixels[i + 2],
  );
}

function drawWiltedFlower(ctx, x, y, ground, variant) {
  const { line, box } = X(ctx);
  const [shadow, bruise, rust, husk, straw, pollen] = wiltedInk;
  const dir = variant & 1 ? 1 : -1;
  // The head hangs from a crooked neck just above the grass.
  const neck = x - dir;
  y -= variant === 3 ? 5 : 3;
  const top = y - 2;
  line(x, ground, neck, top + 2, "#614351");
  line(x + dir, ground - 3, neck + dir, top + 2, "#ae8268");
  line(neck, top + 2, x, top, "#684450");
  line(x, top, x + dir * 2, top + 1, "#896052");
  line(x, y + 3, x - dir * 2, y + 2, "#99745f");
  // A forked stem carries two shrivelled pods on one of the four variants.
  if (variant === 2) {
    line(neck, y + 1, x + 2, top + 1, "#684450");
    box(x + 2, top + 1, 2, 3, shadow);
    box(x + 2, top + 1, 1, 2, pollen);
  }
  const tip = x + dir * 2;
  box(tip - 1, y - 1, 3, 4, shadow);
  box(tip - 2, y, 5, 2, shadow);
  box(tip - 1, y - 1, 3, 1, variant === 1 ? straw : rust);
  box(tip - dir, y, 1, 3, variant === 1 ? husk : bruise);
  box(tip + dir, y, 1, variant === 3 ? 3 : 2, variant === 1 ? straw : rust);
  box(tip, y, 1, 1, pollen);
  if (variant === 3) {
    box(tip, y + 2, 1, 3, bruise);
    box(tip, y + 5, 1, 1, pollen);
  }
}
