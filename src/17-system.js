// Short, original speaker effects for the LIVE-D diagnostics. Put all three
// on one audio clock so a slow frame can't swallow a strike or a repeat.
const systemEnd = channelCues[2] / signalRate + 0.84;

function systemTape(context) {
  const rate = 48000;
  const [warning, backup, fatal] = channelCues.map(tick => tick / signalRate);
  const buffer = context.createBuffer(1, Math.round(systemEnd * rate), rate);
  const pcm = buffer.getChannelData(0);
  const noise = LA(131);
  const sine = cycles => Math.sin(2 * Math.PI * cycles);
  function strike(at, duration, sound) {
    const start = Math.round(at * rate);
    const length = Math.round(duration * rate);
    for (let i = 0; i < length; i++) {
      const t = i / rate;
      const edge = Math.min(1, t * 850, (length - 1 - i) / 240);
      pcm[start + i] += edge * sound(t);
    }
  }

  // A glassy high ping with a short, slightly detuned metal overtone.
  strike(warning, 0.32, t =>
    0.107 * Math.exp(-14 * t) * sine(1048 * t + 0.13 * Math.exp(-90 * t)) +
    0.052 * Math.exp(-23 * t) * sine(1583 * t) +
    0.033 * Math.exp(-47 * t) * sine(2870 * t),
  );

  // The backup drive tries twice. Its second knock sags under load.
  function knock(t, hz) {
    const phase = hz * t - 0.44 * Math.exp(-95 * t);
    return 0.139 * Math.exp(-19 * t) * Math.tanh(1.7 * sine(phase)) +
      0.06 * Math.exp(-35 * t) * sine(phase * 2.12) +
      0.035 * Math.exp(-140 * t) * (noise(65536) / 32768 - 1);
  }
  strike(backup, 0.15, t => knock(t, 498));
  strike(backup + 0.165, 0.23, t => knock(t, 391));

  // The speaker jams on a 60 ms section just after the initial impact.
  strike(fatal, 0.18, t => {
    const phase = 116 * t - 1.65 * Math.exp(-52 * t);
    const buzz = sine(phase) + 0.52 * sine(phase * 2.045) + 0.3 * sine(phase * 3);
    const crack = (noise(65536) / 32768 - 1) * Math.exp(-44 * t);
    const ring = sine(452 * t - 2.4 * Math.exp(-51 * t));
    return 0.17 * Math.tanh(buzz * 1.8 + crack) * Math.exp(-4.6 * t) +
      0.049 * ring * Math.exp(-19 * t) +
      0.12 * sine(62 * t - 0.85 * Math.exp(-80 * t)) * Math.exp(-13 * t);
  });
  const start = Math.round((fatal + 0.18) * rate);
  const count = Math.round(0.06 * rate);
  const cut = Math.round((fatal + 0.012) * rate);
  const fragment = pcm.slice(cut, cut + count);
  for (let i = 0; i < count; i++)
    fragment[i] *= 0.76 * Math.min(1, i / 72, (count - 1 - i) / 240);
  for (let i = 0; i < 6; i++) pcm.set(fragment, start + i * count);
  strike(fatal + 0.54, 0.3, t =>
    0.098 * Math.exp(-15 * t) * sine(91 * t - 0.54 * Math.exp(-84 * t)),
  );
  return buffer;
}

class SystemSound {
  tape;
  voice;

  reset() {
    if (!this.voice) return;
    this.voice.source.stop();
    this.voice.source.disconnect();
    this.voice = undefined;
  }

  sync(context, game, enabled) {
    const seconds = game.scenery.collapse / signalRate;
    if (
      !seconds || seconds >= systemEnd ||
      !enabled || context?.state !== "running" || game.scene ||
      game.inMine || game.y > (t + 1) * Y
    ) return this.reset();

    this.tape ??= systemTape(context);
    const now = context.currentTime;
    // A resumed shift seeks straight to the saved frame, even in the middle
    // of the stuck fragment. Never queue separate delayed sounds on resume.
    if (this.voice && Math.abs(now - this.voice.origin - seconds) > 0.1)
      this.reset();
    if (this.voice) return;
    const source = context.createBufferSource();
    source.buffer = this.tape;
    source.connect(context.destination);
    source.start(now, seconds);
    this.voice = { source, origin: now - seconds };
  }
}

const systemSound = new SystemSound();
