function silverArt(ctx, id) {
  const { box: b, line: l } = X(ctx);
  const ink = "#121729",
    blue = "#6c8cba",
    metal = "#c6def8",
    shine = "#f6ffff";
  if (id === SILVER) {
    for (const [x, y] of [
      [1, 9],
      [5, 4],
      [9, 8],
      [10, 1],
    ]) {
      b(x, y + 1, 6, 5, ink);
      b(x + 1, y, 4, 6, ink);
      b(x + 1, y + 1, 4, 4, blue);
      b(x + 1, y + 1, 3, 3, metal);
      l(x + 1, y + 2, x + 3, y, shine);
    }
  } else if (id === CONTACTS) {
    b(1, 3, 14, 10, ink);
    b(2, 4, 12, 8, "#26716b");
    for (const x of [3, 7, 11]) {
      b(x, 1, 2, 14, blue);
      b(x, 1, 2, 4, shine);
      b(x, 11, 2, 3, metal);
      b(x - 1, 6, 4, 4, ink);
      b(x, 6, 2, 3, "#fdb766");
    }
  } else {
    b(3, 0, 2, 7, metal);
    b(2, 0, 4, 2, "#fd8754");
    b(1, 4, 14, 12, ink);
    b(2, 5, 12, 10, "#b76232");
    b(2, 5, 12, 1, "#ffca6c");
    b(3, 6, 10, 7, ink);
    for (let i = 0; i < 3; i++)
      b(4 + i * 3, 11 - i * 2, 2, 1 + i * 2, "#63f4d0");
    b(4, 14, 4, 1, metal);
    b(11, 14, 2, 1, "#fdd657");
  }
  return true;
}
