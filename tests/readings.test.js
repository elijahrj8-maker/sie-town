// Run with node --test. Follow the script order used by the actual lesson page.
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const load = file => readFileSync(join(__dirname, "..", file), "utf8");
const site = vm.createContext({ SIE: {} });
site.window = site;
for (const [, file] of load("lesson.html").matchAll(/src="((?:lessons|deeper|readings[\w-]*|examples[\w-]*)\.js)\?/g)) {
  vm.runInContext(load(file), site, { filename: file });
}

test("all lesson readings have a distinct opening and recall question", () => {
  const ids = Object.keys(site.LESSONS).sort();
  assert.equal(ids.length, 92);
  assert.deepEqual(Object.keys(site.READINGS).sort(), ids);
  for (const field of ["title", "prompt"]) {
    assert.equal(new Set(ids.map(id => site.READINGS[id][field])).size, ids.length);
  }
});

function copy(s) {
  assert.equal(typeof s, "string");
  assert.ok(s.trim());
  assert.equal(s.split("**").length % 2, 1, "Unpaired emphasis in " + s);
}

for (const [id, r] of Object.entries(site.READINGS)) {
  test(id + " has a complete reading and a place for every original paragraph", () => {
    [r.title, r.lead, r.prompt, r.answer].forEach(copy);
    if (r.insight) copy(r.insight);
    assert.ok(r.title.endsWith("?") && r.prompt.includes("?"));
    assert.ok([2, 3].includes(r.columns.length));
    assert.ok(r.rows.length >= 2);
    r.columns.forEach(copy);
    for (const row of r.rows) {
      assert.equal(row.length, r.columns.length);
      row.forEach(copy);
    }
    const accounted = [...r.covered];
    for (const [heading, ...paragraphs] of r.sections) {
      copy(heading);
      assert.ok(heading.endsWith("?") && paragraphs.length);
      for (const part of paragraphs) {
        if (typeof part === "number") accounted.push(part);
        else if (typeof part === "string") copy(part);
        else assert.equal(part.visual, "premium");
      }
    }
    assert.deepEqual(accounted.sort((a, b) => a - b), Object.keys(site.LESSONS[id].summary).map(Number));
    if (r.beforePractice != null) {
      assert.ok(site.EXAMPLES[id]);
      assert.ok(Number.isInteger(r.beforePractice) && r.beforePractice >= 0 && r.beforePractice <= r.sections.length);
    }
  });
}
