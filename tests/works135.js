// Render both output rates through the real filters, stereo panners, and gains.
window.testWorks135 = async function () {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  function context(rate, seconds) {
    const audio = new OfflineAudioContext(2, Math.ceil(rate * seconds), rate);
    Object.defineProperties(audio, {
      state: { value: "running", writable: true },
      currentTime: { value: 0, writable: true },
    });
    return audio;
  }
  async function listen(audio, channel = 0) {
    const pcm = (await audio.startRendering()).getChannelData(channel);
    check(pcm.every(x => Math.abs(x) < 0.4), "Bad machinery sample");
    return (from, to) => {
      const first = Math.round(from * audio.sampleRate);
      const end = Math.round(to * audio.sampleRate);
      let power = 0;
      for (let i = first; i < end; i++) power += pcm[i] * pcm[i];
      return Math.sqrt(power / (end - first));
    };
  }
  const practice = deepWorksStart();
  const [office, air, cold] = practice.network.facilities.rooms.filter(r => r.works);
  const game = { network: practice.network };
  function visit(room, offset, clock = 0) {
    game.x = (room.x + offset) * Y;
    game.y = room.y * Y;
    game.clock = clock;
    return worksField(game);
  }

  const center = visit(air, 10.5);
  const west = visit(air, -12);
  const east = visit(air, air.w + 12);
  check(west.pan > 0 && east.pan < 0 && !center.pan, "Machine bearing");
  check(west.level < center.level / 2 && east.cutoff < center.cutoff, "Distant fan");
  check(!visit(air, -24), "Fan outside hearing range");
  visit(air, 10.5);
  check(!worksField({ ...game, inMine: true }), "Machinery in separate mine");

  const sound = new WorksSound();
  async function firstPunch() {
    const entry = context(48000, 0.5);
    sound.sync(entry, practice, true);
    check(sound.voice?.room === office, "Practice shift out of earshot");
    const approach = await listen(entry, sound.voice.pan > 0 ? 1 : 0);
    sound.reset();
    return approach(0, 0.25);
  }
  // The new run-up starts six tiles behind the original practice position.
  const approach = await firstPunch();
  const gap = practice.network.crossings.find(c => c.id === office.id);
  practice.arrive((gap.near + 0.5) * Y, gap.y);
  const lip = await firstPunch();
  check(approach > 0.003 && lip > 0.006 && lip > approach, "Opening punch and bearing");

  for (const rate of [44100, 48000]) {
    // Join just before the strike. Both measured attacks must land on the
    // shift clock, with no second machine in the intervening twelve seconds.
    visit(office, 11.75, 11.75);
    const card = context(rate, 13);
    sound.sync(card, game, true);
    check(sound.voice.source.loop && sound.voice.source.buffer.duration === 12,
      "Card punch period");
    const punch = await listen(card);
    check(punch(0.25, 0.48) > 0.02 && punch(12.25, 12.48) > 0.02,
      "Late, missing, or inaudible punch");
    check(punch(0, 0.24) < 0.0001 && punch(0.8, 12.24) < 0.0001,
      "Extra punch between strikes");
    sound.reset();

    visit(air, 10.5);
    const duct = context(rate, 1.8);
    const signal = new ReceiverBird();
    function hear(at, speaking, warning = false) {
      duct.currentTime = game.clock = at;
      if (warning) signal.warn(duct, 0.25);
      sound.sync(duct, game, true, speaking, signal.warningUntil);
      return sound.voice?.level;
    }
    check(hear(0) === 1, "Missing fans");
    const fan = sound.voice;
    check(hear(0.25, true) === 0.25 && hear(0.5, false, true) === 0.25,
      "Speech or hoist warning masked");
    game.threat = true;
    check(hear(0.75) === 0.25, "Hazard masked");
    game.threat = false;
    check(hear(1) === 1 && sound.voice === fan, "Fans restarted or stuck ducking");
    visit(air, -25);
    hear(1.35);
    check(!sound.voice && sound.tails.has(fan), "Fan departure");
    const fans = await listen(duct);
    check(fans(0.12, 0.24) > 0.01 && fans(0.34, 0.97) < 0.007 &&
      fans(1.15, 1.3) > 0.01, "Fan mix");
    check(fans(1.35, 1.39) > 0.004 && !fans(1.64, 1.78), "Fan fade");
    sound.reset();

    visit(cold, 12);
    const freezer = context(rate, 9.5);
    sound.sync(freezer, game, true);
    const motor = await listen(freezer);
    check(motor(0.3, 1.4) > 0.006 && motor(4, 8) < 0.02, "Compressor");
    for (const at of [1.7, 3.06, 8.3])
      check(worksHiss(at) > 0 && motor(at, at + 0.1) > 0.02, "Valve at " + at);
    check(!worksHiss(2.8) && !worksHiss(9), "Stuck valve");
    sound.reset();
  }

  const host = context(48000, 1);
  visit(office, 11.75);
  sound.sync(host, game, true);
  sound.sync(host, game, true, false, 0, false);
  check(!sound.voice, "Punch advanced in menu");
  sound.sync(host, game, true);
  host.currentTime = 0.5;
  sound.sync(host, game, true);
  check(sound.voice.origin === 0.5, "Punch did not rejoin shift clock");
  sound.sync(host, game, false);
  check(!sound.voice && !sound.tails.size, "Mute or pause leaked sound");
  visit(cold, 12);
  host.state = "suspended";
  sound.sync(host, game, true);
  check(!sound.voice, "Started while suspended");
  host.state = "running";
  sound.sync(host, game, true);
  cold.recycled = true;
  sound.sync(host, game, true);
  check(!sound.voice && sound.tails.size === 1, "Recycled compressor");
  sound.reset();
  check(!sound.tails.size, "Sound survived shift change");
  return true;
};
