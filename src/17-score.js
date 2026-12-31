const descentMusic = {
  meadow: "{{asset:score/meadow.mp3}}",
  shale: "{{asset:score/shale.mp3}}",
  stone: "{{asset:score/stone.mp3}}",
  rift: "{{asset:score/rift.mp3}}",
  aurora: "{{asset:score/aurora.mp3}}",
  fault: "{{asset:score/fault.mp3}}",
  core: "{{asset:score/core.mp3}}",
};
const scoreSeconds = 40 * 4 * (60 / 80);
// Indexed by the same layer number as the HUD. This follows the rolling
// contacts at the player's column, including the shallower legacy dives.
const layerThemes = [null, "shale", "stone", "rift", "aurora", "fault", "core"];

function descentRegion(game, current) {
  if (game.depth <= 5) return "meadow";
  if (game.depth >= 9) return layerThemes[game.layer];
  // Only surface and Topsoil share the 6–8 m transition band. A checkpoint
  // can jump directly here from a deeper layer without crossing Topsoil.
  return !current || current === "meadow" ? "meadow" : "shale";
}

class DescentScore {
  decoder;
  buffers = new Map();
  loading = new Set();
  sources = new Set();
  active;
  region;
  candidate;
  entered;
  bus;
  level;
  origin;
  offset = 0;

  // Decode on demand. A decode finishing after mute, pause, or a change of
  // shift can only populate the cache. Only sync() can start playback.
  async prepare(context, region) {
    if (this.buffers.has(region) || this.loading.has(region)) return;
    this.loading.add(region);
    try {
      const encoded = descentMusic[region].split(",")[1];
      let bytes;
      if (Uint8Array.fromBase64) bytes = Uint8Array.fromBase64(encoded);
      else {
        const raw = atob(encoded);
        bytes = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
      }
      // Decoding a 48 kHz loop at 44.1 kHz in Chromium truncates a sample
      // and distorts its endpoints. Resample during playback across the join.
      const decoder =
        context.sampleRate === 48000 || !window.OfflineAudioContext
          ? context
          : (this.decoder ??= new OfflineAudioContext(2, 1, 48000));
      const buffer = await decoder.decodeAudioData(bytes.buffer);
      this.buffers.set(region, buffer);
      // Each decoded loop occupies about 44 MiB at 48 kHz. Keep two for
      // boundary reversals. Fading sources retain their own buffer references.
      // A late decode must never evict a pending destination.
      for (const key of this.buffers.keys()) {
        if (this.buffers.size <= 2) break;
        if (key !== this.region && key !== this.candidate)
          this.buffers.delete(key);
      }
    } catch (error) {
      // Do not retry an unsupported codec every animation frame.
      this.buffers.set(region, null);
      console.warn("Could not decode score", region, error);
    } finally {
      this.loading.delete(region);
    }
  }

  position(now) {
    return this.origin === undefined
      ? this.offset
      : (now - this.origin) % scoreSeconds;
  }

  stop() {
    this.candidate = undefined;
    if (!this.bus) return;
    this.offset = this.position(this.bus.context.currentTime);
    this.origin = undefined;
    for (const voice of this.sources) {
      voice.source.stop();
      voice.source.disconnect();
      voice.gain.disconnect();
    }
    this.sources.clear();
    this.bus.disconnect();
    this.bus = this.active = undefined;
  }

  reset() {
    this.stop();
    this.region = undefined;
    this.offset = 0;
  }

  enter(context, region, buffer, now) {
    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    source.loop = true;
    source.loopEnd = scoreSeconds;
    source.connect(gain);
    gain.connect(this.bus);
    if (this.active) {
      this.active.gain.gain.setTargetAtTime(0, now, 0.78);
      this.active.source.stop(now + 5);
      gain.gain.setValueAtTime(0, now);
      gain.gain.setTargetAtTime(1, now, 0.78);
    }
    const voice = { source, gain };
    this.sources.add(voice);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      this.sources.delete(voice);
    };
    this.origin ??= now - this.offset;
    source.start(now, this.position(now));
    this.active = voice;
    this.region = region;
    this.candidate = undefined;
  }

  sync(context, game, enabled, speaking) {
    const { volume, quiet } = musicSettings;
    if (!enabled || !volume || context?.state !== "running") {
      this.stop();
      return;
    }
    const now = context.currentTime;
    const level = speaking && quiet ? volume * 0.22 : volume;
    if (!this.bus) {
      this.bus = context.createGain();
      this.bus.gain.value = this.level = 0;
      this.bus.connect(context.destination);
    }
    if (level !== this.level) {
      this.bus.gain.setTargetAtTime(
        level,
        now,
        level < this.level ? 0.04 : 0.18,
      );
      this.level = level;
    }

    const next = descentRegion(game, this.region);
    if (this.active && next === this.region) {
      this.candidate = undefined;
      return;
    }
    if (next !== this.candidate) {
      this.candidate = next;
      this.entered = now;
      this.prepare(context, next);
    }
    if (this.active && now - this.entered < 1.25) return;
    const buffer = this.buffers.get(next);
    if (buffer) this.enter(context, next, buffer, now);
  }
}
