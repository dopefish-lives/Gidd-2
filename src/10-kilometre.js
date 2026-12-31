function drawCore(ctx, id, x, y) {
  const { box: b, glow } = X(ctx);
  if (id === VIOLET_CORE) {
    glow(x + 8, y + 8, 22, "#cc42ff90");
    for (let j = 0; j < 13; j++) {
      const w = Math.floor((6 - Math.abs(j - 6)) * 0.8) + 1;
      b(x + 8 - w, y + 2 + j, 2 * w, 1, "#68249a");
      b(x + 8 - w, y + 2 + j, w, 1, j < 7 ? "#efafff" : "#b052ed");
      if (w > 2) b(x + 7, y + 2 + j, 2, 1, "#fff4ff");
    }
  } else
    for (let j = 0; j < 3; j++) {
      const u = x + 2 + j * 4,
        v = y + 5 - (j % 2) * 3;
      b(u - 1, v - 1, 5, 10, "#211e36");
      b(u, v, 3, 8, "#8584b5");
      b(u, v, 1, 7, "#dadfff");
      b(u, v, 3, 2, "#f8faff");
    }
}
function drawKilometre(ctx, game) {
  if (Math.abs(game.depth - 1000) > 32) return;
  const col = kilometreLayout(game.groveSeed).x + 10,
    row = t + 987;
  if (!game.tile(col, row)) return;
  const { box: b } = X(ctx),
    x = col * Y + 8,
    y = (row + 1) * Y;
  b(x - 4, y, 8, 120, "#221827");
  b(x - 2, y, 2, 120, "#9f6941");
  for (let i = 0; i < 5; i++) b(x - 5, y + i * 22, 10, 3, "#583039");
  b(x - 23, y + 109, 46, 22, "#241326");
  b(x - 21, y + 110, 42, 18, "#ad6529");
  b(x - 20, y + 111, 40, 15, "#ffcf6a");
  b(x - 18, y + 113, 36, 11, "#602838");
  yardStencil(ctx, "1000 M", x, y + 116, "#fff2b0");
}
