// Test response only. Observe the normal animation loop and the opening
// frame of a reloaded shift before the first tick.
function signal120State() {
  const { warning, collapse } = k.scenery;
  const { kind, reduced } = signalFrame(k);
  return {
    clock: k.clock,
    warning,
    collapse,
    kind,
    reduced,
    x: k.x / Y,
    depth: k.y / Y - t,
    ladder: k.ladderBelow(k.y) >= 0,
    lift: k.atLift,
    carried: [...k.network.carried].sort(),
    filed: [...k.network.surveyed].sort(),
    logs: k.logs,
    pending: k.pending,
    credits: k.credits,
    escort: k.escort,
    finn: k.career.outcome,
    paused: zA,
    panel: EA.open ? EA.dataset.screen : null,
    muted: hA.muted,
  };
}

window.signal120 = {
  loaded: signal120State(),
  state: signal120State,
  // Run after the R-menu button's own click handler to capture the real
  // practice shift before Bosse moves or any surface time elapses.
  capture() {
    signal120.start = signal120State();
    if (k.logs !== 1) return;
    signal120.save = k.serialize();
    const restored = NA.restore(signal120.save);
    if (
      !restored.network.surveyed.has("ridge") ||
      !restored.network.carried.has("glass") ||
      !restored.escort ||
      restored.scenery.warning !== 360 ||
      restored.scenery.collapse !== 0 ||
      restored.atLift ||
      restored.tile(Math.floor((restored.x - 15) / Y), t - 1) ||
      !restored.tile(Math.floor((restored.x - 15) / Y), t) ||
      restored.ladderBelow(restored.y) < 0
    )
      throw Error(
        "The signal fault save must start with Finn west of the lift",
      );
  },
  async frames() {
    for (let n = 0; n < 4; n++)
      await new Promise((resolve) => requestAnimationFrame(resolve));
  },
};
