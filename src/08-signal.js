const signalRate = Math.round(1 / YA);
const warningLength = 3 * signalRate;
const collapseLength = 6 * signalRate;

// The landing and its sound already use cE. Read the saved flight clock
// directly so skipping the impact also skips the defect and music dip.
function niaSignal(game) {
  return game.niaFlight <= cE && game.niaFlight > cE - 0.4;
}

function filedSurveys(game) {
  // The connected lift commits even a zero-fee escort to this set.
  if (game.network) return game.network.surveyed.size;
  // In the old separate mines, Glass requires a Rootwild filing. Repeated
  // Rootwild trips earn extra fees, while bringing Finn home earns no fee.
  return Number(game.logs > 0) + Number(game.career.outcome !== "missing");
}

class SurfaceSignal {
  warning = 0;
  collapse = 0;

  tick(game) {
    if (this.collapse === collapseLength || game.inMine || game.y > (t + 1) * Y)
      return;
    // The survey records themselves are the queue, including when a single
    // lift visit files both records or a checkpoint ride takes us away.
    const filed = filedSurveys(game);
    if (filed && this.warning < warningLength) this.warning++;
    else if (filed === 2 || this.inherited) this.collapse++;
  }

  static restore(saved, game) {
    const state = new SurfaceSignal();
    if (saved === undefined) return state;
    if (
      !Number.isSafeInteger(saved?.collapse) ||
      saved.collapse < 0 ||
      saved.collapse > collapseLength
    )
      throw Error("Invalid surface signal");

    if (Object.hasOwn(saved, "faultTicks")) {
      validatePrototype(saved, game.clock);
      if (saved.collapse) {
        state.inherited = true;
        state.warning = warningLength;
        state.collapse = saved.collapse;
      }
      return state;
    }

    const filed = filedSurveys(game);
    if (
      !Number.isSafeInteger(saved.warning) ||
      saved.warning < 0 ||
      saved.warning > warningLength ||
      (saved.inherited !== undefined &&
        (saved.inherited !== true || !saved.collapse)) ||
      (saved.collapse && saved.warning !== warningLength) ||
      (!saved.inherited &&
        ((saved.warning && !filed) || (saved.collapse && filed !== 2)))
    )
      throw Error("Invalid surface signal");
    state.warning = saved.warning;
    state.collapse = saved.collapse;
    if (saved.inherited) state.inherited = true;
    return state;
  }
}

// Import only. Discard the .119 clock, but do not undo a failure the player
// already saw or manufacture survey credit for a time-triggered failure.
function validatePrototype(saved, clock) {
  const firstFaultAt = 30 * 60 * signalRate;
  const failureAt = 50 * 60 * signalRate;
  const elapsed = Math.round(clock * signalRate);
  if (
    saved.warning !== undefined ||
    saved.inherited !== undefined ||
    !Number.isSafeInteger(saved.faultTicks) ||
    saved.faultTicks < 0 ||
    saved.faultTicks > failureAt - firstFaultAt + Number(saved.collapse > 0) ||
    saved.faultTicks > Math.max(0, elapsed - firstFaultAt + 1) ||
    (saved.collapse > 0 &&
      (saved.faultTicks < 60 * signalRate ||
        elapsed < failureAt + saved.collapse - 1))
  )
    throw Error("Invalid surface signal");
}
