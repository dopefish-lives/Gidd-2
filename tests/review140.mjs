// Historical observations, separate from the current game's release tests.
// Use a checkout of the retrospective to reproduce the measurements.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";

const src = new URL("../src/", import.meta.url);
const code = readdirSync(src).sort()
  .filter(name => /^0\d-.*\.js$/.test(name) ||
    ["10-destinations.js", "14-quests.js", "17-score.js"].includes(name))
  .map(name => readFileSync(new URL(name, src), "utf8"))
  .join("\n");

function archive(name, digest) {
  const file = new URL("fixtures/" + name + ".json.gz", import.meta.url);
  const bytes = gunzipSync(readFileSync(file));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), digest);
  return bytes.toString("utf8");
}

const fixtures = {
  frost: archive("frost138", "d32183006f1920e4822238cda431ddfe3747862e477b075346eecd729139cb87"),
  shelf: archive("clockin139", "3ef1596ff25ea316d4765eec588bed3df251f3776703809b6c14404d1594116a"),
};
// The original module preload check needs a link. No browser APIs run after it.
const document = { createElement: () => ({ relList: { supports: () => true } }) };
for (const name of ["early", "factory", "pressure", "continuity", "shelf"]) {
  const body = readFileSync(new URL("review140/" + name + ".js", import.meta.url), "utf8");
  const check = new Function("document", "assert", "fixtures", code + "\n{\n" + body + "\n}");
  check(document, assert, fixtures);
}
