// The .112 handoff names the two early regions but doesn't give a track count.
// Keep the boundary rule separate from the audio transport for later layers.
const descentMusic = {
  meadow: "{{asset:score/meadow.mp3}}",
  shale: "{{asset:score/shale.mp3}}",
};
const scoreSeconds = 40 * 4 * (60 / 80);

function descentRegion(game, current) {
  // The crash pit and greenhouse are above the nine-metre entry threshold.
  if (game.depth <= 5) return "meadow";
  if (game.depth >= 9) return "shale";
  return current ?? "meadow";
}

class DescentScore {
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
      const buffer = await context.decodeAudioData(bytes.buffer);
      this.buffers.set(region, buffer);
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
