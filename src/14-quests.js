// Derive the log from the same world state as the HUD. Nothing new to migrate.
function packObjectives(shift) {
  const entries = [];
  function add(title, detail = "", urgent = false) {
    if (title && !entries.some((entry) => entry.title === title))
      entries.push({ title, detail, urgent });
  }
  if (shift.lostPack) add("Recover lost cargo", shift.lostPack, true);
  if (shift.solo || shift.stage !== "done") {
    const task = ua(shift);
    if (task) add(task.title, task.action || task.hint);
    else add("Talk to Bea", "Press E beside Bea.");
  } else {
    const room = shift.network?.gallery;
    const task = {
      hungry: "Hand · Give a tomato to the burrower",
      fed: "Cabin · Build a nest with 2 planks and 2 biomass",
      nest: "Hand · Invite the burrower home",
    }[room?.quest];
    if (task) add("Room for Two · " + (room.y - t) + " m", task);
    if (shift.escort) add("Escort Finn", "Return to the town lift.");
    else if (shift.network?.carried.size || (shift.inMine && shift.logged))
      add("File survey data", "Return to the lift · " + shift.pending + " ¤");
    const goal = shift.nextGoal;
    if (shift.network?.second && !shift.network.lastSurvey)
      add("The refrigeration line", "Follow the coolant pipe to 2,500 m. Run a compressor for 6 seconds to connect its lift.");
    for (const key of ["collar", "array"])
      if (shift.network?.frost?.[key] && !shift.fitted(key))
        add(zg[key].name, "Drawing recovered · Install at a bench.");
    if (returnQuest(shift)) {
      const bearing = shift.network.facilities.rooms
        .filter((r) => r.works)
        .map((r) => shift.network.facilities.docket(shift, r))
        .filter(Boolean).at(-1);
      add("Still on the clock", bearing ||
        "Below 1,300 m, follow violet cables. The vibration sensor picks up hoists.");
    }
    const harvestGoal =
      goal.includes("Tomatoes ready") || goal.includes("Left-click ripe beds");
    if (goal && !(shift.depth >= 1300 && returnQuest(shift)))
      add(
        goal,
        goal.includes("Tomatoes ready") ? "Select Hand and left-click" : "",
      );
    if (
      !shift.niaCalled &&
      shift.bucket !== "none" &&
      !goal.includes("Call Nia")
    )
      add("Call Nia", "Request a mechanic at the freight chute.");
    const ripe =
      shift.tomatoes + shift.growBeds.filter((b) => b.growing === 0).length;
    if (ripe && !harvestGoal)
      add("Harvest tomatoes", ripe + " ready · Select Hand and left-click");
    if (shift.chartAvailable && !shift.escort && !shift.network?.carried.size) {
      const area =
        shift.logged && shift.network
          ? ["ridge", "glass"].find((key) => !shift.hasRecord(key))
          : !shift.logged && shift.zone;
      if (area)
        add(
          "Survey " + bM[area],
          area === shift.zone ? shift.bearing : "G · Survey map",
        );
    }
    if (!entries.length)
      add("Explore Mellanland", shift.chartAvailable ? "G · Survey map" : "");
  }
  return entries.slice(0, 3);
}

function questLog(shift) {
  const log = document.createElement("section");
  log.className = "questLog";
  log.innerHTML = "<h3>Quest Log</h3><ol></ol>";
  for (const { title, detail, urgent } of packObjectives(shift)) {
    const row = document.createElement("li");
    if (urgent) row.className = "urgent";
    const name = document.createElement("strong");
    name.textContent = title;
    row.append(name);
    if (detail) {
      const hint = document.createElement("small");
      hint.textContent = detail;
      row.append(hint);
    }
    log.lastElementChild.append(row);
  }
  return log;
}
