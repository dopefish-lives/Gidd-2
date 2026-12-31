// The valley behind the lake. Cache the painted planes at native resolution
// and wrap them independently so the valley continues past the town.
const millPeriod = 864;
const millStacks = [
  [65, 43],
  [98, 66],
  [376, 78],
  [586, 51],
  [615, 38],
  [783, 74],
];
let millPlanes;

function paintMill() {
  const rand = LA(119);
  function plane(width) {
    const ctx = oq(width, 200 + t * Y);
    ctx.translate(0, 200);
    return ctx;
  }
  const sky = plane(960),
    ridge = plane(millPeriod),
    works = plane(millPeriod),
    rail = plane(millPeriod);
  const { box: air, glow } = X(sky);
  const haze = sky.createLinearGradient(0, -35, 0, 157);
  for (const [at, color] of [
    [0, "#29233e"],
    [0.32, "#61405e"],
    [0.57, "#ba595d"],
    [0.84, "#ff995a"],
    [1, "#ffcb71"],
  ])
    haze.addColorStop(at, color);
  air(0, -200, sky.canvas.width, sky.canvas.height, haze);
  glow(838, 79, 115, "#ffad4277");
  glow(838, 79, 55, "#ffd36aaf");
  XE(sky, 838, 79, 21, 21, "#fff2a1");
  // Long bands of vapour. Wrap at both ends of the painted strip.
  for (let i = 0; i < 60; i++) {
    const x = rand(960),
      y = rand(143) - 27,
      w = rand(63) + 15;
    for (const offset of [0, -960]) {
      air(x + offset, y, w, 1, "#ffce8b45");
      air(x + offset + 8, y - 2, w + 19, 2, "#71365036");
      air(x + offset + 16, y - 4, w - 9, 2, "#74334c28");
    }
  }
  const { box: far, line: span } = X(ridge);
  for (let x = 0; x < millPeriod; x++) {
    const y =
      114 +
      12 * Math.sin((x * Math.PI) / 144) +
      6 * Math.cos((x * Math.PI) / 48) +
      rand(3);
    far(x, y, 1, 92, "#bc605c");
  }
  for (let x = 0; x < millPeriod; x += 7 + rand(12)) {
    const y = 118 + rand(34);
    far(x, y, 18, 80, "#905061");
    if (rand(3) === 0) far(x + 3, y - 13 - rand(35), 4, 56, "#995461");
    for (let i = 0; i < 6; i++)
      far(x + rand(15), y + rand(13) + 2, 2, 1, "#f99e61");
  }
  // Twin flared cooling towers against the last strip of daylight.
  for (const x of [154, 216, 530, 731, 781]) {
    const top = 81 + rand(29);
    for (let i = 0; i < 76; i++) {
      const radius = 14 + Math.round((i - 24) ** 2 / 175);
      far(x - radius, top + i, radius * 2, 1, "#874760");
      far(x - radius, top + i, Math.ceil(radius / 3), 1, "#af5a5a");
      far(x + radius - 5, top + i, 5, 1, "#784560");
    }
    far(x - 19, top, 38, 3, "#693959");
    for (let i = 0; i < 6; i++) far(x - 15 + i * 6, top - 2, 1, 2, "#79405b");
  }
  const pylons = [324, 652];
  const gap = pylons[1] - pylons[0] - 30;
  for (const x of pylons) {
    for (let i = 0; i < 4; i++) {
      const y = 76 + i * 16,
        w = 3 + i * 2;
      for (const side of [-1, 1]) {
        span(x + side * w, y, x + side * (w + 2), y + 16, "#79405b", 2);
        span(x - side * w, y, x + side * (w + 2), y + 16, "#79405b");
      }
    }
    for (const y of [81, 90]) {
      far(x - 15, y, 31, 2, "#79405b");
      if (x === pylons[1]) continue;
      for (let i = 0; i < gap; i++)
        far(
          x + i + 15,
          y + Math.sin((i * Math.PI) / gap) * 17,
          1,
          1,
          "#79405b",
        );
    }
  }

  const { box, line } = X(works);
  const iron = "#342845",
    steel = "#57405a",
    rust = "#a4524d";
  for (const [x, y] of millStacks) {
    for (let j = 0; j < 125; j++) {
      const r = 5 + Math.floor(j / 32),
        band = j % 26 < 10;
      box(x - r, y + j, 2 * r, 1, band ? "#ae4f48" : "#62405a");
      box(x - r, y + j, 2, 1, band ? "#f78855" : "#a46160");
      box(x + 1, y + j, r - 1, 1, band ? "#71334a" : iron);
      if (j % 26 === 10) box(x - r - 2, y + j, 2 * r + 4, 2, iron);
    }
    box(x - 7, y, 14, 3, iron);
    box(x - 7, y - 1, 14, 1, "#ee7752");
  }
  // Gantry and inclined ore feeds.
  for (const x of [265, 684]) {
    box(x - 9, 66, 18, 63, iron);
    box(x - 5, 66, 4, 62, steel);
    box(x - 18, 62, 36, 7, iron);
    box(x - 10, 52, 17, 11, iron);
    box(x - 7, 54, 10, 3, "#ffaf55");
    box(x - 2, 34, 4, 20, iron);
    line(x - 39, 59, x, 34, iron);
    line(x, 34, x + 60, 59, iron);
    for (let i = -40; i < 64; i += 8) {
      line(x + i, 60, x + i + 4, 65, iron);
      line(x + i + 4, 65, x + i + 8, 60, iron);
    }
    for (const y of [59, 65]) box(x - 40, y, 105, 2, iron);
    box(x - 37, 62, 14, 10, iron);
    for (const i of [48, 53]) box(x + i, 66, 1, 21, iron);
    box(x + 47, 87, 8, 4, iron);
    box(x + 50, 89, 2, 5, iron);
    for (let i = 0; i < 118; i++) {
      const y = 80 + Math.floor(i * 0.49);
      if (i % 27 === 4) box(x - i, y, 4, 66, iron);
      box(x - i, y, 1, 9, iron);
      box(x - i, y + 1, 1, 2, rust);
      if (i % 6 < 3) box(x - i, y + 4, 1, 2, "#ffaf55");
    }
  }
  for (let x = 0; x < millPeriod; ) {
    const y = 100 + rand(38),
      w = 31 + rand(33);
    box(x, y, w, 95, iron);
    box(x + 1, y, w - 8, 72, steel);
    box(x + 5, y - 6, 13, 6, iron);
    box(x + w - 9, y - 14, 2, 14, iron);
    box(x, y, w, 2, "#a35c56");
    for (let j = 5; j < w - 10; j += 6) {
      box(x + j - 2, y + 2, 1, 70, iron);
      for (let k = 6; k < 50; k += 10) {
        box(x + j, y + k, 3, 5, rand(3) ? iron : "#ff9a49");
        box(x + j, y + k + 2, 3, 1, steel);
      }
    }
    x += w;
  }
  const { box: front, line: brace } = X(rail);
  const dark = "#221e36";
  for (let x = 0; x < millPeriod; x += 24) {
    const y = 141 + (Math.floor(x / 96) % 3) * 4;
    front(x, y + 9, 24, 46, dark);
    for (let j = 0; j < 24; j++) {
      const top = y + Math.floor(j / 2);
      front(x + j, top, 1, 12, dark);
      front(x + j, top, 1, 1, "#915052");
      if (j % 5 && j < 15)
        front(x + j, top + 3, 1, 9 - Math.floor(j / 2), "#f08240");
    }
    for (let j = 0; j < 18; j += 4)
      front(x + 3 + j, y + 15, 3, 4, rand(3) ? "#d55d35" : "#ffba51");
    front(x + 22, 166, 2, 24, "#513850");
    brace(x, 172, x + 21, 191, "#473049", 2);
  }
  front(0, 170, millPeriod, 3, "#6e454b");
  front(0, 174, millPeriod, 2, "#4a3550");
  front(0, 185, millPeriod, 7, "#14192c");
  return {
    sky: sky.canvas,
    ridge: ridge.canvas,
    works: works.canvas,
    rail: rail.canvas,
  };
}

function drawMill(ctx, camX, camY, width, time, reduced) {
  const { sky, ridge, works, rail } = (millPlanes ??= paintMill());
  ctx.save();
  ctx.translate(0, -camY);
  function repeat(image, speed, animate) {
    const start = Math.round(camX * speed) % image.width;
    for (let x = -start; x < width; x += image.width) {
      ctx.drawImage(image, x, -200);
      if (animate) animate(x);
    }
  }
  if (camY < -200) X(ctx).box(0, camY, width, -200 - camY, "#29233e");
  repeat(sky, 0.11);
  repeat(ridge, 0.26);
  const { box, glow } = X(ctx);
  repeat(works, 0.37, (offset) => {
    for (const [x, y] of millStacks) {
      const base = offset + x;
      if (base < -100 || base > width + 10) continue;
      const drift = reduced ? 0 : time * 1.6;
      for (let i = 0; i < 12; i++) {
        const age = (i + (drift % 1)) / 12;
        const puff = x + (i - Math.floor(drift)) * 17;
        const left =
          base +
          Math.round(
            age * age * 77 + Math.sin(age * 12 + puff) * (2 + age * 7),
          );
        const top = y - 4 - Math.round(age * 54);
        const size = 5 + Math.round(age * (13 + 4 * Math.cos(puff)));
        ctx.globalAlpha = (1 - age) * 0.82;
        XE(ctx, left, top, size, size - 2, "#402d49");
      }
      ctx.globalAlpha = 1;
      if (reduced || (time + x) % 3 < 1.6) {
        box(base - 6, y - 3, 2, 2, "#ff593d");
        glow(base - 5, y - 2, 7, "#ff392aaa");
      }
    }
  });
  repeat(rail, 0.52);
  // A string of ore wagons rolls along the viaduct.
  const shift = Math.round(camX * 0.52 + (reduced ? 0 : time * 14)) % 432;
  for (let x = -shift; x < width + 120; x += 432) {
    for (let i = 0; i < 5; i++) {
      const left = x - i * 23;
      box(left + 2, 179, 17, 6, "#16152b");
      box(left, 177, 21, 5, "#39263a");
      box(left, 177, 21, 1, "#a45244");
      for (let j = 3; j < 20; j += 5) box(left + j, 178, 1, 4, "#16152b");
    }
    box(x - 92, 178, 2, 2, "#ff392a");
  }
  ctx.restore();
}
