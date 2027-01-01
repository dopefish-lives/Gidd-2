// Exercise tiered blueprints, older saves, and untrusted imports.
window.testPin137 = function () {
  const game = ladderTrialStart();
  const original = JSON.parse(game.serialize());
  if ("pinnedPatterns" in original) throw Error("Unexpected default pins");
  game.blueprints.add("drill");
  game.recovered.add("glass");
  const motors = Ja(game).gear.filter(r => r.rig === "drill");
  if (motors.length !== 2 || !motors[1].locked) throw Error("Motor tiers");
  for (const recipe of motors) pinPattern(game, recipe, true);
  pinPattern(game, motors[0], true);
  const loaded = NA.restore(game.serialize());
  if (loaded.pinnedPatterns.join() !== "drill-1,drill-2") throw Error("Pin order");
  pinPattern(loaded, motors[0], false);
  if (loaded.pinnedPatterns.join() !== "drill-2") throw Error("Lost locked tier");

  for (const value of ["bench", null, ["unknown"], ["drill-3"], ["shelf", "shelf"]]) {
    original.pinnedPatterns = value;
    try {
      NA.restore(JSON.stringify(original));
      throw Error("Accepted bad pins");
    } catch (error) {
      if (error.message !== "Invalid pinned patterns") throw error;
    }
  }
  return true;
};
window.testPin137.saved = () => {
  const shift = NA.restore(localStorage.getItem(Ei));
  return [shift.pinnedPatterns ?? [], shift.amount(VA), shift.amount(Fq), shift.counterweight];
};
