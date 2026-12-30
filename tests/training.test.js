// Keep the exam, its explanations and the separate practice bank in sync.
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");
const site = vm.createContext({ SIE: {} });
site.window = site;
for (const file of ["lessons", "exam-questions", "applications", "exam-guide", "numbers", "learn", "exam",
  "deeper", "examples", "examples-bonds", "examples-investing", "examples-trading",
  "readings", "readings-markets", "readings-products", "readings-trading", "readings-rules"]) {
  vm.runInContext(readFileSync(join(__dirname, "..", file + ".js"), "utf8"), site, { filename: file });
}
const { LEARN, EXAM, EXAM_GUIDE, APPLICATIONS, EXAMPLES, READINGS, DEEPER } = site;
const day = n => new Date(2026, 0, 1 + n, 12).valueOf();
const rnd = () => 0.23;
const pool = EXAM.pool();

test("all full exam answers have specific feedback, visible reading targets and working practice links", () => {
  assert.deepEqual(Object.keys(EXAM_GUIDE).sort(), Array.from(pool, EXAM.key).sort());
  for (const item of pool) {
    const key = EXAM.key(item), q = EXAM.ask(item), id = q.see || item[0], g = EXAM_GUIDE[key];
    assert.equal(q.c, 0, key);
    assert.equal(g.notes.length, q.a.length - 1, key);
    assert.ok(g.notes.every(s => s.trim().length > 0), key);
    assert.ok(READINGS[id], key);
    assert.match(g.read, /^(?:read|[sd]\d+)$/, key);
    if (g.read.startsWith("s")) assert.ok(READINGS[id].sections[g.read.slice(1)], key);
    if (g.read.startsWith("d")) {
      const point = DEEPER[id].points[g.read.slice(1)];
      assert.ok(point, key);
      assert.notEqual(point[0], EXAMPLES[id]?.point, key + " would open inside a collapsed activity");
    }
    if (g.activity) assert.ok(EXAMPLES[id], key);
    for (const suffix of g.later ? [g.practice, g.later] : [g.practice]) {
      assert.match(suffix, /^[pntf]?\d+$/, key);
      const other = LEARN.question(id + ":" + suffix, rnd);
      assert.ok(other && other.why && other.a[other.c], key);
      assert.notEqual(other.q, q.q, key);
      assert.equal(other.lesson, id, key);
    }
  }
});

test("applications are distinct and usable both as shuffled review questions and mini exam items", () => {
  const stems = new Set(Array.from(pool, it => EXAM.ask(it).q.toLowerCase().trim()));
  assert.deepEqual(Object.keys(APPLICATIONS).sort(), Object.keys(site.EXAM_ONLY).sort());
  assert.equal(Object.values(APPLICATIONS).flat().length, 245);
  for (const [id, bank] of Object.entries(APPLICATIONS)) {
    for (const [i, q] of bank.entries()) {
      const item = [id, "p" + i], key = EXAM.key(item);
      assert.equal(EXAM.ask(item), q, key);
      assert.equal(q.a.length, 4, key);
      assert.equal(new Set(q.a.map(s => s.trim().toLowerCase())).size, 4, key);
      assert.ok(q.q && q.why && q.a[q.c], key);
      const stem = q.q.toLowerCase().trim();
      assert.ok(!stems.has(stem), key);
      stems.add(stem);
      const shuffled = LEARN.question(key, rnd);
      assert.equal(shuffled.a[shuffled.c], q.a[q.c], key);
    }
  }
});

test("mini exams cover all sections, keep time and grade in their own pool", () => {
  for (const [size, minutes, sections] of [[10, 14, [2, 4, 3, 1]], [20, 28, [3, 9, 6, 2]]]) {
    const x = EXAM.start({}, rnd, day(0), size);
    assert.equal(x.items.length, size);
    assert.equal(x.mini, true);
    assert.equal(x.left, minutes * 60000);
    assert.ok(x.items.every(it => it[1].startsWith("p")));
    assert.equal(new Set(x.items.map(EXAM.key)).size, size);
    x.picks = x.items.map(it => EXAM.ask(it).c);
    const grade = EXAM.grade(x.items, x.picks);
    assert.equal(grade.right, size);
    assert.deepEqual(Array.from(grade.sections, s => s.total), sections);
    const st = LEARN.tidy();
    LEARN.recordAnswers(st, x, day(0));
    assert.equal(st.exam, 0);
    assert.equal(LEARN.tally(st).asked, size);
    assert.ok(EXAM.usable(JSON.parse(JSON.stringify(x))));
  }
});

test("a correct guess earns credit once, waits a day, and needs an unassisted answer for mastery", () => {
  const key = "bond-yields:x0", st = LEARN.tidy();
  const x = { items: [["bond-yields", "x0"]], guesses: [true], picks: [0] };
  const exam = { past: [{ at: day(0) }], last: { exam: x } };
  assert.equal(LEARN.count(st, exam), true);
  assert.equal(LEARN.count(st, exam), false);
  assert.deepEqual({ ...LEARN.tally(st) }, { asked: 1, right: 1 });
  assert.equal(LEARN.know(st, {}, "bond-yields", day(0)).level, "new");
  assert.equal(LEARN.due(st, day(0)).length, 0);
  const follow = "bond-yields:" + EXAM_GUIDE[key].practice;
  assert.ok(LEARN.due(st, day(1)).includes(follow));
  assert.ok(!LEARN.training(st, {}, day(0), rnd).keys.includes(follow));
  for (const [now, next] of [[1, 4], [4, 11], [11, 25]]) {
    assert.ok(LEARN.due(st, day(now)).includes(key));
    LEARN.answer(st, key, true, day(now));
    assert.equal(st.guesses[key], undefined);
    assert.equal(st.a[key][3], LEARN.day(day(next)));
  }
  assert.deepEqual([...st.metrics.first], [1, 1]);
  assert.deepEqual([...st.metrics.week], [1, 1]);
  assert.equal(LEARN.know(st, {}, "bond-yields", day(11)).of, 1);
});

test("misses are due now, immediate corrections and self-ratings cannot inflate recall", () => {
  const key = "bond-yields:x0", st = LEARN.tidy();
  LEARN.answer(st, key, false, day(0), false, true);
  assert.equal(st.guesses[key], undefined);
  assert.ok(LEARN.due(st, day(0)).includes(key));
  LEARN.answer(st, key, true, day(0));
  assert.equal(st.a[key][3], LEARN.day(day(1)));
  LEARN.answer(st, key, true, day(7), false, true);
  LEARN.answer(st, "regulators:t0", true, day(0), true);
  LEARN.answer(st, "regulators:t0", true, day(7), true);
  assert.deepEqual([...st.metrics.first], [0, 1]);
  assert.deepEqual([...st.metrics.week], [0, 0]);
  LEARN.answer(st, key, false, day(14));
  assert.deepEqual([...st.metrics.week], [0, 1]);
});

test("flipping a card before or after an exam cannot delay or duplicate its follow-up question", () => {
  const key = "regulators:t3";
  for (const when of ["before", "after"]) {
    const st = LEARN.tidy();
    if (when === "before") LEARN.answer(st, key, true, day(0), true);
    LEARN.recordAnswers(st, { items: [["regulators", "x5"]], picks: [1] }, day(0));
    if (when === "after") LEARN.answer(st, key, true, day(0), true);
    for (const n of [1, 7]) assert.equal(LEARN.due(st, day(n)).filter(k => k === key).length, 1);
    LEARN.answer(st, key, true, day(1));
    assert.equal(st.follow[key], undefined);
    assert.deepEqual([...st.metrics.first], [1, 2]);
  }
});

test("daily training reserves four misses, three guesses, three recalls and two new questions", () => {
  const st = LEARN.tidy();
  for (const [i, it] of pool.slice(0, 13).entries()) {
    LEARN.answer(st, EXAM.key(it), i >= 5, day(0), false, i >= 5 && i < 9);
  }
  const plan = LEARN.training(st, {}, day(7), rnd);
  assert.deepEqual({ ...plan.totals }, { missed: 4, guesses: 3, recall: 3, apply: 2 });
  assert.equal(new Set(plan.keys).size, 12);
  assert.ok(plan.keys.every(k => !k.includes(":x") || st.a[k]));
  assert.equal(LEARN.training(LEARN.tidy(), {}, day(0), rnd).keys.length, 0);
});

test("backups retain mini exam, active timer, guesses, follow-ups and stats alongside legacy scores", () => {
  const st = LEARN.tidy({ a: { "regulators:0": ["1", 100, 1, 101] } });
  assert.deepEqual([...st.metrics.first], [0, 0]);
  const x = EXAM.start({}, rnd, day(0), 10);
  x.picks[0] = EXAM.ask(x.items[0]).c;
  x.guesses[0] = true;
  LEARN.recordAnswers(st, x, day(0));
  st.follow["bond-yields:p0"] = LEARN.day(day(1));
  const old = { right: 60, percent: 80, at: 1234, minutes: 80 };
  const exam = { now: x, past: [old], lastMini: { exam: x }, seen: { "regulators:x0": 1 } };
  const saved = LEARN.unpack(LEARN.pack({ exam, learn: st, progress: { regulators: 4 } }, day(0) + 1000));
  assert.equal(saved.exam.now.left, x.left - 1000);
  assert.equal(saved.exam.now.end, null);
  assert.equal(saved.exam.now.guesses[0], true);
  assert.equal(saved.exam.lastMini.exam.items.length, 10);
  assert.deepEqual({ ...saved.exam.past[0] }, old);
  assert.equal(saved.exam.seen["regulators:x0"], 1);
  assert.equal(saved.progress.regulators, 4);
  assert.deepEqual(structuredClone(saved.learn), structuredClone(st));
});
