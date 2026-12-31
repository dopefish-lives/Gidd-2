// One-shot work sounds. Keep each noise stream local to the recording.
function millEffectBuffer(context, kind) {
  const rate = context.sampleRate;
  const seconds = {
    chip: 0.072,
    cut: 0.205,
    reward: 0.24,
    land: 0.19,
    locker: 0.32,
  }[kind];
  const buffer = context.createBuffer(1, Math.ceil(rate * seconds), rate);
  const samples = buffer.getChannelData(0);
  const roll = LA(126 + Math.round(seconds * 1000));
  const noise = () => roll(65536) / 32768 - 1;
  const turn = 2 * Math.PI;

  function layer(start, duration, sound) {
    const first = Math.round(start * rate);
    const end = Math.min(samples.length, first + Math.round(duration * rate));
    for (let i = first; i < end; i++) {
      const t = (i - first) / rate;
      const edge = Math.min(1, 1800 * t, (end - 1 - i) / (rate * 0.005));
      samples[i] += edge * sound(t);
    }
  }

  // The head slows sharply on contact. Two short, inharmonic resonances
  // give the casing a different weight from the struck surface.
  function hit(at, force, body, shell, decay) {
    let grit = 0;
    const memory = Math.exp((-turn * 4300) / rate);
    layer(at, 6 * decay, (t) => {
      const phase = t * turn;
      grit = memory * grit + (1 - memory) * noise();
      const thud = Math.sin(phase * body + 2.6 * (1 - Math.exp(-180 * t)));
      const ring = Math.sin(phase * shell) + 0.42 * Math.sin(phase * shell * 2.71);
      return force * (
        thud * Math.exp(-t / decay) +
        0.48 * ring * Math.exp(-t / (decay * 0.84)) +
        1.6 * grit * Math.exp(-t * 270)
      );
    });
  }

  // Band-limited friction with unevenly spaced teeth catching the slide.
  function scrape(at, duration, force, cutoff, teeth) {
    let bright = 0;
    let dull = 0;
    const fast = 1 - Math.exp((-turn * cutoff) / rate);
    const slow = 1 - Math.exp((-turn * cutoff * 0.22) / rate);
    layer(at, duration, (t) => {
      const p = t / duration;
      bright += fast * (noise() - bright);
      dull += slow * (bright - dull);
      const chatter = teeth ? Math.cos(turn * teeth * p * (1.3 - 0.3 * p)) : 0;
      return force * (bright - dull) * Math.sin(Math.PI * p) * (1 + 0.58 * chatter);
    });
  }

  switch (kind) {
    case "chip":
      hit(0, 1, 171, 947, 0.009);
      scrape(0, 0.046, 1.15, 5200, 4);
      break;
    case "cut":
      hit(0, 1, 94, 563, 0.028);
      scrape(0, 0.088, 1.4, 3770, 5);
      hit(0.026, 0.58, 124, 1327, 0.011);
      scrape(0.057, 0.144, 0.78, 6200, 0);
      hit(0.104, 0.32, 219, 859, 0.014);
      break;
    case "reward":
      // Two contacts with the lip, then a short roll down the chute.
      hit(0, 0.87, 407, 1853, 0.023);
      hit(0.051, 1, 622, 2317, 0.024);
      scrape(0.064, 0.138, 0.66, 2740, 9);
      hit(0.111, 0.4, 276, 1267, 0.016);
      hit(0.149, 0.23, 276, 1267, 0.012);
      break;
    case "land":
      // Heel, sole and a little grit skidding across the deck.
      hit(0, 1, 72, 254, 0.032);
      hit(0.034, 0.58, 112, 496, 0.021);
      scrape(0.012, 0.109, 0.9, 1640, 3);
      break;
    case "locker":
      hit(0, 0.51, 185, 687, 0.017);
      scrape(0, 0.181, 1.4, 2430, 12);
      hit(0.162, 1, 103, 484, 0.021);
      hit(0.197, 0.67, 433, 1613, 0.023);
      break;
  }

  // Remove the residual DC with a raised cosine, leaving both ends silent.
  const last = samples.length - 1;
  const bias = samples.reduce((sum, value) => sum + value, 0) / last;
  let peak = 0;
  for (let i = 0; i <= last; i++) {
    samples[i] -= bias * (1 - Math.cos((turn * i) / last));
    peak = Math.max(peak, Math.abs(samples[i]));
  }
  const gain = (kind === "chip" ? 0.26 : 0.32) / peak;
  for (let i = 0; i <= last; i++) samples[i] *= gain;
  return buffer;
}
