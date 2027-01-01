window.testTimeClock139 = async function () {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  let game = iceShelfStart(2);
  const frost = () => game.network.frost;
  const room = game.network.plants[2], clock = clockPosition(game), plate = platePosition(game);
  function arrive(p, offset = 0) {
    game.arrive((p.x + offset + 0.5) * Y, p.y + 2);
  }
  function advance(ticks, reload, live = false) {
    const sounds = [], completed = [];
    for (let i = 1; i <= ticks; i++) {
      if (live) game.tick({ dir: 0 }, LM);
      else {
        game.events.length = 0;
        clockTick(game);
      }
      for (const e of game.events) {
        if (e.type === "lineSound") sounds.push({ ...e, tick: i });
        if (e.type === "lineDone") completed.push(i + " " + e.kind);
      }
      if (i === reload) game = NA.restore(game.serialize());
    }
    return { sounds, completed };
  }
  check(clock.x === room.x + room.dir * 24 && clock.y === room.y - 2 &&
    plate.x === room.hatch + 4 && plate.y === t + 2498, "Interaction markers");
  for (const side of [-1, 1]) {
    arrive(clock, side);
    check(nearLineStation(game) === "clock" &&
      lineStationAt(game, clock.x, room.y - 4) === "clock", "Reach from either side");
    game.grounded = false;
    check(!nearLineStation(game), "Airborne punch");
  }
  // The recorded clock works without local heat. No duplicate press after
  // a save immediately following the first answer.
  arrive(clock);
  check(!room.restored && !room.mode && startPunch(game) && !startPunch(game), "Cold clock");
  const punch = advance(839, 216, true);
  check(punch.sounds.map(s => s.tick).join() === "1,216,324,432,540" &&
    punch.sounds.map(s => s.worker).join() === "-1,0,1,2,3", "Five punches in order");
  check(!frost().punched && !punch.completed.length && frost().punch === 839, "Early punch credit");
  check(advance(1).completed.join() === "1 punch" && frost().punched, "Missing punch credit");

  const press = punch.sounds.slice(1);
  check(press.every((s, i) => (s.x - punch.sounds[i].x) * room.dir < 0), "Nearest press first");
  // Render the actual mono effects through the game's stereo panner.
  async function balance(e) {
    const ctx = new OfflineAudioContext(2, 9600, 24000);
    Object.defineProperty(ctx, "state", { value: "running" });
    const shot = playLineSound(ctx, game, e);
    check(shot && iceSound.shots.has(shot), "Effect outside the master mute group");
    const buffer = await ctx.startRendering();
    const [l, r] = [0, 1].map(c => buffer.getChannelData(c).reduce((a, x) => a + x * x, 0));
    check(l > 0.01 && r > 0.01, "Silent ice-line effect");
    return (r - l) / (r + l);
  }
  const pans = [];
  for (const e of press) pans.push(room.dir * await balance(e));
  check(pans[0] > 0 && pans[3] < 0 && pans.every((p, i) => !i || p < pans[i - 1]),
    "Rack did not move across the stereo field");

  game.arrive(AA.lift.x);
  const echo = advance(3, 1, true);
  check(echo.sounds.length === 1 && echo.sounds[0].kind === "return" &&
    echo.completed.join() === "1 return" && frost().returned && frost().punched, "Lift echo");
  arrive(clock);
  check(startPunch(game) && advance(840).sounds.length === 5 && frost().punched, "Repeat punch");
  game.arrive(AA.lift.x);
  check(!advance(1).sounds.length, "Repeat lift echo");

  // A survey far from the fitting leaves the separate discovery untouched.
  game.arrive((room.hatch - 2.5) * Y, room.end);
  advance(1, 0, true);
  const survey = game.network.lastSurvey;
  check(survey && survey.x !== plate.x && !frost().listened && !nearLineStation(game),
    "Survey granted a physical discovery");
  arrive(plate);
  check(nearLineStation(game) === "plate" && startListen(game) && !startListen(game), "Begin listening");
  const listen = advance(383, 148, true);
  check(listen.sounds.map(s => s.tick).join() === "96,149,300" && !listen.completed.length &&
    !frost().listened && frost().listen === 383, "Knocks or early discovery");
  check(Math.abs(await balance(listen.sounds[0])) < 0.01, "Knock off centre");
  check(advance(1).completed.join() === "1 listen" && frost().listened, "Listen credit");
  game = NA.restore(game.serialize());
  check(frost().listened && frost().punched && frost().returned &&
    game.network.lastSurvey.x === survey.x, "Persistent stamps or survey moved");
  check(startListen(game) && advance(384).sounds.length === 3 && frost().listened, "Repeat listen");

  // Read every finished card in screen space, including the mirrored room.
  const ref = oq(23, 7);
  returnLettering(ref, 11, 0, "0471", "#ffffff");
  const mask = ref.getImageData(0, 0, 23, 7).data;
  for (const dir of [-1, 1]) {
    const ctx = oq(420, 148);
    const origin = dir < 0 ? 420 : 0;
    ctx.translate(origin, 148);
    ctx.scale(dir, 1);
    drawPunchRack(ctx, { dir }, 840);
    for (const x of [278, 305, 332, 359, 388]) {
      const gold = x === 388;
      const pixels = ctx.getImageData(origin + x * dir - 11, 148 + (gold ? -99 : -108), 23, 7).data;
      for (let i = 0; i < pixels.length; i += 4)
        check((gold ? pixels[i] < 100 : pixels[i] > 230) === !!mask[i + 3], "Unreadable 0471");
    }
  }
  return true;
};
