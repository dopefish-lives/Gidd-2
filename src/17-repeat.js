// The feed sticks on the bird already in the picture. The opening and
// Bea's approach have no free-running bird, so use the arrival double chirp.
const repeatRate = 48000;
const repeatFrames = 3600; // 75 ms of playback, including any pitch change.
const touchdownRepeat = [{ at: 0, count: 2 }];

function birdFragment(buffer, call) {
  const pcm = buffer.getChannelData(0);
  const step = (buffer.sampleRate * call.rate) / repeatRate;
  const span = Math.ceil(repeatFrames * step);
  const limit = pcm.length - span;
  // Take the last 75 ms, or the opening if the bird just started. A
  // pause between syllables can be almost silent. In that case find a
  // voiced stretch in the very same recording.
  let start = Gq(Math.round(call.offset * buffer.sampleRate) - span, 0, limit);
  function power(from) {
    let energy = 0;
    for (let i = from; i < from + span; i++) energy += pcm[i] ** 2;
    return energy;
  }
  let best = power(start),
    loudest = start;
  const threshold = best * 16;
  for (let i = 0; i <= limit; i += Math.floor(span / 4)) {
    const energy = power(i);
    if (energy > best) {
      best = energy;
      loudest = i;
    }
  }
  if (best > threshold) start = loudest;

  const cut = new Float32Array(repeatFrames);
  for (let i = 0; i < cut.length; i++) {
    const p = start + i * step;
    const j = Math.floor(p);
    const v =
      pcm[j] + (pcm[Math.min(j + 1, pcm.length - 1)] - pcm[j]) * (p - j);
    // A 1.5 ms ramp keeps the seams from clicking.
    cut[i] = v * Math.min(1, i / 72, (cut.length - 1 - i) / 72);
  }
  return cut;
}

function repeatTape(context, buffers, call, pulses) {
  const slice = birdFragment(buffers[call.index], call);
  const last = pulses.at(-1);
  const frames = Math.round(last.at * repeatRate) + last.count * repeatFrames;
  const tape = context.createBuffer(1, frames, repeatRate);
  const pcm = tape.getChannelData(0);
  for (const { at, count } of pulses) {
    const first = Math.round(at * repeatRate);
    for (let i = 0; i < count; i++) pcm.set(slice, first + i * repeatFrames);
  }
  return tape;
}

class BirdRepeat {
  kind;
  call;
  tape;
  voice;

  stop() {
    if (!this.voice) return;
    const { source, filter, panner, gain } = this.voice;
    source.stop();
    source.disconnect();
    filter.disconnect();
    panner.disconnect();
    gain.disconnect();
    this.voice = undefined;
  }

  reset() {
    this.stop();
    this.kind = this.call = this.tape = undefined;
  }

  sync(context, game, enabled, birds) {
    const frame = signalFrame(game);
    const { kind, seconds } = frame;
    const survey = kind === "warning";
    const landing = kind === "bo" || kind === "bea";
    const pulses = survey ? surveyRepeats : touchdownRepeat;
    const last = pulses.at(-1);
    const span = last.at + (last.count * repeatFrames) / repeatRate;
    if (this.kind && kind !== this.kind) this.reset();
    if ((!survey && !landing && kind !== "nia") || seconds >= span) {
      if (this.kind) this.reset();
      return false;
    }
    // A menu or trip below the surface freezes the saved warning clock.
    // On return seek into this same tape, without replaying earlier bursts.
    if (
      !enabled ||
      context?.state !== "running" ||
      (survey && (game.inMine || game.y > (t + 1) * Y || game.scene))
    ) {
      this.stop();
      return true;
    }
    this.kind = kind;
    if (!birds.buffers) {
      birds.warm(context);
      return true;
    }
    const now = context.currentTime;
    const fresh = !this.tape;
    if (fresh) {
      this.call = (!landing && birds.sample(now)) || {
        index: 0,
        rate: 1,
        offset: 0.088,
        far: false,
        pan: kind === "bea" ? -0.36 : 0.36,
        strength: 0.18,
      };
      this.tape = repeatTape(context, birds.buffers, this.call, pulses);
    }
    // Play the entire pattern on the audio clock. Seek only after an
    // interruption or a substantial divergence from the picture clock.
    if (this.voice && Math.abs(now - this.voice.origin - seconds) > 0.1)
      this.stop();
    if (!this.voice) {
      const source = context.createBufferSource();
      source.buffer = this.tape;
      const { filter, panner, gain } = birdChannel(context, source, this.call);
      gain.gain.value = birdLevel(this.call);
      const offset = fresh && seconds < 1 / 60 ? 0 : seconds;
      source.start(now, offset);
      this.voice = { source, filter, panner, gain, origin: now - offset };
    }
    return true;
  }
}

const birdRepeat = new BirdRepeat();
