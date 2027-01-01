const $a = "{{asset:audio/pause.wav}}";
class AK {
  context;
  muted = !1;
  pauseBuffer;
  pauseLoop;
  pauseGain;
  pauseMusic(A, V) {
    const q = this.context;
    if (!A || this.muted || !q || !musicSettings.volume) {
      this.pauseLoop?.buffer && this.pauseLoop.stop(),
        (this.pauseLoop = void 0);
      return;
    }
    if (!this.pauseGain) {
      this.pauseGain = q.createGain();
      this.pauseGain.connect(q.destination);
    }
    this.pauseGain.gain.value = musicSettings.volume;
    if (this.pauseLoop) return;
    const g = q.createBufferSource();
    if (((this.pauseLoop = g), !this.pauseBuffer)) {
      const M = Uint8Array.from(atob($a.split(",")[1]), (B) => B.charCodeAt(0));
      this.pauseBuffer = q.decodeAudioData(M.buffer);
    }
    this.pauseBuffer
      .then((M) => {
        this.pauseLoop === g &&
          ((g.buffer = M),
          (g.loop = !0),
          g.connect(this.pauseGain),
          g.start(),
          V?.());
      })
      .catch(() => {});
  }
  unlock() {
    this.muted ||
      !window.AudioContext ||
      ((this.context ??= new AudioContext()),
      this.context.state === "suspended" && this.context.resume());
  }
  tone(A, V, q, g, M, B = 0) {
    const Q = this.context,
      C = Q.createOscillator(),
      I = Q.createGain(),
      o = Q.currentTime + B;
    (C.type = A),
      C.frequency.setValueAtTime(V, o),
      C.frequency.exponentialRampToValueAtTime(q, o + g),
      I.gain.setValueAtTime(0, o),
      I.gain.linearRampToValueAtTime(M, o + 0.004),
      I.gain.exponentialRampToValueAtTime(1e-4, o + g),
      C.connect(I).connect(Q.destination),
      C.start(o),
      C.stop(o + g);
  }
  sounding() {
    if (!(!this.context || this.muted || this.context.state !== "running")) {
      relayBird.warn(this.context, 0.98);
      this.tone("triangle", 205, 38, 0.44, 0.28),
        this.tone("sine", 93, 35, 0.58, 0.21);
      for (const A of [0, 0.24, 0.48])
        this.tone("sine", 968, 842, 0.38, 0.09 * (1 - A * 1.7), 0.12 + A);
    }
  }
  strikes = new Map();
  terminal(A) {
    const V = this.context;
    if (!V || this.muted || V.state !== "running") return;
    const [q, g, M, B] = {
      key: [590, 0.095, 0.014, 140],
      return: [278, 0.17, 0.045, 74],
      flap: [825, 0.11, 0.009, 170],
      stop: [372, 0.17, 0.024, 96],
      latch: [185, 0.25, 0.038, 48],
      chunk: [119, 0.32, 0.034, 30],
    }[A];
    let Q = this.strikes.get(A);
    if (!Q) {
      Q = V.createBuffer(
        1,
        Math.ceil(V.sampleRate * (M + 6 / B)),
        V.sampleRate,
      );
      const I = Q.getChannelData(0),
        o = (i, h, w) => {
          let D = 0;
          const G = Math.floor(i * V.sampleRate);
          for (let U = G; U < I.length; U++) {
            const a = (U - G) / V.sampleRate,
              s = 2 * Math.PI * h * a;
            D = 0.56 * D + Math.random() - 0.5;
            const S = Math.sin(s) * 0.56 + Math.sin(s * 2.71) * 0.27;
            I[U] +=
              w *
              (S + D * 2.5 * Math.exp(-a * 160)) *
              Math.min(1, a * 2800) *
              Math.exp(-a * B);
          }
        };
      o(0, q, g),
        o(M, q * 1.53, g * 0.53),
        A === "chunk" && o(0.068, 412, 0.065),
        this.strikes.set(A, Q);
    }
    const C = V.createBufferSource();
    (C.buffer = Q),
      (C.playbackRate.value = 0.88 + Math.random() * 0.24),
      C.connect(V.destination),
      C.start();
  }
  serviceSignal(A, V) {
    const q = this.context;
    if (!q || this.muted || q.state !== "running") return;
    relayBird.warn(q, 0.55);
    const g = q.createStereoPanner();
    (g.pan.value = V * 0.62), g.connect(q.destination);
    const M = A === "pipe";
    for (const B of [0, 0.22]) {
      const Q = q.currentTime + B,
        C = q.createOscillator(),
        I = q.createGain();
      (C.type = M ? "triangle" : "sawtooth"),
        C.frequency.setValueAtTime(M ? 450 : 97, Q),
        C.frequency.exponentialRampToValueAtTime(M ? 196 : 103, Q + 0.045),
        I.gain.setValueAtTime(0, Q),
        I.gain.linearRampToValueAtTime(M ? 0.12 : 0.038, Q + 0.006),
        I.gain.exponentialRampToValueAtTime(1e-4, Q + 0.32),
        C.connect(I).connect(g),
        C.start(Q),
        C.stop(Q + 0.33);
    }
  }
  mechanism(A) {
    const V = this.context;
    if (!V || this.muted) return;
    const q = (g, M, B, Q) => {
      const C = V.createBuffer(1, Math.floor(V.sampleRate * g), V.sampleRate),
        I = C.getChannelData(0);
      for (let h = 0; h < I.length; h++)
        I[h] = (Math.random() * 2 - 1) * Q * (1 - h / I.length) ** 1.5;
      const o = V.createBufferSource(),
        i = V.createBiquadFilter();
      (i.type = "bandpass"),
        i.frequency.setValueAtTime(M, V.currentTime),
        i.frequency.exponentialRampToValueAtTime(B, V.currentTime + g),
        (o.buffer = C),
        o.connect(i).connect(V.destination),
        o.start();
    };
    switch (A) {
      case "vent":
        q(0.52, 6400, 670, 0.27),
          q(0.28, 1400, 260, 0.31),
          this.tone("triangle", 242, 64, 0.18, 0.12);
        break;
      case "hinge":
        q(0.56, 520, 1320, 0.31),
          this.tone("sawtooth", 89, 205, 0.54, 0.046),
          this.tone("triangle", 450, 820, 0.43, 0.066, 0.075),
          this.tone("triangle", 580, 348, 0.23, 0.049, 0.32);
        break;
      case "slam":
        q(0.32, 1800, 124, 0.62), this.tone("sine", 155, 37, 0.33, 0.29);
        for (const g of [203, 461, 763])
          this.tone("sine", g, g * 0.98, 0.45, 0.043);
        this.tone("triangle", 212, 81, 0.14, 0.09, 0.09);
        break;
      case "switch":
        q(0.09, 2400, 920, 0.22),
          this.tone("sine", 124, 63, 0.12, 0.1),
          this.tone("sine", 760, 755, 0.13, 0.033, 0.055);
        break;
      case "unpack":
        q(0.32, 3200, 514, 0.26), this.tone("triangle", 157, 91, 0.18, 0.084);
        break;
      case "timberFit":
        q(0.1, 1280, 380, 0.24),
          this.tone("sine", 195, 98, 0.135, 0.15),
          this.tone("triangle", 434, 330, 0.08, 0.046, 0.017);
        break;
      case "ratchet":
        q(0.52, 390, 2200, 0.19);
        for (let g = 0; g < 7; g++)
          this.tone("triangle", 321 + 26 * g, 130, 0.053, 0.086, g * 0.045);
        break;
      case "panel":
        q(0.16, 945, 130, 0.36),
          this.tone("sine", 125, 62, 0.17, 0.18),
          this.tone("square", 165, 92, 0.064, 0.034, 0.04);
        break;
      case "arc":
        q(0.15, 3900, 810, 0.35), this.tone("sawtooth", 124, 55, 0.09, 0.045);
        break;
      case "slew":
        q(0.53, 700, 245, 0.25),
          this.tone("triangle", 123, 480, 0.59, 0.098),
          this.tone("sawtooth", 62, 194, 0.58, 0.028);
        break;
      case "lock":
        q(0.27, 1100, 90, 0.52),
          this.tone("sine", 148, 39, 0.32, 0.24),
          this.tone("triangle", 320, 160, 0.12, 0.064, 0.05);
        break;
      case "carrier":
        q(0.34, 2100, 840, 0.15),
          this.tone("sine", 890, 890, 0.115, 0.045),
          this.tone("sine", 1320, 1310, 0.21, 0.038, 0.16);
        break;
      case "latch":
        q(0.13, 2200, 400, 0.42), this.tone("triangle", 340, 84, 0.108, 0.13);
        break;
      case "doors":
        q(0.45, 1300, 140, 0.51),
          this.tone("sine", 105, 36, 0.4, 0.27),
          this.tone("triangle", 291, 196, 0.46, 0.082),
          this.tone("sine", 477, 461, 0.24, 0.039);
        break;
      case "tin":
        for (const g of [352, 593, 1024])
          this.tone("sine", g, g * 0.97, 0.16, 0.031);
        q(0.09, 1600, 450, 0.29);
        break;
      case "paper":
        q(0.24, 4700, 1950, 0.175);
        break;
    }
  }
  boost(A = !1) {
    const V = this.context;
    if (!V || this.muted) return;
    const q = A ? 0.55 : 1.35,
      g = V.createBuffer(1, Math.floor(V.sampleRate * q), V.sampleRate),
      M = g.getChannelData(0);
    for (let C = 0; C < M.length; C++) {
      const I = C / M.length;
      M[C] =
        (Math.random() * 2 - 1) *
        (A ? 0.68 * (1 - I) ** 5 : 0.17 * Math.sin(I * Math.PI) ** 2);
    }
    const B = V.createBufferSource(),
      Q = V.createBiquadFilter();
    (B.buffer = g),
      (Q.frequency.value = A ? 650 : 260),
      Q.frequency.exponentialRampToValueAtTime(
        A ? 90 : 1550,
        V.currentTime + q,
      ),
      B.connect(Q).connect(V.destination),
      B.start(),
      this.tone("triangle", A ? 134 : 45, A ? 31 : 112, q, A ? 0.33 : 0.12);
  }
  build(A, V = !1) {
    !this.context ||
      this.muted ||
      (V
        ? (this.tone("triangle", 420, 660, 0.06, 0.045),
          this.tone("sine", 235, 130, 0.11, 0.08, 0.045))
        : (this.tone("sine", A ? 255 : 168, 72, 0.105, 0.115),
          this.tone("triangle", A ? 630 : 380, 245, 0.043, 0.039, 0.018)));
  }
  cargo = (A, V) => {
    const q = this.context;
    if (!q || this.muted) return;
    if (V === "locker") return millSound.hit(q, "locker");
    if (V === "launch") {
      this.tone("triangle", 110, 46, 0.13, 0.15),
        this.tone("sine", 280, 840, 0.22, 0.07, 0.045),
        this.tone("triangle", 570, 80, 0.075, 0.035, 0.025);
      return;
    }
    const g = V === "grab",
      M = V === "reject",
      B = [mA, oA, Aq, Sq].includes(A),
      Q = (!M && !B && A !== RA) || V === "sort",
      C = g ? 0.48 : 1,
      I = (o, i) => {
        const h = q.currentTime + o,
          w = B ? 0.115 : 0.075,
          D = q.createBuffer(1, Math.ceil(q.sampleRate * w), q.sampleRate),
          G = D.getChannelData(0),
          U = 0.94 + Math.random() * 0.12;
        for (let S = 0; S < G.length; S++) {
          const K = S / q.sampleRate,
            l = 2 * Math.PI * K * U,
            p = Q
              ? 0.16 * Math.sin(l * 512) +
                0.095 * Math.sin(l * 1337) +
                0.06 * Math.sin(l * 2318)
              : 0;
          G[S] =
            i *
            C *
            ((Math.random() - 0.5) *
              (B ? 0.6 : 1.2) *
              Math.exp(-K * (B ? 39 : 170)) +
              p * Math.exp(-K * 58)) *
            (1 - S / G.length);
        }
        const a = q.createBufferSource(),
          s = q.createBiquadFilter();
        (a.buffer = D),
          (s.frequency.value = Q ? 4300 : M ? 340 : A === RA ? 1150 : 1650),
          a.connect(s).connect(q.destination),
          a.start(h),
          this.tone(
            "sine",
            M ? 85 : A === RA ? 210 : g ? 171 : 123,
            48,
            0.106,
            i * C * 0.2,
            o,
          );
      };
    I(0, 1),
      g || I(M ? 0.085 : 0.034, M ? 0.75 : 0.43),
      V === "sort" && I(0.086, 0.7);
  };
  chime() {
    !this.context ||
      this.muted ||
      [392, 494, 587, 784].forEach((A, V) =>
        this.tone("sine", A, A, 0.35, 0.09, V * 0.09),
      );
  }
  drillSounds = new Map();
  drillHit(A, V, level) {
    const q = this.context,
      g = V < 1,
      M = (g ? "soil" : "rock") + (A ? "Break" : "Tap");
    let B = this.drillSounds.get(M);
    if (!B) {
      const C = A ? 0.135 : 0.077;
      B = q.createBuffer(1, Math.ceil(q.sampleRate * C), q.sampleRate);
      const I = B.getChannelData(0);
      let o = 0;
      for (let i = 0; i < I.length; i++) {
        const h = i / q.sampleRate,
          w = 2 * Math.PI * h;
        o = o * 0.68 + Math.random() - 0.5;
        const D =
            Math.sin(w * (116 + 132 * Math.exp(-h * 82))) * Math.exp(-h * 43),
          G =
            (Math.sin(w * 731) + 0.4 * Math.sin(w * 1691)) * Math.exp(-h * 79),
          U =
            o *
            (1.55 * Math.exp(-h * 190) + (A ? 1.05 * Math.exp(-h * 27) : 0));
        I[i] =
          0.15 *
          V *
          Math.min(1, h * 1800) *
          (1 - h / C) *
          (D + (g ? 0.04 : 0.35) * G + U);
      }
      this.drillSounds.set(M, B);
    }
    const Q = q.createBufferSource();
    (Q.buffer = B),
      (Q.playbackRate.value = (A ? 0.86 : 1) * (0.97 + Math.random() * 0.06) * seamPitch(level)),
      Q.connect(q.destination),
      Q.start();
  }
  play(A, game) {
    if (!this.context || this.muted) return;
    const industrial = game && worksiteRevealed(game);
    let pickup = industrial && game.loosePickup;
    for (const V of A) {
      if (V.type === "lineSound") {
        playLineSound(this.context, game, V);
        continue;
      }
      if (V.type === "lineDone" || V.type === "parcelRelease" || V.type === "icePlan") continue;
      if (V.type === "ice") {
        iceSound.hit(this.context, game, V);
        continue;
      }
      if (V.type === "iceStop" || V.type === "frostCase" || V.type === "frostHatch") continue;
      if (industrial) {
        if (V.type === "chip" || V.type === "cut" || V.type === "land") {
          millSound.hit(this.context, V.type, V.force, V.level);
          continue;
        }
        if (V.type === "reward") {
          pickup = true;
          continue;
        }
      }
      // The recovery notice plays the latch once, including for a full pack.
      if (V.type === "freightCase") continue;
      // Nearby rockfalls already emit a positional burrow impact.
      if (V.type === "crack" || V.type === "collapse") continue;
      if (V.type === "knock" || V.type === "burrow") {
        const reply = V.type === "knock";
        relayBird.warn(this.context, reply ? 0.2 : 0.11);
        this.tone(
          "sine",
          reply ? 195 : 123,
          46,
          reply ? 0.2 : 0.11,
          reply ? 0.4 : 0.18,
        );
        this.tone(
          "triangle",
          reply ? 780 : 430,
          96,
          0.046,
          reply ? 0.145 : 0.08,
        );
        continue;
      }
      if (V.type === "chip" || V.type === "cut") {
        this.drillHit(V.type === "cut", V.force, V.level);
        continue;
      }
      if (V.type === "chop") {
        this.tone("triangle", 560, 165, 0.055, 0.12),
          this.tone("sine", 178, 74, 0.12, 0.17, 0.01);
        continue;
      }
      if (V.type === "timber") {
        this.tone("triangle", 176, 39, 0.32, 0.11),
          this.tone("sine", 94, 28, 0.26, 0.16, 0.28);
        continue;
      }
      if (V.type === "reward") {
        (V.loot.has(HA)
          ? [659, 831, 988, 1319]
          : V.loot.has(VV)
            ? [587, 740, 1175]
            : [523, 659, 784]
        ).forEach((C, I) => {
          this.tone("sine", C, C, 0.36, 0.13, I * 0.066),
            this.tone("sine", C * 2, C * 2, 0.14, 0.032, I * 0.066);
        });
        continue;
      }
      if (V.type === "impact") {
        relayBird.warn(this.context, 0.32);
        this.tone("sawtooth", 125, 28, 0.32, 0.11),
          this.tone("triangle", 450, 70, 0.17, 0.12, 0.04);
        continue;
      }
      if (V.type === "jet" || V.type === "discover") continue;
      const [q, g, M, B] = {
        splash: [320, 115, 0.14, 0.035],
        jump: [80, 230, 0.12, 0.07],
        land: [140, 30, 0.19, 0.19],
      }[V.type];
      this.tone("triangle", q, g, M, B * V.force);
    }
    // A cut can pay several units and reach a loose stack on the same tick.
    if (pickup) millSound.hit(this.context, "reward");
  }
}
