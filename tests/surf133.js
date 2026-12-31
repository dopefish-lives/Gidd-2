// Test response only. Exercise the receiver with normal browser input.
window.surf133 = {
  previous() {
    const game = airTrialStart();
    // .132 distinguished an explicit cut from the original failure.
    if (!tuneReceiver(game, 13) || !tuneReceiver(game, 0))
      throw Error("Could not save an explicit cut");
    return game.serialize();
  },
  capture() {
    surf133.save = k.serialize();
  },
  state() {
    return {
      channel: k.broadcast.channel,
      lift: k.site === "lift",
      kind: signalFrame(k).kind,
      onAir: sceneryOnAir(k),
      lake: lakeOnAir(k),
      revealed: worksiteRevealed(k),
      visible: worksiteVisible(k),
      reduced: signalMotion.matches,
      story: [k.logs, k.credits, k.career.outcome, k.scenery.collapse],
      replay: !!(k.scene || systemSound.voice || birdRepeat.voice),
      unread: boatIds.filter((id) => boatPending(k, id)),
      score: score.active?.source.buffer ? score.region : null,
      birds: !!meadowBirds.voice,
      mill: millSound.sources.length,
      level: millSound.level,
    };
  },
  panel() {
    const panel = document.querySelector(
      '#counter[open][data-screen="receiver"]',
    );
    const shelf = panel.querySelector("#shelves");
    const buttons = [
      ...panel.querySelectorAll(".relayBank button[data-channel]"),
    ];
    const screens = panel.querySelectorAll(".relayBank canvas");
    if (screens.length !== 25 || buttons.length !== 25)
      throw Error("Missing monitor or control");
    if (shelf.scrollWidth > shelf.clientWidth + 1)
      throw Error("Horizontal scroll at " + innerWidth);
    const preview = panel.querySelector("canvas.relayPreview");
    const image = preview
      .getContext("2d")
      .getImageData(0, 0, preview.width, preview.height);
    if (
      !preview.clientWidth ||
      new Set(new Uint32Array(image.data.buffer)).size < 3
    )
      throw Error("Blank preview");
    const first = screens[0].toDataURL();
    const failed = [];
    for (const [i, button] of buttons.entries()) {
      const box = button.getBoundingClientRect();
      if (!box.height || !box.width || box.left < 0 || box.right > innerWidth)
        throw Error("Unreachable monitor " + (i + 1));
      if (screens[i].toDataURL() !== first) failed.push(i + 1);
    }
    return {
      ...surf133.state(),
      saved: JSON.parse(localStorage.getItem(Ei)).broadcast.channel,
      buttons: buttons.map((button) => [
        Number(button.dataset.channel),
        button.getAttribute("aria-label"),
        button.getAttribute("aria-pressed"),
      ]),
      focused: buttons.indexOf(document.activeElement) + 1,
      line: panel.querySelector(".relayDocket h3").textContent,
      destination: panel.querySelector(".relayDocket strong").textContent,
      status: panel.querySelector(".relayFault").textContent,
      failed,
    };
  },
};
