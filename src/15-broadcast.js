// A strip of lined paper taped to the maintenance docket. Keep the ink
// independent of installed fonts, with a text equivalent for screen readers.
function relayNote() {
  const note = document.createElement("div");
  note.className = "relayNote";
  note.innerHTML = `<svg role="img" aria-label="Leave the birds on." viewBox="0 0 202 45">
    <g transform="translate(9 9) skewX(-11)" stroke="#21365e" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M8 1Q3 14 5 21L17 19 M18 16Q27 14 24 11Q21 8 18 15Q16 23 25 19L29 16 M36 12Q30 8 28 17Q27 24 35 14L36 11Q34 24 39 19 M41 11Q41 29 49 10 M51 16Q61 13 57 10Q54 9 51 15Q49 24 60 18"/>
      <path d="M71 4Q65 26 74 19 M65 11L76 9 M78 20L82 1L78 18Q86 5 86 13T90 19 M92 16Q101 14 98 11Q95 9 92 15Q89 23 101 18"/>
      <path d="M112 1L109 20Q113 7 117 12Q121 19 110 20 M123 11Q120 24 126 19 M124 5L124.2 4.8 M129 11L129 20Q130 12 135 11 M145 11Q138 8 137 17Q137 25 144 15L147 1Q141 23 148 19 M157 11Q152 9 151 13C151 16 160 17 155 20Q152 22 150 20"/>
      <path d="M173 11Q166 10 166 17C166 23 174 20 173 11L177 14 M178 11L177 20Q185 4 185 14T189 19 M193 20L193.3 19.8"/>
    </g></svg>`;
  return note;
}

// Match the tiny live monitor with a fixed cut-feed key on the mixer.
function receiverKey(channel) {
  const ctx = oq(28, 13);
  ctx.canvas.setAttribute("aria-hidden", "true");
  if (channel === 13) {
    drawRelayScreen(ctx, 0, 0, 28, 13, false);
    return ctx.canvas;
  }
  const { box } = X(ctx);
  const ink = "#2b223b";
  for (const [i, colour] of ["#614261", "#b25252", "#e77949", "#ffc470"].entries())
    box(0, i * 3, 28, 4, colour);
  box(17, 4, 5, 3, "#fff09b");
  box(18, 3, 3, 5, "#fff09b");
  for (const [x, y] of [[4, 4], [9, 6], [24, 5]]) {
    box(x, y, 2, 8, ink);
    box(x, y, 2, 1, "#ff9464");
    box(x + 1, y - 2, 3, 1, "#54394d");
    box(x + 3, y - 3, 5, 1, "#54394d");
  }
  box(0, 10, 28, 3, ink);
  for (const x of [1, 8, 15, 22]) {
    box(x, 9, 6, 2, ink);
    box(x + 3, 8, 3, 1, ink);
    box(x + 2, 10, 1, 1, "#ffa240");
    box(x + 4, 10, 1, 1, "#ffd265");
  }
  return ctx.canvas;
}

// The wall plays one stock recording. The output monitor shows the signal
// being sent to the valley, even when the operator is underground.
function showTransmission(canvas, channel) {
  const ctx = canvas.getContext("2d");
  const { width, height } = canvas;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, width, height);
  if (!channel) drawMill(ctx, 342, 22, width, 0, true);
  else if (channel === 13) mG(ctx, 0, 22, width, 0);
  else {
    ctx.translate(-334, 0);
    drawDestination(ctx, channel, AA.lift.x - 242, 22, 334 + width, 0, true);
  }
  ctx.restore();
}

function showReceiver(game, panel, changed) {
  const remote = !atReceiver(game);
  const number = (i) => String(i + 1).padStart(2, "0");
  if (remote) SV("counterTitle").textContent = "Lift receiver";
  const wall = document.createElement("div");
  wall.className = "relayBank";
  wall.setAttribute("role", "list");
  wall.setAttribute("aria-label", "Transmission monitors");
  const buttons = [];
  for (const [i, name] of broadcastNames.entries()) {
    const unit = document.createElement("div");
    unit.setAttribute("role", "listitem");
    const screen = document.createElement("canvas");
    screen.width = 64;
    screen.height = 32;
    screen.setAttribute("aria-label", i === 12 ? "Signal failed" : "Lake feed");
    const id = document.createElement("b");
    id.textContent = number(i);
    const label = document.createElement("span");
    label.append(id, name);
    unit.append(screen, label);
    const select = wA(unit, "", () => tune(i + 1));
    if (i === 12) select.className = "relaySelect";
    select.dataset.channel = i + 1;
    select.setAttribute("aria-label", "Tune to " + number(i) + " · " + name);
    buttons.push(select);
    wall.append(unit);
  }
  const local = wall.children[12];
  wall.onkeydown = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -5, ArrowDown: 5 }[event.key];
    if (!Number.isInteger(step)) return;
    event.preventDefault();
    const next = (buttons.indexOf(event.target) + step + buttons.length) % buttons.length;
    buttons[next].focus();
    tune(next + 1);
  };

  const docket = document.createElement("div");
  docket.className = "relayDocket";
  docket.innerHTML = `<div class="relayFault" role="status"></div>
    <div class="relayName" aria-live="polite"><h3></h3><strong></strong></div>
    <canvas class="relayPreview" width="384" height="160"></canvas>
    <div class="relayReport"><span>Picture</span><b></b>
    <span>Desk loop</span><b>${game.broadcast.scrapped ? "OFFLINE" : "00:10 ↻"}</b></div>
    <div class="relayTuner" role="group" aria-label="Valley feed"></div>
    <p>Every working screen shows the same lake. Even the birds are in the same place.</p>
    <p class="machineText"></p>`;
  const tuner = docket.querySelector(".relayTuner");
  const lake = wA(tuner, "13 · Lake", () => tune(13));
  const mill = wA(tuner, "Mill", () => tune(0));
  lake.prepend(receiverKey(13));
  mill.prepend(receiverKey(0));
  docket.append(relayNote());
  panel.append(wall, docket);

  function tune(channel) {
    if (!tuneReceiver(game, channel)) return;
    refresh();
    changed();
  }

  function refresh() {
    const live = sceneryOnAir(game);
    const channel = game.broadcast.channel;
    const index = (channel || 13) - 1;
    for (const [i, button] of buttons.entries()) {
      button.tabIndex = i === index ? 0 : -1;
      button.setAttribute("aria-pressed", String(channel === i + 1));
      button.parentElement.classList.toggle("relayLive", channel === i + 1);
    }
    local.classList.toggle("relayFailed", !live);
    local.querySelector("canvas").setAttribute("aria-label", live ? "Lake feed" : "Signal failed");
    lake.setAttribute("aria-pressed", String(lakeOnAir(game)));
    mill.setAttribute("aria-pressed", String(!live));
    docket.classList.toggle("online", live);
    docket.querySelector("h3").textContent = "Line " + number(index);
    docket.querySelector("strong").textContent = broadcastNames[index].toUpperCase();
    const preview = docket.querySelector(".relayPreview");
    preview.setAttribute("aria-label", live ? broadcastNames[index] : "Mill");
    showTransmission(preview, channel);
    docket.querySelector(".relayFault").textContent = live
      ? "On air"
      : channel === 0 ? "Feed cut" : "Signal failed";
    docket.querySelector(".relayReport b").textContent = !live
      ? "OFFLINE" : channel === 13 ? "LAKE_01.VID" : "RELAY_" + number(index) + ".VID";
    docket.querySelector(".machineText").innerHTML = live
      ? "25 of 25 skies delivered.<br>Surplus sky logged."
      : "24 of 25 skies delivered.<br>Service target met.";
    // The animation clock may be stationary under reduced motion.
    delete wall.dataset.frame;
    updateReceiver(performance.now() / 1000);
  }
  refresh();
  wq.textContent = remote
    ? "Select a screen or use the arrow keys · Lift copy"
    : "Select a screen · Copied to lift · Hold on monitors for 10 scrap";
}

// Copy one frame to all working sets. Even their birds must match.
function updateReceiver(time) {
  const bank = _.querySelector(".relayBank");
  if (!bank) return;
  const frame = signalMotion.matches ? 0 : Math.floor(time * 8);
  if (bank.dataset.frame === String(frame)) return;
  bank.dataset.frame = String(frame);
  const screens = bank.querySelectorAll("canvas");
  const failed = !!bank.querySelector(".relayFailed");
  for (const [i, screen] of screens.entries()) {
    const ctx = screen.getContext("2d");
    if (i === 0 || (i === 12 && failed))
      drawRelayScreen(
        ctx,
        0,
        0,
        screen.width,
        screen.height,
        i === 12,
        frame / 8,
      );
    else ctx.drawImage(screens[0], 0, 0);
  }
}
