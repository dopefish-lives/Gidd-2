const broadcastNames = [
  "Sundvik",
  "Berghem",
  "Haga",
  "Svanholm",
  "Tjärnö",
  "Solbacka",
  "Ängsby",
  "Ljusdal",
  "Västervik",
  "Bruket",
  "Granlid",
  "Norrhamn",
  "Mellanland",
  "Österdal",
  "Kallvik",
  "Myrheden",
  "Lövsta",
  "Åsby",
  "Skogås",
  "Sandudden",
  "Nyhamn",
  "Fårö",
  "Kopparvik",
  "Tallnäs",
  "Söderled",
];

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

function showReceiver(game, panel) {
  const remote = !atReceiver(game);
  const number = (i) => String(i + 1).padStart(2, "0");
  if (remote) SV("counterTitle").textContent = "Lift receiver";
  const wall = document.createElement("div");
  wall.className = "relayBank";
  wall.setAttribute("role", "list");
  wall.setAttribute("aria-label", "Transmission monitors");
  for (const [i, name] of broadcastNames.entries()) {
    const unit = document.createElement("div");
    unit.setAttribute("role", "listitem");
    if (i === 12) unit.className = "relayFailed";
    const screen = document.createElement("canvas");
    screen.width = 64;
    screen.height = 32;
    screen.setAttribute("aria-label", i === 12 ? "Signal failed" : "Lake feed");
    const id = document.createElement("b");
    id.textContent = number(i);
    const label = document.createElement("span");
    label.append(id, name);
    unit.append(screen, label);
    wall.append(unit);
  }
  const docket = document.createElement("div");
  docket.className = "relayDocket";
  docket.innerHTML = `<div class="relayFault">Signal failed</div>
    <h3>Line 13</h3>
    <strong>MELLANLAND</strong>
    <div class="relayReport"><span>Picture</span><b>OFFLINE</b>
    <span>Birds</span><b>${game.broadcast.scrapped ? "OFFLINE" : "00:10 ↻"}</b></div>
    <p>Every working screen shows the same lake. Even the birds are in the same place.</p>
    <p class="machineText">24 of 25 skies delivered.<br>Service target met.</p>`;
  docket.append(relayNote());
  panel.append(wall, docket);
  wq.textContent = remote
    ? "Receiver copy · Stored at town lift"
    : "Line 13 copied to town lift · Hold on monitors for 10 scrap";
  updateReceiver(0);
}

// Copy one frame to all working sets. Even their birds must match.
function updateReceiver(time) {
  const bank = _.querySelector(".relayBank");
  if (!bank) return;
  const frame = signalMotion.matches ? 0 : Math.floor(time * 8);
  if (bank.dataset.frame === String(frame)) return;
  bank.dataset.frame = String(frame);
  const screens = bank.querySelectorAll("canvas");
  for (const [i, screen] of screens.entries()) {
    const ctx = screen.getContext("2d");
    if (i === 0 || i === 12)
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
