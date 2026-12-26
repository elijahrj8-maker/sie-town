// How the site remembers answers, finds weak spots and plans reviews. Only the rules live here, no page code.
// Tested by studio/test_learn.js. Every question has a key: "lesson:0" quiz, "lesson:x0" exam-only, "lesson:t0" key term, "lesson:f0" trading floor.
window.LEARN = (function () {
  "use strict";
  var KEY = "sie-learn-v1", DAY = 86400000;
  var GAPS = [1, 3, 7, 16, 35, 80];                  // days until a question comes back, longer after each right answer
  var KEEP = 6, REVIEW = 12, LIGHT = 8, PRACTICE = 8, PASS = 4, GOAL = 80;
  var GAMES = ["match", "floor", "lab", "boss"];
  var LAST = /^(both|neither|(all|none) of (these|the above))$/i;

  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function plain(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
  function day(ms) { var d = new Date(ms); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); }
  function order() { return SECTIONS.reduce(function (all, s) { return all.concat(s.lessons); }, []); }
  function shuffle(list, rnd) {
    for (var i = list.length - 1; i > 0; i--) { var k = Math.floor(rnd() * (i + 1)), t = list[i]; list[i] = list[k]; list[k] = t; }
    return list;
  }

  // ---------------------------------------------------------------- finding questions
  function split(key) {
    var m = /^(.+):([xtf]?)(\d+)$/.exec(key);
    return m && has(LESSONS, m[1]) ? { id: m[1], kind: m[2], n: Number(m[3]) } : null;
  }
  function shelf(id, kind) {
    var L = LESSONS[id];
    if (kind === "x") return (window.EXAM_ONLY || {})[id] || [];
    if (kind === "f") return (window.FLOOR || {})[id] || [];
    return kind === "t" ? L.terms : L.quiz;
  }
  function raw(key) { var p = split(key); return p && shelf(p.id, p.kind)[p.n] || null; }
  function teaches(key) {                            // the lesson a question belongs to
    var p = split(key), q = p.kind === "x" && raw(key);
    return q && q.see && has(LESSONS, q.see) ? q.see : p.id;
  }
  function items(id) {                               // everything you can practise in a lesson; new exam questions stay secret
    return ["", "t", "f"].reduce(function (all, kind) { return all.concat(shelf(id, kind).map(function (_, k) { return id + ":" + kind + k; })); }, []);
  }
  function shuffled(q, rnd) {
    var o = shuffle(q.a.map(function (_, i) { return i; }), rnd).sort(function (a, b) { return LAST.test(q.a[a]) - LAST.test(q.a[b]); });
    return Object.assign({}, q, { a: o.map(function (i) { return q.a[i]; }), c: o.indexOf(q.c) });
  }
  function question(key, rnd) {
    var x = raw(key), p = split(key);
    if (!x) return null;
    if (p.kind !== "t") return Object.assign(shuffled(x, rnd), { key: key, lesson: teaches(key) });
    var all = shelf(p.id, "t"), others = shuffle(all.filter(function (t) { return t !== x; }), rnd).slice(0, 3);
    var side = rnd() < .5 && x[1].toLowerCase().indexOf(x[0].toLowerCase()) < 0 ? 0 : 1;      // name the term, or say what it means
    return Object.assign(shuffled({ q: side ? "What does \u201c" + x[0] + "\u201d mean?" : "Which term fits? " + x[1],
      a: [x[side]].concat(others.map(function (t) { return t[side]; })), c: 0, why: x[0] + ": " + x[1] }, rnd), { key: key, lesson: p.id });
  }

  // ---------------------------------------------------------------- saved answers
  // a = { key: [last few answers, day of the last one, step in GAPS, day it is due] }; answers: 1 right, 0 wrong, r right again on the day of a miss
  function tidy(x) {
    var st = { a: {}, days: [], exam: 0, stars: {}, first: {}, did: {}, games: {} };
    if (!plain(x)) return st;
    Object.keys(plain(x.a) ? x.a : {}).forEach(function (k) {
      var r = x.a[k];
      if (Array.isArray(r) && /^[01r]{1,9}$/.test(r[0]) && r.length === 4 && r.slice(1).every(Number.isInteger) && r[2] >= 0 && r[2] < GAPS.length && raw(k)) st.a[k] = r;
    });
    if (Array.isArray(x.days)) st.days = x.days.filter(Number.isInteger);
    if (x.exam > 0) st.exam = x.exam;
    ["stars", "first"].forEach(function (n) { Object.keys(plain(x[n]) ? x[n] : {}).forEach(function (id) { if (has(LESSONS, id) && Number.isInteger(x[n][id])) st[n][id] = x[n][id]; }); });
    if (plain(x.did) && Number.isInteger(x.did.day)) st.did = x.did;
    if (plain(x.games)) st.games = x.games;
    return st;
  }

  function answer(st, key, right, now) {
    if (!split(key)) return;
    var t = day(now), r = st.a[key], id = teaches(key);
    if (!r) st.a[key] = right ? ["1", t, 3, t + GAPS[2]] : ["0", t, 0, t];
    else {
      var missed = r[0].slice(-1) === "0", today = r[1] === t;
      if (today && missed !== right) return;                                              // the same result twice in a day adds nothing
      var hist = (r[0] + (right ? (today ? "r" : "1") : "0")).slice(-KEEP);
      if (!right) st.a[key] = [hist, t, 0, t];
      else if (!missed && t < r[3] && (t - r[1]) * 2 < r[3] - r[1]) st.a[key] = [hist, t, r[2], r[3]];       // too soon to prove anything
      else st.a[key] = [hist, t, Math.min(r[2] + 1, GAPS.length - 1), t + GAPS[r[2]]];
    }
    if (!right) return;
    if (!st.first[id]) st.first[id] = t;
    var gap = t - st.first[id], earned = gap >= 7 ? 3 : gap >= 1 ? 2 : 0;
    if (earned > (st.stars[id] || 0) && know(st, {}, id, now).level === "strong") st.stars[id] = earned;
  }

  // Adds the last finished practice exam, unless it has been counted already.
  function count(st, exam) {
    try {
      var at = exam.past[0].at, x = exam.last.exam;
      if (!(at > st.exam)) return false;
      x.items.forEach(function (it, i) {
        var key = it[0] + ":" + it[1], q = raw(key);
        if (q) answer(st, key, x.picks[i] === q.c, at);
      });
      st.exam = at;
      mark(st, day(at));
      return true;
    } catch (e) { return false; }
  }

  // ---------------------------------------------------------------- how well each lesson is known
  function value(hist) {                             // 0 to 1; each older answer counts half as much
    var sum = 0, all = 0, w = 1;
    for (var i = hist.length - 1; i >= 0; i--) { sum += w * (hist[i] === "1" ? 1 : hist[i] === "r" ? .5 : 0); all += w; w /= 2; }
    return sum / all;
  }
  function byLesson(st) {
    var g = {};
    Object.keys(st.a).forEach(function (k) { var id = teaches(k); (g[id] = g[id] || []).push(k); });
    return g;
  }
  function level(s) { return s === null ? "new" : s < .55 ? "weak" : s < .75 ? "shaky" : "strong"; }
  function rate(st, bests, id, keys, now) {
    var t = day(now), n = 1.5, sum = 1.5 * .6, missed = 0, of = 0, quizzed = false;       // start from "probably knows a bit"
    (keys || []).forEach(function (k) {
      var r = st.a[k], w = Math.max(.25, Math.pow(.5, (t - r[1]) / 45));
      n += w; sum += w * value(r[0]); of += 1;
      if (r[0].replace(/r/g, "").slice(-1) === "0") missed += 1;
      if (split(k).kind === "" && split(k).id === id) quizzed = true;
    });
    if (!quizzed && typeof bests[id] === "number") {                                      // a quiz score from before answers were saved
      var all = LESSONS[id].quiz.length, b = Math.max(0, Math.min(all, bests[id]));
      n += all / 2; sum += b / 2; of += all; missed += all - b;
    }
    if (!of) return { score: null, level: "new", missed: 0, of: 0 };
    var s = sum / n;
    return { score: s, level: level(s), missed: missed, of: of };
  }
  function know(st, bests, id, now) { return rate(st, bests, id, byLesson(st)[id], now); }
  function weak(st, bests, now) {
    var g = byLesson(st);
    return order().map(function (id) { return Object.assign({ id: id }, rate(st, bests, id, g[id], now)); })
      .filter(function (k) { return k.missed && (k.level === "weak" || k.level === "shaky"); }).sort(function (a, b) { return a.score - b.score; });
  }
  function sections(st, bests, now) {
    var g = byLesson(st);
    return SECTIONS.map(function (s) {
      var got = s.lessons.map(function (id) { return rate(st, bests, id, g[id], now).score; }).filter(function (x) { return x !== null; });
      return { name: s.name, score: got.length ? got.reduce(function (a, b) { return a + b; }, 0) / got.length : null, known: got.length, total: s.lessons.length };
    });
  }

  // ---------------------------------------------------------------- what to practise
  function urgency(st) { return function (a, b) { var x = st.a[a], y = st.a[b]; return (y[0].slice(-1) === "0") - (x[0].slice(-1) === "0") || x[3] - y[3]; }; }
  function due(st, now) { var t = day(now); return Object.keys(st.a).filter(function (k) { return st.a[k][3] <= t; }).sort(urgency(st)); }
  function mix(keys, rnd) {                          // never the same lesson twice in a row, if that can be helped
    var g = {}, out = [], last = null;
    shuffle(keys.slice(), rnd).forEach(function (k) { var id = split(k).id; (g[id] = g[id] || []).push(k); });
    while (out.length < keys.length) {
      var ids = Object.keys(g).filter(function (id) { return g[id].length; });
      var pick = ids.filter(function (id) { return id !== last; }).sort(function (a, b) { return g[b].length - g[a].length; })[0] || ids[0];
      out.push(g[pick].pop());
      last = pick;
    }
    return out;
  }
  function review(st, bests, now, rnd) {
    var got = shuffle(due(st, now), rnd).sort(urgency(st)).slice(0, REVIEW), g = byLesson(st);
    var started = order().filter(function (id) { return g[id] || typeof bests[id] === "number"; })
      .map(function (id) { return { score: rate(st, bests, id, g[id], now).score, left: shuffle(items(id).filter(function (k) { return !st.a[k]; }), rnd) }; })
      .sort(function (a, b) { return a.score - b.score; });
    for (var more = true; got.length < LIGHT && more;) {
      more = false;
      started.forEach(function (s) { if (s.left.length && got.length < LIGHT) { got.push(s.left.pop()); more = true; } });
    }
    return mix(got, rnd);
  }
  function practice(st, ids, rnd) {                  // one lesson: what you missed first. Several lessons: some of each, mixed.
    var list = [].concat(ids), g = byLesson(st), each = list.length > 1 ? Math.max(2, Math.floor(REVIEW / list.length)) : PRACTICE;
    var sets = list.map(function (id) {
      var all = items(id).concat((g[id] || []).filter(function (k) { return split(k).kind === "x"; }));
      function rank(k) { var r = st.a[k]; return !r ? 1 : r[0].slice(-1) === "0" ? 0 : r[0].slice(-1) === "r" ? 1 : 2; }
      return shuffle(all, rnd).sort(function (a, b) { return rank(a) - rank(b); }).slice(0, each);
    });
    return list.length > 1 ? mix([].concat.apply([], sets), rnd) : sets[0];
  }

  // ---------------------------------------------------------------- days, stars and today's plan
  function mark(st, t) { if (st.days.indexOf(t) < 0) st.days = st.days.concat(t).sort(function (a, b) { return a - b; }).slice(-400); }
  function did(st, what, now) {
    var t = day(now);
    if (st.did.day !== t) st.did = { day: t };
    st.did[what] = 1;
    mark(st, t);
  }
  function streak(st, now) {                         // one missed day in a row is forgiven
    var t = day(now), n = 0, missed = 0;
    for (var d = t; missed < 2; d--) {
      if (st.days.indexOf(d) >= 0) { n += 1; missed = 0; } else if (d < t) missed += 1;
    }
    return n;
  }
  function stars(st, bests, id) { return bests[id] >= PASS ? Math.max(1, st.stars[id] || 0) : 0; }
  function next(bests) { return order().filter(function (id) { return !(bests[id] >= PASS); })[0] || null; }
  function today(st, bests, exam, now) {
    var t = day(now), d = st.did.day === t ? st.did : {}, n = due(st, now).length, id = next(bests), w = weak(st, bests, now).filter(function (k) { return k.id !== id; })[0], out = [];
    if (exam && exam.now) out.push({ kind: "resume", done: false });
    if (n || d.review) out.push({ kind: "review", n: n, done: !!d.review });
    out.push(id ? { kind: "lesson", id: id, done: !!d.lesson } : { kind: "exam", done: !!d.exam });
    out.push(w ? { kind: "weak", id: w.id, missed: w.missed, of: w.of, done: !!d.weak } : { kind: "game", game: GAMES[t % GAMES.length], done: !!d.game });
    return out;
  }

  function tally(st) { var all = Object.keys(st.a); return { asked: all.length, right: all.filter(function (k) { return st.a[k][0].slice(-1) !== "0"; }).length }; }

  // Three signs that someone is ready for the real exam. Passing is 70%, but these aren't the real questions, so aim higher.
  function ready(st, bests, exam, now) {
    var ids = order(), g = byLesson(st), passed = ids.filter(function (id) { return bests[id] >= PASS; }).length, past = exam && Array.isArray(exam.past) ? exam.past : [], good = 0;
    var left = ids.filter(function (id) { return rate(st, bests, id, g[id], now).level === "weak"; }).length, all = passed === ids.length;
    while (good < 2 && past[good] && past[good].percent >= GOAL) good += 1;
    return [{ kind: "lessons", have: passed, need: ids.length, done: all }, { kind: "weak", left: left, done: all && !left }, { kind: "exams", have: good, need: 2, done: good === 2 }];
  }

  // The saved practice exams, without anything damaged: { now, last, seen, past }
  function exams(x) {
    var e = plain(x) ? x : {}, now = plain(e.now) && Array.isArray(e.now.items) && Array.isArray(e.now.picks) ? e.now : null;
    var past = (Array.isArray(e.past) ? e.past : []).filter(function (p) { return plain(p) && p.at > 0 && [p.at, p.percent, p.right, p.minutes].every(function (n) { return typeof n === "number" && n >= 0; }); });
    return { now: now, last: plain(e.last) ? e.last : null, seen: plain(e.seen) ? e.seen : {}, past: past };
  }

  // ---------------------------------------------------------------- a copy to move to another browser
  function pack(all, now) {
    var e = Object.assign({}, all.exam), x = e.now;
    if (plain(x) && x.end > 0) e.now = Object.assign({}, x, { end: null, left: Math.max(0, x.end - now) });       // a running exam is paused in the copy
    return JSON.stringify({ app: "sie-town", v: 1, at: now, progress: all.progress, exam: e, learn: all.learn, me: all.me });
  }
  function unpack(text) {                            // null when the file isn't one of ours; junk inside is left out
    var x, best = {};
    try { x = JSON.parse(text); } catch (e) { return null; }
    if (!plain(x) || x.app !== "sie-town" || !plain(x.progress) || !plain(x.exam) || !plain(x.learn)) return null;
    Object.keys(x.progress).forEach(function (id) { var n = x.progress[id]; if (has(LESSONS, id) && Number.isInteger(n) && n >= 0 && n <= LESSONS[id].quiz.length) best[id] = n; });
    return { at: x.at > 0 ? x.at : null, progress: best, exam: exams(x.exam), learn: tidy(x.learn), me: ["mia", "jax", "kai"].indexOf(x.me) >= 0 ? x.me : "mia" };
  }

  // ---------------------------------------------------------------- this browser's copy
  var memory = null, kept = true;
  function load() {
    try { var s = localStorage.getItem(KEY); if (s || !memory) return tidy(JSON.parse(s)); } catch (e) { /* damaged or blocked */ }
    return tidy(memory);
  }
  function change(fn) {                              // always starts from the newest saved copy, so two tabs don't undo each other
    var st = load(), r = fn(st);
    memory = st;
    try { localStorage.setItem(KEY, JSON.stringify(st)); kept = true; } catch (e) { kept = false; }
    return r;
  }
  function saved() { return kept; }

  return { KEY: KEY, PASS: PASS, GOAL: GOAL, GAMES: GAMES, day: day, order: order, shuffle: shuffle, items: items, question: question, shuffled: shuffled, tidy: tidy, answer: answer, count: count, level: level, know: know, weak: weak,
    sections: sections, due: due, review: review, practice: practice, did: did, streak: streak, stars: stars, next: next, today: today, tally: tally, ready: ready, exams: exams, pack: pack, unpack: unpack, load: load, change: change, saved: saved };
})();
