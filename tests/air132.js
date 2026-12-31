// Test response only. Observe the actual lift receiver, score, and ambience.
window.air132 = {
  previous() {
    const game = systemTrialStart();
    for (let n = 0; n < 720; n++) game.advanceClock();
    game.broadcast.inspected = true;
    game.arrive((iA + 60.3) * Y);
    if (!game.beginStory("boatFinn")) throw Error("Missing Finn");
    game.skipScene();
    game.arrive(AA.lift.x);
    const save = JSON.parse(game.serialize());
    delete save.broadcast.channel;
    return JSON.stringify(save);
  },
  capture() {
    air132.save = k.serialize();
  },
  state() {
    return {
      lift: k.site === "lift",
      channel: k.broadcast?.channel ?? null,
      kind: signalFrame(k).kind,
      revealed: worksiteRevealed(k),
      visible: worksiteVisible(k),
      collapse: k.scenery.collapse,
      outcome: k.career.outcome,
      logs: k.logs,
      credits: k.credits,
      unread: boatIds.filter((id) => boatPending(k, id)),
      scene: !!k.scene,
      fault: !!(systemSound.voice || birdRepeat.voice),
      muted: hA.muted,
      music: musicSettings.volume,
      score: score.active?.source.buffer ? score.region : null,
      track: score.track,
      birds: !!meadowBirds.voice,
      mill: millSound.sources.length,
      level: millSound.level,
    };
  },
  bank() {
    const screens = [...document.querySelectorAll(".relayBank canvas")];
    if (
      screens.length !== 25 ||
      !screens[12].parentElement.querySelector("button.relaySelect")
    )
      throw Error("Missing Mellanland control");
    const lake = screens[0].toDataURL();
    const failed = [];
    for (const [i, screen] of screens.entries())
      if (screen.toDataURL() !== lake) failed.push(i + 1);
    // On a phone the desk can scroll vertically. No option should require
    // horizontal scrolling or clip its text.
    const shelf = document.getElementById("shelves");
    if (shelf.scrollWidth > shelf.clientWidth + 1)
      throw Error("Receiver overflows at " + innerWidth);
    for (const button of shelf.querySelectorAll(
      ".relayTuner button, button.relaySelect",
    )) {
      const box = button.getBoundingClientRect();
      if (
        box.left < 0 ||
        box.right > innerWidth ||
        !box.height ||
        button.scrollWidth > button.clientWidth + 1
      )
        throw Error("Clipped control " + button.textContent);
    }
    return failed;
  },
};
