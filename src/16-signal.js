const signalMotion = matchMedia("(prefers-reduced-motion: reduce)");

function surfaceLoss(seconds) {
  return tA((seconds - 1.15) / 3.9);
}

// The last strip of lake is gone at 5.05 s. A warning never changes the grove.
function worksiteRevealed(game) {
  return surfaceLoss(game.scenery.collapse / signalRate) === 1;
}

function worksiteVisible(game) {
  return !game.inMine && worksiteRevealed(game) && !sceneryOnAir(game);
}

function signalFrame(game, reduced = signalMotion.matches) {
  const { warning, collapse } = game.scenery;
  if (collapse === collapseLength) {
    if (!sceneryOnAir(game)) return { kind: "mill", reduced };
    if (lakeOnAir(game)) return { kind: "lake", reduced };
    return { kind: "remote", channel: game.broadcast.channel, reduced };
  }
  if (collapse)
    return { kind: "collapse", reduced, seconds: collapse / signalRate };
  if (warning && warning < warningLength)
    return { kind: "warning", reduced, seconds: (warning - 1) / signalRate };
  if (niaSignal(game))
    return { kind: "nia", reduced, seconds: cE - game.niaFlight };
  // Match the touchdown cues. Both countdowns are saved, and skipping a
  // landing takes its clock straight to zero, past the entire slip.
  if (game.crash <= Eg && game.crash > Eg - 0.18)
    return { kind: "bo", reduced, seconds: Eg - game.crash };
  if (game.beaFlight <= rg && game.beaFlight > rg - 0.18)
    return { kind: "bea", reduced, seconds: rg - game.beaFlight };
  return { kind: "lake", reduced };
}

// Pick two different cloud edges in the landing cameras. Bea's camera
// zooms in, so keep the full patch inside the visible source rectangle.
function landingSlip(ctx, frame, camX, camY, width) {
  const bo = frame.kind === "bo";
  const w = Math.min(bo ? 56 : 42, Math.floor(width / 4));
  const h = bo ? 5 : 4;
  const x = Gq((iA + (bo ? 9 : 12)) * Y - camX, 8, width - w - 8);
  const y = (bo ? 101 : 79) - camY;
  const { box } = X(ctx);
  if (frame.reduced) {
    box(x, y, w, h, "#291b4344");
    return;
  }
  const dx = (bo ? -1 : 1) * (frame.seconds < 0.12 ? 6 : 2);
  ctx.drawImage(ctx.canvas, x + dx, y, w, h, x, y, w, h);
  box(x + 9, y, w - 10, 1, "#7affef80");
  box(x, y + h - 1, w - 15, 1, "#cb518e68");
  box(x + w - 11, y + h - 1, 4, 1, "#cb518e44");
}

// Sound and picture share the three survey onsets. The little aftershock
// at 2.45 s is visual only.
const surveyRepeats = [
  {at: 0, count: 2},
  {at: 0.58, count: 3},
  {at: 1.22, count: 4},
];

// During the first filing the feed keeps recovering. Save the longest
// break for the last stutter, when a strip of factory windows cuts through.
function signalSlip(frame) {
  const { seconds } = frame;
  if (frame.kind === "nia") return { y: 84, height: 8, industry: false };
  if (seconds >= surveyRepeats[0].at && seconds < 0.2) return { y: 91, height: 6, industry: false };
  if (seconds >= surveyRepeats[1].at && seconds < 0.9)
    return { y: 68, height: 11, industry: true };
  if (seconds >= surveyRepeats[2].at && seconds < 1.8)
    return { y: 116, height: 20, industry: true };
  if (seconds >= 2.45 && seconds < 2.8)
    return { y: 93, height: 4, industry: false };
}

// Composite only the distant picture. The player's layer, terrain, trees,
// town and HUD are drawn normally after this function returns.
let millBuffer, stripBuffer;
function drawSurfaceSignal(
  ctx,
  game,
  camX,
  camY,
  width,
  time,
  reduced = signalMotion.matches,
) {
  if (camY > 240) return;
  const frame = signalFrame(game, reduced);
  if (frame.kind === "remote") {
    drawDestination(ctx, frame.channel, camX, camY, width, time, reduced, trainPhase(game));
    return;
  }
  if (frame.kind === "mill") {
    drawMill(ctx, camX, camY, width, time, reduced);
    return;
  }
  mG(ctx, camX, camY, width, time);
  if (game.career.link && camY < t * Y)
    Za(ctx, camX, camY, width, game.career.link, time);
  const height = Math.min(ctx.canvas.height, t * Y - camY);
  if (frame.kind === "lake" || height <= 0) return;
  if (frame.kind === "bo" || frame.kind === "bea") {
    landingSlip(ctx, frame, camX, camY, width);
    return;
  }

  const { box } = X(ctx);
  const { seconds } = frame;
  const fault = frame.kind !== "collapse";
  if (reduced && fault) {
    const y = frame.kind === "nia" ? 84 : 102;
    box(0, y - camY, width, frame.kind === "nia" ? 8 : 13, "#291b43aa");
    return;
  }
  const slip = fault && signalSlip(frame);
  if (fault && !slip) return;

  // Never read a previous frame. Re-render the mill at this camera, so a
  // saved transition can resume in a different window or motion mode.
  if (
    !millBuffer ||
    millBuffer.canvas.width !== width ||
    millBuffer.canvas.height !== ctx.canvas.height
  )
    millBuffer = oq(width, ctx.canvas.height);
  if (!fault || slip.industry)
    drawMill(millBuffer, camX, camY, width, time, reduced);
  const mill = millBuffer.canvas;
  const loss = surfaceLoss(seconds);
  if (reduced || loss === 1) {
    ctx.save();
    ctx.globalAlpha = loss;
    ctx.drawImage(mill, 0, 0, width, height, 0, 0, width, height);
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, width, height);
  ctx.clip();
  const noise = LA(119 + Math.floor(seconds * 9));
  function tear(y, h, amount, source) {
    const dx = Math.min(width - 1, amount);
    // Keep the right edge before shifting a strip of the lake in place.
    if (source === ctx.canvas) {
      stripBuffer ??= oq(48, 12);
      stripBuffer.drawImage(source, width - dx, y, dx, h, 0, 0, dx, h);
    }
    ctx.drawImage(source, 0, y, width - dx, h, dx, y, width - dx, h);
    if (source === ctx.canvas)
      ctx.drawImage(stripBuffer.canvas, 0, 0, dx, h, 0, y, dx, h);
    else ctx.drawImage(source, width - dx, y, dx, h, 0, y, dx, h);
    box(noise(30), y, width - 60, 1, "#7affefaa");
    box(noise(40), y + h, width - 50, 1, "#ff588f88");
    for (let i = 0; i < width / 20; i++)
      box(
        noise(width),
        y + noise(h),
        1 + noise(10),
        1,
        i % 2 ? "#efffffc2" : "#261c4877",
      );
  }
  if (slip) {
    const y = slip.y - camY + noise(4);
    tear(y, slip.height, 5 + noise(9), slip.industry ? mill : ctx.canvas);
    if (slip.industry) tear(y + slip.height + 5, 3, 7, ctx.canvas);
  } else {
    // Broad strips fail in a fixed order. Only their fringes still slip.
    for (const { y: row, height: h, threshold } of projectionRows()) {
      const y = row - camY;
      if (y >= height) break;
      if (threshold < loss) ctx.drawImage(mill, 0, y, width, h, 0, y, width, h);
    }
    const slips = 1 + Math.round(4 * Math.sin(loss * Math.PI));
    for (let i = 0; i < slips; i++)
      tear(
        noise(height),
        2 + noise(10),
        9 + noise(38),
        i % 2 ? ctx.canvas : mill,
      );
  }
  ctx.restore();
}
