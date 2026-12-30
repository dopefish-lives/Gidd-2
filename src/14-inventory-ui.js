const vQ = new WeakMap();
function aa(E) {
  const A = E.querySelector(".lifting")?.closest(".cargoPanel");
  return A
    ? !!vQ.get(A)?.()
    : Array.from(E.querySelectorAll(".cargoPanel")).some((V) => vQ.get(V)?.());
}
function GQ(E, A, V, q, g) {
  (E.style.gridColumn = A + 1 + " / span " + q),
    (E.style.gridRow = V + 1 + " / span " + g);
}
// A manual popover escapes the dialog's scroll clip without taking pointer capture.
function floatingCargo(panel, className) {
  QM?.remove();
  const layer = document.createElement("div");
  layer.className = className;
  layer.popover = "manual";
  layer.setAttribute("aria-hidden", "true");
  panel.append(layer);
  layer.showPopover();
  return layer;
}

function overWorld(panel, event) {
  const { clientX: x, clientY: y } = event;
  const inside = (element) => {
    const rect = element.getBoundingClientRect();
    return x >= rect.left && x < rect.right && y >= rect.top && y < rect.bottom;
  };
  if (
    inside(panel.closest("dialog")) ||
    !inside(document.querySelector("main > canvas"))
  )
    return false;
  // The modal backdrop hides the hit targets underneath it.
  return ![
    ...document.querySelectorAll(
      "main button, main nav, .stats, #controlsDock, #hotbar, #route, #tutorial, #panel, main header, #vitals, #radio, #note, #codexUpdate",
    ),
  ].some(inside);
}

function fD(E, A) {
  const V = document.createElement("div");
  (V.className = "rackScroll"),
    E.before(V),
    V.append(E),
    E.setAttribute("aria-label", "Warehouse shelves"),
    (E.style.width = "clamp(" + A * 36 + "px,100%," + A * 64 + "px)");
}
// Inventory arrays keep insertion order. Follow the visible cells instead,
// wrapping to earlier stacks only after the last compatible one.
function nextCraftStack(grid, source) {
  const pos = (item) => item.y * grid.cols + item.x;
  const choices = grid.items
    .filter((item) => item.id === source.id && hV(item).w === hV(source).w)
    .sort((a, b) => pos(a) - pos(b));
  return grid.items.indexOf(
    choices.find((item) => pos(item) > pos(source)) ?? choices[0],
  );
}
function ag(E, A, V, q, g, M) {
  const B = document.createElement("section");
  (B.className = "cargoPanel"),
    (B.innerHTML = `
    <div class="cargoTools">
      <strong>Cargo</strong><span></span>
      <button type="button" class="equipCargo" disabled>Equip</button>
      <button type="button" class="dropCargo">Drop stack</button>
      <button type="button" class="sortCargo">Auto-sort</button>
    </div>
    <div class="cargoBoard" aria-label="Backpack grid"></div>
    <div class="cargoFeedback" role="status"></div>`);
  const Q = B.querySelector(".cargoBoard");
  (Q.style.gridTemplateColumns = "repeat(" + E.cols + ",minmax(0,1fr))"),
    (Q.style.gridTemplateRows = "repeat(" + E.rows + ",minmax(0,1fr))"),
    (Q.style.aspectRatio = E.cols + "/" + E.rows),
    (B.querySelector(".cargoTools span").textContent = E.cols + " × " + E.rows);
  const C = B.querySelector(".dropCargo");
  (C.hidden = !q),
    (C.onclick = () => {
      G >= 0 && (V(E.items[G].id, "land"), q?.release(G));
    });
  const I = B.querySelector(".sortCargo"),
    i = B.querySelector(".equipCargo");
  i.onclick = () => {
    const m = g?.use?.(G);
    if (m) return m.run();
    const c = E.items[G],
      Z = c && KB(c.id);
    Z && M?.(Z);
  };
  const feedback = B.querySelector(".cargoFeedback"),
    D = document.createElement("div");
  let feedbackTimer,
    stackName = "",
    floating;
  function notify(message, error = false) {
    clearTimeout(feedbackTimer);
    feedback.textContent = message;
    feedback.classList.toggle("error", error);
    feedbackTimer = setTimeout(() => {
      feedback.textContent = "";
    }, 2400);
  }
  function showDrag(event, item) {
    const { w, h } = hV({ id: item.id, turned: U.turned });
    const board = Q.getBoundingClientRect();
    const cellW = board.width / E.cols,
      cellH = board.height / E.rows;
    if (!floating) {
      floating = floatingCargo(B, "heldCargo");
      floating.append(document.createElement("b"));
    }
    if (floating.dataset.turn !== String(U.turned)) {
      floating.querySelector("canvas")?.remove();
      floating.prepend(aq(item.id, U.turned));
      floating.dataset.turn = String(U.turned);
    }
    floating.querySelector("b").textContent = "×" + item.count;
    Object.assign(floating.style, {
      width: w * cellW - 4 + "px",
      height: h * cellH - 4 + "px",
      left: event.clientX - U.offsetX * cellW + 2 + "px",
      top: event.clientY - U.offsetY * cellH + 2 + "px",
    });
    floating.classList.toggle(
      "worldDrop",
      !!q?.allowed(U.i) && overWorld(B, event),
    );
  }
  D.className = "cargoGhost";
  let G = -1,
    U,
    a = [],
    s;
  function S() {
    floating?.remove();
    floating = undefined;
    s?.ghost.remove(), (s = void 0), pq?.panel === B && (pq = void 0);
  }
  function K(m) {
    if (!s) return;
    (s.ghost.style.left = m.clientX + 10 + "px"),
      (s.ghost.style.top = m.clientY + 8 + "px"),
      (s.ghost.querySelector("b").textContent = "×" + s.count);
    const c = E.items[s.i],
      Z = a[s.i]?.querySelector("b");
    Z && (Z.textContent = "×" + (c.count - s.count));
  }
  function l(m, c) {
    const Z = E.items[m];
    if (!Z || U) return;
    pq?.cancel();
    const r = floatingCargo(B, "splitStack");
    r.append(aq(Z.id, Z.turned), document.createElement("b")),
      (s = { i: m, count: Math.ceil(Z.count / 2), turned: Z.turned, ghost: r }),
      T(m),
      V(Z.id, "grab"),
      K(c),
      (pq = {
        panel: B,
        move: K,
        drop: (y) => R(y, y.button === 2 ? 1 : s.count),
        cancel: () => H(-1),
      });
  }
  function p(m, c, Z, r) {
    const y = Q.getBoundingClientRect();
    if (
      m.clientX >= y.left &&
      m.clientX < y.right &&
      m.clientY >= y.top &&
      m.clientY < y.bottom
    ) {
      const n = Math.floor(((m.clientX - y.left) * E.cols) / y.width),
        d = Math.floor(((m.clientY - y.top) * E.rows) / y.height),
        u = E.items[c].id,
        QA = E.distribute(c, n, d, Z, r);
      return V(u, QA ? "land" : "reject"), QA && A(), !0;
    }
    const J = new PointerEvent("pointerup", {
      clientX: m.clientX,
      clientY: m.clientY,
      shiftKey: r === 1,
    });
    return !!g?.release(c, J, Z, r);
  }
  function R(m, c) {
    const Z = s ?? U;
    if (!Z) return !1;
    const r = E.items[Z.i];
    if (!r) return !1;
    const y = r.count;
    const onPattern =
      g?.crafting &&
      document.elementFromPoint(m.clientX, m.clientY)?.closest(".pattern");
    if (!p(m, Z.i, Z.turned, c)) return !1;
    const J = E.items[Z.i] === r ? r.count : 0,
      n = y - J;
    if (s)
      (s.count -= n),
        s.count <= 0 || !J || (!n && m.button === 0) ? H(-1) : (W(s.i), K(m));
    else if (U)
      if (((U.dispensed = !0), !J)) {
        const next = onPattern ? nextCraftStack(E, r) : -1;
        if (next < 0) {
          U = undefined;
          H(-1);
        } else {
          U.i = next;
          W(next);
          a[next].classList.add("lifting");
          a[next].setPointerCapture(U.pointer);
          showDrag(U.event, E.items[next]);
        }
      } else {
        const d = a[Z.i];
        for (const [u, QA] of E.items.entries()) {
          a[u] || P(u);
          const lA = a[u].querySelector("b");
          lA && (lA.textContent = "×" + QA.count),
            a[u].classList.toggle("stackLimit", QA.count === $(QA.id).stack);
        }
        d.classList.add("lifting"), j(Z.i);
        if (U.moved) showDrag(U.event, r);
      }
    return !0;
  }
  function j(m = G) {
    const item = E.items[m];
    stackName = item ? $(item.id).name + " × " + E.get(item.id) : "";
  }
  function T(m) {
    g?.preview(m),
      (G = m),
      a.forEach((r, y) => r.setAttribute("aria-pressed", String(m === y)));
    const c = E.items[m];
    C.disabled = !c || !q?.allowed(m);
    const Z = c && g?.use?.(m);
    i.textContent = Z?.label ?? "Equip";
    i.hidden = !M && !g?.use;
    i.disabled = !Z && !(M && c && KB(c.id));
    j();
  }
  function x(m, c) {
    const Z = Q.getBoundingClientRect(),
      { w: r, h: y } = hV(c),
      J = Math.floor(((m.clientX - Z.left) * E.cols) / Z.width) - U.dx,
      n = Math.floor(((m.clientY - Z.top) * E.rows) / Z.height) - U.dy;
    return { x: J, y: n, w: r, h: y };
  }
  function L(m, c, Z, r) {
    const y = a[m].getBoundingClientRect(),
      J = E.move(m, c, Z, r);
    if (
      (V(E.items[m].id, J ? "land" : "reject"),
      H(m),
      !matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      const n = a[m].getBoundingClientRect(),
        d = y.left - n.left,
        u = y.top - n.top;
      a[m].animate(
        [
          { transform: "translate(" + d + "px," + u + "px)" },
          {
            transform: J ? "translateY(2px)" : "translateX(-4px)",
            offset: 0.72,
          },
          { transform: "none" },
        ],
        { duration: J ? 120 : 180, easing: "ease-out" },
      );
    }
    if (J) A();
    else notify("That space is blocked. Try another cell.", true);
  }
  function P(m) {
    const c = E.items[m],
      Z = $(c.id),
      { w: r, h: y } = hV(c),
      J = document.createElement("button");
    (J.type = "button"),
      (J.className = "cargoPiece"),
      (J.dataset.item = Z.name),
      sg(
        J,
        Z.id,
        undefined,
        [
          r + " × " + y,
          "Stack " + c.count + "/" + Z.stack,
          Z.price && Z.price + " ¤ each",
          r !== y && "R to rotate",
        ]
          .filter(Boolean)
          .join(" · "),
      ),
      (J.ariaLabel =
        Z.name +
        " × " +
        c.count +
        " of " +
        Z.stack +
        ", " +
        r +
        " by " +
        y +
        ", column " +
        (c.x + 1) +
        ", row " +
        (c.y + 1)),
      GQ(J, c.x, c.y, r, y);
    const n = aq(c.id, c.turned);
    if ((J.append(n), Z.stack > 1)) {
      J.classList.toggle("stackLimit", c.count === Z.stack);
      const u = document.createElement("b");
      (u.textContent =
        c.count === Z.stack ? c.count + "/" + Z.stack : "×" + c.count),
        c.count === Z.stack && (J.ariaLabel += ", full stack"),
        J.append(u);
    }
    let lastTap = 0;
    (J.onpointerenter = (u) => {
      !U && G < 0 && u.pointerType === "mouse" && j(m);
    }),
      (J.onpointerleave = () => {
        U || j();
      }),
      (J.onclick = (event) => {
        if (event.pointerType === "touch" && r !== y) {
          const now = performance.now();
          if (lastTap && now - lastTap < 400 && G === m) {
            rotateSelected();
            return;
          }
          lastTap = now;
        }
        V(c.id, G === m ? "land" : "grab"), T(G === m ? -1 : m);
      }),
      (J.onmousedown = (u) => {
        u.button === 2 &&
          !U &&
          !s &&
          (u.preventDefault(), g?.quickMove ? g.quickMove(m) : l(m, u));
      }),
      (J.onpointerdown = (u) => {
        if (
          fg()?.move ||
          u.button !== 0 ||
          U ||
          !u.isPrimary ||
          (u.pointerType === "touch" && !g && G !== m)
        )
          return;
        const QA = J.getBoundingClientRect();
        (U = {
          i: m,
          pointer: u.pointerId,
          turned: c.turned,
          event: u,
          x: u.clientX,
          y: u.clientY,
          dx: Math.floor(((u.clientX - QA.left) * r) / QA.width),
          dy: Math.floor(((u.clientY - QA.top) * y) / QA.height),
          offsetX: ((u.clientX - QA.left) * r) / QA.width,
          offsetY: ((u.clientY - QA.top) * y) / QA.height,
          moved: !1,
        }),
          (pq = {
            panel: B,
            drop: (lA) => R(lA, 1),
            cancel: () => {
              (U = void 0), H(-1);
            },
          }),
          J.setPointerCapture(u.pointerId);
      });
    function d(u) {
      if (!U || U.pointer !== u.pointerId) return;
      if (!U.moved) {
        if (Math.hypot(u.clientX - U.x, u.clientY - U.y) < 5) return;
        (U.moved = !0), V(c.id, "grab"), T(m), J.classList.add("lifting");
      }
      U.event = u;
      showDrag(u, c);
      g?.preview(m, u, U.turned);
      const { x: QA, y: lA, w: F, h: e } = x(u, { id: c.id, turned: U.turned });
      if (QA < 0 || lA < 0 || QA + F > E.cols || lA + e > E.rows) {
        D.remove();
        return;
      }
      GQ(D, QA, lA, F, e),
        D.classList.toggle("blocked", !E.canMove(m, QA, lA, U.turned)),
        Q.append(D);
    }
    (J.onpointermove = d),
      (J.onpointerup = (u) => {
        if (!(!U || U.pointer !== u.pointerId)) {
          if ((pq?.panel === B && (pq = void 0), U.dispensed)) H(-1);
          else if (U.moved) {
            const { x: QA, y: lA } = x(u, { id: c.id, turned: U.turned });
            if (g?.release(m, u, U.turned)) H(-1);
            else if (q && overWorld(B, u)) {
              if (q.allowed(m)) {
                V(c.id, "land");
                H(-1);
                q.release(m);
              } else {
                H(m);
                notify("Keep this stack for the lesson.", true);
              }
            } else L(m, QA, lA, U.turned);
          }
          U = void 0;
        }
      }),
      (J.onpointercancel = J.onlostpointercapture =
        (u) => {
          if (
            u.type === "lostpointercapture" &&
            U?.dispensed &&
            u.buttons & 1 &&
            J.isConnected
          ) {
            J.setPointerCapture(u.pointerId), d(u);
            return;
          }
          J.isConnected && U?.i === m && ((U = void 0), H(G));
        }),
      Q.append(J),
      a.push(J);
  }
  function H(m) {
    S(), W(m);
  }
  function W(m) {
    (I.hidden = !!E.slots),
      (I.disabled = !E.size),
      Q.replaceChildren(),
      (a = []);
    for (const c of E.slots ??
      Array.from({ length: E.capacity }, (Z, r) => r)) {
      const Z = c % E.cols,
        r = Math.floor(c / E.cols),
        y = document.createElement("div");
      (y.className = "cargoCell"),
        GQ(y, Z, r, 1, 1),
        (y.onclick = () => {
          if (G < 0) return;
          const J = E.items[G];
          L(G, Z, r, J.turned);
        }),
        Q.append(y);
    }
    E.items.forEach((c, Z) => P(Z)), T(m);
  }
  function rotateSelected() {
    const item = E.items[G];
    if (!item || U || $(item.id).w === $(item.id).h) return;
    const turn = !item.turned;
    const { w, h } = hV({ id: item.id, turned: turn });
    const old = hV(item);
    // Keep the pivot on the original footprint where possible.
    function attempt(x, y) {
      if (!E.canMove(G, x, y, turn)) return false;
      L(G, x, y, turn);
      notify($(item.id).name + " · " + w + " × " + h);
      return true;
    }
    if (attempt(item.x, item.y)) return;
    for (let dy = 1 - h; dy < old.h; dy++)
      for (let dx = 1 - w; dx < old.w; dx++)
        if (attempt(item.x + dx, item.y + dy)) return;
    for (let y = 0; y <= E.rows - h; y++)
      for (let x = 0; x <= E.cols - w; x++) if (attempt(x, y)) return;
    V(item.id, "reject");
    notify("Clear a " + w + " × " + h + " space to rotate.", true);
  }
  return (
    vQ.set(B, () => {
      if (s) {
        const c = E.items[s.i];
        return (
          $(c.id).w !== $(c.id).h &&
            ((s.turned = !s.turned),
            s.ghost.querySelector("canvas").replaceWith(aq(c.id, s.turned))),
          !0
        );
      }
      if (U) {
        const c = U,
          Z = E.items[c.i],
          r = a[c.i];
        if (!Z || $(Z.id).w === $(Z.id).h) return !0;
        c.turned = !c.turned;
        const { w: y, h: J } = hV({ id: Z.id, turned: c.turned });
        (c.dx = Math.floor(y / 2)), (c.dy = Math.floor(J / 2));
        c.offsetX = y / 2;
        c.offsetY = J / 2;
        return (
          c.moved || ((c.moved = !0), T(c.i), r.classList.add("lifting")),
          j(c.i),
          r.onpointermove?.(c.event),
          !0
        );
      }
      const m = a.findIndex((c) => c.matches(":hover"));
      return m < 0 ? !1 : (T(m), rotateSelected(), !0);
    }),
    (I.onclick = () => {
      if (!E.sort()) {
        notify("Keep this layout. A tighter fit was unavailable.", true);
        return;
      }
      V(E.items[0].id, "sort"), H(-1), A();
    }),
    H(-1),
    {
      panel: B,
      get stackName() {
        return stackName;
      },
      refresh: (m = -1) => {
        U || H(m);
      },
      get holding() {
        return !!(U || s);
      },
      get focused() {
        const m = a.findIndex((c) => c.matches(":hover"));
        return U?.i ?? (m < 0 ? G : m);
      },
      get selected() {
        return G;
      },
    }
  );
}
function Ka(E) {
  const { box: A, line: V } = X(E),
    q = LA(1701),
    g = [
      "#263d76",
      "#395c9a",
      "#548bc2",
      "#76adcb",
      "#afc6ce",
      "#f7ccb1",
      "#ffb67c",
      "#f89767",
    ],
    M = [
      "#dd8b77",
      "#a96f84",
      "#786889",
      "#505f86",
      "#395682",
      "#294975",
      "#20375a",
    ];
  for (let B = 0; B < 180; B++) {
    A(
      0,
      B,
      320,
      1,
      B < 105
        ? g[Math.floor((B * 8) / 105)]
        : M[Math.floor(((B - 105) * 7) / 75)],
    );
    for (let Q = 0; Q < 4; Q++) A(q(320), B, q(26) + 2, 1, "#ffe9dc14");
  }
  for (let B = 0; B < 52; B++) A(q(320), q(48), 1, 1, "#fffae5");
  for (let B = -26; B < 26; B++) {
    const Q = Math.floor(Math.sqrt(676 - B * B));
    A(206 - Q, 78 + B, Q * 2, 1, B > 12 ? "#ffdb85" : "#fff3bc");
  }
  for (let B = 0; B < 23; B++) {
    const Q = q(310),
      C = 18 + q(64);
    A(Q, C, 12 + q(38), 1, "#fff6d489"), A(Q + 8, C - 2, 12, 2, "#fff6d47f");
  }
  for (let B = 0; B < 3; B++)
    for (let Q = 0; Q < 320; Q++) {
      const C =
          105 -
          Math.round(
            (0.53 + 0.47 * Math.cos(Q * 0.054 + B * 4)) *
              (10 + Math.abs(Q - 206) * 0.23) +
              Math.sin(Q * 0.134) * 4,
          ) +
          B * 4,
        I = 105 + B * 3,
        o = ["#776897", "#485987", "#273d68"][B];
      A(Q, C, 1, I - C, o), B === 2 && q(2) && A(Q, C - q(5), 1, 6, o);
    }
  for (let B = 0; B < 280; B++) {
    const Q = 111 + q(69);
    A(q(320), Q, q(19) + 2, 1, "#aac9de40"),
      B % 3 === 0 && A(205 + q(39) - 24, Q, q(13) + 2, 1, "#ffd688bb");
  }
  for (let B = 0; B < 4; B++) {
    const Q = 149 + B * 9,
      C = 58 + q(6);
    V(Q - 2, C, Q, C + 1, "#332743"), V(Q, C + 1, Q + 2, C - 1, "#332743");
  }
  for (let B = 0; B < 320; B++) {
    const Q = 186 - Math.max(0, (B - 226) * 0.7, (139 - B) * 0.47) - q(4);
    if ((A(B, Q, 1, 180 - Q, "#101e39"), (B < 110 || B > 265) && !q(4))) {
      const C = q(39) + 13;
      A(B, Q - C, 1, C, "#101e39");
      for (let I = 0; I < C - 6; I++) {
        const o = Math.floor(I * 0.16 * (I % 7 < 3 ? 0.69 : 1));
        A(B - o, Q - C + I, o * 2 + 1, 1, "#101e39");
      }
    }
  }
}
function Sa(E, A) {
  const { box: V, line: q } = X(E);
  if (A === "gid") {
    V(2, 1, 32, 33, "#14121a"),
      V(3, 2, 30, 13, "#717171"),
      V(3, 16, 30, 16, "#a35b03");
    for (let g = 0; g < 4; g++)
      q(9 + g * 4, 24 + g * 2, 15 + g * 4, 18 + g * 2, "#f2a854");
  } else if (A === "hop") {
    const g = "#cf37a0";
    V(3, 3, 30, 30, g), V(5, 5, 26, 26, "#fffbf6");
    for (const M of [-1, 1]) {
      const B = 18 + M * 6;
      q(B - 3, 14, B - 1, 11, g, 2),
        q(B - 1, 11, B + 2, 12, g, 2),
        q(B, 20, B - M * 2, 25, g, 2),
        q(B - M * 2, 25, 18, 22, g, 2);
    }
  } else {
    V(5, 1, 25, 33, "#171423"), V(6, 2, 23, 31, "#fffef9");
    for (let g = 8; g < 30; g += 4) V(10, g, g === 28 ? 9 : 15, 1, "#455174");
  }
}
const ka = `<div class="monitor">
  <div class="glass">
    <div class="desktop">
      <canvas class="wallpaper" aria-hidden="true" width="320" height="180"></canvas>
      <div class="icons">
        <button data-app="hop"><canvas width="36" height="36"></canvas><span>Gnippoh.exe</span></button>
        <button data-app="gid"><canvas width="36" height="36"></canvas><span>Gid.exe</span></button>
        <button data-app="notes"><canvas width="36" height="36"></canvas><span>README.TXT</span></button>
      </div>
      <div class="taskbar">
        <button id="powerOff">Shut down</button>
        <span class="score">Local Disk (C:)</span>
        <time>23:25</time>
      </div>
    </div>
    <div class="program" hidden>
      <div class="caption"><b>README.TXT</b><button id="pcClose" aria-label="Close document">×</button></div>
      <div class="display"><pre tabindex="0"></pre></div>
    </div>
    <div class="pcError" role="alertdialog" aria-labelledby="errTitle" aria-describedby="errText" hidden>
      <div class="caption"><b id="errTitle"></b><button id="errClose" aria-label="Close error">×</button></div>
      <p id="errText"></p><button id="dismiss">OK</button>
    </div>
  </div>
  <div class="bezel"><b>LIVE-A</b><span>Kontor 486</span><i></i><button id="unplug">Exit</button></div>
</div>
<div class="pcInfo">1 Gnippoh.exe · 2 Gid.exe · 3 README.TXT · Esc Back</div>
`,
  la = `Todo:
Lava Damage and Knockback
Optimization
More Ores and Depth
Undiggable Blocks
Hazards
Fog of War
	Explodies
	Enemies
Proper Menus
Punishment for Dying and Running out of Fuel
Structured Upgrades - Upgrade Menu
Balance out Gravity, Flying
Balance Weight, Value

+x makes go right
-x makes go left
-y makes go up
+y makes go down

Design document:

Main features:
Dig into the ground
Gather minerals
Return and Sell Minerals
Upgrade yourself
Repeat

-
Overworld - Sell, upgrade, fuel, health.
Undeground - Minerals, hazards.

Inventory System:
2D Array, first number is block type, second number is function.
First Number:
0 = Dirt
1 = Copper
Second Number:
0 = Block Name ("string")
1 = Amount
2 = Value
3 = Weight

Particle System:
a0 = object id
a1 = number of particles
a2 = timer/fade time
a3 = up or down
`;
function ma(E, A) {
  const V = document.createElement("dialog");
  (V.id = "pc"),
    (V.ariaLabel = "Live-A freight computer"),
    (V.innerHTML = ka),
    document.body.append(V);
  const q = (h) => V.querySelector(h),
    g = q(".desktop"),
    M = q(".program"),
    B = q(".pcError"),
    Q = Array.from(V.querySelectorAll("[data-app]"));
  Ka(q(".wallpaper").getContext("2d"));
  const C = q("pre");
  C.textContent = la;
  let I = Q[0];
  function o() {
    (M.hidden = B.hidden = !0),
      (g.hidden = !1),
      (g.inert = !1),
      I.focus({ preventScroll: !0 });
  }
  function i() {
    M.hidden && B.hidden ? V.close() : o();
  }
  return (
    Q.forEach((h) => {
      const w = h.dataset.app;
      Sa(h.querySelector("canvas").getContext("2d"), w),
        (h.onclick = () => {
          if (((I = h), (g.inert = !0), w === "notes")) {
            (g.hidden = !0), (M.hidden = !1), (C.scrollTop = 0), C.focus();
            return;
          }
          (q(".pcError b").textContent = h.innerText + " – System Error"),
            (q(".pcError p").textContent =
              "The program can’t start because " +
              (w === "gid" ? "D3DX9_43.dll" : "D3DX9_31.dll") +
              " is missing from your computer. Reinstalling the program may fix this problem."),
            (B.hidden = !1),
            q("#dismiss").focus(),
            E(w === "gid");
        });
    }),
    (q("#pcClose").onclick =
      q("#dismiss").onclick =
      q("#errClose").onclick =
        o),
    (q("#unplug").onclick = q("#powerOff").onclick = () => V.close()),
    (V.oncancel = (h) => {
      h.preventDefault(), i();
    }),
    (V.onkeydown = (h) => {
      V.open &&
        (h.stopPropagation(),
        h.code === "KeyM" && !h.repeat && A?.(),
        h.code === "Escape"
          ? (h.preventDefault(), h.repeat || i())
          : !g.inert &&
            !h.repeat &&
            /^Digit[123]$/.test(h.code) &&
            Q[Number(h.code[5]) - 1].click());
    }),
    {
      get open() {
        return V.open;
      },
      boot() {
        V.showModal(), o();
      },
    }
  );
}
function Ra(E, A) {
  const V = [];
  function q(g, M, B, Q = !1, C = E.parts[g][1]) {
    V.push({
      id: E.parts[g][0],
      x: M,
      y: B,
      turned: Q,
      need: C * A,
      placed: 0,
    });
  }
  switch (E.key) {
    case "charcoal":
      q(0, 0, 0, false, 1);
      q(0, 0, 1, false, 1);
      break;
    case "bed":
      q(0, 1, 0);
      q(1, 0, 1, false, 1);
      q(2, 1, 1);
      q(1, 2, 1, false, 1);
      break;
    case "bench":
      q(0, 0, 0);
      for (const g of [0, 2]) q(1, g, 1, !1, 1);
      break;
    case "split":
      q(0, 0, 1);
      break;
    case "ladder":
      for (let g = 0; g < 3; g++) for (const M of [1, 2]) q(0, M, g, !1, 1);
      break;
    case "sounding":
      q(0, 0, 1, !1, 1), q(1, 1, 1), q(0, 2, 1, !1, 1);
      break;
    case "filter":
      q(0, 1, 0, !1, 1), q(0, 1, 1, !1, 1), q(1, 1, 2);
      break;
    case "ballast":
      for (let g = 0; g < 4; g++) q(0, g, 2, !1, 1);
      q(1, 0, 1, !1, 1), q(2, 1, 1), q(1, 2, 1, !1, 1);
      break;
    case "checkpoint":
      q(0, 1, 0, !1, 1), q(0, 1, 1, !1, 1);
      break;
    case "salvage":
    case "rungs":
      q(0, 1, 1);
      break;
    case "bucket":
      for (const x of [0, 2]) q(0, x, 0, false, 1);
      q(0, 1, 1, false, 1);
      break;
    case "steel":
      q(0, 0, 0, false, 1);
      q(1, 0, 1);
      q(2, 1, 1);
      q(0, 0, 2, false, 1);
      break;
    case "copper":
      for (let g = 0; g < 3; g++) q(0, 1, g, !1, 1);
      break;
    case "wall":
      for (const g of [1, 2]) q(0, g, 1, !1, 1);
      break;
    case "window":
    case "walkway":
      q(0, 0, 1, !1, 1), q(1, 1, 1), q(0, 2, 1, !1, 1);
      break;
    case "shelf":
      for (let x = 0; x < 3; x++) q(0, x, 1, false, 1);
      break;
    case "terminal":
      q(0, 0, 1, !1, 1), q(0, 2, 1, !1, 1), q(1, 1, 1), q(2, 1, 2);
      break;
    case "tube":
      q(1, 0, 1);
      q(0, 1, 1);
      break;
    case "lantern":
      q(1, 1, 0), q(0, 1, 1);
      break;
    case "hearth":
      for (let g = 0; g < 3; g++) q(0, g, 0, !1, 1);
      for (const g of [0, 2]) q(0, g, 1, !1, 1), q(2, g, 2, !1, 1);
      q(1, 1, 1);
      break;
    case "lens":
      q(0, 0, 1, !1, 1), q(1, 1, 1), q(0, 2, 1, !1, 1);
      break;
    case "lining":
      for (const g of [0, 2]) for (const M of [0, 1]) q(0, g, M, !1, 1);
      q(0, 1, 2, !1, 1), q(1, 1, 1);
      break;
    case "counterweight":
      for (const g of [0, 2]) q(1, g, 0, !1, 1);
      for (let g = 0; g < 3; g++) q(0, 1, g, !1, 1);
      break;
    case "scanner":
      q(0, 0, 0, !1, 1), q(0, 2, 0, !1, 1), q(1, 1, 1, !0);
      break;
    case "drive":
      q(0, 1, 0, !1, 1), q(0, 0, 2, !1, 1), q(0, 3, 2, !1, 1), q(1, 1, 1);
      break;
    case "pack":
      for (const g of [0, 3])
        for (let M = 0; M < E.parts[0][1] / 2; M++) q(0, g, M, !1, 1);
      E.parts.length > 1 && (q(1, 1, 0, !1, 1), q(1, 1, 2, !1, 1));
      break;
    case "drill":
      E.parts.length === 1
        ? (q(0, 1, 1, !1, 1), q(0, 2, 1, !1, 1))
        : (q(0, 1, 0, !0), q(1, 1, 2));
      break;
    case "heat":
      q(0, 1, 0, !1, 1), q(1, 1, 1), q(0, 1, 2, !1, 1);
      break;
    case "arc":
      q(0, 0, 1, !1, 1), q(1, 1, 1), q(0, 2, 1, !1, 1);
      break;
  }
  return V;
}
// Pattern placement has already withdrawn ingredients from the working grids.
// Simulate output on a copy of the remaining backpack, including partial stacks.
function outputError(pack, recipe, batches) {
  if (recipe.rig || recipe.fitting) return "";
  const result = recipe.kit ? XV[recipe.kit] : recipe.result;
  const count = recipe.output * batches;
  const preview = new $q(() => pack.rows, pack.cols, pack.slots);
  preview.restore(pack.items);
  if (preview.add(result, count) === count) return "";
  const item = $(result);
  return (
    "No room for " +
    count +
    " × " +
    item.name +
    " · Free " +
    item.w +
    " × " +
    item.h +
    " space or merge stacks."
  );
}
// Only translation is free. The player supplies the orientation and the counts.
function shapeKey(parts) {
  const left = Math.min(...parts.map((p) => p.x)),
    top = Math.min(...parts.map((p) => p.y));
  return parts
    .map((p) => {
      const { w, h } = hV(p);
      return [p.x - left, p.y - top, p.id, w, h, p.placed ?? p.need].join(",");
    })
    .sort()
    .join("|");
}
function matchShape(parts, recipes, batches = 1) {
  if (!parts.length) return;
  const key = shapeKey(parts);
  const hits = recipes.filter((recipe) => {
    if (recipe.locked) return false;
    const pattern = Ra(recipe, batches);
    return key === shapeKey(pattern.map((p) => ({ ...p, placed: p.need })));
  });
  return hits.length === 1 ? hits[0] : undefined;
}
function fieldRecipes(shift, stock) {
  return [
    "bench",
    "sounding",
    "filter",
    "salvage",
    "rungs",
    ...(shift.network ? ["checkpoint", "ballast"] : []),
  ].map((key) => ({
    ...OM[key],
    key,
    ready: !shift.craftError(key, stock),
  }));
}
function bD(E, A, V, q, g, M, B, Q, C, recipes, onMatch) {
  const guide = A ? Ra(A, V) : [];
  const o = C ?? new $q(() => E.collected.rows);
  let i = o,
    T,
    match;
  const parts = [];
  const w = document.createElement("div");
  w.className = "pattern";
  const D = document.createElement("h3");
  D.textContent = A ? "Pattern" : "Craft by shape";
  const G = document.createElement("button");
  G.textContent = "Reset";
  D.append(G);
  const U = document.createElement("div");
  U.className = "patternHint";
  U.ariaLive = "polite";
  M.before(D, w, U);
  function overlaps(a, b) {
    const size = hV(a),
      other = hV(b);
    return (
      a.x < b.x + other.w &&
      b.x < a.x + size.w &&
      a.y < b.y + other.h &&
      b.y < a.y + size.h
    );
  }
  function fits(piece) {
    const { w, h } = hV(piece);
    return (
      piece.x + w <= 4 &&
      piece.y + h <= 3 &&
      !parts.some((p) => overlaps(p, piece))
    );
  }
  function undo(piece) {
    for (const loan of [...piece.loans].reverse()) {
      const { grid, original, count } = loan;
      const stack = grid.items.find(
        (p) => p.x === original.x && p.y === original.y && p.id === piece.id,
      );
      if (stack && stack.count + count <= $(piece.id).stack)
        stack.count += count;
      else if (
        grid.open(original.x, original.y, hV(original).w, hV(original).h)
      )
        grid.restore([...grid.items, { ...original, count }]);
      else {
        const restored = grid.add(piece.id, count);
        if (restored < count) {
          loan.count -= restored;
          piece.placed -= restored;
          break;
        }
      }
      piece.placed -= count;
      piece.loans.pop();
    }
    if (!piece.placed) parts.splice(parts.indexOf(piece), 1);
    T.refresh();
    S();
  }
  function put(
    index,
    target,
    turned = i.items[index]?.turned,
    limit = Infinity,
  ) {
    const source = i.items[index];
    if (!source) return;
    let piece = parts.find((p) => p.x === target.x && p.y === target.y);
    const candidate = { id: source.id, turned, x: target.x, y: target.y };
    const slot = guide.find((p) => p.x === target.x && p.y === target.y);
    const expected = piece ?? slot;
    if (
      expected &&
      (source.id !== expected.id || hV(candidate).w !== hV(expected).w)
    ) {
      Q(source.id, "reject");
      U.textContent =
        source.id !== expected.id
          ? "This space needs " + $(expected.id).name + "."
          : "Press R to rotate the item to match.";
      return;
    }
    if (!piece) {
      if (!fits(candidate) || (A && !slot)) {
        Q(source.id, "reject");
        U.textContent = A
          ? "Use the outlines or switch to Free grid."
          : "This item needs more space. Press R to rotate.";
        return;
      }
      piece = { ...candidate, placed: 0, loans: [], need: slot?.need ?? 1 };
      parts.push(piece);
    }
    const count = Math.min(limit, source.count, piece.need - piece.placed);
    if (!count) return;
    const original = { ...source };
    if (i.consume(index, count)) {
      piece.loans.push({ grid: i, original, count });
      piece.placed += count;
      Q(source.id, "land");
    }
    S();
  }
  function cell(target, index) {
    const button = document.createElement("button");
    const { x, y } = target,
      piece = parts.find((p) => p.x === x && p.y === y);
    const item = piece ?? target;
    const { w: width, h: height } =
      item.id === undefined ? { w: 1, h: 1 } : hV(item);
    button.style.gridColumn = x + 1 + " / span " + width;
    button.style.gridRow = y + 1 + " / span " + height;
    button.dataset.cell = String(y * 4 + x);
    button.ariaLabel = "Column " + (x + 1) + ", row " + (y + 1);
    if (index !== undefined) button.dataset.pattern = String(index);
    if (item.id !== undefined) {
      const amount = piece?.placed ?? 0;
      const badge = document.createElement("b");
      badge.textContent = amount === item.need ? "✓" : amount + "/" + item.need;
      button.classList.toggle("filled", amount === item.need);
      button.ariaLabel = $(item.id).name + " · " + amount + " of " + item.need;
      sg(button, item.id, undefined, width + " × " + height + " cells");
      button.append(aq(item.id, item.turned), badge);
    } else button.className = "emptySocket";
    button.onclick = () => {
      if (T.selected >= 0) {
        const source = i.items[T.selected];
        put(T.selected, target);
        T.refresh(i.items.includes(source) ? -1 : nextCraftStack(i, source));
      } else if (piece) undo(piece);
      else U.textContent = "Select a stack in your inventory first.";
    };
    button.onmousedown = (e) => {
      if (e.button !== 2 || T.holding || T.selected < 0) return;
      e.preventDefault();
      const n = T.selected,
        source = i.items[n];
      put(n, target, source.turned, 1);
      T.refresh(i.items[n] === source ? n : nextCraftStack(i, source));
    };
    w.append(button);
  }
  function S() {
    Z();
    w.replaceChildren();
    if (A) guide.forEach(cell);
    for (let n = 0; n < 12; n++) {
      const target = { x: n % 4, y: Math.floor(n / 4) };
      const item = (A ? guide : parts).find(
        (p) =>
          target.x >= p.x &&
          target.x < p.x + hV(p).w &&
          target.y >= p.y &&
          target.y < p.y + hV(p).h,
      );
      if (!item) cell(target);
      else if (!A && item.x === target.x && item.y === target.y) cell(item);
    }
    match = matchShape(parts, recipes, V);
    if (A && match !== A) match = undefined;
    const blocked = match?.ready ? outputError(o, match, V) : "";
    G.disabled = !parts.length;
    B.disabled = !match?.ready || !!blocked;
    U.textContent =
      blocked ||
      (match
        ? match.name + " × " + match.output * V + " · Pattern complete"
        : A
          ? "Fill the outlines. R rotates. Click a placed item to return it."
          : parts.length
            ? "No matching pattern. Click a placed item to return it."
            : "Place items anywhere. R rotates. Select a recipe for a guide.");
    onMatch?.(match);
  }
  function socket(event) {
    const button =
      event &&
      document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest("[data-cell]");
    if (button && w.contains(button)) {
      const n = Number(button.dataset.cell);
      return { x: n % 4, y: Math.floor(n / 4), button };
    }
  }
  function j() {
    return ag(i, () => S(), Q, undefined, {
      crafting: true,
      preview(index, event, turned) {
        w.querySelectorAll(".match,.wrong").forEach((el) =>
          el.classList.remove("match", "wrong"),
        );
        const target = socket(event),
          source = i.items[index];
        if (!source || !target) return;
        const candidate = {
          ...target,
          id: source.id,
          turned: turned ?? source.turned,
        };
        const slot = guide.find(
          (p) => p.x === candidate.x && p.y === candidate.y,
        );
        const ok = A
          ? slot &&
            slot.id === candidate.id &&
            hV(slot).w === hV(candidate).w &&
            !target.button.classList.contains("filled")
          : fits(candidate);
        target.button.classList.add(ok ? "match" : "wrong");
      },
      release(index, event, turned, limit) {
        const target = socket(event);
        if (!target) return false;
        put(index, target, turned, limit ?? (event.shiftKey ? 1 : Infinity));
        return true;
      },
    });
  }
  const x = document.createElement("div");
  (x.className = "benchSources"), q.append(x);
  const L = C?.walls ?? [],
    P = document.createElement("div");
  P.className = "benchTabs";
  const H = document.createElement("select");
  H.ariaLabel = "Warehouse wall";
  const W = document.createElement("button"),
    m = document.createElement("button");
  if (((W.textContent = "Backpack"), (m.textContent = "Warehouse"), L.length)) {
    P.append(W, m), x.append(P);
    for (const n of L.keys()) H.add(new Option("", String(n)));
    const J = L.findIndex((n) =>
      A?.parts.some(([d, u]) => o.get(d) < u * V && n.grid.get(d)),
    );
    (H.selectedIndex = Math.max(0, J)),
      J >= 0 && (i = L[J].grid),
      x.append(H),
      (W.onclick = () => r(o)),
      (m.onclick = H.onchange = () => r(L[H.selectedIndex].grid));
  }
  const c = document.createElement("div");
  (c.className = "benchLink"), (L.length || C?.busy) && x.append(c);
  function Z() {
    for (const [J, n] of L.entries()) {
      const d = (A?.parts ?? [])
        .map(([u]) => (n.grid.get(u) ? $(u).name + " × " + n.grid.get(u) : ""))
        .filter(Boolean);
      H.options[J].text =
        "Wall " +
        (J + 1) +
        " · " +
        (d.join(", ") || n.grid.cols + " × " + n.grid.rows);
    }
  }
  function r(J) {
    i = J;
    const n = i !== o;
    (W.ariaPressed = String(!n)),
      (m.ariaPressed = String(n)),
      (H.hidden = !n || L.length < 2),
      (c.textContent = L.length ? "Pneumatic link · Output to backpack" : ""),
      C?.busy &&
        (c.textContent +=
          (L.length ? " · " : "") +
          C.busy +
          " wall" +
          (C.busy === 1 ? "" : "s") +
          " receiving cargo"),
      T?.panel.remove(),
      (T = j());
    const d = T.panel;
    if (
      ((d.querySelector(".cargoTools strong").textContent = n
        ? "Shelves"
        : "Backpack"),
      n)
    ) {
      const u = d.querySelector(".cargoBoard");
      fD(u, i.cols);
    }
    x.append(d);
  }
  r(i), (G.onclick = () => y());
  function y() {
    parts.length = 0;
    C ? C.reset() : o.restore(E.collected.items);
    T.refresh();
    S();
  }
  return y(), { grid: o, complete: () => !B.disabled && match };
}
const AB = og.flatMap((E) =>
  nV[E].flatMap((A, V) =>
    A.price === void 0 ? [] : [{ key: E, plan: A, tier: V + 1 }],
  ),
);
function Fa(E, A, V, q, g) {
  q.innerHTML = `
    <div class="shopTabs" role="tablist" aria-label="Blueprints">
      <button type="button" role="tab" id="shopSale" aria-controls="shopPlans">For sale <span aria-hidden="true"></span></button>
      <button type="button" role="tab" id="shopOwned" aria-controls="shopPlans">Purchased <span aria-hidden="true"></span></button>
    </div>
    <span class="wallet">Balance <b></b></span>`;
  const M = q.querySelector("b"),
    B = Array.from(q.querySelectorAll('[role="tab"]')),
    Q = document.createElement("div");
  (Q.id = "shopPlans"), Q.setAttribute("role", "tabpanel"), V.append(Q);
  const C = document.createElement("div");
  (C.className = "planGrid"),
    C.setAttribute("role", "group"),
    (C.ariaLabel = "Rig blueprints");
  const I = document.createElement("section");
  (I.className = "benchRecipe shopDetail"), (I.ariaLive = "polite");
  function o({ key: D, tier: G }) {
    return E.levelOf(D) >= G
      ? "Installed"
      : E.blueprints.has(D)
        ? E.hasParts(D)
          ? "Ready to install"
          : "Owned"
        : "Sale";
  }
  function i() {
    return [
      ...AB.filter((D) => o(D) === "Ready to install"),
      ...AB.filter((D) => o(D) === "Owned"),
      ...AB.filter((D) => o(D) === "Installed"),
    ];
  }
  const h = [0, 0];
  B.forEach((D, G) => {
    (D.onclick = () => w(G)),
      (D.onkeydown = (U) => {
        if (!(U.altKey || U.ctrlKey || U.metaKey)) {
          if (U.key === "ArrowDown") {
            U.preventDefault(),
              C.querySelector('[aria-pressed="true"]')?.focus();
            return;
          }
          (U.key !== "ArrowLeft" && U.key !== "ArrowRight") ||
            (U.preventDefault(), w(1 - G), B[1 - G].focus());
        }
      });
  });
  function w(D) {
    const G = AB.filter((l) => o(l) === "Sale"),
      U = i(),
      a = D ?? (G.length ? 0 : 1),
      s = a === 0 ? G : U;
    if (
      ((M.textContent = E.credits + " ¤"),
      B.forEach((l, p) => {
        l.setAttribute("aria-selected", String(a === p)),
          (l.tabIndex = a === p ? 0 : -1),
          (l.querySelector("span").textContent = String(
            p === 0 ? G.length : U.length,
          ));
      }),
      Q.setAttribute("aria-labelledby", B[a].id),
      (V.scrollTop = 0),
      C.replaceChildren(),
      !s.length)
    ) {
      (Q.className = "shopEmpty"),
        (Q.innerHTML =
          a === 0
            ? "<strong>Sold out</strong><span>You’ve bought every blueprint Nia sells.</span>"
            : "<strong>No purchases yet</strong><span>“I draw it. You build it. If anything falls off, check the drawing.”</span>");
      return;
    }
    (Q.className = "shopLayout"), Q.replaceChildren(C, I);
    const S = s.map(({ key: l, plan: p }, R) => {
      const j = document.createElement("button");
      j.type = "button";
      const T = document.createElement("strong");
      return (
        (T.textContent = p.name),
        j.append(JB(l), T, document.createElement("span")),
        (j.onclick = () => {
          K(R),
            I.offsetTop > C.offsetTop + C.offsetHeight &&
              I.getBoundingClientRect().bottom >
                V.getBoundingClientRect().bottom &&
              I.scrollIntoView({ block: "nearest" });
        }),
        (j.onkeydown = (x) => {
          const L = { ArrowDown: 3, ArrowUp: -3, ArrowLeft: -1, ArrowRight: 1 }[
            x.key
          ];
          if (!L || x.altKey || x.ctrlKey || x.metaKey) return;
          if ((x.preventDefault(), L === -3 && R < 3)) {
            B[a].focus();
            return;
          }
          const P = R + L;
          !S[P] ||
            (Math.abs(L) === 1 && Math.floor(P / 3) !== Math.floor(R / 3)) ||
            (K(P), S[P].focus());
        }),
        C.append(j),
        j
      );
    });
    function K(l) {
      (h[a] = l),
        S.forEach((r, y) => {
          const J = s[y],
            n = o(J);
          (r.dataset.state = n),
            r.setAttribute("aria-pressed", String(y === l)),
            (r.tabIndex = y === l ? 0 : -1),
            (r.querySelector("span").textContent =
              n === "Sale" ? J.plan.price + " ¤" : n);
        });
      const p = s[l],
        { key: R, plan: j, tier: T } = p,
        x = o(p),
        L = x === "Installed",
        P = document.createElement("div");
      P.className = "benchHero";
      const H = document.createElement("div"),
        W = document.createElement("small");
      W.textContent =
        R === "heat" || R === "arc" ? "Deep mining" : "Rig upgrade";
      const m = document.createElement("strong");
      if (
        ((m.textContent = j.name),
        H.append(W, m),
        P.append(JB(R), H),
        I.replaceChildren(P, aM(j.flavor, j.effect, FB(E, A, R, T), L)),
        !L)
      ) {
        const r = document.createElement("div");
        (r.className = "planParts"),
          (r.innerHTML = "<h3>Bench materials<span>In pack / Need</span></h3>");
        for (const [y, J] of j.parts) {
          const n = document.createElement("div");
          n.className = "benchMaterial";
          const d = $(y).name,
            u = document.createElement("b");
          (u.className = "quantity" + (E.amount(y) < J ? " short" : "")),
            (u.textContent = E.amount(y) + " / " + J),
            n.append(cB(y, d, eo(y)), d, u),
            r.append(n);
        }
        I.append(r);
      }
      const c = document.createElement("div");
      c.className = "benchActions";
      const Z = document.createElement("div");
      if ((c.append(Z), x === "Sale")) {
        const r = document.createElement("button");
        (r.className = "primary"),
          (r.type = "button"),
          (r.disabled = E.credits < j.price),
          (r.textContent = "Buy blueprint · " + j.price + " ¤"),
          (Z.textContent = r.disabled
            ? "Need " + (j.price - E.credits) + " ¤ more."
            : "Build at your folding bench."),
          (r.onclick = () => {
            if (!E.buyBlueprint(R)) return;
            g(R),
              (h[1] = i().indexOf(p)),
              w(),
              (C.querySelector('[aria-pressed="true"]') ?? B[0]).focus({
                preventScroll: !0,
              });
          }),
          c.append(r);
      } else {
        const r = document.createElement("strong");
        (r.dataset.state = x),
          (r.textContent = x),
          (Z.textContent = L
            ? "Installed on your rig."
            : "Craft at your folding bench."),
          c.append(r);
      }
      I.append(c);
    }
    K(Math.min(h[a], s.length - 1));
  }
  w();
}
function Ja(E, A) {
  const V = E.stage !== "done",
    q = [];
  function g(C, I, o, i, h, w = 1) {
    const D = V && (E.stage === "saw") != (C === "split");
    q.push({
      key: C,
      name: I,
      flavor: {
        split: "Sawn to the nearest thumb.",
        ladder: "Some assembly required at both ends.",
        bucket: "Passed the leak test on its second attempt.",
      }[C],
      effect: o,
      parts: [[i, h * w]],
      result: C === "split" ? jV : C === "ladder" ? _V : mV,
      output: Pq[C].output * w,
      ready: !E.craftError(C, A),
      locked: D ? (C === "split" ? "Done" : "Next") : void 0,
    });
  }
  g(
    "split",
    "Planks",
    "Saw wood for ladders, platforms, and buildings.",
    RA,
    1,
    V ? DM : 1,
  ),
    g(
      "ladder",
      "Ladder kit",
      "1 section per kit. Hold W to climb or S to descend.",
      jV,
      Pq.ladder.cost,
    ),
    V ||
      g(
        "bucket",
        "Empty bucket",
        "Place 3 scrap in a V. Left-click water to fill.",
        VA,
        3,
      ),
    V ||
      q.push({ ...Pq.bench, key: "bench", ready: !E.craftError("bench", A) });
  if (!V)
    for (const key of [
      "bed",
      "charcoal",
      ...fieldRecipes(E, A)
        .map((r) => r.key)
        .filter((k) => k !== "bench"),
    ])
      q.push({ ...Pq[key], key, ready: !E.craftError(key, A) });
  const M = [];
  if (!V) {
    for (const C of og) {
      const I = E.nextPlan(C);
      I &&
        E.hasPlan(C) &&
        M.push({ ...I, key: C, rig: C, output: 1, ready: E.hasParts(C, A) });
    }
    for (const C of E.recovered) {
      const { key: I } = Cq[C];
      E.levelOf(I) ||
        M.push({
          ...nV[I][1],
          key: I,
          rig: I,
          output: 1,
          locked: "Install " + nV[I][0].name + " first",
          ready: !1,
        });
    }
  }
  const B = [];
  if (!V && E.works.built)
    for (const C of wo)
      E.fitted(C) ||
        B.push({
          ...zg[C],
          key: C,
          fitting: C,
          output: 1,
          ready: E.canFit(C, A),
        });
  const Q = [];
  if (!V)
    for (const C of gC)
      (!E.works.built && C !== "shelf") ||
        Q.push({
          ...PB[C],
          key: C,
          kit: C,
          name: OV[C],
          ready: lC(E, C, A) > 0,
        });
  return { basics: q, gear: M, extras: B, kits: Q };
}
function ca(E, A, V, q, g, M, B) {
  let Q,
    C = 1;
  const I = E.stage !== "done",
    o = document.createElement("div");
  (o.className = "benchLayout"), A.append(o);
  const i = document.getElementById("receipt");
  function h() {
    const w = E.benchAccess ?? E.bench,
      D = !I && w ? new KC(E, w) : void 0,
      { basics: G, gear: U, extras: a, kits: s } = Ja(E, D),
      recipes = [...G, ...U, ...a, ...s],
      selected =
        recipes.find((y) => y.key === Q?.key && y.name === Q.name) ??
        (I ? G.find((y) => !y.locked) : undefined),
      l = selected ?? {
        key: "free",
        name: "Free grid",
        flavor: "No requisition required.",
        effect: "Arrange ingredients to discover a recipe.",
        output: 1,
      };
    Q = selected;
    const p = !I && (!!l.kit || l.key === "split" || l.key === "ladder"),
      R = l.kit
        ? lC(E, l.kit, D)
        : p
          ? l.key === "split"
            ? tq(E, RA, D)
            : Math.floor(tq(E, jV, D) / Pq.ladder.cost)
          : 1;
    C = Math.min(Math.max(1, R), C);
    const j = o.querySelector(".benchBook")?.scrollTop ?? 0;
    o.replaceChildren();
    const T = document.createElement("div");
    T.className = "benchBook";
    const x = document.createElement("section");
    (x.className = "benchRecipe"), o.append(T, x);
    if (!I) {
      const free = wA(T, "Free grid", () => {
        Q = undefined;
        C = 1;
        h();
      });
      free.ariaPressed = String(!selected);
    }
    function L(y, J) {
      const n = document.createElement("h3");
      n.textContent = y;
      const d = document.createElement("div");
      (d.className = "benchGrid"), T.append(n, d);
      for (const u of J) {
        const QA = document.createElement("button");
        (QA.type = "button"),
          (QA.ariaPressed = String(u === l)),
          (QA.disabled = I && !!u.locked);
        const lA = document.createElement("strong");
        lA.textContent = u.name;
        const F = document.createElement("small");
        (F.textContent = u.locked
          ? I
            ? u.locked
            : "Locked"
          : u.ready
            ? "Ready"
            : u.key === "split"
              ? "Need wood"
              : u.key === "ladder"
                ? "Need planks"
                : u.key === "bucket"
                  ? "Need scrap"
                  : u.key === "bench"
                    ? E.craftError("bench", D)
                    : "Missing parts"),
          (QA.className = u.ready ? "ready" : ""),
          QA.append(JB(u.icon ?? u.key), lA, F),
          (QA.onclick = () => {
            (C = 1),
              (i.textContent = ""),
              (Q = u),
              h(),
              matchMedia("(max-width:640px)").matches &&
                o.querySelector("section").scrollIntoView({ block: "nearest" });
          }),
          d.append(QA);
      }
    }
    if (
      (L(
        I
          ? "Greenhouse · Step " + (E.stage === "saw" ? 1 : 2) + " of 2"
          : "Supplies",
        G,
      ),
      s.length && L("Construction", s),
      U.length && L("Rig blueprints", U),
      a.length && L("Verksta fittings", a),
      !I)
    ) {
      const y = og
        .filter((J) => E.levelOf(J))
        .map((J) => nV[J][E.levelOf(J) - 1].name);
      for (const J of wo) E.fitted(J) && y.push(zg[J].name);
      if (y.length) {
        const J = document.createElement("details"),
          n = document.createElement("summary");
        (n.textContent = "Installed upgrades · " + y.length),
          J.append(n, y.join(" · ")),
          T.append(J);
      }
    }
    const P = document.createElement("div");
    P.className = "benchHero";
    const H = document.createElement("div");
    (H.innerHTML =
      "<small>" +
      (l.kit
        ? "Construction kit"
        : l.rig
          ? "Rig upgrade"
          : l.fitting
            ? "Verksta fitting"
            : "Output") +
      "</small><strong>" +
      l.name +
      (l.output * C > 1 ? " × " + l.output * C : "") +
      "</strong>"),
      P.append(JB(l.icon ?? (selected ? l.key : "bench")), H);
    const W = l.fitting
      ? zg[l.fitting].change(E)
      : l.rig
        ? FB(E, B, l.rig, l.locked ? 2 : E.levelOf(l.rig) + 1)
        : void 0;
    x.append(P, aM(l.flavor, l.effect, W));
    const m = document.createElement("div");
    if (((m.className = "benchActions"), x.append(m), p && R > 1)) {
      let y = function (n, d) {
        const u = document.createElement("button");
        (u.textContent = n),
          (u.disabled = C === d || d < 1 || d > R),
          (u.ariaLabel =
            n === "−"
              ? "One fewer batch"
              : n === "+"
                ? "One more batch"
                : "Maximum batches"),
          (u.onclick = () => {
            (C = d), h();
          }),
          J.append(u);
      };
      const J = document.createElement("div");
      (J.className = "benchCount"),
        J.append(C === 1 ? "1 batch" : C + " batches"),
        y("−", C - 1),
        y("+", C + 1),
        y("Max", R),
        m.append(J);
    }
    const c = document.createElement("button");
    (c.className = "primary"), (c.disabled = !0);
    const Z = l.output * C;
    c.textContent =
      l.locked ??
      (l.ready
        ? l.kit
          ? "Make " + Z + " kit" + (Z > 1 ? "s" : "")
          : l.rig || l.fitting
            ? "Craft & install"
            : l.key === "charcoal"
              ? "Make 2 charcoal"
              : l.key === "bed"
                ? "Craft grow bed"
                : l.key === "bench"
                  ? "Craft folding bench"
                  : l.key === "bucket"
                    ? "Craft bucket"
                    : l.key === "split"
                      ? "Saw " + Z + " planks"
                      : "Make " + Z + " ladder kit" + (Z > 1 ? "s" : "")
        : "Missing materials");
    const r = bD(E, selected, C, o, x, m, c, M, D, recipes, (match) => {
      if (selected) {
        if (
          DI(l.key) &&
          l.ready &&
          !["bench", "bed", "charcoal"].includes(l.key)
        )
          c.textContent = "Craft";
        return;
      }
      H.querySelector("strong").textContent = match
        ? match.name + " × " + match.output
        : "Free grid";
      P.firstChild.replaceWith(JB(match?.icon ?? match?.key ?? "bench"));
      c.textContent =
        match?.rig || match?.fitting ? "Craft & install" : "Craft";
    });
    c.onclick = () => {
      const l = r.complete();
      if (l) {
        const Z = l.output * C;
        if (DI(l.key) || ["split", "ladder", "bucket"].includes(l.key)) {
          if (!E.craft(l.key, C, r.grid)) {
            i.textContent =
              l.key === "ladder"
                ? "Make room for a 1 × 2 ladder stack."
                : "Make room in your backpack.";
            return;
          }
        } else if (l.kit) {
          if (!gw(E, l.kit, C, r.grid)) {
            i.textContent = "Make room in your backpack or craft fewer kits.";
            return;
          }
        } else if (
          !(l.rig
            ? E.craftUpgrade(l.rig, r.grid)
            : l.fitting && E.fit(l.fitting, r.grid))
        )
          return;
        if (
          (g(
            l.rig || l.fitting ? "rig" : l.key === "split" ? "done" : "perfect",
          ),
          V(),
          E.stage === "fold")
        ) {
          q();
          return;
        }
        (i.textContent =
          l.key === "charcoal"
            ? "2 charcoal packed · Feed to the furnace"
            : l.kit || DI(l.key) || l.key === "bucket"
              ? l.name + " × " + Z + " packed · Equip from your backpack"
              : l.rig || l.fitting
                ? l.name + " installed"
                : Z +
                  " " +
                  (l.key === "split"
                    ? "planks"
                    : "ladder kit" + (Z > 1 ? "s" : "")) +
                  " made"),
          (I || l.rig || l.fitting) && (Q = void 0),
          (C = 1),
          h();
      }
    };
    m.append(c), (T.scrollTop = j);
  }
  h();
}
function ta(E, A, V, q) {
  const g = new $q(() => E.collected.rows),
    M = () => g.restore([...E.collected.items]);
  M();
  const B = document.createElement("div");
  (B.className = "packLayout trade"),
    (B.innerHTML = `<section class="manifest">
    <div class="cargoTools"><strong>Freight chute</strong><button class="clearLoad">Clear</button></div>
    <div class="chute"></div>
    <div class="tradeHint" aria-live="polite"></div>
    <div class="loadButtons"><button>Load one</button><button>Load stack</button><button>Load all</button></div>
    <button class="primary dispatch"></button>
  </section>`),
    A.append(B);
  const Q = B.querySelector(".chute"),
    C = B.querySelector(".tradeHint"),
    I = B.querySelector(".clearLoad"),
    o = B.querySelector(".dispatch"),
    [i, h, w] = B.querySelectorAll(".loadButtons button");
  function D(K) {
    const l = Q.getBoundingClientRect();
    return (
      !!K &&
      K.clientX >= l.left &&
      K.clientX < l.right &&
      K.clientY >= l.top &&
      K.clientY < l.bottom
    );
  }
  function G(K, l) {
    const p = g.items[K],
      R = p && Vg(p.id);
    (i.disabled = h.disabled = !R),
      Q.classList.toggle("over", !!R && D(l)),
      (C.textContent = p
        ? R
          ? $(p.id).name +
            " × " +
            p.count +
            " · " +
            $(p.id).price * p.count +
            " ¤"
          : $(p.id).name + " cannot be sold."
        : "Review the load before selling. Click a row to return it.");
  }
  const U = ag(g, () => {}, V, void 0, {
    preview: G,
    quickMove: (K) => a(K, !1),
    release(K, l, p, R) {
      return D(l) ? (a(K, l.shiftKey, R), !0) : !1;
    },
  });
  B.prepend(U.panel),
    (U.panel.querySelector(".cargoTools strong").textContent = "Backpack");
  function a(K, l, p) {
    const R = g.items[K];
    if (R) {
      if (!Vg(R.id)) {
        V(R.id, "reject"), (C.textContent = $(R.id).name + " cannot be sold.");
        return;
      }
      g.consume(K, p ?? (l ? 1 : R.count)), V(R.id, "land"), S();
    }
  }
  (i.onclick = () => a(U.selected, !0)),
    (h.onclick = () => a(U.selected, !1)),
    (w.onclick = () => {
      for (const K of xq) g.delete(K.id);
      S();
    }),
    (I.onclick = () => {
      M(), S();
    });
  const s = () => xq.filter((K) => E.amount(K.id) > g.get(K.id));
  o.onclick = () => {
    const K = s(),
      l = E.shipPack(g);
    l && q(K.length === 1 ? K[0].id : void 0, l);
  };
  function S() {
    U.refresh();
    const K = E.freightQuote(g);
    if (
      ((o.disabled = I.disabled = !K),
      (o.textContent = "Sell cargo · " + K + " ¤"),
      (w.disabled = !g.items.some((p) => Vg(p.id))),
      Q.replaceChildren(),
      !K)
    ) {
      Q.textContent = "Drop cargo here";
      return;
    }
    let l = 0;
    for (const p of s()) {
      const R = E.amount(p.id) - g.get(p.id);
      l += R * p.price;
      const j = document.createElement("button");
      sg(j, p.id, void 0, "Return to backpack · Shift for 1"),
        (j.ariaLabel = "Return " + p.name + " × " + R),
        j.append(aq(p.id, !1), p.name + " × " + R);
      const T = document.createElement("b");
      (T.textContent = R * p.price + " ¤  ×"),
        j.append(T),
        (j.onclick = (x) => {
          const L = x.shiftKey ? 1 : R,
            P = g.add(p.id, L);
          V(p.id, "land"),
            S(),
            P < L &&
              (C.textContent = "No space. Clear to restore the original pack.");
        }),
        Q.append(j);
    }
    K > l && Q.append("Order bonus  +" + (K - l) + " ¤");
  }
  S();
}
const HV = "#181828",
  pa = "#ffcf70",
  lE = "#ffecc2",
  iB = "#a64930",
  RI = "#7ce3fa";
function Ta(E) {
  const { box: A, line: V } = X(E);
  A(0, 0, 66, 55, "#693e36"),
    A(0, 0, 66, 52, lE),
    A(3, 3, 60, 43, "#75c6db"),
    A(4, 11, 23, 3, "#ffe7bb"),
    A(9, 8, 10, 4, "#ffe7bb"),
    A(48, 6, 9, 10, "#fff59d"),
    A(47, 7, 11, 8, "#fff59d");
  for (let g = 0; g < 14; g++) {
    const M = 12 + Math.floor(Math.sin(g * 0.6) * 4);
    A(3 + g * 4, 34 - M, 8, M, "#4f927a");
  }
  A(3, 31, 60, 15, "#d8bd56");
  function q(g, M, B, Q, C, I = !1) {
    A(g - 6, M + 9, 13, 37 - M, C),
      A(g - 7, M + 11, 15, 35 - M, C),
      A(g - 5, M - 1, 11, 10, Q),
      A(g - 4, M, 9, 10, B),
      A(g - 5, M - 2, 10, 4, Q),
      A(g + 2, M, 3, 3, Q),
      A(g - 2, M + 4, 1, 2, HV),
      A(g + 2, M + 4, I ? 2 : 1, I ? 1 : 2, HV),
      A(g - 1, M + 7, 3, 1, iB),
      A(g - 3, M + 10, 7, 2, lE),
      V(g - 4, M + 12, g - 4, 44, HV + "4d");
  }
  q(14, 17, "#e3a874", "#453142", "#446dab"),
    q(31, 13, "#eda068", "#9c674b", "#ae5a35", !0),
    q(50, 19, "#cd8554", "#2b1f2c", "#407d73"),
    q(26, 26, "#ffb878", "#482735", "#b72d31"),
    A(21, 36, 12, 3, "#e14131"),
    A(29, 38, 3, 5, "#e14131"),
    A(22, 48, 21, 1, "#b48460");
}
function ja(E, A) {
  const { box: V, line: q, glow: g } = X(E);
  (E.canvas.width = 200), (E.canvas.height = 94), V(0, 0, 200, 94, "#423047");
  for (let M = 0; M < 8; M++)
    V(0, 8 * M, 200, 1, "#291e35"), V(0, 8 * M + 1, 200, 1, "#624051");
  V(4, 0, 70, 53, HV),
    V(8, 0, 62, 49, "#6ebccc"),
    V(8, 26, 62, 23, "#fdb462"),
    V(29, 18, 14, 15, "#fff3b1"),
    V(28, 20, 16, 10, "#fff3b1");
  for (let M = 8; M < 70; M++) {
    const B = Math.round(Math.sin(M * 0.11) * 6 + 11);
    V(M, 49 - B, 1, B, "#517082"),
      V(M, 45 + Math.round(Math.cos(M * 0.17) * 3), 1, 7, HV);
  }
  for (let M = 0; M < 4; M++) V(6, M * 6, 66, 3, "#252033");
  V(37, 0, 3, 51, HV), V(1, 51, 76, 3, "#99624b"), V(0, 63, 200, 31, "#633440");
  for (let M = 0; M < 4; M++)
    V(0, 64 + M * 8, 200, 6, "#ac654c"),
      V(8 + M * 46, 64 + M * 8, 39, 1, "#d28b5b");
  V(140, 12, 51, 42, HV), V(142, 14, 47, 38, "#a96548");
  for (let M = 0; M < 3; M++) {
    V(145 + M * 14, 19 + M * 4, 12, 15, lE),
      V(150 + M * 14, 20 + M * 4, 2, 2, iB);
    for (let B = 0; B < 3; B++)
      V(147 + M * 14, 24 + M * 4 + 3 * B, 8, 1, "#ba8568");
  }
  if (
    (V(72, 73, 71, 7, "#dfa065"),
    A.placed && !A.recycled
      ? (V(79, 20, 61, 56, HV),
        E.save(),
        E.translate(70, 23),
        E.rotate(-0.05),
        Ta(E),
        E.restore())
      : A.placed ||
        (V(69, 58, 61, 21, HV),
        V(68, 55, 60, 21, lE),
        q(68, 55, 98, 68, "#b78968"),
        q(98, 68, 127, 55, "#b78968"),
        V(94, 64, 7, 6, iB)),
    V(5, 72, 37, 5, HV),
    q(23, 73, 12, 45, HV, 4),
    q(13, 45, 42, 31, HV, 4),
    V(35, 29, 15, 8, HV),
    V(31, 35, 23, 7, "#cf4931"),
    V(27, 41, 31, 4, iB),
    V(32, 45, 20, 2, pa),
    g(47, 48, 45, "#ffbf5d91"),
    V(152, 64, 29, 17, HV),
    V(175, 66, 11, 12, lE),
    V(177, 68, 6, 7, HV),
    V(153, 61, 24, 19, lE),
    V(155, 62, 20, 4, "#633235"),
    V(154, 69, 23, 3, "#338884"),
    V(165, 51, 1, 5, lE),
    V(164, 48, 1, 3, lE),
    A.link)
  ) {
    V(0, 0, 200, 94, A.link === 2 ? "#07376766" : "#27456822");
    for (const M of [65, 140])
      for (const B of [15, 80])
        q(M, B, M + (M < 100 ? 6 : -6), B, RI),
          q(M, B, M, B + (B < 45 ? 5 : -5), RI);
    if (A.link === 2)
      for (let M = 0; M < 94; M += 3) V(0, M, 200, 1, "#09174444");
  }
}
function Za(E, A, V, q, g, M) {
  const { box: B, line: Q, glow: C } = X(E),
    I = g === 2,
    o = t * Y - V - 21;
  B(0, 0, q, E.canvas.height, I ? "#19173680" : "#62345234"),
    E.save(),
    E.translate(-Math.floor(A * 0.32), o);
  for (let i = 0; i < 16; i++) {
    const h = i * 67;
    if (!I && i % 3 !== 1) continue;
    const w = 21 + ((i * 19) % 47),
      D = I ? "#242444" : "#544d61";
    B(h, -w, 29, w, D),
      B(h + 3, -w - 4, 9, 5, D),
      B(h + 22, -w - 20, 2, 24, D),
      Q(h + 3, -w - 4, h + 23, -w - 14, D);
    for (let G = 0; G < 4; G++)
      for (let U = 0; U < Math.floor(w / 7); U++)
        B(
          h + 3 + G * 6,
          -w + 4 + U * 7,
          4,
          2,
          (U * 7 + i + G) % 3 ? "#515473" : "#ffc18d",
        );
    for (let G = 0; G < 2; G++) {
      const U = h + 34 + 9 * G;
      B(U, -w + 5, 6, w - 5, D), B(U, -w + 9, 6, 3, "#9b524d");
      for (let a = 0; a < 7; a++) {
        const s = (a * 5 + M * 6) % 35;
        B(
          U + Math.floor(s * 0.8),
          -w + 2 - s,
          6 + Math.floor(s * 0.36),
          5 + Math.floor(s * 0.3),
          "#2833544d",
        );
      }
    }
    (M + i) % 2 < 1 &&
      (B(h + 22, -w - 21, 2, 2, "#ff5538"), C(h + 23, -w - 20, 8, "#ff543e96"));
  }
  E.restore();
}
function XD(E) {
  return (
    CSS.supports("selector(select:open)") &&
    !!E.querySelector(".refill select:open")
  );
}
const xa = [...xq, ...QC].sort((E, A) => E.name.localeCompare(A.name, "en")),
  FI = new Map();
function ra(E) {
  const A = FI.get(E);
  if (A) return A.cloneNode(!0);
  const V = document.createElement("select");
  V.add(new Option("Off", ""));
  const q = new Map(),
    g = (M) =>
      E === "Fuel"
        ? qQ(M)
        : E === "Material"
          ? !!qM(M)
          : E === "Crusher" && (M === zV || M === AV);
  for (const M of xa) {
    const B = g(M.id) ? E : mM(M.id) ? "Construction kits" : "Cargo";
    if (!q.has(B)) {
      const Q = document.createElement("optgroup");
      (Q.label = B), q.set(B, Q);
    }
    q.get(B).append(new Option(M.name, String(M.id)));
  }
  for (const M of [E, "Cargo", "Construction kits"]) {
    const B = q.get(M);
    B && V.append(B);
  }
  return FI.set(E, V), V.cloneNode(!0);
}
function vD(E, A, V) {
  const q = E.works,
    g = document.createElement("label");
  g.className = "refill";
  const M = ra(q.destination(A.at));
  M.setAttribute("aria-label", q.label(A) + " auto-fill"),
    (M.value = String(A.refill ?? ""));
  const B = document.createElement("small");
  g.append("Auto-fill", M, B),
    (g.title =
      "Request this material from connected shelves whenever the Feeder has room. Off stops new orders.");
  function Q() {
    const C = E.construction.warehouse.refillStatus(q, A);
    B.textContent !== C && (B.textContent = C),
      g.classList.toggle("enabled", A.refill !== void 0);
  }
  return (
    (M.onchange = () => {
      q.setRefill(A.at, M.value ? Number(M.value) : void 0) && (Q(), V());
    }),
    (M.onkeydown = (C) => {
      C.key !== "Escape" && C.stopPropagation();
    }),
    Q(),
    { node: g, update: Q }
  );
}
function ya(E, A) {
  const V = E.works,
    q = [];
  function g(o, i, h) {
    const w = document.createElement(o);
    return (w.className = h), i.append(w), w;
  }
  function M(o, i) {
    o.textContent !== i && (o.textContent = i);
  }
  const B = g("section", A, "partsGroup");
  (g("div", B, "partsHeading").textContent = "Crusher · No fuel"),
    (g("div", B, "smallprint").textContent =
      "Run a belt to an output, a second crusher, or the furnace’s material inlet.");
  for (const { input: o, product: i } of uI) {
    const h = g("div", B, "partRow"),
      w = g("canvas", h, "");
    (w.width = w.height = 16), DE(w.getContext("2d"), i), sg(w, i);
    const D = g("div", h, "partBody");
    g("strong", D, "").textContent = "1 " + $(o).name + " → 1 " + $(i).name;
    const G = g("div", D, "partCount");
    q.push(() => M(G, V.ready(i) + " stored · " + E.amount(i) + " packed"));
  }
  const Q = g("section", A, "partsGroup");
  (g("div", Q, "partsHeading").textContent = "Building blocks"),
    (g("div", Q, "smallprint").textContent =
      "Feed material and 1 fuel separately. Use the finished blocks for fittings at the crafting bench.");
  for (const o of WM) {
    const i = g("div", Q, "partRow"),
      h = g("canvas", i, "");
    (h.width = h.height = 16), DE(h.getContext("2d"), o.id), sg(h, o.id);
    const w = g("div", i, "partBody");
    (g("strong", w, "").textContent = o.name),
      (g("div", w, "partCost").textContent =
        o.inputs.map((G) => "1 " + $(G).name.toLowerCase()).join(" or ") +
        " → 1 " +
        o.name.toLowerCase());
    const D = g("div", w, "partCount");
    q.push(() =>
      M(
        D,
        V.inProgress(o.id) +
          " in line · " +
          V.ready(o.id) +
          " stored · " +
          E.amount(o.id) +
          " packed",
      ),
    );
  }
  for (const o of RM) {
    const i = Ng[o],
      h = g("section", A, "partsGroup"),
      w = g("div", h, "partsHeading");
    w.append(i.name);
    const D = g("span", w, "");
    q.push(() =>
      M(
        D,
        E.protection[o]
          ? "Installed"
          : E.hasParts(o)
            ? E.blueprints.has(o)
              ? "Ready to install"
              : "Plan at Nia’s"
            : i.effect,
      ),
    );
    for (const [G, U] of i.parts) {
      const { name: a, ore: s } = LE.find((H) => H.id === G),
        S = g("div", h, "partRow"),
        K = g("canvas", S, "");
      (K.width = K.height = 16), DE(K.getContext("2d"), G);
      const l = g("div", S, "partBody");
      g("strong", l, "").textContent = a;
      const p = g("div", l, "partCost"),
        R = g("span", p, "quantity"),
        j = document.createTextNode("");
      R.append(j, cB(s, $(s).name, eo(s)));
      const T = G === Sq ? g("span", p, "quantity") : null,
        x = document.createTextNode("");
      T &&
        T.append(
          "+ ",
          x,
          cB(oA, "Biomass", "Binder for the seal, in addition to fuel."),
        );
      const L = g("div", l, "partCount");
      let P = "";
      q.push(() => {
        const H = E.amount(s) + V.stored(s),
          W = E.amount(oA) + V.stored(oA),
          m = V.ready(G),
          c = V.inProgress(G),
          Z = E.amount(G),
          r = [H, W, m, c, Z].join();
        r !== P &&
          ((P = r),
          j.data !== H + "/1" && (j.data = H + "/1"),
          T && x.data !== W + "/1" && (x.data = W + "/1"),
          R.classList.toggle("short", !H),
          T?.classList.toggle("short", !W),
          M(
            L,
            Z +
              "/" +
              U +
              " packed" +
              (m ? " · " + m + " stored" : "") +
              (c ? " · " + c + " in line" : ""),
          ),
          L.classList.toggle("enough", Z >= U));
      });
    }
  }
  const C = g("div", A, "smallprint");
  C.textContent =
    "Each part uses 1 fuel. Rubber seals need 1 extra biomass in the same supply as the fuel.";
  function I() {
    for (const o of q) o();
  }
  return { update: I };
}
const wB = {
    crusher: "Crusher",
    furnace: "Furnace",
    conveyor: "Belt",
    press: "Press",
    input: "Feeder",
    output: "Output",
    remove: "Lift",
  },
  _Q = {
    crusher: "Stone → Gravel → Sand. 1 step per crusher. No fuel required.",
    furnace:
      "Heats ore, sand, clay, or gravel with wood, biomass, coal or charcoal. Keep the 2 supplies separate.",
    conveyor:
      "Belts join at touching edges. Branch to share a supply. Mixed lines jam.",
    press:
      "Shapes hot material into ingots, parts, and blocks. A full output stops the press.",
    input: "Feeds its first available stack. Holds 4 cells of cargo.",
    output: "Stores finished cargo in 4 cells.",
    remove: "Lift an empty machine or a belt to reuse it.",
  },
  La = {
    rock: "Stone or Gravel in",
    crushed: "Crushed out",
    feed: "Outlet",
    ore: "Material",
    fuel: "Fuel",
    hot: "Hot material out",
    mould: "Hot material in",
    goods: "Goods out",
    store: "Inlet",
  };
function JI(E, A, V) {
  if (!GV(E)) return _Q[E];
  const { width: q, height: g, ports: M } = Ug(E, A);
  return [
    V ?? wB[E] + " " + q + " × " + g,
    ...M.map((B) => La[B.role] + " " + B.side),
  ].join("  ·  ");
}
function ea(E, A, V, q, g) {
  const M = E.works;
  let B = "input",
    Q = 0,
    C = -1,
    I = -1,
    o = "",
    i = 0;
  A.innerHTML = `
 <section id="bench">
  <div id="machineTip" role="tooltip" hidden></div>
  <div id="floorHead">
    <b id="dimensions"></b>
    <div id="floorActions">
      <span id="turnHint" hidden><kbd>R</kbd> Rotate <b id="installedAngle"></b></span>
      <button id="rotateMachine" aria-keyshortcuts="R" title="Rotate placement preview clockwise"><span aria-hidden="true">↻</span> Rotate <kbd>R</kbd> <b id="angle"></b></button>
      <button id="guide">Layout guide</button>
    </div>
    <span id="stock"></span>
  </div>
  <canvas id="grid" tabindex="0" aria-label="Factory floor. Arrow keys move the cursor, 1 changes tools, R turns the machine under the cursor or the placement preview, and clicking builds."></canvas>
  <div id="plans" aria-label="Construction tools"></div>
  <div id="instruction" role="status"></div>
 </section>
 <section id="operations">
  <div class="readout"><strong id="stage"></strong><div id="counts"></div></div>
  <div id="airStatus"></div>
  <div id="bins"></div>
  <div id="materials"><div id="packLabel"><strong>Backpack</strong><span id="stackName"></span></div><div id="packGrid"></div>
  <div id="dropHint" role="status"></div></div>
  <details id="recipes"><summary>Recipes</summary><div id="batchCost"></div><div id="goldCost"></div><section id="partsList"></section></details>
  <details class="upgrades"><summary>Floor &amp; upgrades</summary>
    <button id="extend"></button>
    <button id="extractor"></button>
    <button id="coffee">Coffee with Finn</button>
    <div id="terms" class="smallprint"></div>
  </details>
 </section>`;
  const h = (N) => document.getElementById(N),
    w = h("grid"),
    D = w.getContext("2d"),
    G = h("meter"),
    U = (N, b) => {
      N.matches("#plans small,#batchCost,#goldCost,#extractor")
        ? tB(N, b, E, N.id === "batchCost" || N.id === "goldCost")
        : N.textContent !== b && (N.textContent = b);
    },
    a = (N, b) => U(h(N), b),
    s = (N) => h(N),
    S = (N) => {
      (o = N), (i = performance.now() + 2400);
    };
  function K() {
    const N = M.anchor(C),
      b = M.rotate(C);
    if (b) {
      S(b);
      return;
    }
    M.anchor(C) !== N && ((C = N), (m.hidden = !0)),
      !m.hidden && c && Z(c),
      (i = 0),
      P(),
      V("build");
  }
  function l() {
    GV(B) &&
      ((Q = (Q + 1) % 4), a("angle", Q * 90 + "°"), (i = 0), (m.hidden = !0));
  }
  s("rotateMachine").onclick = l;
  function p(N) {
    N !== B && (Q = 0),
      (B = N),
      (s("rotateMachine").disabled = !GV(B)),
      a("angle", GV(B) ? Q * 90 + "°" : ""),
      (i = 0);
    for (const b of aE)
      s("use-" + b).setAttribute("aria-pressed", String(b === B));
  }
  for (const N of aE) {
    const b = document.createElement("button");
    (b.title = _Q[N]),
      (b.id = "use-" + N),
      (b.innerHTML =
        '<canvas width="32" height="32"></canvas><b>' +
        wB[N] +
        "</b><small></small>"),
      IB(b.querySelector("canvas").getContext("2d"), N),
      (b.onclick = () => p(N)),
      h("plans").append(b);
  }
  let R = !M.tiles.some((N) => N && GV(N));
  function j() {
    s("guide").setAttribute("aria-pressed", String(R)),
      (s("guide").textContent = R ? "Hide guide" : "Layout guide");
  }
  j(),
    (s("guide").onclick = () => {
      (R = !R), j();
    }),
    p(B);
  function T(N) {
    p(aE[(aE.indexOf(B) + N + aE.length) % aE.length]);
  }
  function x() {
    (w.width = M.width * eA + 2 * xg),
      (w.height = M.height * eA + 2 * xg),
      a(
        "dimensions",
        M.width +
          " × " +
          M.height +
          "  /  " +
          (M.level === 0 ? "Floor" : "Extension " + M.level),
      );
  }
  x();
  function L(N, b = B) {
    if (R && GV(b) && !GV(M.tiles[N])) {
      const IA = yg.find(([qA, xA]) => xA === b && dV(xA, qA).includes(N));
      if (IA && dV(b, IA[0], Q).includes(N) && !M.editError(b, IA[0], Q))
        return IA[0];
    }
    return N;
  }
  function P() {
    R &&
      yg.every(
        ([N, b]) => M.tiles[N] === b && M.anchor(N) === N && !M.turnsAt(N),
      ) &&
      ((R = !1), j());
  }
  function H(N, b = B) {
    if (((N = L(N, b)), !M.contains(N))) return;
    const IA = M.tiles[N],
      qA = E.placePart(b, N, b === B ? Q : 0);
    if (qA) {
      S(qA);
      return;
    }
    b === "furnace" && q("standBack"),
      b === "press" && q("clunk"),
      b === "remove" &&
        (IA === "press" || IA === "furnace" || IA === "crusher") &&
        q("spare"),
      P(),
      (i = 0),
      V(b === "remove" ? "lift" : "build");
  }
  function W(N) {
    const b = w.getBoundingClientRect(),
      IA = Math.floor((((N.clientX - b.left) * w.width) / b.width - xg) / eA),
      qA = Math.floor((((N.clientY - b.top) * w.height) / b.height - xg) / eA);
    return IA >= 0 && IA < M.width && qA >= 0 && qA < M.height
      ? Mg(IA, qA)
      : -1;
  }
  const m = h("machineTip");
  let c;
  function Z(N) {
    c = N;
    const b = M.tiles[C],
      IA = R && yg.find(([xA, dA]) => dV(dA, xA).includes(C)),
      qA = GV(b)
        ? M.connection(C)
        : b === "conveyor"
          ? "Belt · Carries 1 material at a time. Adjacent belts join."
          : IA
            ? "Guide · " + wB[IA[1]] + " · " + _Q[IA[1]]
            : "";
    (d = M.bin(C)?.at ?? -1),
      (m.hidden = !qA || I >= 0 || (GV(B) && !b && (!IA || IA[1] === B))),
      !m.hidden &&
        (m.textContent !== qA && tM(m, qA),
        (m.style.left =
          Math.max(
            6,
            Math.min(innerWidth - m.offsetWidth - 6, N.clientX + 16),
          ) + "px"),
        (m.style.top =
          (N.clientY + m.offsetHeight + 22 < innerHeight
            ? N.clientY + 16
            : N.clientY - m.offsetHeight - 12) + "px"));
  }
  A.onscroll = () => {
    m.hidden = !0;
  };
  const r = h("bins");
  let y = "",
    J = 0,
    n = -1,
    d = -1,
    u = !1;
  const QA = (N) => {
    (y = N), (J = performance.now() + 2400);
  };
  function lA(N) {
    const b = document
        .elementFromPoint(N.clientX, N.clientY)
        ?.closest("[data-bin]"),
      IA = M.bin(b ? Number(b.dataset.bin) : W(N));
    if (IA?.kind !== "input") return;
    const qA = document
      .elementFromPoint(N.clientX, N.clientY)
      ?.closest("[data-slot]");
    return { at: IA.at, slot: qA ? Number(qA.dataset.slot) : void 0 };
  }
  function F(N, b, IA, qA, xA, dA) {
    const rV = E.collected.items[N];
    if (!rV) return;
    const tV = E.loadFeeder(N, b, IA, qA, xA, dA);
    g(rV.id, tV ? "land" : "reject"),
      QA(
        tV
          ? "+" + tV + " " + $(rV.id).name + " · " + M.label(M.bin(b))
          : M.receiving(b)
            ? "Wait for the pneumatic delivery."
            : hB(rV.id, xA ?? rV.turned)
              ? "Needs " + kB(rV.id) + " adjacent cells."
              : "Rotate with R to fit the feeder.",
      ),
      tV && V("cargo");
  }
  const e = ag(E.collected, () => V("cargo"), g, void 0, {
    preview(N, b, IA) {
      b && nA(b);
      const qA = b && lA(b),
        xA = E.collected.items[N];
      (n = qA?.at ?? -1),
        (u = !!(xA && qA && M.room(qA.at, xA.id, qA.slot, IA ?? xA.turned)));
      for (const dA of r.querySelectorAll("[data-bin]")) {
        const rV = Number(dA.dataset.bin);
        dA.classList.toggle(
          "ready",
          !!xA && !!M.room(rV, xA.id, void 0, IA ?? xA.turned),
        ),
          dA.classList.toggle("over", n === rV),
          dA.classList.toggle("invalid", n === rV && !u);
      }
    },
    release(N, b, IA, qA) {
      const xA = lA(b);
      return xA ? (F(N, xA.at, b.shiftKey, xA.slot, IA, qA), !0) : !1;
    },
  });
  h("packGrid").append(e.panel);
  const O = e.panel.querySelector(".cargoBoard");
  let v = "",
    sA = "",
    FA;
  function nA(N) {
    const b = A.getBoundingClientRect();
    N.clientY < b.top + 28 && (A.scrollTop -= 14),
      N.clientY > b.bottom - 28 && (A.scrollTop += 14);
  }
  function uA(N) {
    const b = O.getBoundingClientRect();
    if (
      N.clientX >= b.left &&
      N.clientX < b.right &&
      N.clientY >= b.top &&
      N.clientY < b.bottom
    )
      return {
        x: Math.floor(((N.clientX - b.left) * E.collected.cols) / b.width),
        y: Math.floor(((N.clientY - b.top) * E.collected.rows) / b.height),
      };
  }
  const $A = document.createElement("div");
  $A.className = "cargoGhost";
  function jA(N, b) {
    const IA = uA(N);
    if (($A.remove(), O.classList.toggle("landing", !!IA), !IA)) return;
    const qA = E.collected.receiveTarget(b, IA, FA?.turned);
    if ((O.classList.toggle("reject", !qA), !qA)) return;
    const { w: xA, h: dA } = hV(qA);
    ($A.style.gridColumn = qA.x + 1 + " / span " + xA),
      ($A.style.gridRow = qA.y + 1 + " / span " + dA),
      O.append($A);
  }
  function qV() {
    $A.remove(),
      FA?.ghost.remove(),
      (FA = void 0),
      O.classList.remove("landing", "reject");
  }
  function pA(N, b, IA, qA, xA) {
    const dA =
      M.bin(N)?.slots[b]?.id === IA ? E.takeStack(N, b, qA, xA, FA?.turned) : 0;
    g(IA, dA ? "land" : "reject"),
      QA(
        dA
          ? "+" + dA + " " + $(IA).name + " · Backpack"
          : E.collected.canAdd(IA)
            ? "Stack already on the belt."
            : "No room in backpack.",
      ),
      dA && (RQ(IA) && q("yes"), e.refresh(), V("cargo"));
  }
  const aV = E.construction.warehouse.walls(KV).length,
    Dq = [];
  function wV() {
    const N = E.construction.warehouse,
      b = N.waiting(KV);
    a(
      "airStatus",
      N.linked
        ? b
          ? "To shelves · " + $(b.item.id).name + " × " + b.item.count
          : N.outputStatus ||
            (aV
              ? "Tubes linked · Auto-fill pulls from shelves. Auto-send returns finished cargo."
              : "Connect a terminal beside a shelf to receive Outputs.")
        : "Pneumatics · Run glass tubes east from the socket on Verksta’s right wall.",
    );
    const IA =
      JSON.stringify(M.bins) +
      M.feeders.map((qA) => M.destination(qA.at) + M.receiving(qA.at)).join();
    if (sA === IA || FA || XD(r)) {
      for (const qA of Dq) qA.update();
      return;
    }
    (Dq.length = 0),
      (sA = IA),
      r.replaceChildren(),
      M.bins.length ||
        (r.textContent = "Build 2 feeders and an output for a complete line.");
    for (const qA of [...M.feeders, ...M.outputs]) {
      const { at: xA, kind: dA } = qA,
        rV = NM(qA.slots),
        tV = document.createElement("div");
      if (
        ((tV.dataset.bin = String(xA)),
        (tV.className = "rack " + dA),
        (tV.innerHTML =
          "<span>" +
          M.label(qA) +
          "<small>" +
          (dA === "input" ? M.destination(xA) + " · " : "") +
          rV.filter((MV) => MV >= 0).length +
          "/" +
          sq +
          (dA === "input" ? "" : " cells") +
          "</small></span>"),
        dA === "output")
      ) {
        const MV = document.createElement("button");
        (MV.type = "button"),
          (MV.className = "routeOutput"),
          (MV.textContent = qA.manual ? "Local" : "Auto-send"),
          MV.setAttribute("aria-pressed", String(!qA.manual)),
          (MV.title = qA.manual
            ? "Send finished stacks to connected shelves"
            : "Keep finished stacks in " + M.label(qA)),
          (MV.onclick = () => {
            (qA.manual = !qA.manual), V("cargo"), wV();
          }),
          tV.querySelector("span").append(MV);
      }
      (tV.onpointerenter = () => {
        d = xA;
      }),
        (tV.onpointerleave = () => {
          d = -1;
        });
      for (const [MV, XA] of qA.slots.entries()) {
        if (!XA && rV[MV] !== -1) continue;
        const JA = document.createElement("button");
        (JA.type = "button"), (JA.dataset.slot = String(MV));
        const Xg = M.label(qA) + " · Slot " + (MV + 1);
        if (((JA.ariaLabel = Xg + " · Empty"), XA)) {
          const pV = $(XA.id);
          if (
            ((JA.dataset.item = pV.name),
            (JA.ariaLabel =
              Xg + " · " + pV.name + " × " + XA.count + " of " + pV.stack),
            sg(JA, XA.id),
            (JA.style.gridColumn = "span " + kB(XA.id)),
            pV.h > 1 && pV.w > 1 && JA.classList.add("crate"),
            JA.append(aq(XA.id, qg(XA.id))),
            pV.stack > 1)
          ) {
            const BV = document.createElement("b");
            (BV.textContent =
              XA.count === pV.stack
                ? XA.count + "/" + pV.stack
                : "×" + XA.count),
              JA.append(BV);
          }
          JA.classList.toggle("full", pV.stack === XA.count),
            (JA.onpointerdown = (BV) => {
              if (!BV.isPrimary || BV.button !== 0 || FA) return;
              JA.setPointerCapture(BV.pointerId);
              const vA = JA.cloneNode(!0);
              (vA.className = "rackGhost"),
                (vA.hidden = !0),
                vA.removeAttribute("data-slot"),
                A.append(vA),
                (vA.style.width = Math.max(pV.w, pV.h) * 44 + "px"),
                (vA.style.height = Math.min(pV.w, pV.h) * 44 + "px"),
                vA.querySelector("canvas").replaceWith(aq(XA.id, qg(XA.id))),
                (FA = {
                  at: xA,
                  slot: MV,
                  id: XA.id,
                  turned: qg(XA.id) || void 0,
                  ghost: vA,
                  event: BV,
                  x: BV.clientX,
                  y: BV.clientY,
                  pointer: BV.pointerId,
                });
            }),
            (JA.onpointermove = (BV) => {
              const vA = FA;
              if (!(!vA || vA.pointer !== BV.pointerId)) {
                if (vA.ghost.hidden) {
                  if (Math.hypot(BV.clientX - vA.x, BV.clientY - vA.y) < 5)
                    return;
                  (vA.ghost.hidden = !1), g(vA.id, "grab");
                }
                nA(BV),
                  (vA.event = BV),
                  (vA.ghost.style.left =
                    BV.clientX - vA.ghost.offsetWidth / 2 + "px"),
                  (vA.ghost.style.top = BV.clientY - 28 + "px"),
                  jA(BV, vA.id);
              }
            }),
            (JA.onpointerup = (BV) => {
              const vA = FA;
              if (!vA || vA.pointer !== BV.pointerId) return;
              const uC = uA(BV);
              uC
                ? pA(xA, MV, vA.id, BV.shiftKey, uC)
                : vA.ghost.hidden
                  ? e.selected < 0 &&
                    QA("Drag " + pV.name.toLowerCase() + " into your backpack.")
                  : g(XA.id, "reject"),
                qV();
            }),
            (JA.onlostpointercapture = JA.onpointercancel = qV);
        }
        (JA.onclick = (pV) => {
          dA === "input" && e.selected >= 0
            ? (F(e.selected, xA, !0, MV), e.refresh())
            : !pV.detail && XA && pA(xA, MV, XA.id, pV.shiftKey);
        }),
          tV.append(JA);
      }
      if (dA === "input") {
        const MV = vD(E, qA, () => V("cargo"));
        Dq.push(MV), tV.append(MV.node);
      }
      r.append(tV);
    }
  }
  (w.oncontextmenu = (N) => N.preventDefault()),
    (w.onpointerdown = (N) => {
      if (!(!N.isPrimary || (N.button !== 0 && N.button !== 2))) {
        if (
          (w.focus({ preventScroll: !0 }),
          (C = W(N)),
          (m.hidden = !0),
          N.button === 0 && B !== "remove" && M.bin(C))
        ) {
          const b = M.bin(C);
          e.selected >= 0 && b.kind === "input"
            ? (F(e.selected, b.at, N.shiftKey), e.refresh())
            : (S(M.connection(C)),
              r
                .querySelector('[data-bin="' + b.at + '"]')
                ?.scrollIntoView({ block: "nearest" }));
          return;
        }
        if (
          N.pointerType === "touch" &&
          N.button === 0 &&
          B !== "remove" &&
          M.connection(C)
        ) {
          S(M.connection(C));
          return;
        }
        w.setPointerCapture(N.pointerId),
          H(C, N.button === 2 ? "remove" : B),
          (I = N.button === 0 && B === "conveyor" ? C : -1);
      }
    }),
    (w.onpointermove = (N) => {
      if (N.isPrimary && ((C = W(N)), Z(N), !(I < 0 || C < 0 || I === C)))
        for (; I !== C; ) {
          const b = (C % kA) - (I % kA),
            IA = Math.floor(C / kA) - Math.floor(I / kA);
          (I +=
            Math.abs(b) >= Math.abs(IA) ? Math.sign(b) : Math.sign(IA) * kA),
            M.tiles[I] !== B && H(I);
        }
    }),
    (w.onlostpointercapture =
      w.onpointerup =
      w.onpointercancel =
        () => {
          I = -1;
        }),
    (w.onpointerleave = () => {
      (C = d = -1), (m.hidden = !0);
    }),
    (h("bench").onwheel = (N) => {
      !N.deltaY || N.ctrlKey || (N.preventDefault(), T(Math.sign(N.deltaY)));
    });
  function mg(N) {
    if (N.code === "KeyR" && !N.ctrlKey && !N.metaKey && !N.altKey) {
      if ((N.preventDefault(), N.repeat || I >= 0 || n >= 0)) return;
      if (FA) {
        const qA = FA;
        qA.turned = !qA.turned;
        const { w: xA, h: dA } = hV({ id: qA.id, turned: qA.turned });
        (qA.ghost.style.width = xA * 44 + "px"),
          (qA.ghost.style.height = dA * 44 + "px"),
          (qA.ghost.style.left = qA.event.clientX - xA * 22 + "px"),
          qA.ghost.querySelector("canvas").replaceWith(aq(qA.id, qA.turned)),
          jA(qA.event, qA.id);
        return;
      }
      GV(M.tiles[C]) ? K() : l();
      return;
    }
    if (
      ![
        "Digit1",
        "KeyB",
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
      ].includes(N.code)
    )
      return;
    if ((N.preventDefault(), N.code === "Digit1")) {
      N.repeat || T(1);
      return;
    }
    if (
      (C < 0 && (C = Mg(Math.floor(M.width / 2), Math.floor(M.height / 2))),
      N.code === "KeyB")
    ) {
      N.repeat || H(C);
      return;
    }
    (m.hidden = !0), (d = -1);
    const b = (C % kA) + +(N.code === "ArrowRight") - +(N.code === "ArrowLeft"),
      IA =
        Math.floor(C / kA) +
        +(N.code === "ArrowDown") -
        +(N.code === "ArrowUp");
    b >= 0 && b < M.width && IA >= 0 && IA < M.height && (C = Mg(b, IA));
  }
  function Rg(N, b) {
    s(N).onclick = () => {
      const IA = M.running,
        qA = b();
      qA && (!IA && M.running && M.produced > 0 && q("restored"), S(qA), V());
    };
  }
  Rg("extend", () =>
    E.expandWorkshop()
      ? (x(),
        M.level === 1
          ? "Extra floor installed. Outside dimensions unchanged."
          : "Last extension installed. One spare skrüv, as usual.")
      : "",
  ),
    Rg("extractor", () =>
      E.install("extractor") ? "Extractor installed." : "",
    ),
    Rg("coffee", () =>
      E.shareCoffee() ? (q("coffee"), "Finn takes his with four sugars.") : "",
    );
  function GE(N, b, IA) {
    const qA = s(N);
    U(qA, b), qA.disabled === IA && (qA.disabled = !IA);
  }
  const Yi = ya(E, h("partsList"));
  let zC = !!M.pressing;
  function Gi() {
    const N = M.tiles[C];
    if (N && GV(N)) {
      const b = M.turnsAt(C);
      if (w.matches(":focus-visible") && m.hidden) return M.connection(C);
      const IA = M.bin(C);
      return (
        JI(N, b, IA ? M.label(IA) : wB[N]) + " · " + b * 90 + "° · R to rotate"
      );
    }
    return R && !M.tiles.some(Boolean) && B === "input" && C < 0
      ? "Place 2 feeders on the outlines. The complete line costs 6 scrap."
      : JI(B, Q);
  }
  function HC() {
    !zC &&
      M.pressing &&
      !M.produced &&
      !M.partsMade &&
      !M.blocksMade &&
      q("bong"),
      (zC = !!M.pressing),
      wV(),
      h("recipes").open && Yi.update();
    for (const JA of r.querySelectorAll("[data-bin]")) {
      const Xg = Number(JA.dataset.bin);
      JA.classList.toggle("marked", Xg === d),
        JA.classList.toggle("jammed", !!M.jam(Xg));
    }
    const N = GV(M.tiles[C]),
      b = h("turnHint");
    b.hidden === N && ((b.hidden = !N), (s("rotateMachine").hidden = N)),
      N && a("installedAngle", M.turnsAt(C) * 90 + "°");
    const IA = performance.now();
    ew(
      D,
      M,
      IA / 1e3,
      n >= 0 ? n : L(C),
      n >= 0 ? M.tiles[n] : B,
      n >= 0 ? u : void 0,
      R,
      d,
      Q,
    );
    const qA = E.collected.items.map((JA) => JA.id + "x" + JA.count).join(",");
    qA !== v && ((v = qA), e.refresh());
    a("stackName", e.stackName),
      a(
        "dropHint",
        IA < J ? y : "Drag to transfer · R rotates · Shift moves one",
      );
    const dA = kC[M.level];
    U(G.querySelector("span"), E.load + " / " + E.capacity + " cells"),
      U(G.querySelector("b"), E.credits + " ¤"),
      (G.querySelector("progress").value = E.load),
      a("stock", E.amount(VA) + " scrap"),
      a("goldCost", "1 gold + 1 fuel → 1 gold ingot"),
      a("batchCost", "2 copper or iron + 1 fuel → 1 matching ingot");
    for (const JA of aE)
      U(
        s("use-" + JA).querySelector("small"),
        JA === "remove"
          ? "Reuse"
          : M.spares[JA]
            ? M.spares[JA] + " ready"
            : "1 scrap",
      );
    a("instruction", IA < i ? o : Gi());
    const rV =
        M.presses.find((JA) => JA.pressing)?.product ??
        M.presses.find((JA) => JA.transport)?.product ??
        M.furnaces.find((JA) => JA.heat)?.product ??
        M.furnaces.find((JA) => JA.hot)?.product,
      tV = M.statusAt(E.productionRate);
    a("stage", rV && !M.blocked && !M.full ? $(rV).name + " · " + tV : tV),
      h("stage").classList.toggle("jammed", M.blocked),
      a(
        "counts",
        M.blocked
          ? "Separate the red belts or clear the blocked feeder."
          : M.aggregateReady && !M.completed
            ? M.aggregateReady + " loose blocks in storage"
            : M.stock +
              (M.stock === 1 ? " ingot · " : " ingots · ") +
              M.partsReady +
              (M.partsReady === 1 ? " part" : " parts") +
              (M.blocksReady
                ? " · " +
                  M.blocksReady +
                  (M.blocksReady === 1 ? " block" : " blocks")
                : "") +
              (M.aggregateReady ? " · " + M.aggregateReady + " loose" : "") +
              " in storage",
      ),
      GE(
        "extend",
        dA
          ? "Expand to " +
              (M.width + 2) +
              " × " +
              (M.height + 2) +
              " · " +
              dA +
              " ¤"
          : "Maximum floor space",
        !!dA && E.credits >= dA,
      );
    const MV = !!E.logs && M.active && M.press;
    (s("extractor").hidden = !MV),
      MV &&
        GE(
          "extractor",
          M.extractor
            ? "Extractor · 1 copper / 10 s"
            : "Extractor · 35 ¤ + 1 copper ingot",
          !M.extractor && !!E.amount(PA) && E.credits >= zQ.extractor,
        ),
      (s("coffee").hidden = E.career.outcome !== "home" || E.career.coffee);
    const XA = [];
    M.lined && XA.push("Firebrick lining installed · 5 s base heat cycle."),
      E.logs || XA.push("Recover a relay recorder for upgrades."),
      E.career.outcome === "home" && XA.push("Finn on shift · +25% speed."),
      E.career.outcome === "assigned" &&
        XA.push("F. Vägen reclassified as field equipment."),
      E.career.link === 2 && XA.push("Dispatch mandate · Double speed."),
      a("terms", XA.join(" "));
  }
  return HC(), { update: HC, key: mg };
}
function Wa(E, A, V, q, g, M) {
  const B = E.collected;
  if (
    ((A.innerHTML = `
    <div class="lockerPlate"><span></span><strong></strong><p></p></div>
    <div class="lockerLayout">
      <div class="lockerStock">
        <div class="lockerActions">
          <button type="button" disabled>Take stack</button>
          <button type="button" class="primary">Take all</button>
        </div>
        <div class="lockerStatus" role="status"></div>
      </div>
    </div>`),
    (A.querySelector(".lockerPlate span").textContent = q.code),
    (A.querySelector(".lockerPlate strong").textContent = q.title),
    (A.querySelector(".lockerPlate p").textContent = q.note),
    q.docket)
  ) {
    const S = document.createElement("small");
    (S.textContent = q.docket), A.querySelector(".lockerPlate").append(S);
  }
  const Q = A.querySelector(".lockerStock"),
    [C, I] = Q.querySelectorAll("button"),
    o = Q.querySelector(".lockerStatus"),
    i = document.createElement("div");
  i.className = "cargoGhost";
  function h(S = "", K = !1) {
    (I.disabled = !V.size),
      Q.classList.toggle("empty", !V.size),
      o.classList.toggle("blocked", K),
      (o.textContent =
        S ||
        (V.size
          ? "Drag to your backpack, or select a stack to take it."
          : "Locker empty.")),
      !K &&
        q.room.bins.every((l) => l.opened && !l.grid.size) &&
        (o.textContent += " Use Remove on the back wall to recycle this room.");
  }
  function w() {
    h(), g();
  }
  const D = ag(B, w, M, void 0, {
    preview(S, K) {
      S >= 0 && !K && s.selected >= 0 && s.refresh();
    },
    release(S, K) {
      return Q.contains(document.elementFromPoint(K.clientX, K.clientY))
        ? (M(B.items[S].id, "reject"),
          h("Salvage lockers don’t accept deposits.", !0),
          !0)
        : !1;
    },
  });
  D.panel.classList.add("lockerBag"),
    (D.panel.querySelector("strong").textContent = "Backpack");
  const G = D.panel.querySelector(".cargoBoard");
  function U(S) {
    if (!G.contains(document.elementFromPoint(S.clientX, S.clientY))) return;
    const K = G.getBoundingClientRect();
    return {
      x: Math.floor(((S.clientX - K.left) * B.cols) / K.width),
      y: Math.floor(((S.clientY - K.top) * B.rows) / K.height),
    };
  }
  function a(S, K, l, p) {
    if (D.holding || (s.holding && !K))
      return h("Place the stack in your hand first.", !0);
    const R = S === void 0 ? [...V.items] : [V.items[S]],
      j = R[0];
    if (!j) return;
    let T = 0,
      x = 0;
    for (const H of R) {
      const W = Math.min(H.count, p ?? H.count),
        m = B.receive(H.id, W, K, l);
      m && V.consume(V.items.indexOf(H), m), (T += m), (x += W - m);
    }
    if ((M(j.id, T ? "land" : "reject"), !T))
      return h(
        K && B.canAdd(j.id)
          ? "No room there. Try rotating the stack or choosing another cell."
          : "No room in your backpack. The cargo will stay here.",
        !0,
      );
    D.refresh(), s.holding || s.refresh();
    const L =
        R.length === 1
          ? $(j.id).name + " × " + T
          : T + (T === 1 ? " item" : " items"),
      P = x
        ? " · " + x + " left in the locker. Make room in your backpack."
        : V.size
          ? ""
          : " · Locker empty.";
    h("Took " + L + P, !!x), g();
  }
  const s = ag(V, w, M, void 0, {
    quickMove: (S) => a(S),
    preview(S, K, l) {
      if (
        (i.remove(),
        (C.disabled = S < 0),
        S >= 0 && !K && D.selected >= 0 && !D.holding && D.refresh(),
        !K)
      )
        return;
      const p = U(K);
      if (!p) return;
      const R = B.receiveTarget(V.items[S].id, p, l),
        { w: j, h: T } = R ? hV(R) : { w: 1, h: 1 };
      i.classList.toggle("blocked", !R),
        (i.style.gridColumn = (R ?? p).x + 1 + " / span " + j),
        (i.style.gridRow = (R ?? p).y + 1 + " / span " + T),
        G.append(i);
    },
    release(S, K, l, p) {
      i.remove();
      const R = U(K);
      return R ? (a(S, R, l, p ?? (K.shiftKey ? 1 : void 0)), !0) : !1;
    },
  });
  (s.panel.querySelector("strong").textContent = "Contents"),
    s.panel
      .querySelector(".cargoBoard")
      .setAttribute("aria-label", "Locker grid"),
    Q.prepend(s.panel),
    Q.after(D.panel),
    (C.onclick = () => a(s.selected)),
    (I.onclick = () => a()),
    G.addEventListener(
      "click",
      (S) => {
        const K = V.items[s.selected];
        if (
          !K ||
          !(S.target instanceof HTMLElement) ||
          !S.target.matches(".cargoCell")
        )
          return;
        const l = U(S);
        l &&
          (S.stopPropagation(),
          a(s.selected, l, K.turned, S.shiftKey ? 1 : void 0));
      },
      !0,
    ),
    h();
}
function na(E, A, V, q) {
  const g = E.storageAccess,
    M = E.construction.warehouse,
    B = E.collected;
  let Q = 0,
    C = "",
    I = () => {},
    o = !1,
    i = M.revision,
    h = () => {},
    w;
  const D = E.works;
  function G() {
    (i = M.revision), (I = () => {});
    const U = A.querySelector(".rackScroll"),
      a = U?.scrollLeft ?? 0,
      s = U?.scrollTop ?? 0,
      S = M.walls(g),
      K = S[Q],
      l = M.waiting(g),
      p = K && M.pending(K);
    o = !!l && Qq(l);
    const R =
        w === void 0 ? void 0 : M.stock.capsules.find((F) => F.feeder === w),
      j = l ?? R ?? p,
      T = D.built && !!M.feederPath(g, g.key === "shelf" ? K : void 0);
    h = () => {};
    const x = K && K.path.length > 1;
    A.innerHTML = `
   <div class="lineStatus"><select aria-label="Warehouse wall"></select><span role="status"></span>
    <button class="receiveParcel" hidden>Collect</button>
    <div class="airLine"><i></i></div></div>
   <div class="stockRoom"></div><div class="stockHelp"></div>`;
    const L = A.querySelector(".lineStatus span"),
      P = A.querySelector("select"),
      H = A.querySelector(".stockHelp"),
      W = A.querySelector(".stockRoom");
    for (const [F, e] of S.entries()) {
      const O = Math.max(0, e.y + e.grid.rows - t);
      P.add(
        new Option(
          "Wall " +
            (F + 1) +
            " · " +
            O +
            " m deep · " +
            (e.path.length > 1 ? e.path.length - 1 + " blocks away" : "Local"),
          String(F),
        ),
      );
    }
    if (
      ((P.hidden = S.length < 2),
      K &&
        ((P.selectedIndex = Q),
        (P.onchange = () => {
          (Q = P.selectedIndex), (C = ""), G();
        }),
        P.hidden &&
          (L.textContent = x
            ? "Connected · " + (K.path.length - 1) + " blocks"
            : T
              ? "Verksta · Tubes connected"
              : "Local access")),
      j)
    ) {
      const F = j.item,
        e = $(F.id).name + " × " + F.count;
      if (Qq(j)) {
        L.textContent = C || "Ready for pickup";
        const O = A.querySelector(".receiveParcel");
        (O.hidden = !1),
          (O.textContent = "Collect " + e),
          (O.onclick = () => {
            const v = M.collect(g, B);
            q(F.id, v ? "land" : "reject"),
              (C = v ? "Collected × " + v : "Make room in the backpack."),
              V(),
              G();
          });
      } else {
        const O = A.querySelector(".airLine");
        O.classList.add("inTransit"),
          O.classList.toggle("returning", j.inbound),
          (I = () => {
            (L.textContent =
              (j.feeder !== void 0
                ? D.label(D.bin(j.feeder)) + " ← "
                : j.inbound
                  ? "Storing "
                  : "Requesting ") +
              e +
              " · " +
              Math.ceil(Qg(j) - j.elapsed) +
              " s"),
              O.style.setProperty("--pos", (j.elapsed / Qg(j)) * 100 + "%");
          }),
          I();
      }
    } else
      (I = () => {}),
        C
          ? (L.textContent = C)
          : K
            ? P.hidden || (L.textContent = S.length + " walls online")
            : (L.textContent = T
                ? "Verksta connected · No shelves"
                : "No warehouse connected");
    if (!K && !T) {
      H.textContent =
        "Place a terminal beside a wooden shelf. Run glass tubes from that terminal to this one. Join pieces along their edges.";
      return;
    }
    const m = K?.grid,
      c = !!p || !!(x && l),
      Z = [],
      r = [];
    function y(F, e, O, v, sA) {
      const FA = e ? B : m,
        nA = FA?.items[O],
        uA = M.sendFeeder(D, g, F, FA, O, e ? void 0 : K, v, sA);
      if (uA) {
        nA && q(nA.id, "reject"),
          j || (L.textContent = uA),
          (H.textContent = uA);
        return;
      }
      (w = F), (C = ""), q(nA.id, "launch"), V(), G();
    }
    function J(F) {
      return document
        .elementFromPoint(F.clientX, F.clientY)
        ?.closest("[data-send-to]");
    }
    if (T) {
      const F = document.createElement("div");
      (F.className = "sendBar"),
        (F.innerHTML = "<strong>Verksta</strong>"),
        K ? W.before(F) : W.append(F);
      const e = D.feeders;
      e.length || F.append("Build a Feeder inside Verksta.");
      const O = e.map((v) => {
        const sA = document.createElement("button");
        (sA.type = "button"),
          (sA.dataset.sendTo = String(v.at)),
          (sA.innerHTML =
            '<span></span><small></small><i aria-hidden="true"></i>');
        const FA = D.label(v) + " · " + D.destination(v.at);
        (sA.querySelector("span").textContent = FA),
          (sA.title = "Send selected stack to " + FA + " · Shift sends 1"),
          (sA.onclick = ($A) => {
            const jA = Z[1].selected >= 0 ? 1 : 0;
            if (!Z[jA] || Z[jA].selected < 0) {
              j || (L.textContent = "Select a stack, then choose a Feeder.");
              return;
            }
            y(v.at, jA, Z[jA].selected, $A.shiftKey);
          });
        const nA = vD(E, v, V),
          uA = document.createElement("div");
        return (
          (uA.className = "feedCard"),
          uA.append(sA, nA.node),
          F.append(uA),
          {
            control: nA,
            details: sA.querySelector("small"),
            slots: sA.querySelector("i"),
            signature: "",
          }
        );
      });
      (h = () => {
        for (const [v, sA] of e.entries()) {
          const FA = O[v];
          FA.control.update();
          const nA = sA.slots
            .map((pA) => (pA ? pA.id + "x" + pA.count : ""))
            .join("/");
          if (FA.signature === nA) continue;
          FA.signature = nA;
          const uA = NM(sA.slots);
          FA.slots.replaceChildren();
          for (const [pA, aV] of uA.entries()) {
            if (aV !== -1 && aV !== pA) continue;
            const Dq = sA.slots[pA],
              wV = document.createElement("i");
            Dq &&
              ((wV.style.gridColumn =
                "span " + uA.filter((mg) => mg === pA).length),
              wV.append(aq(Dq.id, !1))),
              FA.slots.append(wV);
          }
          const $A = sA.slots.find((pA) => pA),
            jA = sA.slots.reduce(
              (pA, aV) => pA + (aV?.id === $A?.id ? (aV?.count ?? 0) : 0),
              0,
            ),
            qV =
              ($A ? $($A.id).name + " × " + jA : "Empty") +
              " · " +
              uA.filter((pA) => pA < 0).length +
              "/" +
              sq +
              " free";
          FA.details.textContent = qV;
        }
      }),
        h();
    }
    const d = document.createElement("div");
    d.className = "cargoGhost";
    function u(F, e, O, v, sA, FA) {
      const nA = F ? B : m,
        uA = nA.items[e];
      if (!uA || c) {
        c &&
          (L.textContent =
            "Wait for delivery, or collect the waiting capsule.");
        return;
      }
      const $A = M.transfer(K, B, F === 1, e, { x: O, y: v }, sA, FA);
      q(uA.id, $A ? (x ? "launch" : "land") : "reject"),
        (C = $A
          ? (F ? "Stored " : "Took ") + $(uA.id).name + " × " + $A
          : "No room there. Try rotating the item."),
        V(),
        G();
    }
    function QA(F, e, O) {
      const v = 1 - F;
      function sA(jA) {
        const qV = r[v];
        if (!qV) return;
        const pA = qV.getBoundingClientRect();
        if (
          !(
            jA.clientX < pA.left ||
            jA.clientY < pA.top ||
            jA.clientX >= pA.right ||
            jA.clientY >= pA.bottom
          ) &&
          qV.contains(document.elementFromPoint(jA.clientX, jA.clientY))
        )
          return {
            x: Math.floor(((jA.clientX - pA.left) * O.cols) / pA.width),
            y: Math.floor(((jA.clientY - pA.top) * O.rows) / pA.height),
          };
      }
      const nA = ag(
          e,
          () => {
            F || (M.saveLayout(K), (i = M.revision)), V();
          },
          q,
          void 0,
          {
            preview(jA, qV, pA) {
              if (
                (d.remove(),
                !qV && jA >= 0 && Z[v]?.selected >= 0 && Z[v].refresh(),
                A.querySelector(".sendBar .aim")?.classList.remove("aim"),
                !qV)
              )
                return;
              J(qV)?.classList.add("aim");
              const aV = sA(qV),
                Dq = e.items[jA];
              if (!Dq || !aV || c) return;
              const wV = O.receiveTarget(Dq.id, aV, pA),
                { w: mg, h: Rg } = wV ? hV(wV) : { w: 1, h: 1 },
                GE =
                  wV &&
                  wV.x <= aV.x &&
                  wV.y <= aV.y &&
                  wV.x + mg > aV.x &&
                  wV.y + Rg > aV.y;
              d.classList.toggle("blocked", !GE),
                (d.style.gridColumn =
                  (GE ? wV.x + 1 : aV.x + 1) + " / span " + (GE ? mg : 1)),
                (d.style.gridRow =
                  (GE ? wV.y + 1 : aV.y + 1) + " / span " + (GE ? Rg : 1)),
                r[v].append(d);
            },
            release(jA, qV, pA, aV) {
              d.remove();
              const Dq = J(qV);
              if (Dq)
                return (
                  y(Number(Dq.dataset.sendTo), F, jA, aV ?? qV.shiftKey, pA), !0
                );
              const wV = sA(qV);
              return wV
                ? (u(F, jA, wV.x, wV.y, pA, aV ?? qV.shiftKey), !0)
                : !1;
            },
          },
        ),
        uA = nA.panel,
        $A = uA.querySelector(".cargoBoard");
      (r[F] = $A),
        (Z[F] = nA),
        (uA.querySelector("strong").textContent = F ? "Backpack" : "Shelves"),
        (uA.querySelector(".cargoTools span").textContent =
          e.occupied + " / " + e.capacity + " cells"),
        $A.addEventListener(
          "click",
          (jA) => {
            if (
              !(jA.target instanceof HTMLElement) ||
              !jA.target.matches(".cargoCell") ||
              nA.selected >= 0
            )
              return;
            const qV = Z[v]?.selected ?? -1,
              pA = O.items[qV];
            pA &&
              (jA.stopPropagation(),
              u(
                v,
                qV,
                parseInt(jA.target.style.gridColumn) - 1,
                parseInt(jA.target.style.gridRow) - 1,
                pA.turned,
                jA.shiftKey,
              ));
          },
          !0,
        ),
        F || fD($A, m.cols),
        (uA.inert = (!F && !!p) || !!(x && l && !Qq(l) && l.feeder === void 0)),
        W.append(uA);
    }
    K && QA(0, m, B), QA(1, B, m ?? B);
    const lA = A.querySelector(".rackScroll");
    lA && ((lA.scrollLeft = a), (lA.scrollTop = s)),
      (H.textContent =
        j && !Qq(j)
          ? j.feeder !== void 0
            ? "The Feeder will receive this stack even if you leave."
            : j.inbound
              ? "Storing cargo. You can close the terminal."
              : "You can close the terminal. Uncollected cargo waits here."
          : T
            ? "Drag a stack onto a Feeder, or select it and tap the Feeder. Shift sends 1. R rotates."
            : "Drag between grids, or select a stack and tap a free cell. Shift moves 1. R rotates." +
              (g.key === "shelf"
                ? " Connect a terminal beside this wall for remote access."
                : ""));
  }
  return (
    G(),
    (U) => {
      if (XD(A)) return;
      if (!U && i === M.revision) {
        I(), h();
        return;
      }
      const a = M.waiting(g);
      if (a && Qq(a) && !o) {
        const s = a.item.id,
          S = M.collect(g, B);
        (C = S
          ? "Received " + $(s).name + " × " + S
          : "Make room in the backpack."),
          q(s, S ? "land" : "reject");
      } else
        w !== void 0 && !E.works.receiving(w)
          ? ((C = "Feeder loaded"), (w = void 0))
          : (C = "");
      V(), G();
    }
  );
}
