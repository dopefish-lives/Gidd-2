// The lift and the station share a dial. Channel 13 still belongs to the lake.
const relayProgrammes = new Map();
const relayTracks = new Set();
for (const [track, sound, channels] of [
  ["skerry", "gulls", [1, 5, 15, 20]],
  ["pasture", "grass", [6, 7, 14, 22]],
  ["timber", "grove", [4, 11, 16, 17]],
  ["meridian", "wind", [2, 8, 19, 24]],
  ["quay", "chains", [10, 12, 21, 23]],
  ["sleeper", "city", [3, 9, 18, 25]],
]) {
  relayTracks.add(track);
  for (const channel of channels) relayProgrammes.set(channel, { track, sound });
}
function remoteProgramme(game) {
  return relayProgrammes.get(game.broadcast?.channel);
}

const remoteTapes = {
  gulls: "{{asset:relay/gulls.wav}}",
  grass: "{{asset:relay/grass.wav}}",
  grove: "{{asset:relay/grove.wav}}",
  wind: "{{asset:relay/wind.wav}}",
  chains: "{{asset:relay/chains.wav}}",
  city: "{{asset:relay/city.wav}}",
  express: "{{asset:relay/express.wav}}",
};

class RemoteSound {
  buffers = new Map();
  loading = new Set();
  decoder;
  channel;
  bed;
  express;
  bus;
  level = 0;

  async prepare(context, name) {
    if (this.buffers.has(name) || this.loading.has(name)) return;
    this.loading.add(name);
    try {
      const encoded = remoteTapes[name].split(",")[1];
      const bytes = Uint8Array.fromBase64
        ? Uint8Array.fromBase64(encoded)
        : Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
      // Keep the original sample boundaries on both 44.1 and 48 kHz devices.
      const decoder = context.sampleRate === 24000 || !window.OfflineAudioContext
        ? context
        : (this.decoder ??= new OfflineAudioContext(2, 1, 24000));
      this.buffers.set(name, await decoder.decodeAudioData(bytes.buffer));
    } catch (error) {
      this.buffers.set(name, null);
      console.warn("Could not decode relay sound", name, error);
    } finally {
      this.loading.delete(name);
    }
  }

  stopTrain() {
    if (!this.express) return;
    this.express.source.stop();
    this.express.source.disconnect();
    this.express.panner.disconnect();
    this.express = undefined;
  }

  reset() {
    this.stopTrain();
    this.bed?.stop();
    this.bed?.disconnect();
    this.bus?.disconnect();
    this.channel = this.bed = this.bus = undefined;
    this.level = 0;
  }

  crossing(context, phase) {
    const buffer = this.buffers.get("express");
    if (!buffer || !(phase < crossingTime)) return this.stopTrain();
    const now = context.currentTime;
    // A long frame can advance the sound device further than the shift.
    // Rejoin a moving train at its actual position, even after a load.
    if (this.express && Math.abs(now - this.express.origin - phase) < 0.12) return;
    this.stopTrain();
    const source = context.createBufferSource();
    source.buffer = buffer;
    const panner = context.createStereoPanner();
    panner.pan.setValueAtTime(0.78 * (2 * phase / crossingTime - 1), now);
    panner.pan.linearRampToValueAtTime(0.78, now + crossingTime - phase);
    source.connect(panner).connect(this.bus);
    source.start(now, phase);
    this.express = { source, panner, origin: now - phase };
  }

  sync(context, game, enabled, speaking, running = true) {
    const feed = remoteProgramme(game);
    const depth = game.y / Y - t;
    if (!enabled || context?.state !== "running" || !feed ||
        !sceneryOnAir(game) || game.inMine || depth >= 9) return this.reset();

    const channel = game.broadcast.channel;
    if (this.channel !== channel) {
      this.reset();
      this.channel = channel;
      this.bus = context.createGain();
      this.bus.gain.value = 0;
      this.bus.connect(context.destination);
      this.prepare(context, feed.sound);
      if (channel === 18) this.prepare(context, "express");
    }
    const now = context.currentTime;
    const buffer = this.buffers.get(feed.sound);
    if (!this.bed && buffer) {
      this.bed = context.createBufferSource();
      this.bed.buffer = buffer;
      this.bed.loop = true;
      this.bed.connect(this.bus);
      this.bed.start(now, (game.clock + channel) % buffer.duration);
    }
    const level = Math.min(1, (9 - depth) / 7) *
      (speaking || game.threat ? 0.25 : 1);
    if (this.level !== level) {
      this.bus.gain.setTargetAtTime(level, now, level < this.level ? 0.025 : 0.09);
      this.level = level;
    }
    this.crossing(context, running ? trainPhase(game) : undefined);
  }
}
const remoteSound = new RemoteSound();
