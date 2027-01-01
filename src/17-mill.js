// The factory is part of the valley, independent of the music fader.
// Keep the two recordings on one clock, with no common loop boundary.
const millTapes = ["{{asset:mill/fans.wav}}", "{{asset:mill/press.wav}}"];

class MillSound {
  buffers;
  loading;
  sources = [];
  bus;
  level = 0;
  origin;
  offset = 0;
  effects = new Map();
  playing = new Set();
  strike = 0;

  async prepare(context) {
    try {
      // Preserve exact loop lengths on both 44.1 and 48 kHz devices.
      const decoder =
        context.sampleRate === 48000 || !window.OfflineAudioContext
          ? context
          : new OfflineAudioContext(2, 1, 48000);
      this.buffers = await Promise.all(
        millTapes.map((tape) => {
          const data = tape.split(",")[1];
          const bytes = Uint8Array.fromBase64
            ? Uint8Array.fromBase64(data)
            : Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
          return decoder.decodeAudioData(bytes.buffer);
        }),
      );
    } catch (error) {
      console.warn("Could not decode the mill", error);
    }
  }

  position(now) {
    return this.origin === undefined ? this.offset : now - this.origin;
  }

  stopBed() {
    if (!this.sources.length) return;
    this.offset = this.position(this.bus.context.currentTime);
    this.origin = undefined;
    for (const source of this.sources) {
      source.stop();
      source.disconnect();
    }
    this.sources.length = 0;
    this.bus.disconnect();
    this.bus = undefined;
    this.level = 0;
  }

  stopEffects() {
    for (const source of this.playing) {
      source.stop();
      source.disconnect();
    }
    this.playing.clear();
  }

  reset() {
    this.stopBed();
    this.stopEffects();
    this.offset = this.strike = 0;
  }

  sync(context, game, enabled, speaking) {
    if (!enabled || context?.state !== "running") {
      this.stopEffects();
      this.stopBed();
      return;
    }
    // Warm both buffers during a joint filing. A late decode can only
    // populate the cache, never start playback under a pause or new shift.
    const failure = game.scenery.collapse > 0;
    if (failure || filedSurveys(game) === 2)
      this.loading ??= this.prepare(context);
    const depth = game.y / Y - t;
    if (!failure || game.inMine || depth >= 9 || !this.buffers)
      return this.stopBed();

    const now = context.currentTime;
    if (!this.sources.length) {
      this.bus = context.createGain();
      this.bus.gain.value = 0;
      this.bus.connect(context.destination);
      this.origin = now - this.offset;
      for (const buffer of this.buffers) {
        const source = context.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.loopEnd = buffer.duration;
        source.connect(this.bus);
        source.start(now, this.offset % buffer.duration);
        this.sources.push(source);
      }
    }
    // The machinery is still working behind the restored projection.
    const level = Math.min(1, (9 - depth) / 7) *
      (speaking || game.threat ? 0.25 : 1) * (sceneryOnAir(game) ? 0.2 : 1);
    if (level !== this.level) {
      this.bus.gain.setTargetAtTime(
        level,
        now,
        level < this.level ? 0.025 : 0.09,
      );
      this.level = level;
    }
  }

  // Local tools and the locker stay close even when the mill is out of earshot.
  hit(context, kind, force = 1, level = 0) {
    if (context.state !== "running") return;
    if (!this.effects.has(kind))
      this.effects.set(kind, millEffectBuffer(context, kind));
    const source = context.createBufferSource();
    source.buffer = this.effects.get(kind);
    const gain = context.createGain();
    gain.gain.value = force * (kind === "reward" ? 0.7 : 0.85);
    const soil = (kind === "chip" || kind === "cut") && force < 1;
    source.playbackRate.value =
      (soil ? 0.82 : 1) * (0.97 + ((this.strike++ * 3) % 7) / 100) * seamPitch(level);
    source.connect(gain).connect(context.destination);
    this.playing.add(source);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      this.playing.delete(source);
    };
    source.start();
  }
}

const millSound = new MillSound();
