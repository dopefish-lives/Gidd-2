const descentMusic = {
  meadow: "{{asset:score/meadow.mp3}}",
  orchard: "{{asset:score/orchard.mp3}}",
  jetty: "{{asset:score/jetty.mp3}}",
  shale: "{{asset:score/shale.mp3}}",
  shale2: "{{asset:score/shale2.mp3}}",
  shale3: "{{asset:score/shale3.mp3}}",
  stone: "{{asset:score/stone.mp3}}",
  rift: "{{asset:score/rift.mp3}}",
  aurora: "{{asset:score/aurora.mp3}}",
  fault: "{{asset:score/fault.mp3}}",
  core: "{{asset:score/core.mp3}}",
  piece: "{{asset:score/piece.mp3}}",
  pond: "{{asset:score/pond.mp3}}",
  skerry: "{{asset:score/skerry.mp3}}",
  pasture: "{{asset:score/pasture.mp3}}",
  timber: "{{asset:score/timber.mp3}}",
  meridian: "{{asset:score/meridian.mp3}}",
  quay: "{{asset:score/quay.mp3}}",
  sleeper: "{{asset:score/sleeper.mp3}}",
};
const scoreSeconds = 40 * 4 * (60 / 80);
// The .112 names still identify regions. Only the player and decoder need
// to distinguish the individual recordings within them.
const scoreRotations = {
  meadow: ["meadow", "orchard", "jetty"],
  shale: ["shale", "shale2", "shale3"],
  worksite: ["piece", "pond"],
};
// Indexed by the same layer number as the HUD. This follows the rolling
// contacts at the player's column, including the shallower legacy dives.
const layerThemes = [null, "shale", "stone", "rift", "aurora", "fault", "core", "aurora"];

function descentRegion(game, current) {
  if (game.depth >= 9) return layerThemes[game.layer];
  const surface = sceneryOnAir(game)
    ? remoteProgramme(game)?.track ?? "meadow"
    : game.scenery?.collapse ? "worksite" : "meadow";
  // Only surface and Topsoil share the 6–8 m transition band. A checkpoint
  // can jump directly here from a deeper layer without crossing Topsoil.
  return game.depth <= 5 || !current || current === "meadow" ||
    current === "worksite" || relayTracks.has(current)
    ? surface
    : "shale";
}

class DescentScore {
  decoder;
  buffers = new Map();
  loading = new Set();
  sources = new Set();
  active;
  region;
  track;
  candidate;
  lastPlayed = new Map();
  rotateAt = Infinity;
  bus;
  level;
  origin;
  offset = 0;

  constructor(random = Math.random) {
    this.random = random;
  }

  opensWorksite(region) {
    return region === "worksite" && !this.lastPlayed.has(region);
  }

  choose(region) {
    const themes = scoreRotations[region];
    if (!themes) return region;
    const last = this.lastPlayed.get(region);
    if (region === "worksite")
      return last === themes[0] ? themes[1] : themes[0];
    const choices = themes.filter((key) => key !== last);
    return choices[Math.floor(this.random() * choices.length)];
  }

  // Decode on demand. A decode finishing after mute, pause, or a change of
  // shift can only populate the cache. Only sync() can start playback.
  async prepare(context, track) {
    if (this.buffers.has(track) || this.loading.has(track)) return;
    this.loading.add(track);
    try {
      const encoded = descentMusic[track].split(",")[1];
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
      this.buffers.set(track, buffer);
      // Each decoded loop occupies about 44 MiB at 48 kHz. Keep two for
      // boundary reversals. Fading sources retain their own buffer references.
      // A late decode must never evict a pending destination.
      for (const key of this.buffers.keys()) {
        if (this.buffers.size <= 2) break;
        if (key !== this.track && key !== this.candidate?.track)
          this.buffers.delete(key);
      }
    } catch (error) {
      // Do not retry an unsupported codec every animation frame.
      this.buffers.set(track, null);
      console.warn("Could not decode score", track, error);
    } finally {
      this.loading.delete(track);
    }
  }

  // Count only time with the score running. Tracks share the phrase clock,
  // but a variation plays a full cycle even if entered mid-phrase.
  elapsed(now) {
    return this.origin === undefined ? this.offset : now - this.origin;
  }

  position(now) {
    return this.elapsed(now) % scoreSeconds;
  }

  stop() {
    this.candidate = undefined;
    if (!this.bus) return;
    this.offset = this.elapsed(this.bus.context.currentTime);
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
    this.region = this.track = undefined;
    this.lastPlayed.delete("worksite");
    this.rotateAt = Infinity;
    this.offset = 0;
  }

  enter(context, region, buffer, now, track = region, opening = this.opensWorksite(region)) {
    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    source.loop = true;
    source.loopEnd = scoreSeconds;
    source.connect(gain);
    gain.connect(this.bus);
    if (this.active) {
      // The press can interrupt a crossfade. Clear both outgoing themes
      // on that first strike without extending their scheduled lifetimes.
      const fade = opening ? 0.04 : 0.78;
      for (const voice of this.sources)
        if (opening || voice === this.active)
          voice.gain.gain.setTargetAtTime(0, now, fade);
      this.active.source.stop(now + 5);
      gain.gain.setValueAtTime(0, now);
      gain.gain.setTargetAtTime(1, now, fade);
    }
    const voice = { source, gain };
    this.sources.add(voice);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      this.sources.delete(voice);
    };
    // The collapse starts a new phrase. Anchor it to the actual start,
    // even if the failure happened while muted or waiting for the decoder.
    if (opening) this.origin = now;
    this.origin ??= now - this.offset;
    source.start(now, this.position(now));
    if (track !== this.track) {
      // Only a recording that actually started counts as a play. A canceled
      // crossing, a late decode or resuming after pause changes no history.
      this.rotateAt = scoreRotations[region]
        ? this.elapsed(now) + scoreSeconds
        : Infinity;
      if (scoreRotations[region]) this.lastPlayed.set(region, track);
    }
    this.active = voice;
    this.region = region;
    this.track = track;
    this.candidate = undefined;
  }

  sync(context, game, enabled, speaking) {
    const { volume, quiet } = musicSettings;
    if (!enabled || !volume || context?.state !== "running") {
      this.stop();
      return;
    }
    const now = context.currentTime;
    // A short sag in the transmission at touchdown. Only the music bus
    // changes gain. Keep the mechanic's line and the loop position intact.
    const compressor = compressorField(game);
    const level =
      (speaking && quiet ? volume * 0.22 : volume) *
      (compressor?.mode ? 1 - 0.55 * compressor.level : 1) *
      (game.weakIce?.size ? 0.5 : 1) *
      (niaSignal(game) ? 0.4 : 1);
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
    const elapsed = this.elapsed(now);
    const staying = this.active && next === this.region;
    // Prefetch the next variation one bar ahead. A boundary crossing always
    // takes priority, including during this bar.
    if (staying && elapsed < this.rotateAt - 3) {
      this.candidate = undefined;
      // Warm the press as the last record approaches the lift. The survey
      // itself never cues the music. Only a visible collapse does that.
      const net = game.network;
      if (
        next === "meadow" &&
        !game.scenery?.collapse &&
        net &&
        net.surveyed.size + net.carried.size === 2 &&
        !this.buffers.has("piece") &&
        !this.loading.has("piece")
      )
        this.prepare(context, "piece");
      return;
    }
    // Only the original failure cuts to bar one. Returning to the mill on
    // a saved receiver keeps the phrase clock and the normal crossfade.
    const opening = this.opensWorksite(next) && game.broadcast?.channel === undefined;
    if (next !== this.candidate?.region) {
      const resume = !this.active && this.region === next;
      const track = resume ? this.track : this.choose(next);
      const start = staying
        ? this.rotateAt
        : elapsed + (this.active && !opening ? 1.25 : 0);
      this.candidate = { region: next, track, start };
      if (!relayTracks.has(track)) this.prepare(context, track);
    }
    const { track, start } = this.candidate;
    // Skip fleeting selections while the operator scans the bank. Leave
    // one second of the normal dwell for a new relay record to decode.
    if (relayTracks.has(track) && elapsed >= start - 1)
      this.prepare(context, track);
    if (elapsed < start) return;
    const buffer = this.buffers.get(track);
    if (buffer) this.enter(context, next, buffer, now, track, opening);
  }
}
