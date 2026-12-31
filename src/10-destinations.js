// The labels and their order survived. The scenes behind them are new pixel
// paintings. Each row sets the light, landscape, landmark, and sun position.
// Line 13 still uses the original lake in 11-arrival.js.
const relayDestinations = [
  ["Sundvik", "gold", "sea", "beacon", 428, 88],
  ["Berghem", "frost", "peaks", "observatory", 617, 53],
  ["Haga", "honey", "town", "church", 447, 66],
  ["Svanholm", "lilac", "isles", "castle", 420, 73],
  ["Tjärnö", "jade", "isles", "schooner", 600, 60],
  ["Solbacka", "summer", "fields", "windmill", 452, 49],
  ["Ängsby", "rose", "fields", "balloon", 615, 86],
  ["Ljusdal", "polar", "peaks", "dish", 439, 55],
  ["Västervik", "rose", "sea", "suspension", 479, 69],
  ["Bruket", "ember", "town", "foundry", 619, 84],
  ["Granlid", "jade", "forest", "tower", 442, 52],
  ["Norrhamn", "polar", "sea", "harbour", 625, 48],
  ["Mellanland"],
  ["Österdal", "gold", "fields", "church", 384, 79],
  ["Kallvik", "frost", "isles", "beacon", 441, 66],
  ["Myrheden", "lilac", "forest", "balloon", 612, 55],
  ["Lövsta", "ember", "forest", "castle", 455, 56],
  ["Åsby", "dusk", "pass", "viaduct", 469, 47],
  ["Skogås", "honey", "peaks", "tower", 626, 59],
  ["Sandudden", "summer", "sea", "schooner", 432, 64],
  ["Nyhamn", "dusk", "town", "harbour", 447, 53],
  ["Fårö", "seafoam", "isles", "windmill", 611, 82],
  ["Kopparvik", "gold", "peaks", "derrick", 410, 65],
  ["Tallnäs", "polar", "forest", "observatory", 604, 53],
  ["Söderled", "lilac", "town", "suspension", 536, 56],
];
const broadcastNames = relayDestinations.map(([name]) => name);

// Separate atmospheric colours from the inks on the buildings. In particular,
// keep the lit faces visible against the snow and the night sky.
const relayPaint = {
  gold:    "462f70 dd5961 ffd484 fff9b9 d87968 974963 623557 302641 cb423b ffb348 f8af71",
  frost:   "3664aa 96d7f0 fff6ed fffff8 a1c6e7 668bb4 385b88 233354 c74b46 ffb153 e5f4fc",
  honey:   "3589ad f8bf69 ffefaf fffed5 ddaa70 a77858 69534b 393648 b64436 ffd568 f5c182",
  lilac:   "553892 c579b5 ffd4b0 fffada b674a9 805896 4e3972 272049 b64260 ffd070 e8adc0",
  jade:    "057ea7 58caba ffe5aa ffffd0 79b9ab 3a8786 235564 162e46 d14c38 ffba46 f6c993",
  summer:  "2a82cd 64dce9 fff7b5 fffced 8ccac8 459e91 255c65 1a3e50 c04831 ffc347 ffe6ac",
  rose:    "8659ae fc838b ffdfad fff8be de8285 9d5276 593c6b 332346 c54446 ffb453 f8c59d",
  polar:   "101539 155178 61dbcc d0ffea 317999 284b74 182b56 0d1635 9a344d ffdf88 89bcd2",
  ember:   "4c3150 c65040 ffc654 fff8a4 cf6845 a03439 642c45 301d32 ac4332 ffba4c e29153",
  dusk:    "201743 634592 f89a94 ffeec5 955393 533d7e 322853 191834 90324f ffb555 bf84ab",
  seafoam: "397e9c a5dac9 ffd98b fffbdd 8fb5a1 568282 354f61 192f4c b93238 ffbc57 f5dda5",
};
function relayPalette(name) {
  const [sky, air, haze, light, far, mid, shade, ink, roof, glow, wall] =
    relayPaint[name].split(" ").map((hex) => "#" + hex);
  return { sky, air, haze, light, far, mid, shade, ink, roof, glow, wall };
}

const relayWidth = 800;
function relayPlane() {
  const ctx = oq(relayWidth, 200 + t * Y);
  ctx.translate(0, 200);
  return ctx;
}

function paintDistantSky(ctx, palette, weather, sx, sy, rand) {
  const { sky, air, haze, light, far, mid, wall } = palette;
  const { box, glow } = X(ctx);
  const night = weather === "polar" || weather === "dusk";
  const fill = ctx.createLinearGradient(0, -23, 0, 142);
  fill.addColorStop(0, sky);
  fill.addColorStop(0.59, air);
  fill.addColorStop(1, haze);
  box(0, -200, relayWidth, 200 + t * Y, fill);
  if (weather === "polar") {
    // Tall folds of northern lights. All three waves wrap across the join.
    for (let x = 0; x < relayWidth; x++) {
      const a = (x / relayWidth) * 2 * Math.PI;
      const height = 37 + 22 * Math.sin(2 * a) + 10 * Math.cos(5 * a);
      const curtain = ctx.createLinearGradient(0, height - 90, 0, height);
      curtain.addColorStop(0, "#9250ff00");
      curtain.addColorStop(0.76, "#38e5c773");
      curtain.addColorStop(1, "#91ffce08");
      ctx.globalAlpha = 0.6 + rand(41) / 100;
      box(x, height - 90, 1, 90, curtain);
    }
    ctx.globalAlpha = 1;
  }
  if (night) {
    for (let i = 0; i < 435; i++) {
      const x = rand(relayWidth), y = rand(200) - 117;
      box(x, y, 1, 1, light + (i % 4 ? "7a" : "fb"));
      if (i % 27 === 0) {
        box(x - 1, y, 3, 1, light + "98");
        box(x, y - 2, 1, 5, light + "98");
        glow(x, y, 7, light + "4d");
      }
    }
  }
  const r = night ? 15 : 17 + rand(9);
  glow(sx, sy, 124, light + "72");
  glow(sx, sy, 55, haze + "cf");
  glow(sx, sy, r + 12, light + "ab");
  XE(ctx, sx, sy, r, r, light);
  if (night) {
    for (const [x, y, size] of [[-5, -7, 3], [3, 4, 5], [-8, -3, 2], [4, -2, 2]])
      XE(ctx, sx + x, sy + y, size, size, mid + "27");
  }
  // Rounded cloud banks above long, broken strands of sunlit vapour.
  for (let i = 0; i < (night ? 7 : 13); i++) {
    const x = 75 + rand(650), y = rand(170) - 55;
    if (Math.abs(x - sx) < 70 && Math.abs(y - sy) < r + 10) continue;
    const size = rand(22) + 11;
    for (let j = 0; j < 11; j++) {
      const offset = rand(2 * size) - size;
      const w = 3 + rand(8) + Math.round((size - Math.abs(offset)) * 0.25);
      const top = y - Math.round(w * 0.55) - (j % 4);
      XE(ctx, x + offset, top, w + 1, Math.ceil(w * 0.72), (night ? mid : light) + "a3");
    }
    box(x - size - 14, y, size * 2 + 28, 3, night ? mid : wall);
    for (let j = 0; j < 11; j++)
      box(x - size - 12 + rand(2 * size), y + rand(6), 9 + rand(17), 1, far + "8d");
  }
  for (let i = 0; i < 95; i++)
    box(rand(745), rand(134) - 5, 6 + rand(44), 1, (i % 3 ? light : air) + "52");
}

function paintHills(ctx, terrain, weather, p, rand) {
  const { box } = X(ctx);
  const high = terrain === "peaks" || terrain === "pass";
  const sea = terrain === "sea";
  const snowy = weather === "frost" || weather === "polar" || high;
  for (let layer = 0; layer < 3; layer++) {
    const n = 8 + layer * 4;
    const ridge = Array.from({ length: n }, () => rand(41));
    const ink = [p.far, p.mid, p.shade][layer];
    let last = 0;
    for (let x = 0; x < relayWidth; x++) {
      const pos = n * x / relayWidth;
      const i = Math.floor(pos), phase = pos - i;
      const h = ridge[i] * (1 - phase) + ridge[(i + 1) % n] * phase;
      const cliff = high ? 1.65 : terrain === "forest" ? 1.1 : sea ? 0.3 : 0.72;
      const y = Math.round((sea ? 136 : 113) + 13 * layer -
        cliff * h * (1 - layer * 0.22) + Math.cos(x * Math.PI / 10) + rand(3));
      box(x, y, 1, 155 - y, ink);
      if (layer === 0 && snowy) {
        const height = 77 - y + Math.sin(x * 0.53) * 4 + rand(5);
        if (height > 0) box(x, y, 1, Math.ceil(height * 0.59), p.light + "c9");
        if (y < last) box(x, y + 1, 1, 2 + rand(9), p.wall + "45");
      }
      last = y;
      if (layer && !sea && x % 3 === 0) {
        const size = rand(layer === 2 ? 10 : 6) + 2;
        box(x, y - size, 1, size, ink);
        box(x - 1, y - (size >> 1), 3, size, ink);
        if (snowy && rand(3) === 0) box(x, y - size, 1, 2, p.wall);
      }
    }
  }
}

// Small buildings on the opposite shore. Their windows also appear in the water.
function relayHouses(ctx, p, start, end, base, rand, city) {
  const { box, line } = X(ctx);
  for (let x = start; x < end; ) {
    const w = 9 + rand(12);
    const h = city ? 18 + rand(36) : 6 + rand(12);
    const y = base - h;
    box(x, y, w, h, p.shade);
    box(x + 2, y + 1, Math.ceil(w / 2), h - 1, rand(2) ? p.wall : p.mid);
    if (city) {
      box(x + 3, y - 3, 6, 3, p.shade);
      line(x + 5, y - 10, x + 5, y - 3, p.ink);
      box(x + 5, y - 11, 1, 1, p.glow);
    } else {
      box(x + 3, y - 6, 2, 5, p.ink);
      for (let j = 0; j < 5; j++) box(x - 1 + j, y - j, w + 2 - 2 * j, 1, p.roof);
      box(x - 1, y, w + 2, 1, p.ink);
    }
    for (let k = 2; k < h - 2; k += 5)
      for (let j = 3; j < w - 1; j += 4)
        box(x + j, y + k, 2, 2, rand(3) ? p.ink : p.glow);
    x += w + 1 + rand(3);
  }
}

function paintRelayPines(ctx, p, left, count, base, rand, snow) {
  const { box } = X(ctx);
  for (let i = 0; i < count; i++) {
    const x = left + i * 6;
    const h = 9 + rand(26);
    for (let j = 0; j < h; j++) {
      const w = Math.floor(j * 0.21 + (j % 6) * 0.36);
      box(x - w, base - h + j, 2 * w + 1, 1, p.ink);
      if (j % 6 > 1)
        box(x - w, base - h + j, Math.max(1, w - 1), 1, snow && j % 6 === 2 ? p.wall : p.shade);
    }
  }
}

function paintRelayShore(ctx, p, terrain, kind, rand, snow) {
  const { box } = X(ctx);
  const city = terrain === "town";
  const forest = terrain === "forest" || terrain === "peaks";
  const rural = terrain === "fields";
  if (city || rural || forest) {
    relayHouses(ctx, p, 24, 279, 147, rand, city);
    relayHouses(ctx, p, 317, 470, 147, rand, city);
    relayHouses(ctx, p, 604, 751, 147, rand, city);
  }
  if (forest || terrain === "isles" || terrain === "pass") {
    for (const x of [18, 194, 324, 615]) paintRelayPines(ctx, p, x, 19, 146, rand, snow);
  }
  if (terrain === "sea" || terrain === "isles") {
    relayHouses(ctx, p, 92, 178, 146, rand, false);
    for (const x of [71, 240, 309, 683]) {
      for (let j = 0; j < 11; j++) {
        const height = rand(11) + 2;
        XE(ctx, x + j * 4, 146, 8, height, j % 3 ? p.shade : p.ink);
      }
    }
  }
  const boat = kind === "schooner";
  if (!boat && kind !== "viaduct" && kind !== "suspension") {
    for (let i = -98; i <= 98; i++) {
      const h = Math.min(20, Math.floor((98 - Math.abs(i)) * 0.47)) + rand(3);
      box(535 + i, 148 - h, 1, h, p.ink);
      box(535 + i, 148 - h, 1, rand(4) + 1, snow ? p.wall : p.shade);
    }
  }
  paintSkyline(ctx, kind, 535, boat ? 147 : 127, p);
  box(0, 147, relayWidth, 2, p.ink);
  if (rural) {
    for (let row = 0; row < 44; row++) {
      box(0, 149 + row, relayWidth, 1, [p.glow, p.wall, p.mid, p.shade][Math.floor(row / 11)]);
      for (let x = 0; x < relayWidth; x += 16) {
        const offset = (x + Math.floor(row * (x % 79 < 40 ? 0.47 : 0.23))) % relayWidth;
        box(offset, 149 + row, 1 + rand(13), 1, p.ink + "28");
      }
    }
  } else {
    const water = ctx.createLinearGradient(0, 149, 0, 192);
    water.addColorStop(0, p.air);
    water.addColorStop(1, p.mid);
    box(0, 149, relayWidth, 43, water);
    for (let j = 0; j < 43; j++) {
      ctx.globalAlpha = 0.47 - j * 0.008;
      ctx.drawImage(ctx.canvas, 0, 346 - j * 2, relayWidth, 1, rand(7) - 3, 149 + j, relayWidth, 1);
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 235; i++)
      box(rand(786), 149 + rand(43), 2 + rand(12), 1, (i % 3 ? p.light : p.ink) + "68");
  }
}

function paintDestination(channel) {
  const [, weather, terrain, kind, sunX, sunY] = relayDestinations[channel - 1];
  const p = relayPalette(weather);
  const rand = LA(13373 + channel * 991);
  const sky = relayPlane(), hills = relayPlane(), shore = relayPlane();
  paintDistantSky(sky, p, weather, sunX, sunY, rand);
  paintHills(hills, terrain, weather, p, rand);
  paintRelayShore(shore, p, terrain, kind, rand, weather === "frost");
  return { channel, sky, hills, shore, p, weather, terrain, kind, sunX };
}

// Only retain the active station. Reuse its native layers in the little
// confidence monitor, with the same camera as the lift.
let destinationArt;
function drawDestination(ctx, channel, camX, camY, width, time, reduced, phase) {
  if (destinationArt?.channel !== channel) destinationArt = paintDestination(channel);
  const { sky, hills, shore, p, weather, terrain, kind, sunX } = destinationArt;
  const scroll = camX - (AA.lift.x - 242);
  const seconds = reduced ? 0 : time;
  const { box, line, glow } = X(ctx);
  ctx.save();
  ctx.translate(0, -camY);
  if (camY < -200) box(0, camY, width, -200 - camY, p.sky);
  function repeat(layer, speed, detail) {
    const start = Math.round(scroll * speed);
    const shift = ((start % relayWidth) + relayWidth) % relayWidth;
    for (let x = -shift; x < width; x += relayWidth) {
      ctx.drawImage(layer.canvas, x, -200);
      if (detail) detail(x);
    }
  }
  repeat(sky, 0.11, (x) => {
    for (let i = 0; i < 5; i++) {
      const left = x + ((seconds * 6 + 317 + channel * 17 + 10 * i) % relayWidth);
      const top = 75 + Math.round(3 * Math.sin(i + seconds * 0.5)) - i * 4;
      const tip = top + (Math.sin(seconds * 3 + i) > 0 ? 1 : -2);
      line(left, top, left - 3, tip, p.shade);
      line(left, top, left + 3, tip, p.shade);
    }
  });
  repeat(hills, 0.23);
  repeat(shore, 0.38, (x) => {
    if (kind === "beacon" || kind === "tower" || kind === "dish") {
      const lamp = kind === "beacon" ? [526, 75] : kind === "tower" ? [535, 45] : [552, 46];
      if (Math.cos(seconds * 2) > 0.1) {
        glow(x + lamp[0], lamp[1], 17, p.glow + "ce");
        box(x + lamp[0] - 1, lamp[1], 3, 1, p.light);
      }
    }
    for (let i = 0; i < 88; i++) {
      if (Math.sin(seconds * 2.8 + i * 17) < 0.15) continue;
      const left = i < 32 ? sunX - 18 + (i * 13) % 38 : (i * 157) % relayWidth;
      const y = 150 + (i * 13) % 41;
      box(x + left, y, terrain === "fields" ? 1 : 2 + (i % 6), 1, p.light);
    }
  });
  if (channel === 18) {
    // Hold a single pose on the output monitor and under reduced motion.
    // The full train clears even the widest view before the next circuit.
    const pass = reduced ? crossingTime / 2 : phase;
    if (pass < crossingTime)
      drawSleeper(ctx, Math.round((width + 370) * pass / crossingTime) - 32);
  }
  if (weather === "frost" || weather === "polar" || terrain === "fields") {
    const seeds = terrain === "fields";
    for (let i = 0; i < 64; i++) {
      const x = (137 * i + 71 - Math.round(scroll * 0.5)) % relayWidth;
      const y = ((i * 41 + seconds * (9 + i % 12)) % 268) - 76;
      const left = x + Math.round(5 * Math.sin(i + seconds));
      box(left < 0 ? left + relayWidth : left, seeds ? 107 - y * 0.35 : y, 1 + (i % 2), 1, p.light);
    }
  }
  ctx.restore();
}
