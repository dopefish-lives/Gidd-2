class zD {
  inBeds = !1;
  belowDeck = !1;
  roll;
  constructor(A = Math.random) {
    this.roll = A;
  }
  falling = !1;
  spillCooldown = 0;
  frustrations = 0;
  blocked = !1;
  hurt = !1;
  lastTrip = 0;
  visit(A) {
    return this.hurt
      ? ((this.hurt = !1), "poor")
      : A.trip > this.lastTrip
        ? ((this.lastTrip = A.trip), "eating")
        : "darling";
  }
  recovered() {
    this.hurt = !0;
  }
  tick(A, V) {
    if (A.scene) return;
    A.needsCopper && !this.blocked && V("blocked"),
      (this.blocked = A.needsCopper);
    const q =
        A.stage === "done" &&
        !A.inMine &&
        A.x >= KA * Y &&
        A.x < (DA + 1) * Y &&
        A.y >= t * Y &&
        A.y <= (t + 4) * Y,
      g = A.growing > 0 || A.tomatoes > 0;
    if (g && q && !this.inBeds && A.y === t * Y && A.grounded) {
      const B = this.roll();
      B < 0.2 && V(B < 0.01 ? "flub" : "crops");
    }
    const M = q && A.y >= (t + 2) * Y;
    if (
      (g && M && !this.belowDeck && this.roll() < 0.2 && V("potatoes"),
      (this.inBeds = q),
      (this.belowDeck = M),
      this.spillCooldown > 0 && (this.spillCooldown -= YA),
      A.spilled &&
        (this.spillCooldown <= 0 &&
          V(++this.frustrations % 3 === 0 ? "mutter" : "fan"),
        (this.spillCooldown = 3)),
      (A.vy <= 0 || A.grounded) && (this.falling = !1),
      !this.falling && A.vy > 435 && !A.grounded)
    ) {
      this.falling = !0;
      const B = Math.floor(A.x / Y),
        Q = Math.floor(A.y / Y),
        C = [1, 2, 3, 4].every(
          (I) => !A.tile(B, Q + I) && !A.onLadder(B, Q + I),
        );
      V(C ? "plunge" : "fall");
    }
    for (const B of A.events)
      B.type === "impact" &&
        ((this.hurt = !0),
        V(
          A.hp <= 20
            ? "closeCall"
            : A.threat?.heat
              ? "heatPain"
              : this.roll() < 0.35
                ? "injury"
                : "ouch",
        )),
        B.type === "timber" && this.roll() < 0.44 && V("timber"),
        B.type === "jump" && V("hop"),
        B.type === "splash" && this.roll() < 0.01 && V("bork"),
        A.stage === "done" &&
          (B.type === "discover" &&
            (B.id === HA || B.id === VV) &&
            V("surprise"),
          B.type === "reward" &&
            (B.loot.has(CA) || B.loot.has(VV) || B.loot.has(HA)) &&
            V("mineral"));
  }
}
const rG = {
    "hop-5": "Hopp!",
    "hop-6": "Hupp",
    "hop-7": "Hopp",
    "hop-8": "Huh!",
    "hop-9": "Hupp!",
    "hop-10": "Hupp!",
    "hupp-2": "Huhupp!",
    "hop-11": "Hupp",
    "hop-12": "Hopp",
    "hop-13": "Upp!",
    "hop-14": "Hopp!",
    "hop-15": "Hupp",
    "hop-16": "Hopp",
    "hupp-3": "Hoppa!",
    "hop-17": "Hopp",
    "done-3": "Bra!",
    "done-4": "Jo då",
    "yes-2": "Ah",
    "fall-4": "Oj",
    "fall-5": "Oj då",
    "plunge-2": "Åh nej",
    "fall-6": "Oj!",
    "fall-7": "Oj oj",
    "done-5": "Så då",
    "fan-3": "Nä!",
    "fan-4": "Nä!",
    "yes-3": "Jo",
    "done-6": "Japp",
    "shout-2": "Va fan!",
    "fan-5": "Va fan",
    "fall-8": "Shit",
    "plunge-3": "Oh shit",
    "shout-3": "Helvete",
    "shout-4": "Helvete!",
    "mutter-2": "Jesus Kristus",
    "plunge-4": "Jesus Kristus!",
    "plunge-5": "Herre min getost och skapare",
    "surprise-2": "Det var som fan",
    "rant-2": "Vad i helvete",
    "fan-6": "Amen!",
    "fan-7": "Amen!",
    "mutter-3": "Åh, men…",
    "blocked-1": "Kom igen",
    "blocked-2": "Kom igen!",
    "blocked-3": "Kom igen!",
    "ouch-1": "Huva",
    "ouch-2": "Huvaligen",
    "mineral-2": "Men titta på fan",
    "rant-3": "Nämen för fan",
    "plunge-6": "Åh fy fan",
    "closeCall-1": "Åh, det var nära",
    "blocked-4": "Jahopp, då var det stopp",
    "fall-9": "Men jösses",
    "fan-8": "Nej, för sjutton",
    "surprise-3": "Dra på trissor",
    "surprise-4": "Åh fan",
    "wonderful-2": "Men satan vad fint",
    "yes-4": "Jävlar vad gött",
    "mineral-3": "Nämen titta på fan",
    "rig-1": "Nu snackar vi",
    "surprise-5": "Men se på tusan",
    "perfect-2": "Ja, det var inte illa pinkat",
    "surprise-6": "Det var ju som fan",
    "yes-5": "Det var inte dumt det",
    "perfect-3": "Inte illa",
    "rig-2": "Han har bett i sig, gamla Bosse!",
    "rig-3": "Här var det krut i bössan",
    "surprise-7": "Nämen!",
    "timber-1": "Jaha, där rök den",
    "surprise-8": "Nä, dra mig baklänges",
    "surprise-9": "Hörru, kolla in den där",
    "wonderful-3": "Det där var tamejfan det finaste jag sett",
    "timber-2": "Jahopp, där for den",
    "ouch-3": "Aj aj aj",
    "ouch-4": "Aj!",
    "ouch-5": "Aj!",
    "ouch-6": "Aj!",
    "rant-4": "Nämen vad i helvete nu då?",
    "heatPain-1": "Men vad ända in i det glödheta…",
    "mutter-4": "Sicket jävla elände",
    "blocked-5": "Nä, det där går aldrig",
    "seeds-1": "Jahopp",
    "seeds-2": "Jaha",
    "wonderful-4": "Vad fin",
    "rig-4": "Här är krut i gamla bössan",
    "jackpot-1": "Bingolotto!",
    "surprise-10": "Dra på trissor!",
    "rig-5": "Nu jävlar",
    "rig-6": "Ja, nu jävlar",
    "mast-1": "Lyssna på’n bara",
    "wonderful-5": "Fy fan vad fränt",
    "shout-5": "Fy fan",
    "seeds-3": "Jahopp",
    "mineral-4": "Men titta",
    "perfect-4": "Lysande, Sickan",
    "dll-1": "Bajs!",
    "dll-2": "Bajs!",
    "snack-1": "Som jordgubbar som plumsar ner i mjölk",
  },
  xE = {
    welcome: {
      speaker: "Live-D",
      label: "Welcome to your new employment",
      where: "Original promotion greeting · Archive",
      takes: 1,
    },
    landed: {
      speaker: "Live-D",
      label: "Landing successful",
      where: "Original landing greeting · Archive",
      takes: 1,
    },
    viable: {
      speaker: "Live-D",
      label: "Please remain economically viable",
      where: "Short of lift fare",
      takes: 1,
    },
    absence: {
      speaker: "Live-D",
      label: "Your absence has been noted",
      where: "Return after 30 seconds away",
      takes: 1,
    },
    restored: {
      speaker: "Live-D",
      label: "Productivity restored",
      where: "Restart a previously used furnace",
      takes: 1,
    },
    injury: {
      speaker: "Live-D",
      label: "Personal injury detected",
      where: "Impact damage",
      takes: 1,
    },
    silence: {
      speaker: "Live-D",
      label: "Please enjoy your allocated silence",
      where: "Descend in the lift",
      takes: 1,
    },
    survival: {
      speaker: "Live-D",
      label: "Congratulations on your continued survival",
      where: "Ride back to the surface",
      takes: 1,
    },
    consent: {
      speaker: "Live-D",
      label: "Consent recorded",
      where: "Accept the motor link",
      takes: 1,
    },
    replacement: {
      speaker: "Live-D",
      label: "Thank you for your replacement",
      where: "Delegate emergency transport",
      takes: 1,
    },
    freight: {
      speaker: "Mos",
      label: "What have you got for me?",
      where: "Open the freight chute",
      takes: 1,
    },
    payday: {
      speaker: "Mos",
      label: "Now we’re talking!",
      where: "Valuable sale",
      takes: 1,
    },
    scrap: {
      speaker: "Mos",
      label: "I’ve seen worse",
      where: "Sell scrap",
      takes: 1,
    },
    business: {
      speaker: "Mos",
      label: "Pleasure doing business",
      where: "Sell a stack at the freight chute",
      takes: 1,
    },
    fill: {
      speaker: "Mos",
      label: "That’s practically money!",
      where: "Sell dirt at the freight chute",
      takes: 1,
    },
    empty: {
      speaker: "Mos",
      label: "Absolutely worthless",
      where: "Visit freight with nothing to sell",
      takes: 1,
    },
    lot: {
      speaker: "Mos",
      label: "I’ll take the lot",
      where: "Sell a mixed pack",
      takes: 1,
    },
    small: {
      speaker: "Mos",
      label: "Don’t spend it all at once",
      where: "Small sale",
      takes: 1,
    },
    rare: {
      speaker: "Mos",
      label: "You found that WHERE?",
      where: "Bring azurite to freight",
      takes: 1,
    },
    mechanic: {
      speaker: "Nia",
      label: "What’s broken?",
      where: "Visit Nia’s blueprint shop",
      takes: 2,
    },
    expensive: {
      speaker: "Nia",
      label: "Oh, that’s expensive",
      where: "Visit with enough for a major upgrade",
      takes: 1,
    },
    handOver: {
      speaker: "Nia",
      label: "Give it here",
      where: "Buy a cargo harness blueprint",
      takes: 1,
    },
    probably: {
      speaker: "Nia",
      label: "There. Probably.",
      where: "Buy a scanner blueprint",
      takes: 1,
    },
    normal: {
      speaker: "Nia",
      label: "That’s supposed to do that",
      where: "Visit after taking damage",
      takes: 1,
    },
    power: {
      speaker: "Nia",
      label: "More power, you say?",
      where: "First drill motor",
      takes: 1,
    },
    industrial: {
      speaker: "Nia",
      label: "Industrial grade, baby!",
      where: "Second drill motor",
      takes: 1,
    },
    bong: {
      speaker: "Nia",
      label: "Now that’s a proper böng",
      where: "First press stroke",
      takes: 1,
    },
    standBack: {
      speaker: "Nia",
      label: "I wouldn’t stand there",
      where: "Install a furnace",
      takes: 1,
    },
    spare: {
      speaker: "Nia",
      label: "You didn’t need that bit anyway",
      where: "Lift a furnace or press",
      takes: 1,
    },
    cyber: {
      speaker: "Nia",
      label: "The flesh bone’s connected to the…",
      where: "Hydraulic legs",
      takes: 1,
    },
    look: {
      speaker: "Bea",
      label: "Well, look at you!",
      where: "Bea leaves her pod",
      takes: 2,
    },
    darling: {
      speaker: "Bea",
      label: "There you are, darling",
      where: "Revisit Bea",
      takes: 2,
    },
    poor: {
      speaker: "Bea",
      label: "Oh, you poor thing",
      where: "Talk after a rough shift",
      takes: 2,
    },
    crops: {
      speaker: "Bea",
      label: "Mind the tomatoes",
      where: "Cross the greenhouse while tomatoes are growing",
      takes: 3,
    },
    potatoes: {
      speaker: "Bea",
      label: "Watch the potatoes",
      where: "Drop into the greenhouse",
      takes: 2,
    },
    flub: {
      speaker: "Bea",
      label: "Mind the…",
      where: "Rare greenhouse mix-up · 1%",
      takes: 1,
    },
    goodness: {
      speaker: "Bea",
      label: "Oh, for goodness’ sake",
      where: "Alternate take · Drill in town",
      takes: 1,
    },
    clever: {
      speaker: "Bea",
      label: "Aren’t you clever?",
      where: "Finish the exit ladder",
      takes: 1,
    },
    duktig: {
      speaker: "Bea",
      label: "Så duktig",
      where: "Alternate take · Report back to Bea",
      takes: 1,
    },
    big: {
      speaker: "Bea",
      label: "That’s a big one",
      where: "Alternate take · Expose the gold seam",
      takes: 1,
    },
    putBack: {
      speaker: "Bea",
      label: "Put it back!",
      where: "Alternate take · Drill through the greenhouse floor",
      takes: 3,
    },
    government: {
      speaker: "Bea",
      label: "Good enough for government work",
      where: "Alternate take · Patch the hole",
      takes: 1,
    },
    eating: {
      speaker: "Bea",
      label: "Have you been eating?",
      where: "Visit Bea after an expedition",
      takes: 1,
    },
    hop: { speaker: "Bosse", label: "Hupp!", where: "Jump", takes: 17 },
    fall: {
      speaker: "Bosse",
      label: "Oj oj oj!",
      where: "Long fall",
      takes: 9,
    },
    plunge: {
      speaker: "Bosse",
      label: "Oh, shit!",
      where: "Very long fall",
      takes: 6,
    },
    surprise: {
      speaker: "Bosse",
      label: "Nämen!",
      where: "Spot gold or azurite",
      takes: 10,
    },
    yes: { speaker: "Bosse", label: "Yes!", where: "Collect ingots", takes: 5 },
    bork: {
      speaker: "Bosse",
      label: "Börk",
      where: "Splash into water · 1%",
      takes: 2,
    },
    hupp: {
      speaker: "Bosse",
      label: "Huppalupp!",
      where: "Place a ladder",
      takes: 3,
    },
    wonderful: {
      speaker: "Bosse",
      label: "Underbart",
      where: "Build Verksta",
      takes: 5,
    },
    perfect: {
      speaker: "Bosse",
      label: "Perfa",
      where: "Craft a kit",
      takes: 4,
    },
    done: {
      speaker: "Bosse",
      label: "Sådär ja",
      where: "Place dirt or split wood",
      takes: 6,
    },
    mineral: {
      speaker: "Bosse",
      label: "Mmm, mineral",
      where: "Mine a mineral vein",
      takes: 4,
    },
    clunk: {
      speaker: "Bosse",
      label: "Kabrönk!",
      where: "Install a press",
      takes: 1,
    },
    fan: {
      speaker: "Bosse",
      label: "Fan…",
      where: "Overfilled pack",
      takes: 8,
    },
    shout: {
      speaker: "Bosse",
      label: "FAN!",
      where: "Emergency retrieval with a light pack",
      takes: 5,
    },
    rant: {
      speaker: "Bosse",
      label: "Men det var då…",
      where: "Emergency retrieval with a heavy pack",
      takes: 4,
    },
    mutter: {
      speaker: "Bosse",
      label: "Men det var då… (mutter)",
      where: "Repeatedly run out of pack space",
      takes: 4,
    },
    blocked: {
      speaker: "Bosse",
      where: "Drill blocked by grey rock",
      label: "Drill blocked by grey rock",
      takes: 5,
    },
    ouch: {
      speaker: "Bosse",
      where: "Take damage",
      label: "Take damage",
      takes: 6,
    },
    closeCall: {
      speaker: "Bosse",
      where: "Survive on low health",
      label: "Survive on low health",
      takes: 1,
    },
    rig: {
      speaker: "Bosse",
      where: "Install an upgrade at the bench",
      label: "Install an upgrade at the bench",
      takes: 6,
    },
    timber: {
      speaker: "Bosse",
      where: "Fell a tree",
      label: "Fell a tree",
      takes: 2,
    },
    heatPain: {
      speaker: "Bosse",
      where: "Burnt by a vent",
      label: "Burnt by a vent",
      takes: 1,
    },
    seeds: {
      speaker: "Bosse",
      where: "Original seed packet reaction · Archive",
      label: "Find the Live-A seed packet",
      takes: 3,
    },
    jackpot: {
      speaker: "Bosse",
      where: "Salvage the survey rig",
      label: "Salvage the survey rig",
      takes: 1,
    },
    mast: {
      speaker: "Bosse",
      where: "Bring the antenna online",
      label: "Bring the antenna online",
      takes: 1,
    },
    dll: {
      speaker: "Bosse",
      where: "Launch an old game",
      label: "Launch an old game",
      takes: 2,
    },
    snack: {
      speaker: "Bosse",
      where: "Eat a tomato",
      label: "Eat a tomato",
      takes: 1,
    },
    mum: {
      speaker: "Bosse",
      label: "Hälsa till morsan",
      where: "Play the prewar message at the cabin",
      takes: 1,
    },
  },
  TB = Object.keys(xE);
TB.reduce((E, A) => E + xE[A].takes, 0);
function HD(E) {
  return Array.from({ length: xE[E].takes }, (A, V) => E + "-" + (V + 1));
}
function yG(E, A, V, q) {
  const g = document.getElementById("voiceArchive"),
    M = (R) => document.getElementById(R),
    B = M("cast"),
    Q = M("takes"),
    C = M("playStatus"),
    I = M("voiceVolume"),
    o = M("playSide"),
    i = M("archiveMute"),
    h = [...new Set(TB.map((R) => xE[R].speaker))],
    w = TB.flatMap((R) =>
      HD(R).map((j, T) => ({
        ...xE[R],
        label: rG[j] ?? xE[R].label,
        file: j,
        number: T + 1,
      })),
    ),
    D = {
      promotion: "Accept the promotion",
      planet: "Land on Mellanland",
      wood: "Assemble STUGA",
      serial: "Inspect the antenna",
      vouchers: "Restore the signal",
      shaft: "Reach the Live-A shaft",
      expiry: "Inspect the ration locker",
      lunch: "Find the seed packet",
      call: "Read the back of the packet",
      offer: "Bea offers the greenhouse job",
      sure: "Accept the job",
      town: "Try drilling in town",
      seam: "Expose the gold seam",
      hole: "Mine the gold",
      toss: "Repair the greenhouse floor",
      unpack: "Collect the folded bench",
      rungs: "Place the bench",
      packBench: "Craft the ladder sections",
      beds: "Fold the bench",
      planted: "Install all three beds",
      water: "Report back to Bea",
    },
    U = [
      ...Object.keys(D).flatMap((R) => {
        const j = fV[R];
        return j.lines.map(({ line: T }, x) => ({
          label: T,
          speaker: j.speaker,
          where: D[R],
          file: j.sounds[x][0],
          takes: 1,
          number: 1,
        }));
      }),
      ...YC.map(([, , R, j], T) => ({
        label: j,
        speaker: R,
        where: "After the sandwich",
        file: vI[T][0],
        takes: 1,
        number: 1,
      })),
      ...w,
    ];
  let a,
    s = !1;
  function S() {
    E.stop(),
      a?.classList.remove("listening"),
      (a = void 0),
      (s = !1),
      (o.textContent = "▶ Play all"),
      (C.textContent = A.muted
        ? "Sound muted"
        : E.volume
          ? "Ready"
          : "Voice volume off");
  }
  function K(R, j = !1) {
    S(),
      !(!E.volume || A.muted) &&
        ((s = j),
        (a = R),
        R.classList.add("listening"),
        (o.textContent = "■ Stop"),
        (C.textContent = "Playing · " + R.dataset.index),
        s && R.scrollIntoView({ block: "nearest" }),
        E.preview(R.dataset.file, (T) => {
          const x = R.nextElementSibling;
          T && s && x
            ? K(x, !0)
            : (S(), T || (C.textContent = "Playback unavailable"));
        }));
  }
  function l(R) {
    Q.classList.toggle("machineText", R === "Live-D"), S(), Q.replaceChildren();
    for (const T of B.querySelectorAll("button"))
      T.setAttribute("aria-pressed", String(T.textContent === R));
    const j = U.filter((T) => T.speaker === R);
    (M("tapeSide").textContent = R + " · " + j.length + " takes"),
      j.forEach((T, x) => {
        const L = document.createElement("button"),
          P = String(x + 1).padStart(2, "0");
        (L.dataset.file = T.file),
          (L.dataset.index = P),
          (L.innerHTML = `<span>${P}</span><div><b>${T.label}</b>${T.takes > 1 ? " · " + T.number + "/" + T.takes : ""}<small>${T.where}</small></div><i aria-hidden="true"></i>`),
          (L.onclick = () => (a === L ? S() : K(L))),
          Q.append(L);
      }),
      (Q.scrollTop = 0);
  }
  M("openArchive").textContent = "Voice archive · " + U.length + " takes";
  for (const R of h) {
    const j = document.createElement("button");
    (j.textContent = R), (j.onclick = () => l(R)), B.append(j);
  }
  function p() {
    (i.textContent = A.muted ? "Unmute" : "Mute"),
      (I.value = String(Math.round(100 * E.volume))),
      (M("voiceLevel").textContent = I.value + "%"),
      (!a || !E.volume || A.muted) && S();
  }
  try {
    const R = localStorage.getItem("gidd-2/voiceVolume");
    R !== null && Number(R) >= 0 && Number(R) <= 1 && (E.volume = Number(R));
  } catch {}
  return (
    (I.oninput = () => {
      E.volume = I.valueAsNumber / 100;
      try {
        localStorage.setItem("gidd-2/voiceVolume", String(E.volume));
      } catch {}
      p();
    }),
    (i.onclick = () => {
      V(), p();
    }),
    (o.onclick = () => (a ? S() : K(Q.querySelector("button"), !0))),
    (M("openArchive").onclick = () => {
      q(), l(h[0]), p(), g.showModal();
    }),
    (M("archiveClose").onclick = () => g.close()),
    (g.onclose = () => {
      S(), M("tune").focus({ preventScroll: !0 });
    }),
    (g.onkeydown = (R) => {
      R.code === "KeyM" && !R.repeat && i.click();
    }),
    document.addEventListener("visibilitychange", () => {
      document.hidden && g.open && S();
    }),
    g
  );
}
const uD = 36;
function LG(E, A, V) {
  const q = 5 + A,
    g = V - A * uD,
    M = 92,
    B = Math.max(0, Math.min(q, Math.floor(g / M))),
    Q = (E + 10 - q + B) % 10;
  return {
    index: B,
    current: Q,
    next: (Q + 1) % 10,
    fraction: B === q ? 1 : Math.max(0, g / M - B),
    settled: B === q,
  };
}
const eG = 900,
  WG = 1050;
function nG(E, A) {
  const V = document.querySelector("#terminal"),
    q = V.querySelector(".forms"),
    g = q.querySelector("#orderText"),
    M = q.querySelectorAll(".placement > div > span"),
    B = q.querySelector(".employee b"),
    Q = V.querySelector("#land em"),
    C = Q.textContent,
    I = V.querySelector("#decline");
  B.replaceChildren(oB(B.textContent));
  for (const H of M) H.replaceChildren(oB(H.textContent));
  g.replaceChildren(
    ...E.split(/(\b\d{4}\b)/).map((H, W) => (W % 2 ? oB(H) : H)),
  );
  const o = matchMedia("(prefers-reduced-motion: reduce)"),
    i = q.cloneNode(!0);
  let h = 140;
  const w = [];
  let D, G;
  function U(H, W) {
    H.classList.add("pending"),
      w.push({
        at: h,
        sound: W,
        show() {
          (G = H),
            D?.classList.remove("typing"),
            H.classList.remove("pending"),
            (D = W === "key" ? H : void 0),
            D?.classList.add("typing");
        },
      });
  }
  const a = [];
  function s(H, W = !1) {
    U(H), W && (h += eG);
    for (const [m, c] of Array.from(
      H.querySelectorAll(":scope > span"),
    ).entries()) {
      const Z = Number(c.textContent),
        r = document.createElement("i");
      c.replaceChildren(String(Z), r),
        c.classList.add("rolling"),
        a.push({ at: h, cell: c, leaf: r, digit: Z, column: m, last: -1 });
    }
    h += 950;
  }
  function S(H, W) {
    const m = document.createElement("span");
    for (const c of H.data) {
      if (
        c ===
        `
`
      ) {
        (h += 245), m.append(c);
        continue;
      }
      const Z = document.createElement("span");
      (Z.textContent = c),
        m.append(Z),
        U(Z, c === " " ? void 0 : "key"),
        (h += W + (c.charCodeAt(0) % 7) - 3);
    }
    H.replaceWith(m);
  }
  s(B.firstElementChild),
    U(q.querySelector(".employee > span"), "return"),
    (h += 150),
    S(q.querySelector(".docTitle").firstChild, 26),
    (h += 200);
  for (const H of Array.from(g.childNodes)) H instanceof Text ? S(H, 21) : s(H);
  h += 380;
  const K = q.querySelector(".priorities");
  U(K, "return"), (h += 230);
  const l = K.querySelectorAll("li");
  for (const [H, W] of l.entries())
    H === l.length - 1 && (h += WG),
      U(W.querySelector("b"), "return"),
      (h += 60),
      S(W.lastChild, 20),
      (h += 155);
  h += 320;
  const p = q.querySelector(".allocation");
  U(p, "return"), (h += 235);
  for (const H of p.querySelectorAll("div:not(:first-child)"))
    S(H.firstChild, 23), (h += 310);
  (h += 440), U(q.querySelector(".placement"));
  for (const H of M)
    U(H.previousElementSibling, "return"),
      s(H.firstElementChild, H.id === "assigned"),
      (h += 175);
  const R = q.querySelector(".staffResult");
  U(R),
    S(R.lastElementChild.firstChild, 24),
    (h += 360),
    w.push({ at: h, show: () => D?.classList.remove("typing"), sound: "stop" }),
    (h += 105),
    U(R.querySelector(".staffCheck"), "chunk"),
    (h += 380);
  let j = 0,
    T = 0,
    x = !1;
  (I.hidden = !0), (Q.textContent = "Show all");
  function L() {
    if (x) return;
    x = !0;
    const H = q.scrollTop;
    q.replaceWith(i),
      (Q.textContent = C),
      (I.hidden = !1),
      (i.scrollTop = j >= h ? i.scrollHeight : H);
  }
  function P(H) {
    if (x) return;
    if (o.matches) return L();
    j += H * 1e3;
    let W;
    for (; T < w.length && w[T].at <= j; ) {
      const m = w[T++];
      m.show(), (W = m.sound ?? W);
    }
    if (G && q.scrollHeight > q.clientHeight) {
      const m =
        G.getBoundingClientRect().bottom - q.getBoundingClientRect().bottom;
      m > 0 && (q.scrollTop += m + 36);
    }
    G = void 0;
    for (const m of a) {
      if (j < m.at + m.column * uD || m.last === 1 / 0) continue;
      const c = LG(m.digit, m.column, j - m.at);
      if (c.settled) {
        m.cell.classList.remove("rolling"),
          (m.last = 1 / 0),
          (W = m.column === 3 ? "latch" : "stop");
        continue;
      }
      c.index !== m.last &&
        ((m.last = c.index),
        (m.cell.dataset.top = String(c.next)),
        (m.cell.dataset.bottom = String(c.current)),
        (W ??= "flap"));
      const Z = c.fraction >= 0.5;
      (m.leaf.dataset.face = Z ? "bottom" : "top"),
        (m.leaf.dataset.n = String(Z ? c.next : c.current)),
        (m.leaf.style.transform =
          "perspective(4em) rotateX(" +
          ((Z ? 1 : 0) - c.fraction) * 180 +
          "deg)");
    }
    W && A(W), j >= h && L();
  }
  return (
    P(0),
    {
      tick: P,
      finish: L,
      get done() {
        return x;
      },
    }
  );
}
const YQ = document.getElementById("statistics"),
  NG = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }),
  iq = (E) => NG.format(E);
function OG(E) {
  return [E / 3600, (E / 60) % 60, E % 60]
    .map((A) => String(Math.floor(A)).padStart(2, "0"))
    .join(":");
}
function zG(E, A) {
  const V = E.lifetime,
    q = BC(A, eB(E.levels.drill, E.career.link)),
    g = Math.floor(HI(EC(A.jump, E.levels.drive), A.gravity)),
    M = NI({ hp: Xq, minPenetration: GB }, E.damagePerHit, E.drillPenetration),
    B = YQ.querySelector("canvas");
  jC(B.getContext("2d"));
  const Q = YQ.querySelector(".recordBody");
  Q.replaceChildren();
  function C(G, U, a, s = "") {
    const S = document.createElement("section");
    S.className = s;
    const K = document.createElement("h3");
    K.textContent = U;
    const l = document.createElement("dl");
    for (const [p, R] of a) {
      const j = document.createElement("dt"),
        T = document.createElement("dd");
      (j.textContent = p),
        (T.textContent = typeof R == "number" ? iq(R) : R),
        l.append(j, T);
    }
    S.append(K, l), G.append(S);
  }
  C(
    Q,
    "Lifetime",
    [
      ["Blocks dug", V.blocks],
      ["Distance travelled", iq(V.distance) + " blocks"],
      ["Deepest point", V.deepest + " m"],
      ["Time in the field", OG(E.clock)],
    ],
    "recordTotals",
  );
  const I = document.createElement("div");
  I.className = "recordGrid";
  const o = document.createElement("div"),
    i = document.createElement("div");
  I.append(o, i),
    Q.append(I),
    C(o, "Movement", [
      ["Top speed", iq(A.speed / Y) + " blocks/s"],
      ["Acceleration", iq(A.accel / Y) + " blocks/s²"],
      ["Jump height", g + " block" + (g === 1 ? "" : "s")],
      ["Jumps before landing", E.jumpCount],
      ["Climbing speed", iq(E.climbSpeed / Y) + " blocks/s"],
      ["Flight speed", A.thrust ? iq(SQ / Y) + " blocks/s ↑" : "Unavailable"],
      [
        "Flight acceleration",
        A.thrust ? iq(LI(A.gravity) / Y) + " blocks/s²" : "Unavailable",
      ],
    ]),
    C(o, "Health & equipment", [
      [
        "Inventory",
        E.collected.cols +
          " × " +
          E.collected.rows +
          " · " +
          E.capacity +
          " cells",
      ],
      ["Maximum health", Yq + " HP"],
      ["Regeneration", hi + " HP/s"],
      ["Base armor", yI * 100 + "%"],
      ["Heat reduction", (E.protection.heat ? 100 * UB : 0) + "%"],
      ["Arc reduction", (E.protection.arc ? 100 * UB : 0) + "%"],
    ]),
    C(i, "Mining", [
      ["Drill speed", E.drillLost ? "Missing" : iq(q) + " hits/s"],
      ["Damage per hit", E.drillLost ? "—" : E.damagePerHit + " HP"],
      ["Penetration", E.drillLost ? "—" : E.drillPenetration],
      [
        "Grey rock",
        E.drillLost
          ? "—"
          : Number.isFinite(M)
            ? iq(M / q) + " s/block"
            : "Needs " + GB + " penetration",
      ],
      ["Scan distance", E.radius + " blocks"],
    ]);
  const h = E.network?.facilities.rooms.filter((G) => WE(E, G)) ?? [];
  C(i, "Work record", [
    ["Jumps", V.jumps],
    ["Ladders placed", V.ladders],
    ["Trees felled", V.trees],
    ["Mine trips", E.trip],
    ["LIVE-A facilities found", h.filter((room) => !room.works).length],
    ["LIVE-D stations found", h.filter((room) => room.works).length],
    [
      "Salvage lockers searched",
      h.reduce((G, U) => G + U.bins.filter((a) => a.opened).length, 0),
    ],
    ["Crusher passes", E.works.crushedCount],
    ["Items sold", E.sales],
    ["Freight earnings", iq(V.freight) + " ¤"],
    ["Deaths", E.deaths],
  ]),
    C(
      Q,
      "Health & safety",
      [
        ["Ceilings inspected by helmet", V.helmets],
        ["Tomatoes used as first aid", V.tomatoes],
        ["Drinks consumed", V.drinks],
        ["Attempts to decline promotion", E.declines],
      ],
      "recordSafety",
    );
  const w = document.createElement("details"),
    D = document.createElement("summary");
  (D.textContent = "Debug variables"),
    w.append(D),
    (w.ontoggle = () => {
      if (!w.open) {
        w.querySelector("section")?.remove();
        return;
      }
      C(w, "Internal", [
        ["Humanity", E.career.humanity],
        ["Motor link", E.career.link],
        [
          "Photograph",
          E.career.recycled
            ? "Recycled"
            : E.career.placed
              ? "On desk"
              : "Packed",
        ],
        ["Tutorial stage", E.stage],
        ["Terrain seed", String(E.groveSeed)],
        ["Position", iq(E.x / Y) + " / " + iq(E.y / Y)],
      ]),
        w.scrollIntoView({ block: "nearest" });
    }),
    Q.append(w),
    YQ.showModal(),
    (Q.scrollTop = 0);
}
