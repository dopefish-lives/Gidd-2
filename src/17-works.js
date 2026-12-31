// The valve sprite and the pressure releases follow the same shift clock.
function worksHiss(clock) {
  const phase = clock % 12;
  function leak(at, length) {
    const t = phase - at;
    return Math.max(0, Math.min(1, t * 38, (length - t) * 5));
  }
  return leak(1.5, 1.2) + 0.7 * leak(3, 0.35) + 0.85 * leak(8.1, 0.75);
}

// Generate only the machine that has come into earshot. A local noise
// stream keeps identical machinery in a restored shift.
function worksBuffer(context, kind) {
  const rate = 24000;
  const buffer = context.createBuffer(1, rate * (kind === "air" ? 6 : 12), rate);
  const pcm = buffer.getChannelData(0);
  const roll = LA(135);
  const noise = () => roll(65536) / 32768 - 1;
  const wave = (cycles) => Math.sin(2 * Math.PI * cycles);

  if (kind === "time") {
    // Clamp, punch through the card, and let the spring return the slide.
    function strike(at, weight, hz, ring, decay) {
      const start = Math.round(at * rate);
      let grit = 0;
      for (let i = 0; i < rate * decay * 7; i++) {
        const t = i / rate;
        grit += 0.61 * (noise() - grit);
        const body = wave(hz * t + 0.27 * (1 - Math.exp(-240 * t)));
        const metal = wave(ring * t) + 0.44 * wave(ring * 2.67 * t);
        pcm[start + i] += weight * Math.min(1, 2500 * t) * (
          (body + 0.44 * metal) * Math.exp(-t / decay) +
          1.6 * grit * Math.exp(-t * 255)
        );
      }
    }
    strike(0, 0.086, 370, 1491, 0.012);
    strike(0.034, 0.225, 109, 560, 0.034);
    strike(0.043, 0.079, 233, 2017, 0.019);
    strike(0.168, 0.113, 315, 1241, 0.018);
    strike(0.204, 0.067, 487, 1945, 0.019);
    // Paper dragging under the feed rollers.
    let low = 0;
    for (let i = 0; i < rate * 0.24; i++) {
      const t = i / rate;
      const n = noise();
      low += 0.5 * (n - low);
      pcm[i + rate * 0.18] += 0.05 * (n - low) * wave(t / 0.48) *
        (1 + 0.5 * wave(71 * t - 68 * t * t));
    }
    return buffer;
  }

  // Two speeds of air movement. Separate the low duct rumble from the
  // fast blade edges or the narrow spray escaping past the valve.
  let slow = 0, fast = 0;
  for (let i = 0; i < pcm.length; i++) {
    const t = i / rate;
    const n = noise();
    fast += 0.39 * (n - fast);
    slow += 0.048 * (fast - slow);
    const seam = Math.min(1, i / 120, (pcm.length - 1 - i) / 120);
    if (kind === "air") {
      const blades = wave(14 * t + 0.16 * wave(t / 3)) + wave(15.5 * t);
      const motor = 0.017 * wave(68 * t) + 0.012 * wave(71.5 * t);
      pcm[i] = motor + seam * (0.25 * slow + 0.042 * (fast - slow)) *
        (0.84 + 0.16 * blades + 0.09 * wave(t / 6));
    } else {
      // The tired motor labours against pressure and slips out of pitch.
      const turn = 51 * t + 0.82 * wave(t / 3) + 0.12 * wave(2 * t);
      const belt = 0.65 + 0.2 * wave(t / 4) + 0.15 * wave(8 * t);
      const motor = 0.025 * wave(turn) + 0.018 * wave(2 * turn + 0.2) +
        0.012 * wave(5 * turn);
      const hiss = worksHiss(t) * (0.094 * (n - fast) + 0.09 * (fast - slow));
      pcm[i] = belt * (motor + seam * 0.095 * slow) + hiss;
    }
  }
  return buffer;
}

function worksField(game) {
  if (game.inMine || !game.network?.facilities) return;
  const x = game.x / Y, y = game.y / Y;
  for (const room of game.network.facilities.rooms) {
    if (!room.works || room.recycled) continue;
    const outside = Math.hypot(
      Math.max(0, room.x - x, x - room.x - room.w),
      Math.max(0, room.y - room.h - y, y - room.y),
    );
    if (outside >= 24) continue;
    const machine = room.kind === "time" ? 11.75 : room.kind === "air" ? 10.5 : 12;
    const dx = room.x + machine - x;
    return {
      room,
      pan: Gq(dx / 14, -0.85, 0.85),
      cutoff: 9500 / (1 + 0.045 * Math.abs(dx) + 0.17 * outside),
      level: (1 - outside / 24) / (1 + 0.026 * Math.abs(dx)),
    };
  }
}

class WorksSound {
  buffers = new Map();
  voice;
  tails = new Set();

  reset() {
    if (this.voice) this.tails.add(this.voice);
    for (const { source, gain } of this.tails) {
      source.stop();
      gain.disconnect();
    }
    this.tails.clear();
    this.voice = undefined;
  }

  fade(now) {
    const voice = this.voice;
    if (!voice) return;
    this.voice = undefined;
    this.tails.add(voice);
    voice.gain.gain.setTargetAtTime(0, now, 0.04);
    voice.source.onended = () => {
      voice.gain.disconnect();
      this.tails.delete(voice);
    };
    voice.source.stop(now + 0.24);
  }

  sync(context, game, enabled, speaking, warningUntil = 0, running = true) {
    if (!enabled || context?.state !== "running") return this.reset();
    const field = worksField(game);
    const now = context.currentTime;
    if (!field) return this.fade(now);
    const { room, pan, cutoff } = field;
    const kind = room.kind;
    if (kind === "time" && !running) return this.fade(now);
    if (this.voice?.room !== room) this.fade(now);
    // The card punch and leaks also have visible cues. Rejoin the shift
    // after a long frame or a frozen menu, without cutting the fans.
    if (this.voice && running && kind !== "air" &&
        Math.abs(now - this.voice.origin - game.clock) > 0.12)
      this.fade(now);
    if (!this.voice) {
      if (!this.buffers.has(kind)) this.buffers.set(kind, worksBuffer(context, kind));
      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const panner = context.createStereoPanner();
      const gain = context.createGain();
      source.buffer = this.buffers.get(kind);
      source.loop = true;
      filter.type = "lowpass";
      filter.Q.value = -3;
      filter.frequency.value = cutoff;
      panner.pan.value = pan;
      gain.gain.value = 0;
      source.connect(filter).connect(panner).connect(gain).connect(context.destination);
      source.start(now, game.clock % source.buffer.duration);
      this.voice = { room, source, filter, panner, gain, pan, cutoff, origin: now - game.clock };
    }
    const voice = this.voice;
    const duck = speaking || game.threat || now < warningUntil;
    const level = field.level * (duck ? 0.25 : 1);
    if (voice.pan !== pan) voice.panner.pan.setTargetAtTime(pan, now, 0.04);
    if (voice.cutoff !== cutoff) voice.filter.frequency.setTargetAtTime(cutoff, now, 0.04);
    if (voice.level !== level) voice.gain.gain.setTargetAtTime(level, now, duck ? 0.01 : 0.04);
    Object.assign(voice, { pan, cutoff, level });
  }
}

const worksSound = new WorksSound();
