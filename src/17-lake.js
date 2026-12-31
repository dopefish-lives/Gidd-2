// Reuse Bea's original double chirp. Only the meadow and its faults boost the quiet
// .92 recording. Her scripted flight and the buried tape keep their mixes.
const lakeCalls = [
  EG,
  "{{asset:lake/pips.wav}}",
  "{{asset:lake/trill.wav}}",
  "{{asset:lake/hollow.wav}}",
  "{{asset:lake/warble.wav}}",
];

// Draw all five calls before refilling, with no repeat across the join.
// A reply uses its own phrase and comes from the opposite bank.
class LakeCalls {
  bag = [];
  last;
  answerSide = 0;

  constructor(seed) {
    this.roll = LA(seed ^ 0x127);
  }

  next() {
    const roll = this.roll;
    const first = this.last === undefined;
    if (!this.bag.length) {
      this.bag = lakeCalls.map((_, i) => i);
      // Put the previous bird outside the first draw.
      if (!first) this.bag.push(this.bag.splice(this.last, 1)[0]);
    }
    const avoid = !first && this.bag.length === lakeCalls.length;
    const index = this.bag.splice(roll(this.bag.length - Number(avoid)), 1)[0];
    this.last = index;
    const far = !!this.answerSide;
    const side = this.answerSide || (roll(2) ? 1 : -1);
    const strength = 0.13 + roll(51) / 1000;
    this.answerSide = !far && roll(100) < 38 ? -side : 0;
    const rate = 0.93 + roll(141) / 1000;
    const pan = side * ((far ? 0.62 : 0.26) + roll(far ? 19 : 38) / 100);
    const gap = first
      ? 0.7 + roll(701) / 1000
      : far
        ? 0.46 + roll(771) / 1000
        : 2.45 + roll(3651) / 1000;
    return { index, far, rate, pan, strength, gap };
  }
}

function birdLevel(note) {
  return note.strength * (note.far ? 0.5 : 1) * (note.index === 0 ? 50 : 1);
}

function birdChannel(context, source, { far, pan }) {
  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = far ? 4100 : 9800;
  filter.Q.value = -3;
  const panner = context.createStereoPanner();
  panner.pan.value = pan;
  const gain = context.createGain();
  gain.gain.value = 0;
  source
    .connect(filter)
    .connect(panner)
    .connect(gain)
    .connect(context.destination);
  return { filter, panner, gain };
}

class MeadowBirds {
  buffers;
  loading;
  calls;
  note;
  voice;
  offset = 0;
  level = 0;
  heard;

  warm(context) {
    this.loading ??= this.prepare(context);
  }

  async prepare(context) {
    try {
      this.buffers = await Promise.all(
        lakeCalls.map((uri) => {
          const data = uri.split(",")[1];
          const bytes = Uint8Array.fromBase64
            ? Uint8Array.fromBase64(data)
            : Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
          return context.decodeAudioData(bytes.buffer);
        }),
      );
    } catch (error) {
      console.warn("Could not decode the meadow birds", error);
    }
  }

  // Time relative to the start of this phrase. A negative value counts
  // down the gap, including any silence left before a far-bank reply.
  position(now) {
    return this.voice ? now - this.voice.start : this.offset;
  }

  sample(now) {
    if (!this.voice || this.position(now) <= 0) return this.heard;
    const { index, rate, strength, far } = this.note;
    return {
      index,
      rate,
      strength,
      far,
      pan: this.voice.pan,
      offset: this.position(now) * rate,
    };
  }

  hold() {
    if (!this.voice) return;
    const { source, filter, panner, gain } = this.voice;
    this.heard = this.sample(source.context.currentTime);
    this.offset = this.position(source.context.currentTime);
    source.stop();
    source.disconnect();
    filter.disconnect();
    panner.disconnect();
    gain.disconnect();
    this.voice = undefined;
    this.level = 0;
  }

  reset() {
    this.hold();
    this.calls = this.note = this.heard = undefined;
    this.offset = 0;
  }

  start(context, now) {
    const { index, rate, pan } = this.note;
    const source = context.createBufferSource();
    source.buffer = this.buffers[index];
    source.playbackRate.value = rate;
    const { filter, panner, gain } = birdChannel(context, source, this.note);
    const start = now - this.offset;
    source.start(Math.max(now, start), Math.max(0, this.offset * rate));
    this.voice = { source, filter, panner, gain, start, pan };
  }

  sync(context, game, enabled, speaking) {
    if (game.scenery.collapse && !lakeOnAir(game)) return this.reset();
    if (!enabled || context?.state !== "running") return this.hold();
    const depth = game.y / Y - t;
    // Bea's flight already has four precisely timed birds. A trip below
    // earshot ends the exchange instead of saving a reply for the climb.
    if (depth >= 9 || game.inMine || game.beaFlight) {
      this.hold();
      this.note = this.heard = undefined;
      this.offset = 0;
      if (this.calls) this.calls.answerSide = 0;
      return;
    }
    if (!this.buffers) {
      // Decoding can finish after a pause or shift change. Only sync starts audio.
      this.warm(context);
      return;
    }
    const now = context.currentTime;
    this.calls ??= new LakeCalls(game.groveSeed);
    if (
      !this.note ||
      this.position(now) * this.note.rate >=
        this.buffers[this.note.index].duration
    ) {
      this.hold();
      this.note = this.calls.next();
      this.offset = -this.note.gap;
    }
    if (!this.voice) this.start(context, now);
    const voice = this.voice;
    const note = this.note;
    // Fix the bearing at onset. Walking shifts the nearer call faster.
    if (now >= voice.start) {
      note.x ??= game.x;
      const dx = (note.x - game.x) / Y;
      const pan = note.pan + Gq(dx / (note.far ? 120 : 35), -0.18, 0.18);
      if (voice.pan !== pan) {
        voice.panner.pan.setTargetAtTime(pan, now, 0.035);
        voice.pan = pan;
      }
    }
    const level =
      Math.min(1, (9 - depth) / 7) * (speaking || game.threat ? 0.25 : 1);
    if (this.level !== level) {
      const gain = birdLevel(note);
      voice.gain.gain.setTargetAtTime(level * gain, now, 0.012);
      this.level = level;
    }
  }
}

const meadowBirds = new MeadowBirds();
