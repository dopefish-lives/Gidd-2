// Seven one-shot sounds share the same small noise generator. A separate
// loop follows motor speed while the wheel turns in either direction.
const iceCues = {
  creak: [0.46, 148, 313, 0.06, 0.15],
  break: [0.64, 248, 57, 0.46, 0.075],
  melt: [0.39, 695, 220, 0.18, 0.026],
  freeze: [0.31, 826, 1820, 0.11, 0.047],
  heat: [0.55, 321, 78, 0.23, 0.12],
  cold: [0.54, 95, 475, 0.21, 0.11],
  ready: [0.68, 684, 681, 0.07, 0.11],
};

function iceBuffer(context, cue) {
  const loop = cue === "motor", rate = 24000;
  const [seconds, from, to, hiss, body] = loop ? [2] : iceCues[cue];
  const buffer = context.createBuffer(1, Math.round(rate * seconds), rate);
  const pcm = buffer.getChannelData(0), roll = LA(0x138);
  const wave = x => Math.sin(2 * Math.PI * x);
  let low = 0, middle = 0, phase = 0;
  for (let i = 0; i < pcm.length; i++) {
    const time = i / rate, u = time / seconds, noise = roll(65536) / 32768 - 1;
    middle += (noise - middle) * 0.34;
    low += (middle - low) * 0.048;
    const edge = Math.min(1, i / 90, (pcm.length - 1 - i) / 250);
    if (loop) {
      const drive = 53 * time + 0.18 * wave(2.5 * time);
      const belt = 0.74 + 0.16 * wave(6.5 * time) + 0.10 * wave(13 * time);
      pcm[i] = belt * (0.055 * wave(drive) + 0.029 * wave(2 * drive) +
        0.015 * wave(5 * drive) + edge * (0.16 * low + 0.018 * middle));
      continue;
    }
    phase += (from + (to - from) * u) / rate;
    const crack = cue === "break" || cue === "freeze";
    const ring = phase + (cue === "creak" ? 0.22 * wave(13 * time) : 0);
    const envelope = cue === "creak" ? Math.sin(Math.PI * u) : Math.exp(-4.3 * u);
    const rattle = crack ? Math.pow(Math.abs(wave(phase / 19)), 4) : 1;
    const grain = cue === "melt" || cue === "freeze" ? noise - middle : middle;
    pcm[i] = edge * envelope * (
      body * (wave(ring) + 0.42 * wave(ring * 2.71) + 0.27 * wave(ring * 4.13)) +
      hiss * (grain * rattle + 1.15 * low) +
      (crack ? 0.08 * wave(phase * 5.3) * rattle : 0));
  }
  return buffer;
}

function compressorField(game) {
  if (!game.network?.plants || game.inMine || game.depth < 2104) return;
  for (const p of game.network.plants) {
    const dx = p.x + 0.5 + 3 * p.dir - game.x / Y;
    const distance = Math.hypot(dx, p.y - game.y / Y);
    if (distance < 28) return {
      mode: p.mode, level: (1 - distance / 28) ** 2,
      pan: Gq(dx / 16, -0.85, 0.85),
    };
  }
}

const iceSound = {
  buffers: new Map(),
  shots: new Set(),
  source(context, cue, pan, level) {
    if (!this.buffers.has(cue)) this.buffers.set(cue, iceBuffer(context, cue));
    const source = context.createBufferSource(), gain = context.createGain();
    const panner = context.createStereoPanner();
    source.buffer = this.buffers.get(cue);
    source.connect(panner).connect(gain).connect(context.destination);
    panner.pan.value = pan;
    gain.gain.value = level;
    const voice = { source, panner, gain };
    source.onended = () => {
      this.shots.delete(voice);
      gain.disconnect();
    };
    return voice;
  },
  hit(context, game, event) {
    if (context.state !== "running") return;
    const dx = (event.x - game.x) / Y;
    const distance = Math.hypot(dx, (event.y - game.y) / Y);
    if (distance >= 28) return;
    const shot = this.source(context, event.cue, Gq(dx / 18, -0.85, 0.85), 1 - distance / 28);
    this.shots.add(shot);
    shot.source.start();
  },
  reset() {
    if (this.motor) this.shots.add(this.motor);
    for (const { source, gain } of this.shots) {
      source.stop();
      gain.disconnect();
    }
    this.shots.clear();
    this.motor = undefined;
  },
  sync(context, game, enabled, speaking) {
    if (!enabled || context?.state !== "running") return this.reset();
    const field = compressorField(game);
    if (!field) {
      if (this.motor) {
        this.motor.source.stop();
        this.motor = undefined;
      }
      return;
    }
    if (!this.motor) {
      this.motor = this.source(context, "motor", field.pan, 0);
      this.motor.source.loop = true;
      this.motor.source.start();
    }
    const motor = this.motor, now = context.currentTime;
    const speed = field.mode === "heat" ? 1.36 : field.mode === "cold" ? 1.08 : 0.74;
    const level = field.level * (field.mode ? 1 : 0.46) * (speaking ? 0.3 : 1);
    if (motor.speed !== speed) motor.source.playbackRate.setTargetAtTime(speed, now, 0.22);
    if (motor.pan !== field.pan) motor.panner.pan.setTargetAtTime(field.pan, now, 0.04);
    if (motor.level !== level) motor.gain.gain.setTargetAtTime(level, now, 0.045);
    Object.assign(motor, { speed, level, pan: field.pan });
  },
};
