"""Check the retrospective's layout and freight tables against the standalone game."""
import argparse
from pathlib import Path
import shutil

from playwright.sync_api import sync_playwright
from local_build import serve_game

# Reuse the release's practice setup and shape checks. Expose both earned
# drawings only in this offline test session, so both late fittings appear.
probe = """
window.readReviewTables = () => {
  const count = shape100.catalog();
  k.network.frost.array = k.network.frost.collar = true;
  const total = shape100.catalog();
  const {basics, kits, extras} = Ja(k);
  const plans = og.flatMap(key => nV[key].map(plan => ({...plan, key})));
  const recipes = [...basics, ...kits, ...extras, ...plans];
  const layouts = recipes.map(recipe => {
    const slots = Ra(recipe, 1).map(part => {
      const {w, h} = hV(part);
      const cell = "ABCD"[part.x] + (part.y + 1);
      const end = "ABCD"[part.x + w - 1] + (part.y + h);
      return cell + (cell === end ? "" : "–" + end) + " " +
        $(part.id).name + (part.need > 1 ? " × " + part.need : "");
    });
    return [recipe.name, recipe.output ?? 1, slots.join(" · ")];
  });
  const prices = xq.map(item => {
    const lot = item.lot ?? 1;
    return [item.name, lot, freightValue(item, lot), item.stack, item.w + " × " + item.h];
  });
  return {count, total, layouts, prices, drinkHP,
          times: [0, 9, 90].map(n => Qg({path: Array(n+1)}))};
};
"""


def extract():
    html = Path("dist/Gidd-2-0.0.140.html").read_text()
    hooks = Path("tests/shape100.js").read_text() + "\n" + probe
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
        page = browser.new_page(offline=True)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        serve_game(page, html.replace("</script>", hooks + "</script>", 1), errors)
        page.goto("http://localhost/", timeout=90000)
        page.keyboard.press("e")
        page.locator("#skip").click()
        page.locator("#hotbar").wait_for()
        save = page.evaluate("shape100.practice()")
        page.keyboard.press("i")
        with page.expect_file_chooser() as picker:
            page.get_by_role("button", name="Import save", exact=True).click()
        picker.value.set_files({"name": "review.json", "mimeType": "application/json",
                                "buffer": save.encode()})
        page.get_by_role("button", name="Load this shift", exact=True).click()
        page.locator("#counter").wait_for(state="hidden")
        data = page.evaluate("readReviewTables()")
        browser.close()
        assert not errors, errors
    assert (data["count"], data["total"], len(data["layouts"])) == (39, 41, 41)
    assert len(data["prices"]) == 28 and data["drinkHP"] == 5
    assert data["times"] == [0.45, 1.45, 10.45]
    return data


def table(rows):
    return "".join("| " + " | ".join(map(str, row)) + " |\n" for row in rows)


def render(data):
    return """# Restored .140 · Crafting and freight reference

These values come from the restored standalone game. The original .140 executable is missing. Run `python3 tests/catalog140.py` to compare this page with the game. Use `--write` to regenerate the page on the review branch.

## Crafting layouts

The connected practice shift exposes 39 layouts with the starter line installed and all plan tiers included in the test. Enabling the two refrigeration drawings adds the Impact collar and Ladder array. The checker verifies costs, footprints, and unambiguous matches across all 41 layouts. Availability still depends on the lesson, plans, equipment, and location.

Columns run A–D from left to right. Rows run 1–3 from the top. A range is a single piece spanning several cells. A multiplier is the count in one slot. The output column counts items or installations per set. Bea’s lesson uses four Wood for twelve Planks in the ordinary Planks pattern. A drink heals up to 5 HP in this reconstruction.

| Pattern | Output | Occupied cells and ingredients |
|---|---|---|
""" + table(data["layouts"]) + """
## Freight rates

The 28 base rates exclude delivery bonuses. Sell complete lots only. Raw Sand, Clay, and Gravel are absent from this sale list. Glass, Brick, and Paver have their own prices.

| Item | Units per lot | ¤ per lot | Stack limit | Width × height |
|---|---|---|---|---|
""" + table(sorted(data["prices"])) + """
## Tube timing

A capsule takes `0.45 + edges / 9` seconds before tick rounding. Nine edges take 1.45 seconds, and 90 take 10.45 seconds. The warehouse sets a 0.25 s retry timer for linked automatic transfers. Actual throughput also depends on stack size, reservations, route length, and the receiving inventory. See [the warehouse code](../../src/05-construction-warehouse.js) and [the route tests](../../tests/routes116.js).
"""


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="Regenerate the Markdown reference")
    args = parser.parse_args()
    output = Path("docs/GameDesign/CATALOG_140.md")
    reference = render(extract())
    if args.write:
        output.write_text(reference)
    assert output.read_text() == reference, "Compare the catalogue with the .140 review checkout"
    print("Verified 41 layouts, 28 freight rates, capsule timing, and drink healing.")
