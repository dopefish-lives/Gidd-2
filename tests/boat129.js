// Test response only. Exercise the same story, save, and input paths as F and E.
window.boat129 = {
  previous: () => repeatTrialStart().serialize(),
  ready: () => Promise.resolve(millSound.loading).then(() => true),
  mill: () => millSound.sources.length === 2 && !meadowBirds.voice && !FE.speech,
  poses() {
    const game = boatTrialStart();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 80;
    const ctx = canvas.getContext("2d");
    function render(id, seconds) {
      game.scenery.collapse = Math.round(seconds * signalRate);
      ctx.clearRect(0, 0, 80, 80);
      ctx.save();
      const {x, y} = boatLocation(game, id);
      ctx.translate(40 - Math.round(x), 72 - y);
      if (id === "boatBea") Jw(ctx, game, 0);
      if (id === "boatFinn") $g(ctx, x, y, 0, true, boatMotion(game, 3.45, 4.65));
      if (id === "boatNia") Nw(ctx, game, 0);
      if (id === "boatMos") Wo(ctx, 0, game);
      ctx.restore();
      return canvas.toDataURL();
    }
    for (const [id, at] of [["boatBea", 3.3], ["boatFinn", 4], ["boatNia", 4.1], ["boatMos", 5.2]]) {
      const idle = render(id, 0);
      const moving = render(id, signalMotion.matches && id === "boatBea" ? 2 : at);
      const settled = render(id, 6);
      if (idle === settled || settled !== render(id, 5.9)) throw Error("Pose " + id);
      if (signalMotion.matches ? moving !== idle : moving === idle || moving === settled)
        throw Error("Motion " + id);
    }
    const lit = render("boatMos", 6);
    game.heard.add("boatMos");
    if (render("boatMos", 6) === lit) throw Error("Handset stayed lit");
    return true;
  },
  markers() {
    // Count the yellow centre of each actual marker on a blank surface.
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = t * Y;
    const ctx = canvas.getContext("2d");
    ctx.translate(-iA * Y, 0);
    drawBoatMarkers(ctx, k, 0);
    return boatIds.filter((id) => {
      const {x, y, height} = boatLocation(k, id);
      return ctx.getImageData(Math.round(x - iA * Y) + 3, y - height, 1, 1).data[3] > 0;
    });
  },
  capture() {
    boat129.save = k.serialize();
  },
  state() {
    return {
      x: k.x / Y,
      y: k.y / Y,
      collapse: k.scenery.collapse,
      warning: k.scenery.warning,
      credits: k.credits,
      outcome: k.career.outcome,
      heard: [...k.heard],
      near: boatNearby(k) ?? null,
      story: k.story?.id ?? null,
      paused: zA,
      logs: k.logs,
      site: k.site ?? null,
    };
  },
  test() {
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    function reject(save, label) {
      try {
        NA.restore(JSON.stringify(save));
      } catch {
        return;
      }
      throw Error("Accepted " + label);
    }
    const ids = ["boatBea", "boatFinn", "boatNia", "boatMos"];
    const reload = (game) => NA.restore(game.serialize());
    function quiet(game, id) {
      check(!boatNearby(game) && !game.beginStory(id), "Unexpected " + id);
      check(!game.scene && !game.heard.has(id), "Consumed " + id);
    }
    function reveal(home) {
      let game = boatTrialStart(home);
      check(
        game.logs === 2 &&
          game.credits === (home ? 45 : 140) &&
          game.career.outcome === (home ? "home" : "assigned"),
        "Wrong survey ending",
      );
      check(
        game.scenery.warning === warningLength && !game.scenery.collapse,
        "Wrong start",
      );
      for (let tick = 0; tick < collapseLength; tick++) {
        check(
          !ids.some((id) => boatPending(game, id)),
          "Early marker at " + tick,
        );
        quiet(game, "boatBea");
        game.advanceClock();
        if (tick === 359) game = reload(game);
      }
      check(
        !game.scene && game.scenery.collapse === collapseLength,
        "Automatic exchange",
      );
      check(boatNearby(game) === "boatBea", "Practice start misses Bea");
      for (const id of ids)
        check(
          !!boatPending(game, id) === (home || id !== "boatFinn"),
          "Marker " + id,
        );
      return game;
    }

    let game = reveal(true);
    const at = {
      boatBea: game.beaX,
      boatFinn: (iA + 60.3) * Y,
      boatNia: AA.shop.x - 16,
      boatMos: AA.buyer.x - 21,
    };
    game.arrive(at.boatBea - 2.5 * Y);
    check(boatNearby(game) === "boatBea", "Lost the reach boundary");
    game.x--;
    quiet(game, "boatBea");
    game.arrive(at.boatBea);
    game.grounded = false;
    quiet(game, "boatBea");
    game.grounded = true;
    game.surface = {};
    quiet(game, "boatBea");
    game.surface = undefined;
    game.chopping = {};
    quiet(game, "boatBea");
    game.chopping = undefined;
    game.y += Y;
    quiet(game, "boatBea");
    game.arrive(at.boatNia);
    game.niaCalled = false;
    check(!boatPending(game, "boatNia"), "Absent mechanic has a marker");
    quiet(game, "boatNia");
    game.niaCalled = true;

    for (const [index, id] of ids.entries()) {
      game.arrive(at[id]);
      const { lines, manual, sounds } = fV[id];
      check(manual && !sounds.length, "Unexpected playback " + id);
      check(
        lines.length >= 3 && lines[0].speaker === id.slice(4),
        "Opening " + id,
      );
      if (id === "boatFinn") {
        const finn = lines.filter(({ speaker }) => speaker === "Finn");
        check(
          lines.length === 3 &&
            /pounding/i.test(lines[0].line) &&
            lines.some(({ line }) => /\bmill\b/i.test(line)) &&
            finn.some(({ line }) => /come to get me/i.test(line)),
          "Finn remembers the rescue",
        );
      }
      check(
        boatNearby(game) === id && boatPending(game, id),
        "Wrong speaker " + id,
      );
      const other = ids[(index + 1) % ids.length];
      check(
        !game.beginStory(other) && game.beginStory(id),
        "Wrong start " + id,
      );
      check(!boatNearby(game) && !boatPending(game, id), "Marker during " + id);
      for (const [i, line] of lines.entries()) {
        if (i === 1) game = reload(game);
        for (let n = 0; n < 1200; n++) game.tick({}, LM);
        check(
          game.story?.id === id && game.story.time === i,
          "Auto-advanced " + id,
        );
        const shown = VI(game.story);
        check(
          shown.speaker === line.speaker && shown.line === line.line,
          "Missing line " + i,
        );
        game.advanceCall();
      }
      game = reload(game);
      check(
        !game.scene && !boatNearby(game) && !game.beginStory(id),
        "Replayed " + id,
      );
      for (const [j, speaker] of ids.entries())
        check(
          game.heard.has(speaker) === (j <= index) &&
            !!boatPending(game, speaker) === (j > index),
          "Lost read state for " + speaker,
        );
    }
    check(
      game.logs === 2 && game.credits === 45 && game.career.outcome === "home",
      "Changed reward",
    );

    const recorder = reveal(false);
    recorder.arrive(at.boatFinn);
    quiet(recorder, "boatFinn");
    const alone = JSON.parse(recorder.serialize());
    reject(
      {
        ...alone,
        heard: [...alone.heard, "boatFinn"],
        story: { id: "boatFinn", time: 0 },
      },
      "absent Finn",
    );
    recorder.arrive(at.boatBea);
    check(recorder.beginStory("boatBea"), "Recorder route blocked Bea");
    const partial = JSON.parse(recorder.serialize());
    recorder.skipScene();
    const skipped = reload(recorder);
    check(
      !skipped.scene &&
        skipped.heard.has("boatBea") &&
        !boatPending(skipped, "boatBea"),
      "Lost skip",
    );
    check(
      boatPending(skipped, "boatMos") && !boatPending(skipped, "boatFinn"),
      "Wrong ending after skip",
    );

    reject({ ...partial, heard: alone.heard }, "unheard story");
    reject(
      { ...partial, story: { id: "boatUnknown", time: 0 } },
      "unknown story",
    );
    reject(
      { ...alone, heard: partial.heard, story: partial.story },
      "out of reach",
    );
    for (const time of [-1, 0.5, fV.boatBea.lines.length])
      reject(
        { ...partial, story: { id: "boatBea", time } },
        "invalid line " + time,
      );
    const early = JSON.parse(boatTrialStart().serialize());
    reject(
      { ...early, heard: partial.heard, story: partial.story },
      "premature conversation",
    );
    return true;
  },
};
