// The saved failure clock drives all four reactions, even off camera.
// Reduced motion uses a single change of pose for each character.
function boatMotion(game, start, end) {
  const seconds = game.scenery.collapse / signalRate;
  if (signalMotion.matches) return Number(seconds >= end);
  return tA((seconds - start) / (end - start));
}

function coverMouth(ctx, amount) {
  const { line, oval, box } = xo(ctx);
  const x = 9 - Math.round(amount * 6);
  const y = -11 - Math.round(amount * 11);
  line(6, -14, 9, -12, WA, 4);
  line(9, -13, x, y, WA, 4);
  line(7, -13, 10, -11, vM, 2);
  line(10, -12, x + 1, y + 1, vM, 2);
  oval(6, -15, 2, 2, "#fff4cb");
  box(x - 2, y - 1, 7, 4, WA);
  box(x - 1, y, 6, 2, "#ffc289");
  box(x - 1, y, 4, 1, "#ffe8ba");
}

function lowerWrench(ctx, amount) {
  const { box, line } = X(ctx);
  const down = tA(amount * 2.4);
  const x = 14 + Math.round(4 * Math.sin(Math.PI * down));
  const y = -23 + Math.round(20 * down);
  const grip = -17 + Math.round(4 * down);
  const heel = grip - (y - grip) * 0.6;
  line(7, heel, x, y, UA, 3);
  line(8, heel, x + 1, y, qq);
  box(x - 1, y - 1, 6, 5, UA);
  box(x, y, 4, 3, kE);
  box(x + 2, y + (down > 0.5 ? 1 : -1), 1, 3, UA);
  line(6, -17, 9, grip, UA, 4);
  line(6, -17, 9, grip, BE, 2);
  box(8, grip, 4, 4, yV);
  box(8, grip, 3, 2, QE);
}

function pullGoggles(ctx, amount) {
  if (amount <= 0.35 || amount === 1) return;
  const { box, line } = X(ctx);
  const up = Math.min(tA((amount - 0.35) / 0.22), tA((1 - amount) / 0.22));
  const x = -6 + Math.round(3 * up);
  const y = -13 - Math.round(17 * up) + Math.round(4 * tA((amount - 0.56) * 5));
  line(-7, -18, -10, -15 - up * 7, UA, 4);
  line(-10, -15 - up * 7, x, y, UA, 4);
  line(-6, -17, -9, -14 - up * 7, BE, 2);
  line(-9, -14 - up * 7, x, y, Wg, 2);
  box(x, y, 4, 4, yV);
  box(x, y, 3, 2, QE);
}

function spillCoffee(ctx, x, feet, amount) {
  const { box, line } = X(ctx);
  const tip = tA(amount * 4);
  const cup = Math.round(x) + 3 + Math.round(tip * 3);
  const lip = Math.round(feet) - 14;
  box(cup - 2, lip + 1, 8, 6, dE["#"]);
  box(cup - 1, lip + 2, 5, 4, dE.w);
  box(cup - 2, lip + 3, 2, 2, dE.w);
  line(cup, lip + 1, cup + 4, lip + 1 + tip * 2, dE.h);
  for (let i = 0; i < 7; i++) {
    const p = (amount - 0.08 - i * 0.066) / 0.44;
    if (p <= 0 || p >= 1) continue;
    const dx = (12 - i) * p;
    const dy = 20 * p * p - 9 * p;
    box(cup + 4 + dx, lip + dy + 2, 2, 2, "#532939");
    box(cup + 4 + dx, lip + dy + 2, 1, 1, "#ffc06c");
  }
  const width = Math.round(13 * tA((amount - 0.5) * 2));
  if (width) {
    box(cup + 13 - Math.floor(width / 2), feet - 1, width, 2, "#47202c");
    box(cup + 12 - Math.floor(width / 2), feet - 1, Math.ceil(width / 2), 1, "#d77a3e");
  }
}

// The small box at the left of the freight chute is the far end of Mos’s line.
function lightHandset(ctx, game) {
  const lit = boatMotion(game, 4.7, 5.7);
  if (!lit || game.heard.has("boatMos")) return;
  const { box, glow } = X(ctx);
  ctx.save();
  ctx.globalAlpha *= lit;
  glow(-23, -22, 21, "#ffc739ac");
  box(-26, -30, 8, 18, cA);
  box(-25, -28, 4, 14, "#d28931");
  for (const y of [-29, -18]) {
    box(-26, y, 7, 5, "#ffbc45");
    box(-25, y + 1, 5, 2, "#fff49e");
  }
  box(-24, -23, 1, 5, "#ffe484");
  box(-31, -23, 3, 2, Iq);
  box(-30, -28, 2, 2, "#fff5a8");
  box(-30, -18, 2, 2, "#fff5a8");
  ctx.restore();
}

function drawBoatMarkers(ctx, game, time) {
  if (game.inMine || game.scene || game.scenery.collapse !== collapseLength) return;
  const { box, oval } = xo(ctx);
  const bob = signalMotion.matches ? 0 : Math.round(Math.sin(time * 4));
  for (const id of boatIds) {
    if (!boatPending(game, id)) continue;
    const spot = boatLocation(game, id);
    const x = Math.round(spot.x), y = spot.y - spot.height + bob;
    box(x - 3, y + 6, 7, 3, WA);
    box(x - 1, y + 9, 3, 2, WA);
    oval(x, y, 8, 8, WA);
    oval(x, y, 6, 6, "#ffcc42");
    box(x - 1, y + 6, 3, 2, "#ffcc42");
    box(x - 2, y - 5, 5, 1, "#fff6ae");
    box(x - 1, y - 4, 3, 5, WA);
    box(x - 1, y + 2, 3, 2, WA);
  }
}
