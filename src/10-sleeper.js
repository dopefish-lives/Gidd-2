// Åsby's night train. Five sleeping cars and a short electric locomotive.
// The last solid pixel of the nose is at 305. Only the beam extends past it.
let sleeperSprite;
function paintSleeper() {
  const ctx = oq(330, 20);
  ctx.translate(0, -84);
  const { box, line, glow } = X(ctx);
  const ink = "#11142e", blue = "#223865", steel = "#526786";
  const silver = "#a19fc4", copper = "#c55038", gold = "#ffc16b";

  function bogie(x) {
    box(x, 101, 10, 2, ink);
    for (const axle of [x + 1, x + 6]) {
      box(axle, 102, 3, 2, ink);
      box(axle + 1, 102, 1, 1, silver);
    }
    box(x + 3, 101, 4, 1, steel);
  }

  // Closed shades, scattered reading lights, and a brighter dining car.
  const compartments = ["232011", "013210", "110230", "213021", "332333"];
  const lamps = ["#486183", "#de7d47", "#ffba62", "#fff1ab"];
  for (let car = 0; car < compartments.length; car++) {
    const x = car * 52;
    box(x + 49, 94, 4, 7, ink);
    box(x + 50, 95, 1, 5, steel);
    box(x + 2, 89, 46, 1, ink);
    box(x + 1, 90, 48, 1, silver);
    box(x, 91, 50, 11, ink);
    box(x + 1, 91, 48, 1, steel);
    box(x + 1, 93, 48, 7, blue);
    box(x + 1, 98, 48, 1, car === 4 ? copper : "#b89578");
    box(x + 4, 100, 42, 1, steel);
    box(x + 17, 102, 15, 1, ink);
    for (const end of [x + 2, x + 44]) {
      box(end, 93, 4, 8, ink);
      box(end + 1, 94, 2, 3, car === 4 ? gold : silver);
      box(end + 1, 98, 2, 3, steel);
      box(end + 1, 101, 3, 1, silver);
    }
    for (let i = 0; i < 6; i++) {
      const col = x + 8 + i * 6;
      const level = Number(compartments[car][i]);
      box(col - 1, 93, 6, 5, ink);
      box(col, 94, 4, 3, lamps[level]);
      if (level === 1) {
        box(col, 94, 4, 1, "#926166");
        box(col + 3, 95, 1, 2, gold);
      }
      if (level === 2) box(col, 94, 1, 3, "#e07f4d");
      if (level === 3) box(col, 94, 4, 1, gold);
      if (car === 4 || (i === 2 && car === 1)) {
        box(col + 1, 96, 2, 1, "#a3534b");
        if (i % 3) box(col + 1, 95, 1, 1, "#704264");
      }
    }
    for (const vent of [x + 10, x + 34]) {
      box(vent, 88, 6, 2, ink);
      box(vent, 88, 5, 1, steel);
    }
    bogie(x + 5);
    bogie(x + 35);
  }
  for (const y of [93, 98]) {
    glow(1, y + 1, 5, "#ff2831ae");
    box(0, y, 2, 2, "#f32b3c");
    box(0, y, 1, 1, "#ffae85");
  }

  // Twin cabs, ribbed side panels, and a snowplough below the headlamps.
  box(260, 92, 44, 10, ink);
  for (const cab of [262, 292]) {
    box(cab, 90, 10, 2, ink);
    box(cab + 1, 90, 8, 1, silver);
  }
  box(261, 92, 42, 8, copper);
  box(270, 92, 23, 1, "#f18857");
  box(261, 98, 42, 2, "#872f45");
  box(261, 97, 42, 1, gold);
  box(261, 100, 43, 1, blue);
  for (const x of [261, 294]) {
    box(x, 92, 8, 4, ink);
    box(x + 1, 93, 3, 2, steel);
    box(x + 5, 93, 2, 2, x === 261 ? steel : "#ffda8a");
    box(x + 8, 93, 1, 7, "#7b334a");
  }
  for (let i = 0; i < 3; i++) {
    box(272 + i * 7, 93, 6, 3, "#742f42");
    box(272 + i * 7, 93, 6, 1, ink);
    box(272 + i * 7, 95, 6, 1, ink);
  }
  box(270, 98, 3, 1, "#e97750");
  box(294, 98, 3, 1, "#e97750");
  box(277, 101, 10, 2, ink);
  bogie(263);
  bogie(291);
  box(303, 95, 2, 6, ink);
  box(303, 96, 2, 3, copper);
  box(302, 101, 3, 2, "#ab4552");
  box(301, 103, 5, 1, ink);

  // The lifted collector touches the upper wire of the distant viaduct.
  box(272, 91, 20, 1, ink);
  line(280, 91, 275, 89, ink);
  line(275, 89, 280, 87, ink);
  line(280, 87, 285, 89, silver);
  line(285, 89, 280, 91, ink);
  box(275, 87, 10, 1, ink);
  box(277, 87, 6, 1, "#e2b9bc");

  // Small pools of light merge into a low, stepped cone.
  for (let i = 0; i < 24; i++) {
    const h = 1 + Math.floor(i / 6);
    ctx.globalAlpha = 0.55 * (1 - i / 24);
    box(306 + i, 97 - h, 1, 2 * h + 1, gold);
  }
  ctx.globalAlpha = 1;
  glow(304, 97, 10, "#ffc66fbe");
  glow(306, 97, 5, "#ffe576d4");
  box(303, 91, 1, 2, "#ffca62");
  box(303, 96, 3, 2, "#fffad3");
  return ctx.canvas;
}

function drawSleeper(ctx, nose) {
  const image = (sleeperSprite ??= paintSleeper());
  const left = nose - 305;
  ctx.drawImage(image, left, 84);
  // Match the half-height reflection in paintRelayShore. Broken strips
  // shift against the windows as the train crosses the stationary water.
  ctx.save();
  const opacity = ctx.globalAlpha;
  for (let i = 0; i < 8; i++) {
    const offset = Math.round(3 * Math.sin(i * 5 + nose * 0.09));
    ctx.globalAlpha = opacity * (i % 3 === 1 ? 0.34 : 0.14);
    ctx.drawImage(image, 0, 18 - i * 2, image.width, 1, left + offset, 171 + i, image.width, 1);
  }
  ctx.restore();
}
