// Motor and harness blueprints can show two tiers in the same pattern book.
// Save the tier with the key so installing one never moves its pin to the next.
function patternId(recipe) {
  return recipe.rig ? recipe.key + "-" + (recipe.wreck ? 2 : 1) : recipe.key;
}

function restorePatternPins(pins) {
  if (pins === undefined) return;
  const known = new Set([
    ...Object.keys(Pq), ...gC, ...wo,
    ...og.flatMap(key => nV[key].map((_, tier) => key + "-" + (tier + 1))),
  ]);
  if (!Array.isArray(pins) || pins.length > known.size ||
      pins.some(id => !known.delete(id)))
    throw Error("Invalid pinned patterns");
  return pins;
}

function pinPattern(game, recipe, pinned) {
  const id = patternId(recipe);
  const pins = game.pinnedPatterns ?? [];
  if (pinned && !pins.includes(id)) game.pinnedPatterns = [...pins, id];
  if (!pinned) game.pinnedPatterns = pins.filter(pin => pin !== id);
}
