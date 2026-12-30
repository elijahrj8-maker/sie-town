// How the site remembers answers, finds weak spots and plans reviews. Only the rules live here, no page code.
// Tested by studio/test_learn.js. Every question has a key: "lesson:0" quiz, "lesson:x0" exam-only, "lesson:p0" application, "lesson:t0" key term, "lesson:f0" trading floor, "lesson:n0" number card, "lesson:s0" sorting card, "lesson:r0" inbox message.
window.LEARN = (function () {
  "use strict";
  var KEY = "sie-learn-v1", DAY = 86400000;
  var GAPS = [1, 3, 7, 14, 35, 80];                  // days until a question comes back, longer after each right answer
  var KEEP = 6, REVIEW = 12, PRACTICE = 8, PASS = 4, DRILL = 10;
  var GOAL = 85, REPEATS = 90, PART = 70, OFFICIAL = 60;                 // ready: an exam score, one with many repeated questions, each section, and right answers out of 75 on FINRA's own test
  var LESSON = 12, WARMUP = 10, EXAM_DAY = 130, OFFICIAL_DAY = 120, FIX = 30, LIGHT_DAY = 20;                 // minutes in the study plan, for a beginner who takes their time
  var GAMES = ["sort", "match", "mail", "lab", "desk", "floor", "math", "boss"];
  var LAST = /^(both|neither|(all|none) of (these|the above))$/i;

  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function score75(n) { return Number.isInteger(n) && n >= 0 && n <= 75; }
  function plain(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
  function day(ms) { var d = new Date(ms); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); }
  function order() { return SECTIONS.reduce(function (all, s) { return all.concat(s.lessons); }, []); }
  function shuffle(list, rnd) {
    for (var i = list.length - 1; i > 0; i--) { var k = Math.floor(rnd() * (i + 1)), t = list[i]; list[i] = list[k]; list[k] = t; }
    return list;
  }

  // ---------------------------------------------------------------- finding questions
  function split(key) {
    var m = /^(.+):([xptfnsr]?)(\d+)$/.exec(key);
    return m && has(LESSONS, m[1]) ? { id: m[1], kind: m[2], n: Number(m[3]) } : null;
  }
  function shelf(id, kind) {
    var L = LESSONS[id];
    if (kind === "x") return (window.EXAM_ONLY || {})[id] || [];
    if (kind === "p") return (window.APPLICATIONS || {})[id] || [];
    if (kind === "f") return (window.FLOOR || {})[id] || [];
    if (kind === "n") return (window.NUMBERS || {})[id] || [];
    if (kind === "s" || kind === "r") return rounds(kind, id);
    return kind === "t" ? L.terms : L.quiz;
  }
  function rounds(kind, id) {                        // sorting cards and inbox messages, as questions
    var R = window.ROUNDS || {}, set = kind === "s" && (R.sort || {})[id];
    if (kind === "r") return ((R.mail || {})[id] || []).map(function (m) { return { q: "What\u2019s wrong with this message?", mail: m, a: [m.right].concat(m.wrong), c: 0, why: m.why }; });
    return !set ? [] : set.cards.map(function (c) { return { q: set.q + " " + (/^"/.test(c[0]) ? c[0] : "\u201c" + c[0] + "\u201d"), a: set.piles, c: c[1], why: set.tip, fixed: true }; });
  }
  function raw(key) { var p = split(key); return p && shelf(p.id, p.kind)[p.n] || null; }
  function teaches(key) {                            // the lesson a question belongs to
    var p = split(key), q = p.kind === "x" && raw(key);
    return q && q.see && has(LESSONS, q.see) ? q.see : p.id;
  }
  function items(id) {                               // everything you can practise in a lesson; new exam questions stay secret
    return ["", "p", "t", "f", "n"].reduce(function (all, kind) { return all.concat(shelf(id, kind).map(function (_, k) { return id + ":" + kind + k; })); }, []);
  }
  function shuffled(q, rnd) {
    var o = shuffle(q.a.map(function (_, i) { return i; }), rnd).sort(function (a, b) { return LAST.test(q.a[a]) - LAST.test(q.a[b]); });
    return Object.assign({}, q, { a: o.map(function (i) { return q.a[i]; }), c: o.indexOf(q.c) });
  }
  function question(key, rnd) {
    var x = raw(key), p = split(key);
    if (!x) return null;
    if (p.kind !== "t") return Object.assign(x.fixed ? Object.assign({}, x) : shuffled(x, rnd), { key: key, lesson: teaches(key) });
    var all = shelf(p.id, "t"), others = shuffle(all.filter(function (t) { return t !== x; }), rnd).slice(0, 3);
    var side = rnd() < .5 && x[1].toLowerCase().indexOf(x[0].toLowerCase()) < 0 ? 0 : 1;      // name the term, or say what it means
    return Object.assign(shuffled({ q: side ? "What does \u201c" + x[0] + "\u201d mean?" : "Which term fits? " + x[1],
      a: [x[side]].concat(others.map(function (t) { return t[side]; })), c: 0, why: x[0] + ": " + x[1] }, rnd), { key: key, lesson: p.id });
  }

  // ---------------------------------------------------------------- saved answers
  // a = { key: [last few answers, day of the last one, step in GAPS, day it is due] }; answers: 1 right, 0 wrong, r right again on the day of a miss, k said they knew it and m said not yet (definition cards)
  function tidy(x) {
    var st = { a: {}, guesses: {}, follow: {}, metrics: { first: [0, 0], week: [0, 0] }, days: [], exam: 0, stars: {}, first: {}, did: {}, games: {}, plan: null, official: null };
    if (!plain(x)) return st;
    Object.keys(plain(x.a) ? x.a : {}).forEach(function (k) {
      var r = x.a[k];
      if (Array.isArray(r) && /^[01rkm]{1,9}$/.test(r[0]) && r.length === 4 && r.slice(1).every(Number.isInteger) && r[2] >= 0 && r[2] < GAPS.length && raw(k)) st.a[k] = r;
    });
    Object.keys(plain(x.guesses) ? x.guesses : {}).forEach(function (k) {
      if (st.a[k] && x.guesses[k] === true) st.guesses[k] = true;
    });
    Object.keys(plain(x.follow) ? x.follow : {}).forEach(function (k) {
      if (Number.isInteger(x.follow[k]) && /^[^:]+:[pntf]?\d+$/.test(k) && raw(k)) st.follow[k] = x.follow[k];
    });
    Object.keys(st.metrics).forEach(function (kind) {
      var pair = x.metrics && x.metrics[kind];
      if (Array.isArray(pair) && pair.length === 2 && pair.every(Number.isSafeInteger) && pair[0] >= 0 && pair[0] <= pair[1]) st.metrics[kind] = pair;
    });
    if (Array.isArray(x.days)) st.days = x.days.filter(Number.isInteger);
    if (x.exam > 0) st.exam = x.exam;
    ["stars", "first"].forEach(function (n) { Object.keys(plain(x[n]) ? x[n] : {}).forEach(function (id) { if (has(LESSONS, id) && Number.isInteger(x[n][id])) st[n][id] = x[n][id]; }); });
    if (plain(x.did) && Number.isInteger(x.did.day)) st.did = x.did;
    if (plain(x.games)) st.games = x.games;
    if (plain(x.plan) && [x.plan.start, x.plan.learn, x.plan.end].every(Number.isInteger)) {
      var todo = x.plan.todo, fine = plain(todo) && Number.isInteger(todo.day) && Array.isArray(todo.lessons) && todo.lessons.every(function (id) { return typeof id === "string" && has(LESSONS, id); });
      st.plan = { start: x.plan.start, learn: x.plan.learn, end: x.plan.end, todo: fine ? todo : null };
    }
    if (plain(x.official) && score75(x.official.right) && Number.isInteger(x.official.day)) st.official = { right: x.official.right, day: x.official.day };
    return st;
  }

  function wrong(st, key) { return !!st.a[key] && /[0m]$/.test(st.a[key][0]); }             // missed the last time they saw it
  function proof(hist) { return hist.replace(/[km]/g, ""); }                                // only real answers say how well a topic is known
  function answer(st, key, right, now, self, guessed) {         // self = they marked themselves, so it sets the next review but proves nothing
    if (!split(key)) return;
    var t = day(now), r = st.a[key], id = teaches(key);
    // Count one first attempt per question and only real answers after a week away.
    // A self-rating on a card is not a first attempt. A correct exam guess is.
    if (!self && counts(key)) {
      var first = !r || (!proof(r[0]) && !st.guesses[key]);
      var metric = first ? st.metrics.first : !guessed && t - r[1] >= 7 && proof(r[0]) ? st.metrics.week : null;
      if (metric) { metric[1]++; if (right) metric[0]++; }
    }
    if (!self) {
      delete st.follow[key];
      if (right && guessed) {
        // Credit stays on the exam. A guessed answer alone earns no mastery.
        st.guesses[key] = true;
        st.a[key] = [((r ? proof(r[0]) : "") + "k").slice(-KEEP), t, 1, t + 1];
        return;
      }
      delete st.guesses[key];
    }
    if (!r) st.a[key] = right ? [self ? "k" : "1", t, 3, t + GAPS[2]] : [self ? "m" : "0", t, 0, t];
    else {
      var missed = wrong(st, key), today = r[1] === t, news = !self && /[km]$/.test(r[0]);  // news: a real answer after only marking themselves
      if (today && missed !== right && !news) return;                                     // the same result twice in a day adds nothing
      var hist = (proof(r[0]) + (right ? (self ? "k" : today ? "r" : "1") : self ? "m" : "0")).slice(-KEEP);
      if (!right) st.a[key] = [hist, t, 0, t];
      else if (!missed && t < r[3] && (t - r[1]) * 2 < r[3] - r[1]) st.a[key] = [hist, t, r[2], r[3]];       // too soon to prove anything
      else st.a[key] = [hist, t, Math.min(r[2] + 1, GAPS.length - 1), t + GAPS[r[2]]];
    }
    if (!right || self) return;
    if (!st.first[id]) st.first[id] = t;
    var gap = t - st.first[id], earned = gap >= 7 ? 3 : gap >= 1 ? 2 : 0;
    if (earned > (st.stars[id] || 0) && know(st, {}, id, now).level === "strong") st.stars[id] = earned;
  }

  function recordAnswers(st, x, at) {
    x.items.forEach(function (it, i) {
      var key = it[0] + ":" + it[1], q = raw(key);
      if (!q) return;
      var right = x.picks[i] === q.c, guess = !!(x.guesses && x.guesses[i]);
      answer(st, key, right, at, false, guess);
      // One related application per topic, without drawing from future exams.
      var guide = (window.EXAM_GUIDE || {})[key];
      if (guide && (!right || guess)) {
        var practiceKey = teaches(key) + ":" + guide.practice;
        var prior = st.a[practiceKey];
        if (raw(practiceKey) && (!prior || !proof(prior[0])) && !st.guesses[practiceKey] && !st.follow[practiceKey]) st.follow[practiceKey] = day(at) + 1;
      }
    });
  }

  // Adds the last finished practice exam, unless it has been counted already.
  function count(st, exam) {
    try {
      var at = exam.past[0].at, x = exam.last.exam;
      if (!(at > st.exam)) return false;
      recordAnswers(st, x, at);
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
  function counts(k) { return !/:[sr]\d+$/.test(k); }                                      // sorting cards and inbox messages are only saved when missed, so they'd make a topic look worse than it is
  function rate(st, bests, id, keys, now) {
    var t = day(now), n = 1.5, sum = 1.5 * .6, missed = 0, of = 0, quizzed = false;       // start from "probably knows a bit"
    (keys || []).filter(counts).forEach(function (k) {
      var r = st.a[k], real = proof(r[0]);
      if (!real) return;
      var w = Math.max(.25, Math.pow(.5, (t - r[1]) / 45));
      n += w; sum += w * value(real); of += 1;
      if (real.replace(/r/g, "").slice(-1) === "0") missed += 1;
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
  function urgency(st) { return function (a, b) { return wrong(st, b) - wrong(st, a) || st.a[a][3] - st.a[b][3]; }; }
  function due(st, now) {
    var t = day(now);
    // Flipping a definition card can set a later date, but only an answer
    // to a question completes the scheduled check. Queue each key once.
    return Object.keys(st.a).filter(function (k) { return st.a[k][3] <= t; }).sort(urgency(st))
      .concat(Object.keys(st.follow).filter(function (k) { return st.follow[k] <= t && (!st.a[k] || st.a[k][3] > t); }));
  }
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
  // Reserve space for different kinds of recall. Refill unused slots from
  // other due work, then unseen lesson questions. Never reveal an unused exam item.
  function training(st, bests, now, rnd) {
    var buckets = { missed: [], guesses: [], recall: [], apply: [] }, g = byLesson(st);
    due(st, now).forEach(function (k) {
      buckets[st.guesses[k] ? "guesses" : wrong(st, k) ? "missed" : st.follow[k] ? "apply" : "recall"].push(k);
    });
    var selected = [], totals = { missed: 0, guesses: 0, recall: 0, apply: 0 };
    function take(name, n) {
      var list = buckets[name].splice(0, Math.min(n, REVIEW - selected.length));
      totals[name] += list.length;
      selected.push.apply(selected, list);
    }
    var topics = order().filter(function (id) { return g[id] || typeof bests[id] === "number"; })
      .map(function (id) {
        var left = items(id).filter(function (k) { return !st.a[k] && !st.follow[k]; });
        shuffle(left, rnd).sort(function (a, b) { return Number(split(a).kind === "p") - Number(split(b).kind === "p"); });
        return { score: rate(st, bests, id, g[id], now).score, left: left };
      }).sort(function (a, b) { return a.score - b.score; });
    function fresh(limit) {
      for (var more = true; selected.length < limit && more;) {
        more = false;
        topics.forEach(function (topic) {
          if (topic.left.length && selected.length < limit) {
            selected.push(topic.left.pop()); totals.apply++; more = true;
          }
        });
      }
    }
    take("missed", 4);
    take("guesses", 3);
    take("recall", 3);
    take("apply", 2);
    fresh(selected.length + 2 - totals.apply);
    Object.keys(buckets).forEach(function (name) { take(name, REVIEW); });
    fresh(REVIEW);
    return { keys: mix(selected, rnd), totals: totals };
  }
  function review(st, bests, now, rnd) { return training(st, bests, now, rnd).keys; }
  function practice(st, ids, rnd) {                  // one lesson: what you missed first. Several lessons: some of each, mixed.
    var list = [].concat(ids), g = byLesson(st), each = list.length > 1 ? Math.max(2, Math.floor(REVIEW / list.length)) : PRACTICE;
    var sets = list.map(function (id) {
      var all = items(id).concat((g[id] || []).filter(function (k) { return /[xsr]/.test(split(k).kind); }));
      function rank(k) { var r = st.a[k]; return !r ? 1 : wrong(st, k) ? 0 : r[0].slice(-1) === "r" ? 1 : 2; }
      return shuffle(all, rnd).sort(function (a, b) { return rank(a) - rank(b); }).slice(0, each);
    });
    return list.length > 1 ? mix([].concat.apply([], sets), rnd) : sets[0];
  }

  // One question for the end of a lesson page, from another lesson that was started: what's due first (misses lead), then anything else. Null when there's none.
  function lookback(st, bests, id, now, rnd) {
    var g = byLesson(st);
    function fits(k) { var p = split(k); return p.id !== id && /^[tn]?$/.test(p.kind) && !!raw(k); }
    var late = due(st, now).filter(fits);
    if (late.length) return late[0];
    var rest = order().filter(function (x) { return x !== id && (g[x] || typeof bests[x] === "number"); }).reduce(function (all, x) { return all.concat(items(x).filter(fits)); }, []);
    return rest.length ? shuffle(rest, rnd)[0] : null;
  }
  function term(key) { return raw(key); }
  // Definition cards: missed ones, then ones that are due, then new ones, then the rest. want: { id: one lesson, part: one part of the exam, missed: only the missed ones }
  function deck(st, bests, want, now, rnd) {
    var g = byLesson(st), t = day(now), names = {}, ids = want.id ? [want.id] : want.part >= 0 ? SECTIONS[want.part].lessons : order();
    function rank(k) { var r = st.a[k], id = split(k).id; return !r ? (g[id] || typeof bests[id] === "number" ? 2 : 3) : wrong(st, k) ? 0 : r[3] <= t ? 1 : 4 + r[3] / 1e6; }
    return shuffle(ids.reduce(function (list, id) { return list.concat(shelf(id, "t").map(function (_, i) { return id + ":t" + i; })); }, []), rnd).sort(function (a, b) { return rank(a) - rank(b); }).filter(function (k) {
      var name = raw(k)[0].toLowerCase(), first = !names[name];
      names[name] = 1;
      return first && (!want.missed || rank(k) === 0);
    });
  }

  function drill(st, rnd) {                          // number cards: missed ones, then new ones, then the ones not seen for longest
    var all = order().reduce(function (list, id) { return list.concat(items(id).filter(function (k) { return split(k).kind === "n"; })); }, []);
    function rank(k) { var r = st.a[k]; return !r ? 1 : wrong(st, k) ? 0 : r[1] + 2; }
    return mix(shuffle(all, rnd).sort(function (a, b) { return rank(a) - rank(b); }).slice(0, DRILL), rnd);
  }

  // ---------------------------------------------------------------- the study plan
  // plan = { start, learn, end, todo }: days since 1970. Lessons fill the days before "learn", practice exams the ones before "end", which is exam day. todo is what today asks for.
  function aim(st, end, now) {                       // sets the exam day, or takes the plan away
    var t = day(now);
    if (end === null) { st.plan = null; return true; }
    if (!Number.isInteger(end) || end <= t) return false;
    st.plan = { start: t, learn: t + Math.max(1, Math.round((end - t) * .65)), end: end, todo: null };
    return true;
  }
  function unpassed(bests) { return order().filter(function (id) { return !(bests[id] >= PASS); }); }
  function switchDay(p, left, t) {                   // the first practice day: sooner when the lessons are done, later when they aren't
    if (!left.length) return Math.min(p.learn, t);
    return t < p.learn ? p.learn : Math.min(p.end, t + Math.max(1, Math.ceil((p.end - t) / 2)));
  }
  function practiceDay(d, learn, end) {
    var days = end - learn, left = end - 1 - d, gap = Math.max(2, Math.floor((days - 4) / 9));
    if (left === 0 && days > 1) return { light: true };
    if (days >= 5 && left <= 3) return left === 2 ? { finra: true } : {};
    return (d - learn) % gap === 0 ? { exam: true } : {};
  }
  function schedule(st, bests, now) {                // every day from today up to exam day
    var p = st.plan, t = day(now), out = [];
    if (!p) return out;
    var set = p.todo && p.todo.day === t ? p.todo : null, left = unpassed(bests), learn = set ? p.learn : switchDay(p, left, t);
    if (set) { out.push(set); left = left.filter(function (id) { return set.lessons.indexOf(id) < 0; }); }
    for (var d = set ? t + 1 : t; d < p.end; d++) {
      var x = Object.assign({ day: d, lessons: [], exam: false, finra: false, light: false }, d < learn ? {} : practiceDay(d, learn, p.end));
      if (d < learn) x.lessons = left.splice(0, Math.ceil(left.length / (learn - d)));
      x.minutes = WARMUP + (d < learn ? LESSON * x.lessons.length : x.exam ? EXAM_DAY : x.finra ? OFFICIAL_DAY : x.light ? LIGHT_DAY : FIX);
      out.push(x);
    }
    return out;
  }
  function settle(st, bests, now) {                  // once a day: fits the plan to what's left, then fixes today's part so it doesn't move while you work
    var p = st.plan, t = day(now);
    if (!p || t >= p.end || (p.todo && p.todo.day === t)) return false;
    p.learn = switchDay(p, unpassed(bests), t);
    p.todo = schedule(st, bests, now)[0];
    return true;
  }
  function agenda(st, bests, now) {
    var p = st.plan, t = day(now);
    if (!p) return null;
    if (t >= p.end) return { day: t, lessons: [], today: t === p.end, over: t > p.end };
    return p.todo && p.todo.day === t ? p.todo : schedule(st, bests, now)[0];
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
    var t = day(now), d = st.did.day === t ? st.did : {}, n = due(st, now).length, a = agenda(st, bests, now), on = a && !a.over ? a : null, id = next(bests), out = [];
    if (on && on.today) return [{ kind: "examday", done: false }];
    var mine = on ? on.lessons.filter(function (x) { return !(bests[x] >= PASS); }) : [], w = weak(st, bests, now).filter(function (k) { return k.id !== (mine[0] || id); })[0];
    if (exam && exam.now) out.push({ kind: "resume", done: false });
    var daily = training(st, bests, now, Math.random);
    if (daily.keys.length || d.review) out.push({ kind: "review", n: n, mix: daily, done: !!d.review });
    if (!on) out.push(id ? { kind: "lesson", id: id, done: !!d.lesson } : { kind: "exam", done: !!d.exam });
    else if (on.lessons.length) out.push({ kind: "lesson", id: mine[0] || id, have: on.lessons.length - mine.length, of: on.lessons.length, done: !mine.length });
    else if (on.exam) out.push({ kind: "exam", done: !!d.exam });
    else if (on.finra) out.push({ kind: "finra", done: !!st.official && st.official.day === t });
    else out.push({ kind: "numbers", done: !!d.numbers });
    out.push(w ? { kind: "weak", id: w.id, missed: w.missed, of: w.of, done: !!d.weak } : { kind: "game", game: GAMES[t % GAMES.length], done: !!d.game });
    return out;
  }

  function tally(st) {
    var all = Object.keys(st.a).filter(function (k) { return counts(k) && (st.guesses[k] || proof(st.a[k][0])); });
    return { asked: all.length, right: all.filter(function (k) { return st.guesses[k] || proof(st.a[k][0]).slice(-1) !== "0"; }).length };
  }

  // Five signs that someone is ready for the real exam. Passing is 70%, but these aren't the real questions, so aim well above it.
  function split4(p) { return Array.isArray(p.parts) && p.parts.length === 4 && p.parts.every(function (x) { return Array.isArray(x) && Number.isInteger(x[0]) && x[1] > 0; }); }
  function ready(st, bests, exam, now) {
    var ids = order(), g = byLesson(st), passed = ids.filter(function (id) { return bests[id] >= PASS; }).length, past = exam && Array.isArray(exam.past) ? exam.past : [], good = 0;
    var left = ids.filter(function (id) { return rate(st, bests, id, g[id], now).level === "weak"; }).length, all = passed === ids.length;
    function enough(p) { return p && split4(p) && p.percent >= (p.old > 8 ? REPEATS : GOAL); }         // older exams reused lesson questions and have no parts, so they don't count
    while (good < 2 && enough(past[good])) good += 1;
    var two = past.slice(0, 2).filter(split4), low = null, percent = null;
    if (two.length === 2) SECTIONS.forEach(function (_, i) {
      var p = Math.round(100 * (two[0].parts[i][0] + two[1].parts[i][0]) / (two[0].parts[i][1] + two[1].parts[i][1]));
      if (percent === null || p < percent) { percent = p; low = i; }
    });
    return [{ kind: "lessons", have: passed, need: ids.length, done: all }, { kind: "weak", left: left, done: all && !left }, { kind: "exams", have: good, need: 2, done: good === 2 },
      { kind: "parts", low: low, percent: percent, done: percent !== null && percent >= PART }, { kind: "finra", right: st.official ? st.official.right : null, need: OFFICIAL, done: !!st.official && st.official.right >= OFFICIAL }];
  }
  function official(st, right, now) {                // the score on FINRA's own practice test, typed in by the learner
    if (!score75(right)) return false;
    st.official = { right: right, day: day(now) };
    return true;
  }

  // The saved practice exams, without anything damaged: { now, last, seen, past }
  function exams(x) {
    var e = plain(x) ? x : {}, now = plain(e.now) && Array.isArray(e.now.items) && Array.isArray(e.now.picks) ? e.now : null;
    var past = (Array.isArray(e.past) ? e.past : []).filter(function (p) { return plain(p) && p.at > 0 && [p.at, p.percent, p.right, p.minutes].every(function (n) { return typeof n === "number" && n >= 0; }); });
    return { now: now, last: plain(e.last) ? e.last : null, lastMini: plain(e.lastMini) ? e.lastMini : null, seen: plain(e.seen) ? e.seen : {}, past: past };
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

  return { KEY: KEY, PASS: PASS, GOAL: GOAL, REPEATS: REPEATS, PART: PART, OFFICIAL: OFFICIAL, GAMES: GAMES, day: day, order: order, shuffle: shuffle, items: items, question: question, shuffled: shuffled, tidy: tidy, answer: answer, wrong: wrong, recordAnswers: recordAnswers, count: count, level: level, know: know, weak: weak,
    sections: sections, due: due, training: training, review: review, lookback: lookback, practice: practice, drill: drill, deck: deck, term: term, aim: aim, schedule: schedule, settle: settle, agenda: agenda, official: official, did: did, streak: streak, stars: stars, next: next, today: today, tally: tally, ready: ready, exams: exams, pack: pack, unpack: unpack, load: load, change: change, saved: saved };
})();
