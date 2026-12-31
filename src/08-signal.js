// The .119 clock is deliberately isolated from survey filings and Nia.
// These thresholds are in active game time, never wall time or factory time.
const signalRate = Math.round(1 / YA);
const firstFaultAt = 30 * 60 * signalRate;
const failureAt = 50 * 60 * signalRate;
const requiredExposure = 60 * signalRate;
const collapseLength = 6 * signalRate;

class TimedScenery {
  faultTicks = 0;
  collapse = 0;
  get exposure() {
    return Math.min(this.faultTicks, requiredExposure);
  }
  tick(game) {
    if (this.collapse === collapseLength || game.inMine || game.y > (t + 1) * Y)
      return;
    const elapsed = Math.round(game.clock * signalRate);
    if (elapsed < firstFaultAt) return;
    if (!this.collapse) this.faultTicks++;
    if (elapsed >= failureAt && this.exposure === requiredExposure)
      this.collapse++;
  }
  static restore(saved, clock) {
    const state = new TimedScenery();
    // An older shift may already be past 50 minutes. Give the player time
    // to see the warnings instead of inventing prior exposure.
    if (saved === undefined) return state;
    const elapsed = Math.round(clock * signalRate);
    if (
      !Number.isSafeInteger(saved?.faultTicks) ||
      !Number.isSafeInteger(saved.collapse) ||
      saved.faultTicks < 0 ||
      saved.collapse < 0 ||
      saved.collapse > collapseLength ||
      // At most one tick of exposure can coincide with the collapse.
      saved.faultTicks > failureAt - firstFaultAt + Number(saved.collapse > 0) ||
      saved.faultTicks > Math.max(0, elapsed - firstFaultAt + 1) ||
      (saved.collapse > 0 &&
        (saved.faultTicks < requiredExposure ||
          elapsed < failureAt + saved.collapse - 1))
    )
      throw Error("Invalid surface signal");
    state.faultTicks = saved.faultTicks;
    state.collapse = saved.collapse;
    return state;
  }
}
