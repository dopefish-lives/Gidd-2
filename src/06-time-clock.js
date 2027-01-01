// Fixed 120 Hz shift ticks. The middle knock at 1.24 s is nearest tick 149.
const pressAnswers = [216, 324, 432, 540];
const pipeAnswers = [96, 149, 300];

function clockPosition(game) {
  const p = game.network?.plants?.[2];
  if (p) return { x: p.x + 24 * p.dir, y: p.y - 2 };
}

function platePosition(game) {
  const p = game.network?.plants?.[2];
  if (p) return { x: p.hatch + 4, y: p.end - 2 };
}

function startPunch(game) {
  const frost = game.network?.frost;
  if (!frost || game.inMine || frost.punch !== -1) return false;
  frost.punch = 0;
  return true;
}

function startListen(game) {
  const frost = game.network?.frost;
  if (!frost || game.inMine || frost.listen !== -1) return false;
  frost.listen = 0;
  return true;
}

function clockTick(game) {
  const net = game.network, frost = net?.frost;
  if (!frost || game.inMine || game.stage !== "done") return;
  if (frost.punched && !frost.returned && game.site === "lift") {
    frost.returned = true;
    game.events.push({ type: "lineSound", kind: "return", x: AA.lift.x + 22, y: t * Y - 32 });
    game.events.push({ type: "lineDone", kind: "return" });
  }
  if (frost.punch >= 0) {
    // Defer Bosse's stamp until movement has cleared the previous events.
    const p = net.plants[2], first = frost.punch === 0;
    const worker = pressAnswers.indexOf(++frost.punch);
    if (first || worker >= 0) {
      const offset = first ? 388 : 359 - worker * 27;
      game.events.push({
        type: "lineSound", kind: "punch", worker,
        x: (p.x + 0.5) * Y + offset * p.dir, y: p.y * Y - 58,
      });
    }
    if (frost.punch === 840) {
      frost.punch = -1;
      frost.punched = true;
      game.events.push({ type: "lineDone", kind: "punch" });
    }
  }
  if (frost.listen >= 0) {
    const knock = pipeAnswers.indexOf(++frost.listen);
    if (knock >= 0) {
      const { x, y } = platePosition(game);
      game.events.push({
        type: "lineSound", kind: "listen", knock,
        x: (x + 0.5) * Y, y: (y + 0.5) * Y,
      });
    }
    if (frost.listen === 384) {
      frost.listen = -1;
      frost.listened = true;
      game.events.push({ type: "lineDone", kind: "listen" });
    }
  }
}
