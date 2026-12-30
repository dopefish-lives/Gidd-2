function plumbingArt(
  ctx,
  key,
  ports = [true, false, true, false],
  closed = false,
) {
  const { box: b, line: l } = X(ctx);
  for (let n = 0; n < 4; n++)
    if (ports[n]) {
      ctx.save();
      ctx.translate(8, 8);
      ctx.rotate((n * Math.PI) / 2);
      b(-3, -4, 11, 8, EV);
      b(-3, -3, 11, 6, "#347689");
      b(-3, -2, 11, 1, "#87e6ec");
      b(-3, 1, 11, 1, "#244257");
      b(5, -5, 2, 10, EV);
      b(5, -4, 2, 8, "#a65a35");
      b(5, -4, 2, 2, "#ffcc7b");
      ctx.restore();
    }
  if (key === "valve") {
    const hue = closed ? "#ff604c" : "#61efbb";
    b(3, 3, 10, 10, EV);
    b(4, 4, 8, 8, hue);
    b(5, 5, 6, 6, "#402d40");
    if (closed) b(7, 2, 2, 12, hue);
    else b(2, 7, 12, 2, hue);
  } else if (key === "pump") {
    b(1, 1, 14, 15, EV);
    b(2, 2, 12, 10, "#b35930");
    b(2, 2, 12, 2, "#ffc066");
    b(3, 5, 2, 6, "#ffe186");
    b(6, 4, 7, 7, EV);
    b(7, 5, 5, 5, "#35809c");
    l(8, 8, 10, 6, "#afffff");
    b(2, 13, 12, 2, "#546785");
    b(6, 12, 4, 4, "#73d7dc");
  }
}
function drawDrowned(ctx, game) {
  const r = game.network.drowned;
  if (!r || Math.abs(game.y / Y - r.y) > 26) return;
  const { box: b, line: l, glow } = X(ctx);
  ctx.save();
  ctx.translate(r.x * Y, r.y * Y);
  // Copper bands and cyan arrows distinguish the water main from freight tubes.
  for (let i = -55; i <= -11; i++) {
    if (
      !game.explored.has((r.y - 7) * game.cols + r.x + i) &&
      Math.abs(game.x / Y - r.x - i) > 7
    )
      continue;
    const x = i * Y;
    b(x, -111, 16, 10, EV);
    b(x, -110, 16, 7, "#27596b");
    b(x, -109, 16, 2, "#63cdd4");
    b(x, -112, 3, 12, "#884732");
    b(x, -111, 3, 3, "#f7b564");
    if (i % 3 === 0) {
      l(x + 8, -109, x + 11, -106, "#c0faff");
      l(x + 8, -103, x + 11, -106, "#c0faff");
    }
  }
  if (Math.abs(game.x / Y - r.x) < 22 && Math.abs(game.y / Y - r.y) < 14) {
    const ratio = tankVolume(game, r) / tankCapacity;
    const light = r.opened ? "#61fbc0" : "#ff6c48";
    b(-160, -121, 63, 29, EV);
    b(-158, -119, 59, 25, "#2b4556");
    b(-158, -119, 59, 2, "#688791");
    b(-155, -115, 30, 19, "#101a29");
    lg(ctx, "LIVE B", -140, -112, "#a2dedd");
    for (const [x, rows] of [
      [-147, ["111", "101", "101", "101", "111"]],
      [-138, ["101", "101", "111", "001", "001"]],
    ])
      rows.forEach((row, j) =>
        [...row].forEach((v, i) => {
          if (v === "1") b(x + i * 2, -105 + j * 2, 2, 2, "#ffc578");
        }),
      );
    b(-122, -116, 20, 20, EV);
    b(-120, -114, 16, 16, "#e5e3ba");
    b(-110, -114, 6, 4, "#ec6b42");
    const a = Math.PI * (1 + ratio);
    l(
      -112,
      -104,
      -112 + Math.round(7 * Math.cos(a)),
      -104 + Math.round(7 * Math.sin(a)),
      EV,
      2,
    );
    b(-114, -105, 5, 3, "#9f4b39");
    b(-119, -100, 14, 2, light);
    glow(-112, -102, 21, light + "44");
    for (let i = -6; i < 6; i++) {
      b(i * 16, 0, 16, 3, EV);
      b(i * 16, 0, 11, 2, "#cc894a");
    }
    for (let j = 1; j <= 4; j++) b(-100, -16 * j, 4, 2, "#ffda88");
    b(94, -37, 20, 5, EV);
    b(97, -36, 14, 2, light);
    glow(104, -35, 20, light + "70");
    if (!r.opened)
      for (let j = -32; j < 0; j += 8) {
        b(96, j, 16, 8, EV);
        b(98, j + 1, 12, 6, "#526373");
        l(99, j + 5, 103, j + 1, "#ffb34e", 2);
        l(105, j + 5, 109, j + 1, "#ffb34e", 2);
      }
  }
  ctx.restore();
}
