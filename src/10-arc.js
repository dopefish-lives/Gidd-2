function arcStencil(box, x, y, ink) {
  for (const [j, start, width] of [
    [4, 5, 2], [5, 4, 2], [6, 3, 3], [7, 2, 6],
    [8, 4, 3], [9, 4, 2], [10, 3, 2], [11, 3, 1],
  ]) box(x + start, y + j, width, 1, ink);
}

// The edge of the housing is the start of the arc, even under a platform.
// Leave a break between the ceramic ribs and the yellow enamel sign.
function drawArcNode(ctx, x, y) {
  const { box } = X(ctx);
  const b = (i, j, w, h, color) => box(x + i, y + j, w, h, color);
  b(0, 0, 16, 16, "#0b1020");
  b(0, 1, 10, 14, "#57405d");
  b(0, 1, 10, 1, "#b18894");
  b(1, 2, 9, 12, "#140f27");
  b(1, 3, 8, 10, "#de7c12");
  b(1, 3, 8, 9, "#ffdb32");
  b(2, 3, 6, 1, "#fff69b");
  // Stencilled lightning bolt.
  arcStencil(box, x, y, "#21192b");
  for (const j of [1, 14]) {
    b(1, j, 1, 1, "#ebcba5");
    b(8, j, 1, 1, "#ebcba5");
  }
  b(10, 5, 6, 6, "#894141");
  b(10, 6, 6, 2, "#fca453");
  for (const i of [10, 12]) {
    b(i, 3, 1, 10, "#9697c1");
    b(i, 3, 1, 6, "#f7f5ea");
    b(i, 10, 1, 1, "#dddcf9");
  }
  b(14, 4, 2, 8, "#735481");
  b(15, 5, 1, 6, "#dda4ff");
}

function drawArcLane(ctx, hazard) {
  const { x, y, length, phase } = hazard;
  const { box, line, glow } = X(ctx);
  const span = length * Y, live = phase >= OB;
  const warning = phase >= fI && !live;
  const reduced = signalMotion.matches;
  ctx.save();
  ctx.translate((x + 1) * Y, y * Y);
  const color = !length ? "#857494" : live ? "#fffaff" : warning ? "#ffed75" : "#f2aeff";
  if (length) glow(0, 8, live ? 15 : 9, warning ? "#ff9f2299" : "#b661ff88");
  box(-1, 6, 1, 4, color);
  if (!length || phase < fI) {
    ctx.restore();
    return;
  }

  // The damage test uses this same cQ result. Clip light, branches, and
  // warning marks at the last open cell, including on one-block lanes.
  ctx.beginPath();
  ctx.rect(0, 0, span, Y);
  ctx.clip();
  if (warning) {
    const charge = (phase - fI) / (OB - fI);
    const sweep = reduced ? -1 : Math.floor(charge * length);
    box(0, 0, span, Y, "#9d3e0961");
    for (let i = 0; i < length; i++) {
      const col = i * Y;
      const lit = i === sweep;
      if (lit) glow(col + 8, 8, 13, "#ffbc2899");
      // A repeated pair of brackets keeps each hazardous square countable.
      for (const edge of [1, 14]) {
        box(col + 1, edge, 14, 1, "#ff9a1f");
        box(col + 1, edge === 1 ? 2 : 13, 2, 1, "#ffcf49");
        box(col + 13, edge === 1 ? 2 : 13, 2, 1, "#ffcf49");
      }
      arcStencil(box, col + 3, 1, "#542216");
      arcStencil(box, col + 3, 0, lit ? "#fff8be" : "#ffda50");
      if (lit) {
        line(col + 11, 6, col + 13, 8, "#ffbd40");
        line(col + 13, 8, col + 11, 10, "#ffbd40");
      }
    }
  } else {
    // All variation comes from the emitter and the phase of its own cycle.
    // Reducing motion keeps a single branching silhouette throughout the hit.
    const frame = reduced ? 0 : Math.floor((phase - OB) * 46);
    const random = LA(x * 853 + y * 31 + frame);
    box(0, 0, span, Y, "#6d26bd72");
    for (let col = 0; col < span; col += Y) {
      glow(col + 8, 8, 16, "#b149ffce");
      for (const row of [0, 15]) box(col + 2, row, 12, 1, "#cf90ff");
    }
    const points = [8];
    for (let j = 4; j < span; j += 4) points.push(4 + random(9));
    points.push(8);
    for (let i = 1; i < points.length - 1; i += 3) {
      const px = i * 4, py = points[i];
      const step = py < 8 ? 1 : -1;
      const bend = py + 5 * step;
      const edge = step > 0 ? 14 : 1;
      line(px, py, px + 4, bend, "#f7c1ff");
      line(px + 4, bend, px + 6, bend - step, "#edbaff");
      line(px + 6, bend - step, px + 9, edge, "#efafff");
      if (i % 2) line(px + 4, bend, px + 2, edge, "#db92ff");
    }
    for (const [width, ink] of [[5, "#a354e9"], [3, "#e29aff"], [1, "#ffffff"]]) {
      const offset = (width - 1) / 2;
      for (let i = 1; i < points.length; i++)
        line(4 * i - 4 - offset, points[i - 1] - offset,
          4 * i - offset, points[i] - offset, ink, width);
    }
    box(span - 2, 6, 2, 5, "#ffffff");
  }
  ctx.restore();
}
