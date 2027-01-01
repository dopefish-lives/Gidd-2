// Draw the explored terrain once per visit. Pan, zoom and markers use world tiles.
function surveyTerrain(A) {
  const raster = document.createElement("canvas");
  raster.width = A.cols * 3;
  raster.height = A.rows * 3;
  const E = raster.getContext("2d");
  // Only strata are visible through fog. Ore and individual passages stay hidden.
  for (let x = 0; x < A.cols; x++) {
    const layers = kg(A.inMine, x, A.groveSeed);
    for (const [depth, shade] of [
      [-t, "#214460"],
      [0, "#202d35"],
      [layers.rock, "#242b3d"],
      [layers.rift, "#362536"],
      [layers.deep, "#192744"],
      ...(A.inMine
        ? []
        : [
            [layers.fault, "#322336"],
            [layers.lower, "#412136"],
            [layers.cold, "#192744"],
          ]),
      [layers.bottom, "#080f1c"],
    ]) {
      E.fillStyle = shade;
      E.fillRect(x * 3, (t + depth) * 3, 3, raster.height);
    }
  }
  E.scale(3 / 5, 3 / 5);
  for (let M = 0; M < A.rows; M++)
    for (let B = 0; B < A.cols; B++) {
      if (!A.explored.has(M * A.cols + B)) continue;
      const Q = A.visibleTile(B, M),
        C = UV.get(Q),
        I = NB(A.inMine, M - t, B, A.groveSeed);
      (E.fillStyle =
        C?.color ??
        yE.get(Q)?.color ??
        (Q === PV ? "#ff602c" : Q === Bq ? "#eb8bff" : void 0) ??
        (A.water?.at(B, M)
          ? "#4ebedb"
          : Q === mA
            ? "#905236"
            : Q === lq
              ? "#90a4b9"
              : Q === IV
                ? "#485479"
                : I === 5
                  ? Q
                    ? "#755664"
                    : "#211629"
                  : I === 3 || I === 6
                    ? Q
                      ? "#854339"
                      : "#301b22"
                    : I === 4 || I === 7
                      ? Q
                        ? "#3e5283"
                        : "#121631"
                      : Q
                        ? "#313956"
                        : "#121f2b")),
        E.fillRect(B * 5, M * 5, 5, 5),
        A.onLadder(B, M) &&
          ((E.fillStyle = "#ba854a"), E.fillRect(B * 5 + 1, M * 5, 3, 5));
    }
  if (A.network)
    for (const room of A.network.facilities.rooms) {
      if (room.recycled) continue;
      for (const lead of room.leads)
        if (zB(A, lead)) {
          E.fillStyle = lead.kind === "violet" ? "#c08bff" :
            lead.kind === "cable" ? "#ffd65e" : "#dc8c61";
          E.fillRect(lead.x * 5, lead.y * 5, 5, 3);
        }
    }
  if (A.network?.plants.length) {
    for (const { x1, x2, y1, y2 } of refrigerationPipe(A.network.plants)) {
      const length = Math.abs(x2 - x1) + Math.abs(y2 - y1);
      for (let i = 0; i <= length; i++) {
        const x = x1 + Math.sign(x2 - x1) * i, y = y1 + Math.sign(y2 - y1) * i;
        if (!A.explored.has(y * A.cols + x)) continue;
        E.fillStyle = i % 6 ? "#58baff" : "#ffbc48";
        E.fillRect(x * 5 + (x1 === x2), y * 5 + (y1 === y2), x1 === x2 ? 3 : 5, y1 === y2 ? 3 : 5);
      }
    }
  }
  return raster;
}

// Identical symbols in the index and on the chart.
const surveyIcons = {
  kilometre: ["#ffdb75", [8, 8, 127, 62, 28, 54, 65]],
  second: ["#87ffea", [8, 8, 127, 62, 28, 54, 65]],
  survey: ["#ffe094", [8, 8, 127, 62, 28, 54, 65]],
  plant: ["#80e5ff", [8, 42, 28, 127, 28, 42, 8]],
  punch: ["#ff9078", [62, 65, 73, 79, 65, 62, 0]],
  plate: ["#ffcc6d", [0, 28, 34, 107, 34, 28, 0]],
  parcel: ["#89efcb", [0, 127, 73, 127, 73, 73, 127]],
  works: ["#c08bff", [65, 65, 85, 127, 127, 119, 119]],
  freight: ["#ffac53", [62, 65, 127, 73, 65, 65, 127]],
  shaft: ["#f5b668", [62, 20, 34, 65, 127, 62, 34]],
  player: ["#ffe595", [28, 62, 127, 54, 28, 62, 99]],
  lift: ["#8cc6ff", [127, 65, 73, 93, 73, 65, 127]],
  relay: ["#66fbd3", [34, 73, 93, 73, 34, 8, 28]],
  wreck: ["#ff995a", [4, 12, 31, 63, 126, 60, 8]],
  stop: ["#ff90d2", [64, 126, 127, 126, 64, 64, 112]],
  cargo: ["#ff725f", [28, 34, 127, 65, 93, 93, 127]],
  facility: ["#72e8ff", [65, 65, 85, 127, 127, 119, 119]],
};
function surveyIcon(kind, spent) {
  const icon = document.createElement("canvas");
  icon.width = icon.height = 11;
  const ctx = icon.getContext("2d");
  const [ink, rows] = surveyIcons[kind];
  ctx.fillStyle = "#07111e";
  ctx.fillRect(0, 0, 11, 11);
  ctx.fillStyle = spent ? "#96a5bb" : ink;
  rows.forEach((row, y) => {
    for (let i = 0; i < 7; i++)
      if (row & (64 >> i)) ctx.fillRect(i + 2, y + 2, 1, 1);
  });
  return icon;
}

function surveyLocations(game) {
  const places = [];
  function add(kind, title, x, y, detail = "", spent = false) {
    places.push({
      kind,
      title,
      x: x + 0.5,
      y: y - 0.5,
      depth: Math.max(0, y - t),
      detail,
      icon: surveyIcon(kind, spent),
    });
  }
  add(
    "player",
    "You",
    Math.floor(game.x / Y),
    Math.round(game.y / Y),
    JQ[game.layer],
  );
  add(
    "lift",
    game.network ? "Town lift" : "Lift",
    game.network ? Math.floor(AA.lift.x / Y) : Math.floor(game.cols / 2),
    t,
  );
  const seen = new Set();
  for (const drop of game.drops)
    if (drop.cache) {
      const cell = drop.y * game.cols + drop.x;
      if (!seen.has(cell)) add("cargo", "Lost cargo", drop.x, drop.y + 1);
      seen.add(cell);
    }
  const net = game.network;
  if (!net) {
    if (game.foundRelay && game.target)
      add(
        "relay",
        "Relay",
        game.target.x,
        game.target.y,
        game.logged ? "Returning" : "",
        game.logged,
      );
    if (game.foundWreck && game.diveWreck)
      add(
        "wreck",
        "Wreck",
        game.diveWreck.x,
        game.diveWreck.y,
        game.recovered.has(game.zone) ? "Plan recovered" : "",
        game.recovered.has(game.zone),
      );
    return places;
  }
  if (net.kilometre)
    add(
      "kilometre",
      "First kilometre",
      net.kilometre.x,
      net.kilometre.y,
      "1,000 m · First crossing",
    );
  if (net.second)
    add("second", "Second kilometre", net.second.x, net.second.y, "2,000 m · First crossing");
  if (net.lastSurvey)
    add("survey", "End of the line", net.lastSurvey.x, net.lastSurvey.y, "2,500 m · First crossing");
  if (net.frost?.punched)
    add("punch", "Personnel clock", clockPosition(game).x, net.plants[2].y, "Punched · 0471");
  if (net.frost?.listened)
    add("plate", "Blind flange", platePosition(game).x, net.plants[2].end, "Three knocks");
  if (net.frost?.array) {
    const parcel = parcelPosition(game);
    add("parcel", "Maintenance parcel", parcel.x, parcel.y, "Ladder array · Collected", true);
  }
  for (const p of net.plants)
    if (p.reached)
      add("plant", p.name, p.x + 3 * p.dir, p.y,
        (p.restored ? "Commissioned" : "Idle plant") + (p.opened ? " · Case opened" : ""));
  for (const span of net.crossings)
    if (freightSeen(game, span))
      add("freight", "D-0" + (span.id + 1) + " freight case", span.far, span.y + 4,
        span.opened ? "Case opened" : freightLoads[span.id].label, span.opened);
  for (const shaft of net.shafts) {
    if (shaftSeen(game, shaft)) {
      const remaining = 2 - (shaft.opened & 1) - (shaft.opened >> 1);
      add(
        "shaft",
        "Old coal run",
        shaft.x + 8,
        shaft.y,
        remaining
          ? remaining + (remaining === 1 ? " cart" : " carts")
          : "Carts searched",
        !remaining,
      );
    }
  }
  for (const stop of net.stops) add("stop", MB(stop), stop.x, stop.y);
  for (const zone of $E) {
    const { relay, wreck } = net.sites[zone];
    const visible =
      zone === "ridge" ||
      game.hasRecord("ridge") ||
      game.explored.has((relay.y - 1) * game.cols + relay.x);
    if (visible)
      add(
        "relay",
        bM[zone] + " relay",
        relay.x,
        relay.y,
        net.surveyed.has(zone)
          ? "Filed"
          : net.carried.has(zone)
            ? "Returning"
            : "",
        game.hasRecord(zone),
      );
    const taken = game.recovered.has(zone);
    add(
      "wreck",
      bM[zone] + " wreck",
      wreck.x,
      wreck.y,
      taken ? "Plan recovered" : "",
      taken,
    );
  }
  for (const room of net.facilities.rooms) {
    if (room.recycled || !WE(game, room)) continue;
    const lockers = room.bins.filter((bin) => bin.grid.size).length;
    add(
      room.works ? "works" : "facility",
      wC(room) + " " + eE[room.kind],
      room.x + Math.floor(room.w / 2),
      room.y,
      lockers
        ? lockers + (lockers === 1 ? " locker" : " lockers")
        : "Cleared · Remove to recycle",
      !lockers,
    );
  }
  return places;
}

function mountSurvey(parent, game) {
  const frame = document.createElement("section");
  frame.className = "surveyFrame";
  frame.innerHTML = `
    <div class="surveyTools">
      <strong></strong>
      <button type="button" aria-label="Zoom out">−</button>
      <button type="button" aria-label="Zoom in">+</button>
      <button type="button">Center</button>
      <button type="button">Show all</button>
    </div>
    <div class="surveyBody">
      <div class="surveyView">
        <canvas tabindex="0" class="chart" aria-label="Survey map. Drag or use arrow keys to pan. Plus and minus zoom."></canvas>
        <div class="surveyReadout"><span></span><span></span></div>
      </div>
      <div class="surveyIndex"><h3>Locations</h3><div class="surveyRows"></div></div>
    </div>
    <div class="surveyHint"></div>`;
  parent.append(frame);
  const name = game.network
    ? "Mellanland"
    : bM[game.zone] + " · Dive " + game.trip;
  frame.querySelector("strong").textContent = name + " · " + game.depth + " m";
  const hint = frame.querySelector(".surveyHint");
  hint.textContent =
    "Drag to pan · Wheel or pinch to zoom · Select a location to focus";
  const places = surveyLocations(game);
  const player = places[0];
  const canvas = frame.querySelector(".chart");
  const ctx = canvas.getContext("2d");
  const terrain = surveyTerrain(game);
  const rows = frame.querySelector(".surveyRows");
  const [out, into, center, all] = frame.querySelectorAll("button");
  const [status, scaleLabel] = frame.querySelectorAll(".surveyReadout span");
  const buttons = places.map((place) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.marker = place.kind;
    const label = document.createElement("div");
    const title = document.createElement("b");
    title.textContent = place.title;
    const meta = document.createElement("small");
    const delta = place.x - player.x;
    meta.textContent = [
      place.depth + " m",
      delta ? Math.abs(delta) + " m " + (delta > 0 ? "east" : "west") : "",
      place.detail,
    ]
      .filter(Boolean)
      .join(" · ");
    label.append(title, meta);
    button.append(place.icon, label);
    button.onclick = () => focusPlace(place);
    rows.append(button);
    return button;
  });
  if (
    game.network &&
    !places.some((p) => p.kind === "relay" && p.title.startsWith(bM.glass))
  )
    rows.append("Weak signal east of the Rootwild wreck.");
  const gutter = 48;
  let width,
    height,
    scale,
    min,
    selected = player,
    atX = player.x,
    atY = player.y;
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  function draw() {
    const view = width - gutter;
    const halfX = view / 2 / scale,
      halfY = height / 2 / scale;
    atX =
      halfX >= game.cols / 2
        ? game.cols / 2
        : clamp(atX, halfX, game.cols - halfX);
    atY =
      halfY >= game.rows / 2
        ? game.rows / 2
        : clamp(atY, halfY, game.rows - halfY);
    const left = gutter + view / 2 - atX * scale,
      top = height / 2 - atY * scale;
    ctx.fillStyle = "#081320";
    ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(terrain, left, top, game.cols * scale, game.rows * scale);
    const interval =
      [2, 5, 10, 20, 50, 100, 200, 500].find((n) => n * scale >= 38) || 500;
    ctx.save();
    ctx.beginPath();
    ctx.rect(gutter, 0, view, height);
    ctx.clip();
    ctx.fillStyle = "#accde51c";
    for (let x = 0; x <= game.cols; x += interval)
      ctx.fillRect(Math.round(left + x * scale), 0, 1, height);
    for (let d = 0; d < game.rows - t; d += interval) {
      ctx.fillStyle = d === 0 ? "#81f1c893" : "#accde529";
      ctx.fillRect(gutter, Math.round(top + (d + t) * scale), view, 1);
    }
    const size = scale < 2 ? 14 : 22;
    const ordered = places.filter((p) => p !== selected);
    if (selected) ordered.push(selected);
    for (const place of ordered) {
      const x = Math.round(left + place.x * scale),
        y = Math.round(top + place.y * scale);
      place.screen = { x, y };
      ctx.drawImage(place.icon, x - size / 2, y - size / 2, size, size);
      if (place !== selected) continue;
      ctx.strokeStyle = "#ffcb68";
      ctx.strokeRect(
        x - size / 2 - 1.5,
        y - size / 2 - 1.5,
        size + 3,
        size + 3,
      );
      ctx.font = "bold 12px monospace";
      const label = place.title;
      const length = Math.min(view - 8, ctx.measureText(label).width + 14);
      const tx = clamp(x - length / 2, gutter + 4, width - length - 4);
      const ty = y < 45 ? y + size / 2 + 6 : y - size / 2 - 28;
      if (x >= gutter && x <= width && y >= 0 && y <= height) {
        ctx.fillStyle = "#091423ed";
        ctx.fillRect(tx, ty, length, 21);
        ctx.fillStyle = "#ffda91";
        ctx.fillText(label, tx + 7, ty + 15, length - 14);
      }
    }
    ctx.restore();
    ctx.fillStyle = "#0b182a";
    ctx.fillRect(0, 0, gutter, height);
    ctx.font = "11px monospace";
    for (let d = 0; d < game.rows - t; d += interval) {
      const y = Math.round(top + (d + t) * scale);
      if (y < 0 || y > height) continue;
      ctx.fillStyle = d ? "#adc5d8" : "#8affd5";
      ctx.fillRect(gutter - 5, y, 5, 1);
      ctx.fillText(d + " m", 3, clamp(y + 4, 11, height - 3));
    }
    out.disabled = scale <= min;
    into.disabled = scale >= 20;
    buttons.forEach((b, i) =>
      b.setAttribute("aria-pressed", String(places[i] === selected)),
    );
    status.textContent = selected
      ? selected.title + " · " + selected.depth + " m"
      : "Depth · " + Math.max(0, Math.round(atY - t)) + " m";
    scaleLabel.textContent = "Grid · " + interval + " m";
  }
  function focusPlace(place) {
    selected = place;
    atX = place.x;
    atY = place.y;
    scale = Math.max(scale, Math.min(9, (width - gutter) / 60));
    draw();
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const fit = Math.min(
      (width - gutter - 24) / game.cols,
      (height - 24) / game.rows,
    );
    scale =
      scale === min && min !== undefined
        ? fit
        : Math.max(fit, scale ?? Math.min(8, (width - gutter) / 92));
    min = fit;
    if (selected) {
      atX = selected.x;
      atY = selected.y;
    }
    draw();
  }
  function zoom(factor, x = gutter + (width - gutter) / 2, y = height / 2) {
    const next = clamp(scale * factor, min, 20);
    atX += (x - (width + gutter) / 2) * (1 / scale - 1 / next);
    atY += (y - height / 2) * (1 / scale - 1 / next);
    scale = next;
    draw();
  }
  out.onclick = () => zoom(1 / 1.5);
  into.onclick = () => zoom(1.5);
  center.onclick = () => focusPlace(player);
  all.onclick = () => {
    scale = min;
    selected = null;
    draw();
  };
  canvas.onwheel = (event) => {
    event.preventDefault();
    zoom(
      Math.exp(-clamp(event.deltaY, -200, 200) * 0.004),
      event.offsetX,
      event.offsetY,
    );
  };
  canvas.onkeydown = (event) => {
    const step = 40 / scale;
    switch (event.key) {
      case "ArrowUp":
        atY -= step;
        break;
      case "ArrowDown":
        atY += step;
        break;
      case "ArrowLeft":
        atX -= step;
        break;
      case "ArrowRight":
        atX += step;
        break;
      case "+":
      case "=":
        zoom(1.5);
        break;
      case "-":
        zoom(1 / 1.5);
        break;
      case "Home":
        focusPlace(player);
        break;
      default:
        return;
    }
    if (event.key.startsWith("Arrow")) {
      selected = null;
      draw();
    }
    event.preventDefault();
    event.stopPropagation();
  };
  const points = new Map();
  let dragged = false;
  function distance() {
    const [a, b] = points.values();
    return Math.hypot(a.x - b.x, a.y - b.y);
  }
  canvas.onpointerdown = (event) => {
    if (event.button !== 0 || points.size >= 2) return;
    canvas.setPointerCapture(event.pointerId);
    points.set(event.pointerId, { x: event.offsetX, y: event.offsetY });
    dragged = points.size > 1;
  };
  canvas.onpointermove = (event) => {
    const old = points.get(event.pointerId);
    if (!old) return;
    const x = event.offsetX,
      y = event.offsetY;
    if (points.size === 2) {
      const last = distance();
      points.set(event.pointerId, { x, y });
      const [a, b] = points.values();
      if (last > 0) zoom(distance() / last, (a.x + b.x) / 2, (a.y + b.y) / 2);
    } else {
      if (!dragged && Math.hypot(x - old.x, y - old.y) < 4) return;
      dragged = true;
      points.set(event.pointerId, { x, y });
      atX -= (x - old.x) / scale;
      atY -= (y - old.y) / scale;
      selected = null;
      draw();
    }
  };
  canvas.onpointerup = (event) => {
    if (!points.delete(event.pointerId) || dragged) return;
    const dist = (p) =>
      Math.hypot(event.offsetX - p.screen.x, event.offsetY - p.screen.y);
    const match = places
      .filter((p) => dist(p) < 15)
      .sort((a, b) => dist(a) - dist(b))[0];
    if (match) focusPlace(match);
  };
  canvas.onlostpointercapture = canvas.onpointercancel = (e) =>
    points.delete(e.pointerId);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const dialog = parent.closest("dialog");
  // A relay action can rebuild the dialog while it remains open.
  const cleanup = () => {
    if (dialog.open && frame.isConnected) return;
    observer.disconnect();
    dialog.removeEventListener("close", cleanup);
    changes.disconnect();
  };
  const changes = new MutationObserver(() => {
    if (!frame.isConnected) cleanup();
  });
  changes.observe(parent, { childList: true });
  dialog.addEventListener("close", cleanup);
  if (game.network) {
    for (const room of game.network.facilities.rooms)
      if (WE(game, room)) {
        const slip = game.network.facilities.docket(game, room);
        if (slip) z(slip, "wreckNote");
      }
  } else {
    if (!game.recovered.has(game.zone))
      z(
        game.foundWreck
          ? "Wreck marked · Search the amber terminal on the deck."
          : "Wreck signal · " +
              (game.zone === "ridge" ? "25–30" : "44–49") +
              " m deep, " +
              (game.diveWreck.x < game.cols / 2 ? "west" : "east") +
              " of the lift.",
        "wreckNote",
      );
    z(
      "Svavel Rift · " +
        _A.dive.rift +
        " m · Heat vents   /   Norrsken Deep · " +
        _A.dive.deep +
        " m · Arc nodes",
      "fine",
    );
    if (game.target && !game.logged && !game.atStation)
      z(
        game.foundRelay
          ? "Approach the green console from above. Press E on the platform."
          : "Signal strength rises near a relay. Keep a ladder route back to the cage.",
        "order",
      );
  }
}
