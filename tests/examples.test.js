// Run with node --test tests/examples.test.js. No browser or dependencies needed.
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const site = vm.createContext({ SIE: {} });
site.window = site;
for (const file of ["lessons.js", "deeper.js", "examples.js", "examples-bonds.js", "examples-investing.js", "examples-trading.js", "scenes-studio.js", "scenes-market.js"]) {
  vm.runInContext(readFileSync(join(__dirname, "..", file), "utf8"), site, { filename: file });
}

test("all 92 lessons have readings", () => {
  assert.equal(Object.keys(site.DEEPER).length, 92);
  assert.deepEqual(Object.keys(site.DEEPER).sort(), Object.keys(site.LESSONS).sort());
});

test("each interactive reading has its own activity", () => {
  const activities = Object.values(site.EXAMPLES).map(example => example.sceneView);
  assert.equal(activities.length, 24);
  assert.ok(activities.every(activity => typeof activity === "function"));
  assert.equal(new Set(activities).size, activities.length);
});

function text(value) {
  assert.equal(typeof value, "string");
  assert.ok(value.trim());
  assert.doesNotMatch(value, /NaN|Infinity|undefined/);
}

function prediction({ question, hint, answers, correct, feedback }) {
  text(hint);
  text(question);
  assert.ok(answers.length >= 2 && answers.length <= 4);
  assert.equal(new Set(answers).size, answers.length);
  assert.ok(Number.isInteger(correct) && correct >= 0 && correct < answers.length);
  assert.equal(answers.length, feedback.length);
  answers.forEach(text);
  feedback.forEach(text);
}

for (const [id, ex] of Object.entries(site.EXAMPLES)) {
  test(id + " has a matching reading and valid practice states", () => {
    const reading = site.DEEPER[id];
    assert.ok(reading);
    assert.equal(reading.points.filter(([name]) => name === ex.point).length, 1, ex.point);
    text(ex.topic);
    text(ex.bridge);
    assert.ok(ex.review.length > 0);
    assert.equal(new Set(ex.review).size, ex.review.length);
    for (const i of ex.review) assert.ok(Number.isInteger(i) && site.LESSONS[id].quiz[i]);
    text(ex.title);
    text(ex.scene);
    prediction(ex);
    if (ex.follow) { text(ex.follow.label); prediction(ex.follow); }
    if (typeof ex.show !== "function") { assert.equal(typeof ex.build, "function"); return; } // Custom controls require a DOM.

    text(ex.control);
    let inputs;
    if (ex.range) {
      const { min, max, step, format } = ex.range;
      assert.ok([min, max, step].every(Number.isFinite) && min < max && step > 0);
      const steps = (max - min) / step;
      assert.ok(Number.isSafeInteger(steps));
      inputs = Array.from({ length: steps + 1 }, (_, i) => min + i * step);
      for (const n of inputs) text(format(n));
    } else {
      assert.ok(ex.choices.length >= 2);
      ex.choices.forEach(text);
      inputs = [...ex.choices.keys()];
    }
    assert.ok(inputs.includes(ex.start), "initial value must be selectable");
    if (ex.profit) {
      const values = inputs.map(ex.profit);
      assert.ok(values.every(Number.isFinite) && values.includes(0) && new Set(values).size > 1);
    }
    for (const input of inputs) {
      const { rows, note, shares } = ex.show(input);
      text(note);
      assert.ok(rows.length);
      for (const [label, value] of rows) {
        text(label);
        if (typeof value === "number") assert.ok(Number.isFinite(value));
        else text(value);
      }
      if (shares) {
        assert.equal(shares.length, 2);
        assert.ok(shares.every(([, n]) => Number.isFinite(n) && n >= 0));
        assert.ok(shares[0][1] + shares[1][1] > 0);
      }
    }
  });
}

test("Zoe’s YTM distinguishes the shortcut from the payment schedule in the lesson", () => {
  const bond = site.EXAMPLES["bond-yields"];
  const yields = price => Object.fromEntries(bond.show(price).rows);
  assert.equal(yields(900)["YTM shortcut"], "6.3%");
  assert.equal(yields(900)["Calculator YTM"], "6.4%");
  assert.equal(yields(1100)["Calculator YTM"], "3.8%");
  assert.ok(Object.values(yields(1000)).every(value => parseFloat(value) === 5));
  let last = Infinity;
  for (let price = 800; price <= 1200; price += 50) {
    const ytm = parseFloat(yields(price)["Calculator YTM"]);
    assert.ok(ytm < last);
    last = ytm;
  }
});

test("a split preserves Kai's market value and total cost basis", () => {
  const ex = site.EXAMPLES["splits-buybacks"];
  for (const i of ex.choices.keys()) {
    const [shares, price, cost] = ex.show(i).rows.map(([, value]) => Number(value.replace(/[$,]/g, "")));
    assert.equal(shares * price, 12000);
    assert.equal(shares * cost, 9000);
  }
});

test("the long stock margin call is the equity shortfall, floored at zero", () => {
  const ex = site.EXAMPLES.margin;
  for (const [value, cash] of [[10000, "$2,500"], [12000, "$1,000"], [13500, "$0"], [20000, "$0"]]) {
    assert.equal(ex.show(value).rows.at(-1)[1], cash);
  }
});

test("option break-evens, profit caps and seller direction", () => {
  const call = site.EXAMPLES["call-options"].profit;
  const shortPut = site.EXAMPLES["put-options"].profit;
  const covered = site.EXAMPLES["covered-calls-protective-puts"].profit;
  const spread = site.EXAMPLES["straddles-and-spreads"].profit;
  assert.deepEqual([39, 41, 42, 47].map(call), [-2, -1, 0, 5]);
  assert.deepEqual([0, 25, 28, 34].map(shortPut), [-28, -3, 0, 2]);
  assert.deepEqual([29, 35, 50].map(covered), [0, 6, 6]);
  assert.deepEqual([38, 43, 50, 55].map(spread), [-3, 0, 7, 7]);
});
