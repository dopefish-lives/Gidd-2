// Test response only. Observe the normal animation loop without setting its
// clock. Record the opening frame of a reloaded shift before it advances.
function signal119State() {
  const { faultTicks, exposure, collapse } = k.scenery;
  const { kind, reduced } = signalFrame(k);
  return {
    clock: k.clock,
    faultTicks,
    exposure,
    collapse,
    kind,
    reduced,
    x: k.x / Y,
    depth: k.y / Y - t,
    paused: zA,
    panel: EA.open ? EA.dataset.screen : null,
    muted: hA.muted,
  };
}

window.signal119 = {
  loaded: signal119State(),
  state: signal119State,
  // Registered after the R-menu button's own click handler. Capture the
  // actual selected shift before the first tick, even on a busy test host.
  capture() {
    signal119.start = signal119State();
    if (k.clock === 2997) {
      signal119.save = k.serialize();
      const restored = NA.restore(signal119.save);
      if (
        restored.clock !== 2997 ||
        restored.scenery.faultTicks !== 59 * 120 ||
        restored.scenery.collapse !== 0 ||
        restored.y !== t * Y ||
        restored.ladderBelow(restored.y) < 0
      )
        throw Error(
          "The signal crash save must start above the ladder at 49:57",
        );
      return;
    }
    // Keep the first fault available to Playwright even after the brief
    // effect has finished and the lake looks normal again.
    requestAnimationFrame(function watch() {
      const state = signal119State();
      if (state.kind === "fault") signal119.firstFault = state;
      else if (state.clock < 1802) requestAnimationFrame(watch);
    });
  },
  async frames() {
    for (let n = 0; n < 4; n++)
      await new Promise((resolve) => requestAnimationFrame(resolve));
  },
};
