let jB;
function Na() {
  jB?.update();
}
function Oa(E) {
  jB?.key(E);
}
let ZB;
const SV = (E) => document.getElementById(E),
  EA = SV("counter"),
  _ = SV("shelves"),
  wq = SV("receipt"),
  UQ = {
    locker: ["LIVE-A · Personnel effects", "Salvage locker"],
    warehouse: ["Materials handling", "Warehouse wall"],
    quarters: ["Live-C · Housing", "Cabin"],
    foundry: ["Live-B · Materials", "Verksta"],
    map: ["Live-A · Cartography", "Survey map"],
    wreck: ["Expedition salvage", "Recovered log"],
    relay: ["Live-A · Field station", "Lost signal"],
    buyer: ["Mos · Radio", "Freight chute"],
    shop: ["Nia · Mechanic", "Rig blueprints"],
    receiver: ["LIVE-D · Transmission control", "Broadcast station"],
    lift: ["Live-D · Extraction", "Mine lift"],
    bench: ["Field kit", "Crafting bench"],
    pack: ["Field kit", "Backpack"],
    death: ["Live-D · Incident report", "Shift interrupted"],
    reset: ["Gidd 2", "Start over?"],
  };
function z(E, A = "pitch") {
  const V = document.createElement("p");
  (V.className = A),
    (E.startsWith("Live-D") ||
      E.startsWith("“Your death") ||
      E.startsWith("LIVE-B ·")) &&
      V.classList.add("machineText"),
    (V.textContent = E),
    _.append(V);
}
function VB(E, A, V) {
  const q = document.createElement("div");
  q.className = "stock";
  const g = document.createElement("canvas");
  (g.width = g.height = 16), DE(g.getContext("2d"), E);
  const M = document.createElement("div"),
    B = document.createElement("strong"),
    Q = document.createElement("span");
  return (
    (B.textContent = A),
    (Q.textContent = V),
    M.append(B, Q),
    q.append(g, M),
    _.append(q),
    q
  );
}
function wA(E, A, V, q = !1, g = !1, M) {
  const B = document.createElement("button");
  return (
    (B.type = "button"),
    (B.disabled = q),
    M ? tB(B, A, M) : (B.textContent = A),
    (B.onclick = V),
    g && (B.className = "primary"),
    E.append(B),
    B
  );
}
function za(E, A, V, q, g, M, B, Q, C, I, o) {
  let i = !1;
  function h() {
    (i = !i),
      (SV("counterTitle").textContent = i
        ? "Personnel records"
        : UQ.quarters[1]),
      (SV("eyebrow").textContent = i
        ? "Live-D · Internal use"
        : UQ.quarters[0]),
      (SV("meter").hidden = i),
      (wq.textContent = ""),
      P(),
      (_.scrollTop = 0),
      _.querySelector(i ? ".fileIndex button" : "#staffFiles")?.focus({
        preventScroll: !0,
      });
  }
  SV("meter").hidden = !1;
  let w = null;
  function D(W) {
    (w = W), P(), (_.scrollTop = 0);
  }
  function G() {
    E.shuttle() && (EA.close(), V());
  }
  function U() {
    const W = SV("dealer");
    (W.hidden = !1), no(W.getContext("2d"));
  }
  (ZB = void 0),
    (jB = void 0),
    EA.classList.remove("interior"),
    (EA.dataset.screen = A);
  const [a, s] = UQ[A];
  (SV("eyebrow").textContent = a), (SV("counterTitle").textContent = s);
  const S = SV("dealer");
  (S.width = S.height = A === "shop" ? 56 : 36),
    (S.hidden = A !== "buyer" && A !== "shop"),
    S.hidden || TC(S.getContext("2d"), A === "shop"),
    (wq.textContent = "");
  function K(W) {
    V(),
      P(),
      w === null &&
        ["relay", "quarters", "map"].includes(A) &&
        (_.scrollTop = 0),
      (wq.textContent = W);
  }
  function l(W, m) {
    const c = document.createElement("span"),
      Z = m.parts
        .map(([r, y]) => y + " " + $(r).name.toLowerCase())
        .join(" + ");
    tB(c, Z, E), W.querySelector("div").append(c);
  }
  function p() {
    const W = og.filter((c) => E.hasPlan(c)),
      m = [...E.recovered].filter((c) => E.levelOf(Cq[c].key) === 0);
    if (!W.length && !m.length) return !1;
    z("Blueprints · Craft at your bench", "group");
    for (const c of W) R(c, "pack");
    for (const c of m) {
      const { key: Z } = Cq[c],
        [r, y] = nV[Z],
        J = VB(Z, y.name, "Recovered · Install " + r.name + " first");
      J.classList.add("blueprint"),
        J.querySelector("div").append(aM(y.flavor, y.effect, FB(E, o, Z, 2))),
        l(J, y);
    }
    return !0;
  }
  function R(W, m) {
    const c = E.nextPlan(W),
      Z = m === "wreck" ? nV[Cq[E.zone].key][1] : (c ?? nV[W].at(-1)),
      r = VB(W, Z.name, ""),
      y = Z.wreck ? 2 : 1;
    r
      .querySelector("div")
      .append(aM(Z.flavor, Z.effect, FB(E, o, W, y), E.levelOf(W) >= y)),
      r.classList.add("blueprint"),
      c && l(r, Z);
  }
  let j = !1;
  function T() {
    (j = !j), (wq.textContent = ""), P(), (_.scrollTop = 0);
  }
  function openField(key, previous) {
    const recipes = fieldRecipes(E);
    const guide = recipes.find((recipe) => recipe.key === key);
    _.replaceChildren();
    wq.textContent = "";
    const layout = document.createElement("div");
    layout.className = "packLayout benchLayout fieldCraft";
    const section = document.createElement("section");
    section.className = "benchRecipe";
    const title = document.createElement("strong");
    const actions = document.createElement("div");
    actions.className = "benchActions";
    section.append(title, actions);
    layout.append(section);
    _.append(layout);
    const craft = wA(
      actions,
      "Craft",
      () => {
        const result = pattern.craft();
        if (!result) return;
        B("perfect");
        V();
        openField(key, result);
        wq.textContent =
          $(result.recipe.result).name +
          " × " +
          result.total +
          " added to backpack";
      },
      true,
      true,
    );
    const pattern = bD(
      E,
      guide,
      layout,
      section,
      actions,
      craft,
      Q,
      undefined,
      recipes,
      (match) => {
        title.textContent = guide?.name ?? match?.name ?? "Field crafting";
      },
      previous,
    );
    if (guide) wA(actions, "Free grid", () => openField());
    wA(actions, "Back to recipes", P);
    _.scrollTop = 0;
  }
  function x(W) {
    const m = OM[W],
      c = VB(m.icon, m.name, m.desc);
    tB(c.querySelector("span"), m.desc, E);
    const Z = E.craftError(W),
      r = wA(c, "Pattern", () => openField(W), false, !Z);
    if (Z && !/^Need \d/.test(Z)) {
      const y = document.createElement("small");
      (y.className = "fieldReason"),
        (y.textContent = Z),
        c.querySelector("div").append(y);
    }
    (r.dataset.recipe = W), (r.ariaLabel = m.name + " pattern");
  }
  function L() {
    const W = document.createElement("div");
    (W.className = "transfer"),
      _.append(W),
      wA(W, "Export save", () => {
        const m = document.createElement("a");
        (m.href = URL.createObjectURL(
          new Blob([E.serialize()], { type: "application/json" }),
        )),
          (m.download = "Gidd-2-shift.json"),
          m.click(),
          setTimeout(() => URL.revokeObjectURL(m.href), 1e4);
      }),
      wA(W, "Import save", () => {
        const m = document.createElement("input");
        (m.type = "file"),
          (m.accept = ".json"),
          (m.onchange = async () => {
            const c = m.files?.[0];
            if (c)
              try {
                if (c.size > 5e6) throw Error();
                const Z = await c.text(),
                  r = NA.restore(Z);
                if (!EA.open || !_.contains(W)) return;
                P(),
                  z(
                    "Replace this shift with a save holding " +
                      r.credits +
                      " ¤?",
                    "order",
                  ),
                  wA(
                    _,
                    "Load this shift",
                    () => {
                      EA.close(), M(r);
                    },
                    !1,
                    !0,
                  ),
                  (_.scrollTop = _.scrollHeight);
              } catch {
                wq.textContent =
                  "Cannot read this save. Check the game version.";
              }
          }),
          m.click();
      });
  }
  function P() {
    const W = _.scrollTop;
    _.replaceChildren();
    const m = SV("meter");
    if (
      ((m.innerHTML =
        "<span>" +
        E.load +
        " / " +
        E.capacity +
        ' cells</span><progress aria-label="Occupied pack cells" value="' +
        E.load +
        '" max="' +
        E.capacity +
        '"></progress><b>' +
        E.credits +
        " ¤</b>"),
      A === "death" && E.lastDeath)
    ) {
      const c = E.lastDeath;
      z("“Your death has been recorded as a short break.”"),
        z(li[c.cause] + " · " + c.depth + " m · Fatality " + E.deaths, "group");
      const Z = c.offset
        ? Math.abs(c.offset) +
          " m " +
          (c.offset < 0 ? "west" : "east") +
          " of the lift"
        : "below the lift";
      z(
        c.mine
          ? "Dive retired. Lost " +
              c.units +
              " packed items and any unpaid survey fee."
          : c.units
            ? "Recover " + c.units + " items near " + c.depth + " m, " + Z + "."
            : "Your pack was empty.",
        "order",
      ),
        z(
          "You keep your money, blueprints, upgrades, tools, and ladder kits.",
          "fine",
        ),
        wA(_, "Back at the lift · 100 HP", () => EA.close(), !1, !0);
      return;
    }
    if (A === "receiver") {
      m.hidden = true;
      showReceiver(E, _, () => V("receiver"));
      return;
    }
    if (A === "lift" && E.site === "lift" && E.broadcast?.inspected)
      wA(_, "Broadcast receiver · Line 13", () => {
        EA.close();
        bA("receiver");
      });
    if (w === "rescue") {
      z("Emergency retrieval", "group"),
        z(
          E.network
            ? "Return to the lift. Your pack stays here for recovery. Any unfinished survey or escort resets at its relay."
            : "Leave all cargo behind, including anything you brought in. Lose any unpaid survey fee and abandon this expedition. The fare is spent. You keep equipment, ladder kits, and your notes. Dirt stays behind.",
          "order",
        ),
        wA(_, "Keep exploring", () => D(null), !1, !0),
        wA(
          _,
          E.network ? "Leave pack and return" : "Abandon cargo and recover",
          () => {
            const c = E.load >= E.capacity / 2;
            E.rescue() && (B(c ? "rant" : "shout"), EA.close(), V());
          },
        );
      return;
    }
    if (A === "quarters") {
      if (i) return bw(E, _, h);
      const c = E.career,
        Z = document.createElement("canvas");
      if (
        ((Z.className = "desk"),
        (Z.ariaLabel = "The desk in your cabin"),
        _.append(Z),
        ja(Z.getContext("2d"), c),
        w === "link")
      ) {
        const r = c.link + 1;
        z(
          r === 1 ? "Motor link · Permanent" : "Dispatch mandate · Permanent",
          "group",
        ),
          z(
            r === 1
              ? "Live-D will read motor signals directly. All drill times fall by another 25%. Memory interference has been reported."
              : "Live-D doubles base foundry speed. Dispatch takes control of emergency transport. You will no longer be able to escort a stranded worker yourself.",
            "order",
          ),
          z(
            "This decision lasts for the rest of the shift, including after reload.",
            "fine",
          ),
          wA(
            _,
            r === 1 ? "Accept motor link" : "Delegate emergency transport",
            () => {
              E.sign(r) &&
                (B(r === 1 ? "consent" : "replacement"),
                (w = null),
                K("Contract filed · " + c.title));
            },
            !1,
            !0,
          ),
          wA(_, "Keep my current terms", () => D(null));
        return;
      }
      const quest = E.network?.gallery?.quest;
      if (quest === "fed") {
        z("Room for Two · Stuga", "group");
        wA(
          _,
          "Build nest · 2 planks + 2 biomass",
          () => {
            if (buildNest(E)) K("Nest ready · Invite the burrower home.");
          },
          E.amount(jV) < 2 || E.amount(oA) < 2,
        );
      }
      if (quest === "nest" || quest === "home") {
        nestArt(Z, E);
        if (quest === "nest")
          z(
            "Room for Two · Return to the gallery with Hand to invite your guest.",
            "order",
          );
        else {
          const pet = () => nestArt(Z, E, true);
          wA(_, "Pet the burrower", pet);
          Z.onclick = pet;
          Z.ariaLabel = "Pet the burrower under the desk lamp";
        }
      }
      if (w === "photo") {
        z(
          "This will permanently remove the photograph from your desk.",
          "order",
        ),
          wA(_, "Keep photograph", () => D(null), !1, !0),
          wA(_, "Recycle photograph permanently", () => {
            E.recycle() && ((w = null), K("Recovered 1 × biomass"));
          });
        return;
      }
      if (
        (c.placed
          ? (z(
              c.photo,
              c.link === 2 && !c.recycled ? "order machineText" : "order",
            ),
            !c.recycled &&
              c.link < 2 &&
              wA(_, "▶ Play saved message · Before the war", () => B("mum")),
            c.link === 2 &&
              !c.recycled &&
              wA(_, "Review recycling estimate", () => D("photo")))
          : (z(
              "An old envelope, worn through at the folds. Bo Ringholm, in Mom’s handwriting. She underlined “Bo” twice.",
            ),
            wA(
              _,
              "Put the photo on the desk",
              () => {
                E.placePhoto() && K("Unpacked");
              },
              !1,
              !0,
            )),
        (wA(_, "Personnel records · " + aC(E).length, h).id = "staffFiles"),
        E.stage !== "done")
      )
        return;
      z("Live-D · " + c.title, "group"),
        c.link < 2
          ? E.linkReady
            ? wA(
                _,
                c.link === 0
                  ? "Review offer · Motor link"
                  : "Review offer · Dispatch mandate",
                () => D("link"),
              )
            : z(
                c.link === 0
                  ? "Recover a survey transmission to qualify for the motor link."
                  : "Cast an ingot in Verksta to qualify for dispatch.",
                "fine",
              )
          : z("Motor link online · Emergency authority delegated.", "fine"),
        c.outcome === "home" &&
          z(
            "A note slipped under the door. “You left your gloves in the cage. I’m over at Verksta. — Finn”",
            "fine",
          ),
        c.outcome === "assigned" &&
          z(
            "Mail returned · Recipient is no longer listed as personnel.",
            "fine",
          ),
        wA(_, "Shuttle to lift", G);
    } else if (A === "buyer")
      !E.niaPresent && E.bucket !== "none"
        ? (z(
            "“That drill won’t cut grey rock. Nia can set you up to make a copper bit. Want me to get her on the radio?”",
          ),
          wA(
            _,
            "Call Nia · Mechanic",
            () => {
              E.callNia() && (EA.close(), V());
            },
            !1,
            !0,
          ))
        : z(
            E.amount(HA)
              ? "“Sixty for raw gold. Eighty if you bring me a bar.”"
              : "“If you’re selling tomatoes, put them in first. I’ve got a plate under the chute.”",
          ),
        ta(E, _, Q, (c, Z) => {
          B(xG(c, Z)), K("Freight paid · +" + Z + " ¤");
        }),
        z("Standing order", "group"),
        z(
          E.deliveries < 3
            ? "Copper order · " +
                E.deliveries +
                "/3 sold · +30 ¤ on delivery. Copper ingots count double."
            : "Copper order filled · 30 ¤ bonus paid",
          "order",
        );
    else if (A === "shop")
      Fa(E, o, _, m, (c) => {
        B(ZG(c, 1)), V();
      });
    else if (A === "foundry")
      E.works.built
        ? (EA.classList.add("interior"),
          E.career.outcome === "home" && U(),
          (jB = ea(E, _, V, B, Q)))
        : (z(
            "Build Verksta on this plot. Place machines directly on the 16 × 10 grid. Press R to rotate. 1 scrap builds 1 machine or 5 belts.",
          ),
          z(
            "Chop a tree, then saw the wood into planks at your bench.",
            "order",
          ),
          wA(
            _,
            "Build and enter · 6 planks",
            () => {
              const c = E.buildWorkshop();
              if (c) {
                wq.textContent = c;
                return;
              }
              B("wonderful"), V("build"), P();
            },
            E.planks < 6,
            !0,
            E,
          ));
    else if (A === "locker") {
      const c = E.salvageLocker,
        Z = E.network.facilities,
        r = Z.room(c.x, c.y - 1),
        y = Z.docket(E, r);
      if (r.works) SV("eyebrow").textContent = "LIVE-D · Maintenance";
      Wa(
        E,
        _,
        c.grid,
        { ...c, docket: y, room: r },
        () => {
          (m.querySelector("span").textContent =
            E.load + " / " + E.capacity + " cells"),
            (m.querySelector("progress").value = E.load),
            V("cargo");
        },
        Q,
      );
    } else if (A === "warehouse")
      (m.hidden = !0), (ZB = na(E, _, () => V("cargo"), Q));
    else if (A === "bench")
      (m.hidden = !0), ca(E, _, V, () => EA.close(), B, Q, o);
    else if (A === "pack") {
      let c = function (F) {
          if (!dB(E, F)) {
            wq.textContent = "Unavailable here.";
            return;
          }
          u &&
            !E.hotbar.includes(F) &&
            qI(
              E.hotbar,
              F,
              E.hotbar.includes(null) ? E.hotbar.indexOf(null) : 7,
            ),
            (E.tool = F),
            V("cargo"),
            EA.close();
        },
        Z = function (F, e) {
          const O = E.collected.items[e],
            v = O && KB(O.id);
          if (!v) {
            wq.textContent = "Select a usable item first.";
            return;
          }
          qI(E.hotbar, v, F),
            r(),
            (wq.textContent = uB[v] + " · Slot " + (F + 1)),
            V("cargo");
        },
        r = function () {
          eD(
            d,
            E,
            (F, e) => {
              lA.focused >= 0
                ? Z(F, lA.focused)
                : e
                  ? c(e)
                  : (wq.textContent = "Drag a usable item to this slot.");
            },
            !0,
          );
        };
      const y = document.createElement("div");
      y.className = "packLayout";
      const J = document.createElement("div");
      J.className = "packSide";
      const n =
          E.stage === "done" ||
          E.collected.items.some((F, e) => E.canDropStack(e))
            ? {
                allowed: (F) => E.canDropStack(F),
                release: (F) => {
                  E.dropStack(F) &&
                    K("Stack dropped · Step away and walk back to collect it.");
                },
              }
            : void 0,
        d = document.createElement("div"),
        u = E.stage === "done";
      let QA;
      const lA = ag(
        E.collected,
        V,
        Q,
        n,
        u
          ? {
              preview(F, e) {
                QA?.classList.remove("accept"),
                  (QA = aI(e)),
                  KB(E.collected.items[F]?.id) && QA?.classList.add("accept");
              },
              release(F, e) {
                const O = aI(e);
                return O ? (Z(Number(O.dataset.hotkey), F), !0) : !1;
              },
            }
          : void 0,
        E.stage === "done" || E.stage === "bench" ? c : void 0,
      );
      if (u) {
        const F = document.createElement("div");
        (F.className = "hotbarHelp"),
          (F.innerHTML =
            "<strong>HOTBAR</strong> Drag to a slot or hover an item and press 1–8."),
          lA.panel.append(F, d),
          r();
      }
      const controls = document.createElement("div");
      controls.className = "cargoGuide";
      controls.textContent =
        "R rotates · Right-click splits" +
        (n ? " · Drag outside the pack to drop" : "");
      lA.panel.append(controls);
      if ((y.append(lA.panel, J), _.append(y), E.stage === "done")) {
        const F = document.createElement("div");
        if (
          ((F.className = "packNav"),
          (wA(
            F,
            j ? "Back to pack" : "Field crafting",
            T,
            !1,
            !j,
          ).dataset.packAction = j ? "back" : "field"),
          J.append(F),
          j)
        ) {
          wA(J, "Free grid", () => openField(), false, true);
          for (
            z(
              "Field crafting · " +
                E.hp +
                " HP · " +
                (E.bucket === "none"
                  ? "No bucket"
                  : E.amount(mV) + " empty · " + E.amount(RV) + " full"),
              "group",
            ),
              x("bench"),
              x("sounding"),
              x("drink"),
              z("Ladders · " + E.kits + " kits", "group"),
              x("salvage"),
              x("rungs"),
              E.network &&
                (z("Checkpoints · " + E.network.kits + " kits", "group"),
                x("ballast"),
                x("checkpoint"));
            y.nextSibling;

          )
            J.append(y.nextSibling);
          _.scrollTop = W;
          return;
        }
      }
      J.prepend(questLog(E));
      if (E.stage === "done") {
        if (!E.atLift && (E.inMine || E.y > t * Y))
          wA(_, "Stuck? Emergency retrieval", () => D("rescue"));
      }
      p();
      if (E.looseCount)
        z(
          E.looseCount +
            " on the ground · Make room and walk over them to collect." +
            (E.inMine ? " Lost on extraction." : ""),
          "order",
        );
      for (; y.nextSibling; ) J.append(y.nextSibling);
      if (
        (E.awayReport && z(E.awayReport, "order"),
        E.career.recycled && z("Biomass × 1 · Personal effects", "fine"),
        E.career.link &&
          z("Live-D · " + E.career.title + " · Drill time −25%", "fine"),
        (E.works.active || E.works.crushers.length) &&
          z(
            "Verksta · " +
              E.works.ore +
              " copper · " +
              E.works.stored(HA) +
              " gold · " +
              E.works.stock +
              " ingots · " +
              E.works.partsReady +
              " parts · " +
              (E.works.blocksReady + E.works.aggregateReady) +
              " blocks · " +
              E.works.statusAt(E.productionRate),
            "order",
          ),
        E.recovered.size)
      ) {
        z("Salvaged logs · " + E.recovered.size + "/" + UM.length, "group");
        for (const F of E.recovered) {
          const e = Cq[F];
          z(e.name + " · " + nV[e.key][1].name, "order"),
            z(e.note),
            F === "ridge" && XQ(!1, _),
            F === "glass" && _.append(bQ());
        }
      }
      if (E.finds) {
        z("Expedition finds · " + E.finds + "/" + hg.length, "group");
        for (const [F, e] of hg.slice(0, E.finds).reverse())
          z(F, "order"), z(e);
      }
      if (E.stage === "done") {
        const F = document.createElement("details");
        (F.className = "packHelp"),
          (F.innerHTML =
            "<summary>Building controls</summary>Make a folding bench in Field crafting with 1 wood and 2 scrap. Use it to saw logs and craft ladders. Equip a stack and click to place one piece. To build a line, start within 5 blocks and drag. Blue sections are free. Green shows new pieces. Red marks the first stop. Release to build or press Esc to cancel.<br><br>" +
            "Drag ladders straight up or down. Climb with W or S. Platforms cost 1 plank each and stay level. Press S to drop through. Craft construction kits at the bench after building Verksta. Drag pipes and tubes around one corner. With shelves selected, click a nearby shelf to open it or drag from it to extend. Place machines one at a time.<br><br>" +
            "<strong>Dismantle</strong> · Right-click to recover one piece. To recover a line, right-drag, hold Shift and left-drag, or select Remove and drag. Start within 5 blocks. Release to pack the orange pieces or press Esc to cancel. A gap, a different material, a protected piece, an occupied shelf, moving freight or a full pack stops the line.<br><br>" +
            "You can recover solid blocks you place now, even after sand or gravel falls. Drill older blocks and natural terrain. Pack benches one at a time. Empty both lockers before recycling a LIVE-A room. Hold left click with the hand selected or use Remove on the room or a spent pod to recover scrap."),
          _.append(F);
      }
      z(
        g
          ? "Autosave on this device"
          : "Browser storage unavailable · Session only",
        "fine",
      ),
        L();
    } else if (A === "wreck") {
      const c = Cq[E.zone],
        [Z, r] = nV[c.key];
      (SV("eyebrow").textContent =
        bM[E.zone] + " · " + Math.round(E.y / Y - t) + " m"),
        (SV("counterTitle").textContent = c.name),
        z(c.note, "wreckNote"),
        E.zone === "ridge" &&
          ((wA(_, "Boot old computer · C", C).id = "bootPC"), XQ(!0, _)),
        E.zone === "glass" && _.append(bQ()),
        z(
          "Engineering file · " +
            (E.recovered.has(E.zone) ? "Copied" : "Readable"),
          "group",
        ),
        R(c.key, "wreck"),
        E.levelOf(c.key) < 2 &&
          z(
            E.levelOf(c.key)
              ? "Assemble at your folding bench."
              : "You can copy this now. Install " +
                  Z.name +
                  " from Nia’s plan before assembly.",
            "fine",
          ),
        E.recovered.has(E.zone)
          ? z(
              E.zone === "ridge"
                ? "Blueprint, crew log, and requisition saved in your backpack."
                : "Blueprint and crew log saved in your backpack.",
              "order",
            )
          : (wA(
              _,
              "Copy blueprint · E",
              () => {
                E.recoverPlan() && (B("perfect"), K(r.name + " recovered"));
              },
              !1,
              !0,
            ).id = "copyPlan");
    } else if (A === "map" || A === "relay") {
      const c = E.target;
      if (A === "map") {
        m.hidden = true;
        mountSurvey(_, E);
      }
      if (c && E.atStation && E.distress) {
        if (
          (U(),
          (SV("eyebrow").textContent = "Finn Vägen · Survey crew"),
          (SV("counterTitle").textContent = "One seat left"),
          w === "dispatch")
        ) {
          z(
            "The lift will take the survey data. Finn will be reassigned to the underground crew permanently.",
            "order",
          ),
            wA(_, "Carry data · 95 ¤ on return", () => {
              E.resolveCall(!1) &&
                ((w = null), K("Bring the data to the lift"));
            }),
            wA(_, "Go back", () => D(null), !1, !0);
          return;
        }
        z(
          "“Hello? I’m the voice on that tape. If I clock out now, they’ll send the cage down for my tools. Any chance I can ride up with you?”",
        ),
          E.career.link < 2
            ? (z(
                "Bring Finn to the lift. You forgo the Glass Hollow fee. Finn can help run Verksta.",
                "order",
              ),
              wA(
                _,
                "I’ll walk you back",
                () => {
                  E.resolveCall(!0) && (EA.close(), V());
                },
                !1,
                !0,
              ))
            : z(
                "Live-D has reserved the second seat for the survey recorder. Emergency transport is under dispatch control.",
                "order",
              ),
          wA(_, "Review data shipment · 95 ¤", () => D("dispatch")),
          z("You can leave this call open and come back later.", "fine");
      } else
        c &&
          E.atStation &&
          !E.logged &&
          (z(
            "A brass plate reads “Live-A · Survey”. A voice calls out on a loop. Nobody answers.",
          ),
          wA(
            _,
            "Recover transmission · " + c.fee + " ¤ on return",
            () => {
              E.logStation() &&
                (B("call"), K("Recorder packed · Return to the lift"));
            },
            !1,
            !0,
          ));
      E.escort
        ? z("Finn is with you. Head for the lift together.", "order")
        : E.dispatch
          ? z("Recorder secured. Finn stays below when you ride up.", "order")
          : E.pending
            ? (z(
                E.logs
                  ? E.zone === "glass"
                    ? "“The azurite grows where the cooling pipes leak. If you hear it sing, get out.”"
                    : "“We’re marking every chamber. Look for the green lights. Keep a ladder in your pack.”"
                  : "“Tell dispatch the survey crew is still down here. They’ve started listing us as equipment.”",
              ),
              z(
                "Return the recorder to earn " +
                  E.pending +
                  " ¤" +
                  (!E.network && !E.logs ? " and unlock Glass Hollow." : "."),
                "order",
              ))
            : E.logged && E.career.assignedTrip === E.trip && E.zone === "glass"
              ? z("“Can you at least tell Bea I’m still down here?”", "order")
              : E.logged &&
                (z(
                  E.logs === 1
                    ? "“If anyone hears this, tell dispatch the survey crew is still down here. They’ve started listing us as equipment.”"
                    : E.zone === "glass"
                      ? "“That glass grows where the cooling pipes leak. If you hear it sing, get out.”"
                      : "“We’re marking every chamber. Look for the green lights. Keep a ladder in your pack.”",
                ),
                z(
                  E.logs === 1
                    ? "Survey filed. The relay code unlocks upgrades in the work yard."
                    : "Transmissions recovered · " + E.logs,
                  "order",
                )),
        E.network
          ? z(
              "Town · " +
                E.toLift +
                " · " +
                E.network.kits +
                " checkpoint kits",
              "fine",
            )
          : E.atLift
            ? wA(_, "Return with cargo", H)
            : z(
                E.toLift + " · " + E.kits + " ladder sections available",
                "group",
              );
    } else if (A === "lift")
      if (E.network) {
        const c = E.atStop;
        (SV("eyebrow").textContent = "Mellanland · Lift network"),
          (SV("counterTitle").textContent = c ? "Checkpoint" : "Town lift");
        const Z = (r) => {
          B(r ? "survival" : "silence"), EA.close(), V();
        };
        if (c) {
          let r = function () {
            (c.name = J.value.trim()), K("Checkpoint saved");
          };
          z(MB(c) + " · " + (c.y - t) + " m deep", "group"),
            z("Your pack travels with you. The mine stays as you left it."),
            E.escort && z("Finn has a seat on the way up.", "order"),
            E.pending &&
              z("Survey pay · +" + E.pending + " ¤ on arrival.", "order"),
            (wA(
              _,
              "Ride to town · E",
              () => {
                E.returnHome() && Z(!0);
              },
              !E.network.safe(E, c),
              !0,
            ).id = "rideHome");
          const y = document.createElement("div");
          y.className = "stopName";
          const J = document.createElement("input");
          (J.type = "text"),
            (J.maxLength = 24),
            (J.placeholder = "Name this checkpoint"),
            (J.ariaLabel = J.placeholder),
            (J.value = c.name),
            y.append(J),
            (J.onkeydown = (n) => {
              n.key === "Enter" && (n.preventDefault(), r());
            }),
            wA(y, "Rename", r),
            _.append(y);
        } else {
          z("Installed checkpoints · " + E.network.stops.length, "group"),
            E.network.stops.length ||
              (z(
                "Walk east past Bea’s greenhouse. Dig down and place a checkpoint wherever you want to return.",
              ),
              z(
                "Tab · Equip Checkpoint, then click a dry floor at least 2 m down.",
                "order",
              ));
          for (const r of E.network.stops) {
            const y = E.network.safe(E, r),
              J = VB(
                "checkpoint",
                MB(r),
                r.y - t + " m deep · " + r.x + " E" + (y ? "" : " · Blocked"),
              );
            wA(
              J,
              "Ride down",
              () => {
                E.rideTo(r) && Z(!1);
              },
              !y,
              !0,
            );
          }
          z("G · Survey map and relay bearings", "fine"),
            wA(_, "Shuttle to quarters", G);
        }
      } else if (E.inMine)
        z(
          E.escort
            ? "Finn is aboard. Next stop, Verksta."
            : E.pending
              ? "Recorder aboard · +" + E.pending + " ¤ on arrival."
              : "Your pack goes up with you. Leaving retires this cave.",
        ),
          E.looseCount &&
            z(E.looseCount + " loose items will be left behind.", "order"),
          (wA(_, "Return with cargo", H, !E.atLift, !0).id = "rideHome"),
          wA(_, "Stay in the cave · Esc", () => EA.close());
      else if (!E.copperDrill)
        z("Live-A · Shaft sealed", "order"),
          z(
            "Find copper at 6–10 m under the wild ground east of the greenhouse. Check the cavern for salvage.",
          ),
          z(
            E.niaPresent
              ? E.blueprints.has("copper")
                ? "Craft the drill at your folding bench with 3 copper ingots from Verksta."
                : "Buy the copper drill blueprint from Nia for " +
                  nV.copper[0].price +
                  " ¤. Craft it at your bench with 3 copper ingots."
              : E.bucket === "none"
                ? "Finish the bucket at your bench, then visit Mos at freight."
                : "Call Nia at the freight chute for a drill upgrade.",
            "fine",
          ),
          wA(_, "Shuttle to quarters", G);
      else {
        E.trip ||
          z(
            "Your copper drill can break the rock seal on the old Live-A shaft.",
            "order",
          );
        const c = !E.hasOreSpace,
          Z = E.credits < tE;
        z(
          "Dive " +
            (E.trip + 1) +
            " · " +
            tE +
            " ¤ per descent. Return here on foot to bring up your haul.",
        ),
          z(
            "Heat vents from " +
              _A.dive.rift +
              " m. Arcs from " +
              _A.dive.deep +
              " m. Death costs your whole pack and any unpaid fee.",
            "fine",
          ),
          z(
            "Ladder supply · " +
              E.kits +
              " sections. Craft ladders at your bench or use scrap in your pack.",
            "order",
          ),
          Z &&
            z(
              "Short on fare? Mos buys salvage and fill. Dig free past Bea’s greenhouse.",
              "order",
            ),
          c &&
            z(
              "No room for ore. Sell, craft, or drop a stack before descending.",
              "order",
            ),
          wA(
            _,
            (E.trip
              ? "Rootwild · Descend · "
              : "Clear shaft & descend · Rootwild · ") +
              tE +
              " ¤",
            () => H(),
            c || Z,
            !0,
          ),
          z(
            "Biomass and scrap under the roots. Copper starts at 18 m. Find a lost recorder for 45 ¤. G opens your map.",
            "fine",
          ),
          E.recovered.has("ridge") ||
            z(
              "Missing freight crawler · Cargo harness II · Check the map for a lead.",
              "wreckNote",
            ),
          E.logs
            ? (wA(
                _,
                "Glass Hollow · " +
                  (E.career.outcome === "missing" ? "SOS" : "Descend") +
                  " · " +
                  tE +
                  " ¤",
                () => H("glass"),
                c || Z,
              ),
              z(
                E.career.outcome === "missing"
                  ? "Someone is calling from the deep relay."
                  : "Deeper relay · 95 ¤ · Rich azurite seams",
                "fine",
              ),
              E.recovered.has("glass") ||
                z(
                  "Missing boring rig · Drill motor II · Check the map for a lead.",
                  "wreckNote",
                ))
            : z("Bring back a recorder to unlock Glass Hollow.", "order"),
          E.career.outcome === "home" &&
            z("Finn is at Verksta, just east of the lift.", "order"),
          wA(_, "Shuttle to quarters", G),
          z(
            "Your cabin is west of the freight chute. Check the mail or review offers from Live-D.",
            "fine",
          );
      }
    else {
      z(
        "This replaces your saved shift, including your terrain, cargo, statistics, and upgrades.",
      ),
        wA(
          _,
          "Start new shift",
          () => {
            EA.close(), q();
          },
          !1,
          !0,
        ),
        wA(_, "Keep playing", () => EA.close()),
        z("Playtest start · Live Wires", "group"),
        z("Norrsken Deep · 577 m. Watch the two arc nodes from the ladder. Platforms let an arc through. Solid cover stops it.", "fine"),
        wA(_, "Start at the arc nodes", () => {
          EA.close();
          M(arcTrialStart());
        }),
        z("Playtest starts · Clock In", "group"),
        z("Replace this shift at the DRAIN fork, the personnel clock, or the end of the pipe. Use E or click with Hand.", "fine"),
        wA(_, "Start at DRAIN", () => {
          EA.close();
          M(lineStart("drain"));
        }),
        wA(_, "Start at the personnel clock", () => {
          EA.close();
          M(lineStart("clock"));
        }),
        wA(_, "Start at the end plate", () => {
          EA.close();
          M(lineStart("plate"));
        }),
        z("Playtest starts · The refrigeration line", "group"),
        z("Replace this shift at 2,000 m. Jump east to the blue pipe, then hold S. Follow the amber brackets to 2,500 m.", "fine"),
        wA(_, "Start at the ice shelf", () => {
          EA.close();
          M(iceShelfStart());
        }),
        z("Start beside a compressor. Stand at the wheel and press E. Heat releases water. Cold needs water to make a bridge.", "fine"),
        refrigerationLayout(6).forEach(p =>
          wA(_, "Start at " + p.name, () => {
            EA.close();
            M(iceShelfStart(p.id));
          })),
        z("Playtest start · Follow the seam", "group"),
        z("Replace this shift at 37 m. Hold D through five copper faces. Listen for the motor picking up speed. Cut left for the fossil.", "fine"),
        wA(_, "Start at the hanging gravel", () => {
          EA.close();
          M(streambedStart());
        }),
        z("Playtest starts · Broken freight lines", "group"),
        z(
          "Replace this shift at a broken crossing. Jump or bridge the gap. Look below the far lip for stranded cargo. Press E at each locker and hold S on the striped hatch.",
          "fine",
        ),
        ["time", "air", "cold"].forEach((kind, index) =>
          wA(_, "Start at D-0" + (index + 1) + " · " + eE[kind], () => {
            EA.close();
            M(deepWorksStart(kind));
          })),
        z("Playtest start · Sleeper to Åsby", "group"),
        z(
          "Replace this shift at the lift with channel 18 on air. Watch the viaduct and listen for the night train. Press E to try the other broadcasts.",
          "fine",
        ),
        wA(_, "Start Sleeper to Åsby", () => {
          EA.close();
          M(sleeperTrialStart());
        }),
        z("Playtest start · Channel surfing", "group"),
        z(
          "Replace this shift at the lift with the lake on air. Press E, open the broadcast receiver, and pick a destination.",
          "fine",
        ),
        wA(_, "Start channel surfing", () => {
          EA.close();
          M(surfTrialStart());
        }),
        z("Playtest start · Back on the air", "group"),
        z(
          "Replace this shift at the lift after inspecting Line 13. Press E, open the broadcast receiver, and select 13 to bring the lake back.",
          "fine",
        ),
        wA(_, "Start back on the air", () => {
          EA.close();
          M(airTrialStart());
        }),
        z("Playtest start · System sounds", "group"),
        z(
          "Replace this shift at the lift as Channel 13 fails. Turn sound on, watch the tree above Finn, and listen for the last error sticking.",
          "fine",
        ),
        wA(_, "Start at System Sounds", () => {
          EA.close();
          M(systemTrialStart());
        }),
        z("Playtest start · Channel 13", "group"),
        z(
          "Replace this shift beside Finn at Verksta as the lake disappears. Watch the sky, then press F to talk to him. Use E to advance.",
          "fine",
        ),
        wA(_, "Start at Channel 13", () => {
          EA.close();
          M(channelTrialStart());
        }),
        z("Playtest start · The little boat", "group"),
        z(
          "Replace this shift beside Bea as the lake disappears. Look for a yellow !, press F to talk, and use E to advance. Walk west to the freight handset.",
          "fine",
        ),
        wA(_, "Start by Bea · Finn home", () => {
          EA.close();
          M(boatTrialStart());
        }),
        wA(_, "Start by Bea · Recorder only", () => {
          EA.close();
          M(boatTrialStart(false));
        }),
        z("Playtest start · Stuck on repeat", "group"),
        z(
          "Replace this shift under the tree with Finn. Listen for a bird, then walk right to the lift. Watch the sky and count the repeats.",
          "fine",
        ),
        wA(_, "Start by the lift path", () => {
          EA.close();
          M(repeatTrialStart());
        }),
        z("Playtest start · Across the lake", "group"),
        z(
          "Replace this shift on the grassy ledge with Finn. Listen for a bird on the far bank. Walk right to the ladder or continue to the lift.",
          "fine",
        ),
        wA(_, "Start by the lake", () => {
          EA.close();
          M(lakeTrialStart());
        }),
        z("Playtest start · Mill noise", "group"),
        z(
          "Replace this shift beside Finn. Walk left to the lift and stop. Listen as the lake fails, then take the lift down to the mess hall.",
          "fine",
        ),
        wA(_, "Start by the mill", () => {
          EA.close();
          M(millTrialStart());
        }),
        z("Playtest start · Soot moths", "group"),
        z(
          "Replace this shift in the meadow. Watch the butterflies and flowers as the sky fails.",
          "fine",
        ),
        wA(_, "Start by the butterflies", () => {
          EA.close();
          M(mothsTrialStart());
        }),
        z("Playtest start · Ashfall", "group"),
        z(
          "Replace this shift in the clearing. Both surveys are in. Watch the trees for six seconds.",
          "fine",
        ),
        wA(_, "Start at ashfall", () => {
          EA.close();
          M(ashfallTrialStart());
        }),
        z("Playtest start · Deadwood", "group"),
        z(
          "Replace this shift beside a tree. Hold left click on the trunk for three swings. Watch the crown.",
          "fine",
        ),
        wA(_, "Start at the tree", () => {
          EA.close();
          M(deadwoodTrialStart());
        }),
        z("Playtest start · Dead air", "group"),
        z(
          "Replace this shift at the 89 m checkpoint. Follow the violet cable east. Listen for a bird.",
          "fine",
        ),
        wA(_, "Start at the broadcast station", () => {
          EA.close();
          M(broadcastTrialStart());
        }),
        z("Playtest starts · Surface signal", "group"),
        z(
          "Either start replaces this shift. Export first to keep a copy. Walk right with Finn to the town lift to file the surveys. Hold S at the ladder to descend and W to return.",
          "fine",
        ),
        z(
          "Rootwild is already filed. Bring the Glass Hollow survey home and watch the lake.",
          "fine",
        ),
        wA(_, "Start at the signal fault", () => {
          EA.close();
          M(signalTrialStart());
        }),
        z(
          "Carry both surveys to the lift together. The warning plays before the signal fails.",
          "fine",
        ),
        wA(_, "Start at both surveys", () => {
          EA.close();
          M(signalTrialStart(true));
        }),
        z("Playtest start · Drag to dismantle", "group"),
        z(
          "Replace this shift beside a platform bridge. Right-drag across the bridge, then hold Shift and left-drag along the shelves toward the copper. Select Remove and drag across the roof from the left. The older bricks start above the lantern.",
          "fine",
        ),
        wA(_, "Start at the dismantling site", () => {
          EA.close();
          M(removeTrialStart());
        }),
        z("Playtest start · Drag to build", "group"),
        z(
          "Replace this shift at the building site. Click the shelf to open it, or drag from it two spaces right. Press 2 and drag from the first empty space after the tube to the space above the terminal. Watch for three copper ingots. Press 3 and drag across the trench on the left.",
          "fine",
        ),
        wA(_, "Start at the building site", () => {
          EA.close();
          M(buildTrialStart());
        }),
        z("Playtest start · Ladders carry cargo", "group"),
        z(
          "Replace this shift beside the freight shaft. Drag from the rung at the end of the glass tube down six spaces to the floor, just left of the terminal. Watch Verksta send three copper ingots. Step left with A, hold S to descend, then press E to check the shelves.",
          "fine",
        ),
        wA(_, "Start at the freight ladder", () => {
          EA.close();
          M(freightTrialStart());
        }),
        z("Playtest start · Faster ladders", "group"),
        z(
          "Replace this shift at the top of a 300 m ladder. Hold S to descend and W to climb. Press E at the top to fit the Ladder counterweight with 3 Pavers and 2 Scrap, or start with it installed.",
          "fine",
        ),
        wA(_, "Start at the 300 m ladder", () => {
          EA.close();
          M(ladderTrialStart());
        }),
        wA(_, "Start with the counterweight", () => {
          EA.close();
          M(ladderTrialStart(true));
        }),
        z("Playtest start · A theme for every biome", "group"),
        z(
          "Replace this shift at the town lift. Press E and choose a layer to hear its theme. At each checkpoint, press E twice to ride back to town.",
          "fine",
        ),
        wA(_, "Start the biome tour", () => {
          EA.close();
          M(biomeTourStart());
        }),
        z("Playtest start · Music for the descent", "group"),
        z(
          "Replace this shift at the ladder beside the town lift. Hold S to descend to 14 m, then W to climb. Listen for the change at 9 m down and 5 m up. Press E at the bottom to ride back.",
          "fine",
        ),
        wA(_, "Start at the soundcheck ladder", () => {
          EA.close();
          M(soundcheckStart());
        }),
        z("Playtest start · The first 100 m", "group"),
        z(
          "Replace this shift at the LIVE-A hatch or a shallow copper outcrop with 27 Dirt to sell back in town.",
          "fine",
        ),
        wA(_, "Start at the ration hatch", () => {
          EA.close();
          M(NA.hatchStart(6));
        }),
        wA(_, "Start at the copper fork", () => {
          EA.close();
          M(NA.forkStart());
        }),
        z("Playtest start · The first kilometre", "group"),
        z(
          "Replace this shift at 996 m. Walk right to cross the survey line. Slot 7 holds the vibration sensor.",
          "fine",
        ),
        wA(_, "Start at 996 m", () => {
          EA.close();
          M(NA.kilometreStart());
        }),
        z(
          "Replace this shift at 1,265 m with steel, Motor II, contacts and a prepared line. Return with plates for Nia’s plan.",
          "fine",
        ),
        wA(_, "Start at the wolfram seam", () => {
          EA.close();
          M(NA.kilometreStart(true));
        }),
        z("Playtest start · Dispatch Yard", "group"),
        z(
          "Replace this shift at the west pigeonhole with a steel drill and vibration sensor. Press E to travel as freight.",
          "fine",
        ),
        wA(_, "Start at Dispatch Yard", () => {
          EA.close();
          M(NA.dispatchStart());
        }),
        z("Playtest start · Silver", "group"),
        z(
          "Replace this shift above a silver seam with a copper drill and a vibration sensor in slot 7.",
          "fine",
        ),
        wA(_, "Start at the silver seam", () => {
          EA.close();
          M(NA.silverStart());
        }),
        z("Playtest start · Drowned Works", "group"),
        z(
          "Replace this shift at Pump 04 with a steel drill, pump, pipes, valves and drinks. Drain to 75% to release the service hatch.",
          "fine",
        ),
        wA(_, "Start at Pump 04", () => {
          EA.close();
          M(NA.drownedStart());
        }),
        z("Playtest start · Short rations", "group"),
        z(
          "Replace this shift at the bench with 45 HP, tomatoes, drinks and water supplies. Slots 7 and 8 are ready.",
          "fine",
        ),
        wA(_, "Start with short rations", () => {
          EA.close();
          M(NA.rationsStart());
        }),
        z("Playtest start · The Second Drill", "group"),
        z(
          "Replace this shift at the Bellstone gallery with a copper drill and supplies for Room for Two.",
          "fine",
        ),
        wA(_, "Start at The Second Drill", () => {
          EA.close();
          M(NA.secondDrillStart());
        }),
        z("Playtest start · Fractured ceiling", "group"),
        z(
          "Replace this shift beneath a marked ceiling with two iron braces. Fit one beside the pillar or stand clear.",
          "fine",
        ),
        wA(_, "Start at the fractured ceiling", () => {
          EA.close();
          M(NA.roofStart());
        }),
        z("Playtest start · Buried facilities", "group"),
        z(
          "Replace this shift beside a LIVE-A utility line. Follow its arrows into the mess hall. Press E beside a locker to search it.",
          "fine",
        ),
        wA(_, "Start at a LIVE-A line", () => {
          EA.close(), M(NA.facilityStart());
        }),
        z("Playtest start · Copper seam", "group"),
        z(
          "Replace this shift in a cave below the greenhouse. Follow the copper in the floor. Use your checkpoint kit to get home.",
          "fine",
        ),
        wA(_, "Start at a copper vein", () => {
          EA.close(), M(NA.copperStart());
        }),
        z("Playtest start · Stone shelf", "group"),
        z(
          "Replace this shift at the stone shelf with a checkpoint kit, 4 scrap, and a ladder to the surface. Equip the kit with Tab and click the rock beside you.",
          "fine",
        ),
        wA(_, "Start at the stone shelf", () => {
          EA.close(), M(NA.shelfStart());
        }),
        z("Playtest start · Short Rations", "group"),
        z(
          "Replace this shift at the cabin with the Live-A seeds and a working radio.",
          "fine",
        ),
        wA(_, "Start at Bea’s call", () => {
          EA.close(), M(NA.radioStart());
        }),
        z("Playtest start · Lost Crews", "group"),
        z(
          "Replace this shift at a wreck with the parts for its upgrade. A ladder leads back to the surface.",
          "fine",
        );
      for (const c of UM)
        wA(_, "Search the " + bM[c] + " wreck", () => {
          EA.close(), M(NA.wreckStart(c, !0));
        });
      z("Playtest start · Blueprints", "group"),
        z(
          "Start at Nia’s truck with 60 ¤, three copper ingots, and two scrap. Your bench is by the greenhouse. This replaces your shift.",
          "fine",
        ),
        wA(_, "Start at Nia’s truck", () => {
          EA.close(), M(NA.blueprintStart(!0));
        }),
        z("Playtest start · Verksta", "group"),
        z(
          "Replace this save with a building plot and factory supplies. Click the plot to build Verksta, then E to enter.",
          "fine",
        ),
        wA(_, "Start at Verksta", () => {
          EA.close(), M(NA.yardStart(!0));
        }),
        z("Playtest start · Company Time", "group"),
        z(
          "Start a new shift at your cabin with an upgraded drill, a running foundry, and the Glass Hollow distress call. This replaces your save. Export first to keep a copy.",
          "fine",
        ),
        wA(_, "Start at Company Time", () => {
          EA.close(), M(NA.companyStart(!0));
        }),
        z("Playtest start · Made by Hand", "group"),
        z(
          "Start outside Verksta with a working line, both protection blueprints, fuel, and all four deep ores. This replaces your shift.",
          "fine",
        ),
        wA(_, "Start with deep ores", () => {
          EA.close(), M(NA.partsStart(!0));
        }),
        z("Playtest starts · Fault Lines", "group"),
        z(
          "Each replaces your shift. You start beside a ladder to the surface, with 4 tomatoes in your pack.",
          "fine",
        );
      for (const c of [3, 4])
        wA(_, "Start in " + JQ[c], () => {
          EA.close(), M(NA.deepStart(c, !0));
        });
      L();
    }
    _.scrollTop = W;
  }
  function H(W = "ridge") {
    (E.inMine ? E.returnHome() : E.descend(W)) &&
      (B(E.inMine ? "silence" : "survival"), EA.close(), V());
  }
  P();
  EA.showModal();
  EA.querySelector(
    '#rideHome, #copyPlan, .planGrid [aria-pressed="true"], .relayBank [tabindex="0"]',
  )?.focus({ preventScroll: true });
  _.scrollTop = 0;
}
