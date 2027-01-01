// A dry strike with a spring return at the clock, a longer hollow ring
// through the pipe. Both effects use the existing ice voice lifecycle.
function lineBuffer(context, knock) {
  const rate = 24000, noise = LA(471);
  const buffer = context.createBuffer(1, rate * (knock ? 0.68 : 0.42), rate);
  const pcm = buffer.getChannelData(0);
  function blow(delay, hz, tone, level, decay) {
    const offset = Math.round(delay * rate);
    let low = 0;
    for (let i = 0; i + offset < pcm.length; i++) {
      const t = i / rate, angle = 2 * Math.PI * t;
      const n = noise(65536) / 32768 - 1;
      low += 0.35 * (n - low);
      const body = Math.sin(angle * hz + 1.4 * (1 - Math.exp(-180 * t)));
      const shell = Math.sin(angle * tone) + 0.43 * Math.sin(angle * tone * 2.67);
      const edge = Math.min(1, i / 12, (pcm.length - offset - i) / 120);
      pcm[i + offset] += edge * level * (
        body * Math.exp(-t / decay) + 0.42 * shell * Math.exp(-0.75 * t / decay) +
        (knock ? 3 * low : 1.6 * n) * Math.exp(-235 * t));
    }
  }
  if (knock) {
    blow(0, 115, 319, 0.22, 0.077);
    blow(0.058, 89, 641, 0.052, 0.11);
    blow(0.146, 115, 319, 0.027, 0.074);
  } else {
    blow(0, 515, 1483, 0.074, 0.014);
    blow(0.029, 128, 649, 0.212, 0.034);
    blow(0.038, 223, 2011, 0.076, 0.026);
    blow(0.16, 317, 1351, 0.106, 0.02);
    blow(0.208, 472, 1927, 0.048, 0.015);
    for (let i = 0; i < rate * 0.20; i++) {
      const u = i / (rate * 0.20);
      pcm[i + rate * 0.18] += 0.025 * (noise(65536) / 32768 - 1) * Math.sin(u * Math.PI);
    }
  }
  return buffer;
}

function playLineSound(context, game, event) {
  if (context?.state !== "running" || game.inMine) return;
  const dx = (event.x - game.x) / Y;
  const distance = Math.hypot(dx, (event.y - game.y + uq / 2) / Y);
  if (distance >= 28) return;
  const knock = event.kind === "listen";
  const worker = event.kind === "punch" && event.worker >= 0;
  // Spread the rack in stereo, preserving the direction of the room.
  const spread = worker ? (0.54 - event.worker * 0.36) * game.network.plants[2].dir : 0;
  const pan = Gq(dx / 16 + spread, -0.91, 0.91);
  const key = knock ? "pipeKnock" : "stamp";
  if (!iceSound.buffers.has(key)) iceSound.buffers.set(key, lineBuffer(context, knock));
  const shot = iceSound.source(context, key, pan, (1 - distance / 28) * (worker ? 0.82 : 1));
  shot.source.playbackRate.value = worker ? 1.07 - event.worker * 0.04 :
    knock ? [0.98, 1.025, 0.95][event.knock] : 1;
  iceSound.shots.add(shot);
  shot.source.start();
  return shot;
}
