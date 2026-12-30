// Exercise the same question bank and scoring code used by the timed exam.
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const load = file => readFileSync(join(__dirname, "..", file), "utf8");
const site = vm.createContext({});
site.window = site;
for (const [, file] of load("exam.html").matchAll(/src="((?:lessons|exam-questions|exam)\.js)\?/g)) {
  vm.runInContext(load(file), site, { filename: file });
}
const { EXAM, SECTIONS, EXAM_ONLY, LESSONS } = site;
const counts = [12, 33, 23, 7];
const exams = EXAM.pool();
const quizzes = Object.entries(LESSONS).flatMap(([id, lesson]) => lesson.quiz.map((q, i) => [id, i]));

// Reproduce a failing draw without changing the site's random number generator.
function random(seed) {
  return () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2 ** 32);
}

test("all 773 existing and 225 added exam items are reachable, distinct and linked to a lesson", () => {
  const ids = SECTIONS.flatMap(s => s.lessons);
  assert.deepEqual([...ids].sort(), Object.keys(LESSONS).sort());
  assert.deepEqual(Object.keys(EXAM_ONLY).sort(), [...ids].filter(id => id !== "exam-day").sort());
  assert.equal(exams.length, 773 + 225);
  assert.equal(new Set(exams.map(EXAM.key)).size, exams.length);
  const prompts = new Set(quizzes.map(it => EXAM.ask(it).q.trim().toLowerCase()));
  for (const [id, bank] of Object.entries(EXAM_ONLY)) {
    for (const [i, q] of bank.entries()) {
      const key = id + ":x" + i;
      assert.equal(EXAM.ask([id, "x" + i]), q, key);
      assert.ok(q.q.trim() && q.why.trim(), key);
      const prompt = q.q.trim().toLowerCase();
      assert.ok(!prompts.has(prompt), key + " duplicates " + prompt);
      prompts.add(prompt);
      assert.equal(q.a.length, 4, key);
      assert.equal(new Set(q.a.map(a => a.trim().toLowerCase())).size, 4, key);
      assert.ok(q.a.every(a => a.trim()), key);
      assert.equal(q.c, 0, key); // Exam-only data puts the correct choice first before shuffling.
      if (q.see) assert.ok(LESSONS[q.see], key);
    }
  }
});

test("13 exams exhaust 975 unique questions before repeats, with the SIE section mix every time", () => {
  const seen = {}, rnd = random(812);
  assert.deepEqual(Array.from(SECTIONS, s => s.count), counts);
  const positions = new Set();
  for (let n = 1; n <= 14; n++) {
    const x = EXAM.start(seen, rnd, 0);
    assert.equal(x.items.length, 75);
    assert.equal(new Set(x.items.map(EXAM.key)).size, 75);
    for (const it of x.items) {
      assert.match(it[1], /^x\d+$/);
      assert.deepEqual([...it[2]].sort(), [0, 1, 2, 3]);
      positions.add(it[2].indexOf(EXAM.ask(it).c));
    }
    x.picks = x.items.map(it => EXAM.ask(it).c);
    const record = EXAM.record(x, seen, 100, 90);
    assert.deepEqual(Array.from(record.parts, part => [...part]), counts.map(c => [c, c]));
    assert.equal(record.old, n <= 13 ? 0 : 75 - (exams.length - 975));
    assert.equal(record.freshRight, 75 - record.old);
    for (const key of x.items.map(EXAM.key)) seen[key] = (seen[key] || 0) + 1;
  }
  assert.equal(positions.size, 4);
  assert.equal(Object.keys(seen).length, exams.length);
});

function permutations(values) {
  if (!values.length) return [[]];
  return values.flatMap(i => permutations(values.filter(k => k !== i)).map(rest => [i, ...rest]));
}

test("all answer positions score by stored choice index in exam and older quiz records", () => {
  const orders = permutations([0, 1, 2, 3]);
  for (const [id, index] of [...exams, ...quizzes]) {
    const q = typeof index === "number" ? LESSONS[id].quiz[index] : EXAM_ONLY[id][index.slice(1)];
    assert.equal(EXAM.ask([id, index]), q);
    assert.ok(Number.isInteger(q.c) && q.c >= 0 && q.c < q.a.length);
    const section = SECTIONS.findIndex(s => s.lessons.includes(id));
    for (const order of orders) {
      const item = [id, index, order];
      for (const pick of order) {
        const g = EXAM.grade([item], [pick]);
        const correct = pick === q.c;
        assert.equal(g.right, Number(correct));
        assert.equal(g.sections[section].right, g.right);
        assert.equal(g.sections[section].total, 1);
        assert.equal(g.missed.length, correct ? 0 : 1);
        if (!correct) assert.equal(g.missed[0].id, q.see || id);
      }
    }
  }
});

test("guesses count toward the score, blank guesses do not count, and repeats are tracked independently", () => {
  const x = EXAM.start({}, random(1), 0);
  assert.equal(x.guesses.length, 75);
  assert.ok(x.guesses.every(flag => flag === false));
  const seen = { [EXAM.key(x.items[1])]: 3, [EXAM.key(x.items[52])]: 1 };
  x.picks = x.items.map((it, i) => i < 52 ? EXAM.ask(it).c : null);
  x.picks[52] = 1;
  for (const i of [0, 1, 52, 53]) x.guesses[i] = true;
  assert.equal(EXAM.guessed(x, 53), false);
  assert.equal(EXAM.grade(x.items, x.picks).passed, false);
  const r = EXAM.record(x, seen, 123, 45);
  assert.equal(r.at, 123);
  assert.equal(r.minutes, 45);
  assert.equal(r.guesses, 3);
  assert.equal(r.freshGuesses, 1);
  assert.equal(r.guessedRight, 2);
  assert.equal(r.old, 2);
  assert.equal(r.freshRight, 51);
  assert.equal(r.right, 52);
  assert.equal(r.percent, 69);
  x.picks[52] = EXAM.ask(x.items[52]).c;
  assert.equal(EXAM.grade(x.items, x.picks).passed, true);
  assert.equal(EXAM.record(x, seen, 123, 45).freshRight, 51);
});

test("saving and resuming preserves shuffled questions, flags, answers and time for modern and legacy exams", () => {
  for (const legacy of [false, true]) {
    const x = EXAM.start({}, random(7), 1000);
    assert.equal(EXAM.left(x, 1000), 105 * 60000);
    if (legacy) {
      delete x.guesses;
      x.items[0] = ["regulators", 1, [2, 0, 3, 1]];
      x.items[1] = ["bond-yields", "x0", [3, 1, 2, 0]];
    } else {
      x.guesses[0] = true;
    }
    x.at = 4;
    x.marks[3] = true;
    x.picks[0] = EXAM.ask(x.items[0]).c;
    x.picks[1] = EXAM.ask(x.items[1]).c;
    const original = JSON.parse(JSON.stringify(x));
    EXAM.pause(x, 61000);
    const saved = JSON.parse(JSON.stringify(x));
    assert.ok(EXAM.usable(saved));
    assert.equal(EXAM.left(saved, 900000), 104 * 60000);
    EXAM.resume(saved, 900000);
    assert.equal(EXAM.left(saved, 901000), 104 * 60000 - 1000);
    assert.deepEqual(saved, { ...original, left: 104 * 60000, end: 900000 + 104 * 60000 });
    const r = EXAM.record(saved, {}, 901000, 2);
    assert.equal(r.right, 2);
    assert.equal(r.guesses, legacy ? 0 : 1);
    assert.equal(r.guessedRight, legacy ? 0 : 1);
  }
});
