const receiverTape = "{{asset:audio/receiver.wav}}";

function receiverField(game) {
  const room = broadcastUnit(game);
  if (!room) return;

  // Measure the hearing limit from the walls, including the corners. The
  // bearing and muffling follow the receiver itself, even inside the room.
  const dx = room.x + 9.5 - game.x / Y;
  const feet = game.y / Y;
  const outside = Math.hypot(
    Math.max(0, Math.abs(dx) - 9.5),
    Math.max(0, room.y - 8 - feet, feet - room.y),
  );
  if (outside >= 24) return;
  const distance = Math.hypot(dx, room.y - 1.5 - (feet - uq / (2 * Y)));
  return {
    pan: Gq(dx / 10, -0.85, 0.85),
    cutoff: 11500 / (1 + distance * 0.13),
    level: (0.24 * (1 - outside / 24)) / (1 + distance * 0.014),
  };
}

class ReceiverBird {
  buffer;
  loading;
  voice;
  offset = 0;
  warningUntil = 0;

  async prepare(context) {
    try {
      const encoded = receiverTape.split(",")[1];
      const bytes = Uint8Array.fromBase64
        ? Uint8Array.fromBase64(encoded)
        : Uint8Array.from(atob(encoded), (ch) => ch.charCodeAt(0));
      // Keep exactly ten seconds even on 44.1 kHz playback devices.
      const decoder =
        context.sampleRate === 48000 || !window.OfflineAudioContext
          ? context
          : new OfflineAudioContext(1, 1, 48000);
      this.buffer = await decoder.decodeAudioData(bytes.buffer);
    } catch (error) {
      console.warn("Could not decode the broadcast receiver", error);
    }
  }

  warn(context, seconds) {
    this.warningUntil = Math.max(
      this.warningUntil,
      context.currentTime + seconds,
    );
  }

  stop() {
    if (!this.voice) return;
    const { source, filter, panner, gain, origin } = this.voice;
    this.offset = (source.context.currentTime - origin) % this.buffer.duration;
    source.stop();
    source.disconnect();
    filter.disconnect();
    panner.disconnect();
    gain.disconnect();
    this.voice = undefined;
  }

  reset() {
    this.stop();
    this.offset = this.warningUntil = 0;
  }

  sync(context, game, enabled, speaking) {
    const field = enabled && context?.state === "running" && receiverField(game);
    if (!field) return this.stop();
    if (!this.buffer) {
      // Completion only fills the cache. Recheck the room and mute state
      // on the next frame before starting a source.
      this.loading ??= this.prepare(context);
      return;
    }

    const now = context.currentTime;
    if (!this.voice) {
      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const panner = context.createStereoPanner();
      const gain = context.createGain();
      source.buffer = this.buffer;
      source.loop = true;
      filter.type = "lowpass";
      filter.Q.value = -3;
      filter.frequency.value = field.cutoff;
      panner.pan.value = field.pan;
      gain.gain.value = 0;
      source
        .connect(filter)
        .connect(panner)
        .connect(gain)
        .connect(context.destination);
      source.start(now, this.offset);
      this.voice = { source, filter, panner, gain, origin: now - this.offset };
    }

    const voice = this.voice;
    const duck = speaking || game.threat || now < this.warningUntil;
    const level = field.level * (duck ? 0.25 : 1);
    if (voice.pan !== field.pan)
      voice.panner.pan.setTargetAtTime(field.pan, now, 0.04);
    if (voice.cutoff !== field.cutoff)
      voice.filter.frequency.setTargetAtTime(field.cutoff, now, 0.04);
    if (voice.level !== level)
      voice.gain.gain.setTargetAtTime(level, now, duck ? 0.01 : 0.04);
    voice.pan = field.pan;
    voice.cutoff = field.cutoff;
    voice.level = level;
  }
}

const relayBird = new ReceiverBird();
