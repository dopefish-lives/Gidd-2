// The .129 and .130 records preserve subjects, but no takes or transcript. These
// scenes use the existing story cursor as a line number and wait for E.
function boatStory(speaker, ...parts) {
  return {
    speaker,
    manual: true,
    sounds: [],
    end: parts.length,
    lines: parts.map((part, start) => ({
      start,
      speaker: typeof part === "string" ? speaker : "Bosse",
      line: typeof part === "string" ? part : part.bosse,
    })),
  };
}

const boatStories = {
  boatBea: boatStory(
    "Bea",
    "Did you ever wave back at the man in the little boat?",
    { bosse: "Every morning." },
    "Always the same arm. And exactly the same pause before he waved.",
    "I thought he was making sure it was me.",
  ),
  boatNia: boatStory(
    "Nia",
    "Three times I’ve had the gearbox out of that truck.",
    { bosse: "Still got that rattle?" },
    "It’s the mill, Bosse.",
    "I’ve been trying to fix the horizon.",
  ),
  boatMos: boatStory(
    "Mos",
    "You can stop waving now. I’ve seen you.",
    { bosse: "Mos, can you see the mill?" },
    "What mill? I’ve got the lake on camera. You’re standing there waving at me.",
    { bosse: "I haven’t moved." },
    "Well, one of you has.",
  ),
  boatFinn: boatStory(
    "Finn",
    "That pounding. I could hear it all the way down in Glass Hollow.",
    { bosse: "It’s the mill." },
    "I know that now. I used to knock back. I thought they’d come to get me.",
  ),
};
const boatIds = Object.keys(boatStories);

// Use the world locations of the sprites. The service areas overlap them,
// so E must remain available for the usual trade or visit.
function boatLocation(game, id) {
  switch (id) {
    case "boatBea":
      return { x: game.beaX, y: t * Y, height: 47 };
    case "boatFinn":
      return { x: (iA + 60.3) * Y, y: t * Y, height: 49 };
    case "boatNia":
      return { x: AA.shop.x - 16, y: rA(Math.floor(AA.shop.x / Y)) * Y, height: 62 };
    case "boatMos":
      return { x: AA.buyer.x - 21, y: rA(Math.floor(AA.buyer.x / Y)) * Y, height: 53 };
  }
}

function boatAvailable(game, id) {
  if (game.scenery.collapse !== collapseLength || game.stage !== "done" || game.solo)
    return false;
  if (id === "boatFinn") return game.career.outcome === "home";
  if (id === "boatNia") return game.niaPresent && !game.niaFlight;
  return id === "boatMos" || id === "boatBea";
}

function boatPending(game, id) {
  return boatAvailable(game, id) && !game.heard.has(id);
}

function boatInReach(game, id) {
  const { x, y } = boatLocation(game, id);
  return !game.inMine && game.y === y && Math.abs(game.x - x) <= 2.5 * Y;
}

function boatNearby(game) {
  if (game.scenery.collapse !== collapseLength || game.scene || !game.grounded || game.chopping)
    return;
  return boatIds.find((id) => boatPending(game, id) && boatInReach(game, id));
}
