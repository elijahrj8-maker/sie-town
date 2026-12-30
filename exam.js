// The practice exam. The rules come first (tested by studio/test_exam.js), then the page.
window.EXAM = (function () {
  "use strict";
  var MINUTES = 105, PASS = 70, ASLEEP = 120000;
  var ABOUT_THE_TEST = "exam-day";                    // these questions are about the exam, not on it
  var LAST = /^(both|neither|(all|none) of (these|the above))$/i;

  function key(it) { return it[0] + ":" + it[1]; }
  // x = full exam, p = shared practice and mini exams, integers = legacy quizzes.
  var SHORT = { 10: [2, 4, 3, 1], 20: [3, 9, 6, 2] };
  function extra(id) { return (window.EXAM_ONLY || {})[id] || []; }
  function ask(it) {
    if (typeof it[1] === "number") return LESSONS[it[0]].quiz[it[1]];
    var bank = it[1][0] === "p" ? APPLICATIONS[it[0]] : extra(it[0]);
    return bank[Number(it[1].slice(1))];
  }
  function shuffle(list, rnd) {
    for (var i = list.length - 1; i > 0; i--) { var k = Math.floor(rnd() * (i + 1)), t = list[i]; list[i] = list[k]; list[k] = t; }
    return list;
  }
  function questionsOf(id) { return id === ABOUT_THE_TEST ? [] : extra(id).map(function (q, k) { return [id, "x" + k]; }); }      // never the quiz ones: people have seen those
  function pool() { return SECTIONS.reduce(function (all, s) { return all.concat.apply(all, s.lessons.map(questionsOf)); }, []); }

  // One question at a time: an unseen one if any is left, from the lesson used least in this exam, then the one with the most unseen questions.
  function draw(seen, rnd, size) {
    var mix = SHORT[size];
    function questions(id) {
      if (!mix) return questionsOf(id);
      return (APPLICATIONS[id] || []).map(function (_, i) { return [id, "p" + i]; });
    }
    function times(it) { return seen[key(it)] || 0; }
    var all = [];
    SECTIONS.forEach(function (s, index) {
      var countNeeded = mix ? mix[index] : s.count;
      var groups = shuffle(s.lessons.map(function (id) { return count({ taken: 0, list: shuffle(questions(id), rnd).sort(function (a, b) { return times(a) - times(b); }) }); }), rnd);
      function count(g) {                                                      // best: how often its least-used question has come up. fresh: how many are like that
        g.best = g.list.length ? times(g.list[0]) : Infinity;
        g.fresh = g.list.filter(function (it) { return times(it) === g.best; }).length;
        return g;
      }
      for (var n = 0; n < countNeeded; n++) {
        groups.sort(function (a, b) { return (a.best === b.best ? 0 : a.best - b.best) || a.taken - b.taken || b.fresh - a.fresh; });
        all.push(groups[0].list.shift());
        groups[0].taken += 1;
        count(groups[0]);
      }
    });
    return shuffle(all, rnd).map(function (it) {
      var q = ask(it), order = shuffle(q.a.map(function (_, i) { return i; }), rnd);
      function end(i) { return LAST.test(q.a[i]) ? 1 + i : 0; }
      return it.concat([order.sort(function (a, b) { return end(a) - end(b); })]);
    });
  }

  function grade(items, picks) {
    var missed = {}, asked = {}, sections = SECTIONS.map(function (s) { return { name: s.name, right: 0, total: 0 }; });
    items.forEach(function (it, i) {
      var s = sections[SECTIONS.findIndex(function (x) { return x.lessons.indexOf(it[0]) >= 0; })];
      var q = ask(it), id = q.see || it[0];                   // the lesson that teaches it
      s.total += 1;
      asked[id] = (asked[id] || 0) + 1;
      if (picks[i] === q.c) s.right += 1; else missed[id] = (missed[id] || 0) + 1;
    });
    var right = sections.reduce(function (n, s) { return n + s.right; }, 0), percent = Math.round(100 * right / items.length);
    return { right: right, total: items.length, percent: percent, passed: percent >= PASS, sections: sections,
      missed: Object.keys(missed).map(function (id) { return { id: id, count: missed[id], of: asked[id] }; }).sort(function (a, b) { return b.count - a.count; }) };
  }

  // What is kept of a finished exam: the score, right answers by section, and how many questions had come up on an earlier one
  function guessed(x, i) { return !!(x.guesses && x.guesses[i] === true && x.picks[i] !== null); }

  function record(x, seen, now, minutes) {
    var g = grade(x.items, x.picks);
    var freshRight = 0, freshGuesses = 0, guesses = 0, guessedRight = 0;
    x.items.forEach(function (it, i) {
      var correct = x.picks[i] === ask(it).c;
      if (!seen[key(it)] && correct) freshRight++;
      if (guessed(x, i)) {
        guesses++;
        if (!seen[key(it)]) freshGuesses++;
        if (correct) guessedRight++;
      }
    });
    return { freshRight: freshRight, freshGuesses: freshGuesses, guesses: guesses, guessedRight: guessedRight,
      at: now, percent: g.percent, right: g.right, minutes: minutes, parts: g.sections.map(function (s) { return [s.right, s.total]; }), old: x.items.filter(function (it) { return seen[key(it)] > 0; }).length };
  }

  // The clock: "end" is when time runs out; while paused it is null and "left" holds the time.
  function minutesFor(size) { return SHORT[size] ? Math.round(size * MINUTES / 75) : MINUTES; }
  function start(seen, rnd, now, size) {
    var items = draw(seen, rnd, size), duration = minutesFor(size) * 60000;
    return { mini: !!SHORT[size], items: items, guesses: items.map(function () { return false; }), picks: items.map(function () { return null; }), marks: items.map(function () { return false; }), at: 0, left: duration, end: now + duration };
  }
  function left(x, now) { return x.end === null ? x.left : Math.max(0, x.end - now); }
  function pause(x, now) { x.left = left(x, now); x.end = null; }
  function resume(x, now) { if (x.end === null) x.end = now + x.left; }
  function slept(x, last, now) {
    if (x.end === null || now - last < ASLEEP) return false;
    pause(x, last);
    return true;
  }
  function usable(x) {
    try {
      var n = x.items.length;
      return n > 0 && x.picks.length === n && x.marks.length === n && x.at >= 0 && x.at < n &&
        isFinite(x.end === null ? parseFloat(x.left) : parseFloat(x.end)) &&
        x.items.every(function (it) { return ask(it).a.length === it[2].length; });
    } catch (e) { return false; }
  }
  return { MINUTES: MINUTES, minutesFor: minutesFor, PASS: PASS, guessed: guessed, key: key, ask: ask, pool: pool, draw: draw, grade: grade, record: record, start: start, left: left, pause: pause, resume: resume, slept: slept, usable: usable };
})();

(function () {
  "use strict";
  if (typeof document === "undefined") return;
  var root = document.getElementById("exam");
  if (!root) return;
  var KEY = "sie-exam-v1", el = SIE.el, button = SIE.button, many = SIE.many, kept = true, timer = null, last = 0, store, typing = null;

  function load() {
    var d = SIE.exam();
    return { now: EXAM.usable(d.now) ? d.now : null, last: d.last && EXAM.usable(d.last.exam) ? d.last : null,
      lastMini: d.lastMini && EXAM.usable(d.lastMini.exam) ? d.lastMini : null, seen: d.seen, past: d.past };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); kept = true; } catch (e) { kept = false; } }
  function clock(ms) {
    var s = Math.ceil(ms / 1000);
    return Math.floor(s / 3600) + ":" + ("0" + Math.floor(s / 60) % 60).slice(-2) + ":" + ("0" + s % 60).slice(-2);
  }
  function answered(x) { return x.picks.filter(function (p) { return p !== null; }).length; }
  function numbers(x, test) { return x.items.map(function (_, i) { return i; }).filter(test); }
  function show(title, lead, kids) {
    clearInterval(timer);
    removeEventListener("keydown", typing);
    document.body.classList.remove("busy");
    var h = el("h1", { tabindex: "-1" }, title);
    root.replaceChildren.apply(root, [el("div", { class: "wrap title" }, [h].concat(lead.map(function (t) { return t ? el("p", {}, t) : null; })))].concat(kids).filter(Boolean));
    scrollTo(0, 0);
    h.focus({ preventScroll: true });
  }
  function warning() { return el("p", { class: "note", role: "status" }, kept ? "" : "Your browser is blocking saved data, so this exam will be lost if you leave the page."); }

  function open() {
    clearInterval(timer);
    if (!store.now) {
      var match = /^#(results|mini)(?:-\d+(?:-[012])?)?$/.exec(location.hash);
      var lastDone = match && (match[1] === "mini" ? store.lastMini : store.last);
      return lastDone ? results(lastDone) : lobby();
    }
    if (store.now.end === null) return paused();
    running();
  }

  function address(hash) { try { history.replaceState(null, "", location.pathname + hash); } catch (e) { /* Back just shows the start page */ } }

  function lobby() {
    address("");
    function mini(size) {
      var state = SIE.state(), seen = {};
      Object.keys(state.a).forEach(function (k) { seen[k] = 1; });
      store.now = EXAM.start(seen, Math.random, Date.now(), size);
      save();
      running();
    }
    var rules = ["Skip or flag questions. Pause any time to save your place in this browser.",
      "Check “I’m guessing” to practice a question again even if you get it right.",
      "See explanations after you finish. The " + EXAM.pool().length + " questions cover 13 full exams before any repeat."];
    var kids = [el("div", { class: "wrap cols" }, [
      el("div", { class: "desk card ready" }, [el("div", {}, [el("h2", {}, "Full exam · 75 questions"),
        el("ul", { class: "rules" }, rules.map(function (t) { return el("li", {}, [SIE.icon("check"), el("span", {}, t)]); })),
        el("div", { class: "row" }, [button("Start the exam", function () { store.now = EXAM.start(store.seen, Math.random, Date.now()); save(); running(); }), store.last ? button("Review your last exam", function () { results(store.last); }, "btn plain") : null])]),
        SIE.actor("principal", "point")]),
      el("section", { class: "card short-exams", "aria-labelledby": "short-exams" }, [
        el("h2", { id: "short-exams" }, "Mini exams"),
        el("p", {}, "Practice all four sections with a separate set of questions. Your full exam average stays the same."),
        el("div", { class: "mini-sizes" }, [10, 20].map(function (size) {
          return button([SIE.icon("clock"), size + " questions · " + EXAM.minutesFor(size) + " minutes"], function () { mini(size); }, "btn plain");
        })),
        store.lastMini ? button("Review your last mini exam", function () { results(store.lastMini); }, "quiet") : null,
        el("a", { href: "numbers.html#quick" }, [SIE.icon("book"), "Review formulas and rules"])
      ])])];
    if (store.past.length) {
      var rows = store.past.map(function (p) {
        return el("tr", {}, [el("td", {}, new Date(p.at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })),
          el("td", {}, p.percent + "%"), el("td", {}, el("span", { class: "chip " + (p.percent >= EXAM.PASS ? "strong" : "shaky") }, p.percent >= EXAM.PASS ? "Passed" : "Not yet")), el("td", {}, many(p.minutes, "minute"))]);
      });
      kids.push(el("section", { class: "wrap block" }, [el("h2", {}, "Your past exams"),
        el("div", { class: "card" }, el("table", {}, [el("thead", {}, el("tr", {}, ["Date", "Score", "Result", "Time"].map(function (t) { return el("th", { scope: "col" }, t); }))), el("tbody", {}, rows)]))]));
    }
    show("Practice exam", ["You have 105 minutes for the full exam. Aim for " + EXAM.PASS + "% or higher to pass here. The real SIE includes 5 additional unscored questions."], kids);
  }

  function paused(note) {
    var x = store.now, n = answered(x), box = el("div");
    function choices() {
      box.replaceChildren(el("div", { class: "row" }, [button("Resume", function () { EXAM.resume(x, Date.now()); save(); running(); }), button("Start over", sure, "btn plain")]));
    }
    function sure() {
      var keep = button("Keep this exam", choices, "btn plain");
      box.replaceChildren(el("p", {}, "Starting over erases this exam and its " + many(n, "answer") + "."),
        el("div", { class: "row" }, [button("Erase it", function () { store.now = null; save(); lobby(); }), keep]));
      keep.focus();
    }
    choices();
    show(x.mini ? "Mini exam paused" : "Exam paused", [note], [el("div", { class: "wrap" }, el("div", { class: "card result" }, [SIE.actor(SIE.me(), "talk"), el("div", {}, [el("h2", {}, clock(x.left) + " left"), el("p", {}, "You've answered " + n + " of " + x.items.length + ". Everything is saved."), warning(), box])]))]);
  }

  function running() {
    address("");
    document.body.classList.add("busy");
    var x = store.now, total = x.items.length;
    // A paused exam from before confidence tracking has no guesses yet.
    if (!Array.isArray(x.guesses) || x.guesses.length !== total) x.guesses = x.items.map(function () { return false; });
    var time = el("span", { class: "time", role: "timer", "aria-label": "Time left" }), count = el("span", {}), bar = SIE.meter(0, "Answered so far", "plain");
    var say = el("p", { class: "note", role: "status" }), where = el("p", { class: "count", role: "status" });
    var stage = el("div");
    var back = button("Back", function () { go(x.at - 1); }, "btn plain");
    var flag = button("Mark for review", function () { x.marks[x.at] = !x.marks[x.at]; save(); paint(); }, "btn plain");
    var next = button("Next", forward);
    var grid = x.items.map(function (_, i) { return button(String(i + 1), function () { go(i, true); }, "cell"); });
    var body = el("div", { class: "wrap" });
    function forward() { if (x.at === total - 1) check(); else go(x.at + 1); }

    function paint() {
      var n = answered(x);
      count.textContent = n + " of " + total + " answered";
      bar.firstChild.style.setProperty("--to", n / total);
      where.textContent = (x.mini ? "Mini exam · Question " : "Question ") + (x.at + 1) + " of " + total + (x.marks[x.at] ? ", marked for review" : "");
      back.disabled = x.at === 0;
      next.textContent = x.at === total - 1 ? "Finish" : "Next";
      flag.textContent = x.marks[x.at] ? "Remove mark" : "Mark for review";
      grid.forEach(function (b, i) {
        b.className = "cell" + (x.picks[i] !== null ? " filled" : "") + (x.marks[i] ? " flagged" : "");
        b.setAttribute("aria-label", "Question " + (i + 1) + (x.picks[i] !== null ? ", answered" : ", no answer") + (x.marks[i] ? ", marked for review" : ""));
        if (i === x.at) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
      });
    }
    function go(i, focus) {
      if (i !== x.at) { x.at = i; save(); }                    // only showing a question must not save: another tab may be ahead
      if (!stage.isConnected) body.replaceChildren(el("div", { class: "test" }, [el("div", { class: "card" }, [where, stage, el("div", { class: "row" }, [back, flag, next])]), sheet]));
      var it = x.items[i], q = EXAM.ask(it), legend = el("legend", { tabindex: "-1" }, q.q), field = el("fieldset", { class: "ask" }, legend), picks = el("div", { class: "picks" });
      it[2].forEach(function (c, k) {
        var input = el("input", { type: "radio", name: "pick", value: c });
        input.checked = x.picks[i] === c;
        input.addEventListener("change", function () { x.picks[i] = c; save(); paint(); });
        picks.append(el("label", { class: "choice" }, [input, el("span", { class: "pick" }, [el("span", { class: "key", "aria-hidden": "true" }, "ABCD"[k]), el("span", { class: "text" }, q.a[c])])]));
      });
      field.append(picks);
      var guess = el("input", { type: "checkbox" });
      guess.checked = x.guesses[i] === true;
      guess.addEventListener("change", function () { x.guesses[i] = guess.checked; save(); });
      stage.replaceChildren(field, el("label", { class: "tick confidence" }, [guess,
        el("span", {}, [el("b", {}, "I’m guessing"), el("small", {}, "Review this even if I’m right.")]) ]));
      paint();
      if (focus) legend.focus({ preventScroll: true });
      if (stage.getBoundingClientRect().top < 60 || focus) scrollTo(0, 0);
    }
    function check() {
      var blank = numbers(x, function (i) { return x.picks[i] === null; }), marked = numbers(x, function (i) { return x.marks[i]; });
      function links(list) { return el("div", { class: "grid" }, list.map(function (i) { var b = button(String(i + 1), function () { go(i, true); }, "cell"); b.setAttribute("aria-label", "Go to question " + (i + 1)); return b; })); }
      var h = el("h2", { tabindex: "-1" }, "Finish the exam?"), kids = [h];
      if (blank.length) kids.push(el("p", {}, many(blank.length, "question") + (blank.length === 1 ? " has" : " have") + " no answer. A blank counts as wrong, so a guess can only help."), links(blank));
      if (marked.length) kids.push(el("p", {}, "You marked " + many(marked.length, "question") + " for review."), links(marked));
      if (!blank.length && !marked.length) kids.push(el("p", {}, "You answered every question."));
      kids.push(el("div", { class: "row" }, [button("Keep working", function () { go(x.at, true); }, "btn plain"), button("See my score", function () { finish(false); })]));
      body.replaceChildren(el("div", { class: "card check" }, kids));
      scrollTo(0, 0);
      h.focus({ preventScroll: true });
    }
    var sheet = el("section", { class: "sheet", "aria-labelledby": "sheet" }, [el("h2", { id: "sheet" }, "All questions"),
      el("p", { class: "muted" }, "Dark means answered. A red corner means marked for review."),
      el("div", { class: "grid" }, grid), button("Finish the exam", check, "btn small plain")]);
    root.replaceChildren(el("h1", { class: "unseen" }, "Practice exam"),
      el("div", { class: "clock-bar" }, el("div", { class: "wrap" }, [time, el("div", { class: "so-far" }, [count, bar]), button("Pause", function () { EXAM.pause(x, Date.now()); save(); paused(); }, "btn small plain")])),
      el("div", { class: "wrap" }, [say, warning()]), body);
    go(x.at, true);

    removeEventListener("keydown", typing);
    typing = function (e) {                                     // A to D or 1 to 4 picks an answer
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1 || !stage.isConnected) return;
      var k = "abcd".indexOf(e.key.toLowerCase()), box = stage.querySelectorAll("input[type=radio]")[k < 0 ? "1234".indexOf(e.key) : k];
      if (box) { box.focus(); box.click(); }
    };
    addEventListener("keydown", typing);

    function tick() {
      var now = Date.now(), ms = EXAM.left(x, now);
      if (EXAM.slept(x, last, now)) { save(); return paused("The clock stopped while your computer was asleep."); }
      last = now;
      time.replaceChildren(SIE.icon("clock"), clock(ms));
      time.classList.toggle("low", ms <= 600000);
      var note = ms <= 60000 ? "Less than a minute left." : ms <= 600000 ? "Less than 10 minutes left." : "";
      if (note !== say.textContent) say.textContent = note;
      if (ms <= 0) finish(true);
    }
    clearInterval(timer);
    last = Date.now();
    tick();
    if (store.now === x && x.end !== null) timer = setInterval(tick, 1000);
  }

  function finish(late) {
    clearInterval(timer);
    var x = store.now, now = Date.now(), g = EXAM.grade(x.items, x.picks);
    EXAM.pause(x, now);
    var minutes = Math.max(1, Math.round((EXAM.minutesFor(x.items.length) * 60000 - x.left) / 60000));
    var done = { exam: x, late: late, minutes: minutes };
    if (x.mini) {
      store.lastMini = done;
    } else {
      var record = EXAM.record(x, store.seen, now, minutes);
      x.items.forEach(function (it) { var k = EXAM.key(it); store.seen[k] = (store.seen[k] || 0) + 1; });
      store.last = done;
      store.past = [record].concat(store.past).slice(0, 20);
    }
    store.now = null;
    save();
    LEARN.change(function (st) {
      if (x.mini) LEARN.recordAnswers(st, x, now);
      else LEARN.count(st, store);
      LEARN.did(st, x.mini ? "mini" : "exam", now);
    });
    SIE.shell();
    results(done);
    if (g.passed) { SIE.sound("win"); SIE.confetti(); }
  }

  // What to work on: lessons missed on this exam, the shakiest first, counting everything you've answered so far
  function advice(g) {
    var st = SIE.state(), bests = SIE.bests(), now = Date.now();
    function first(by) { return g.sections.slice().sort(function (a, b) { return by(b) - by(a); })[0]; }
    var low = first(function (s) { return 1 - s.right / s.total; }), most = first(function (s) { return s.total - s.right; });
    var list = g.missed.map(function (m) { var k = LEARN.know(st, bests, m.id, now); return { id: m.id, count: m.count, score: k.score, level: k.level, note: many(m.count, "question") + " missed" }; })
      .sort(function (a, b) { return b.count - a.count || a.score - b.score; });
    var kids = [el("h2", {}, "What to work on next"), el("p", {}, "Your weakest section is " + low.name + ": " + low.right + " of " + low.total + " right." + (most === low ? "" : " You lost the most points in " + most.name + ", " + (most.total - most.right) + " in all.") + " Start with these lessons."), SIE.focusList(list.slice(0, 5))];
    if (list.length > 5) kids.push(el("details", {}, [el("summary", {}, "Show " + (list.length - 5) + " more"), SIE.focusList(list.slice(5))]));
    kids.push(el("p", { class: "after-list" }, "Every question you missed is in your daily review now, and it keeps coming back until it sticks."),
      el("div", { class: "row" }, [el("a", { class: "btn", href: "review.html?focus=weak" }, "Practice my weak spots"), el("a", { class: "btn plain", href: "progress.html" }, "See all my progress")]));
    return el("section", { class: "card" }, kids);
  }

  function results(done) {
    var view = done.exam.mini ? "#mini" : "#results";
    var target = /^#(?:results|mini)-(\d+)(?:-([012]))?$/.exec(location.hash);
    address(target ? location.hash : view);
    var x = done.exam, g = EXAM.grade(x.items, x.picks), before = store.past[1], up = store.last === done && before ? g.percent - before.percent : 0;
    var line = el("span", { class: "line" }), main = el("div", { class: "gauge" + (g.passed ? "" : " call"), role: "img", "aria-label": g.percent + " percent. Passing is " + EXAM.PASS + "." }, [el("i"), line]);
    main.firstChild.style.width = g.percent + "%";
    main.style.setProperty("--at", EXAM.PASS + "%");
    var parts = g.sections.map(function (s) {
      var share = s.right / s.total;
      return el("li", {}, [el("span", {}, s.name), SIE.meter(share, s.name + ": " + s.right + " of " + s.total + " right", 100 * share >= EXAM.PASS ? "" : "weak"), el("span", {}, s.right + " of " + s.total)]);
    });
    var review = SIE.examReview(x, target ? Number(target[1]) - 1 : null, address, target && target[2]);
    show(x.mini ? "Mini exam · " + g.percent + "%" : g.percent + "%: " + (g.passed ? "you passed!" : "not yet"),
      [(done.late ? "Time ran out. " : "") + "You got " + g.right + " of " + g.total + " right in " + many(done.minutes, "minute") + (x.mini ? ". Your full exam average is unchanged." : ". Passing is " + EXAM.PASS + "%.") + (up > 0 ? " That's up " + many(up, "point") + " from your last exam." : "")],
      [el("div", { class: "wrap" }, warning()),
        el("div", { class: "wrap report" }, [
          el("section", { class: "card result", "aria-label": "Your score by section" }, [SIE.actor(SIE.me(), g.passed ? "joy" : "talk"), el("div", {}, [main, el("p", { class: "muted under" }, EXAM.PASS + "% to pass"), el("ul", { class: "parts" }, parts),
            button("Review answers ↓", function () { review.focus({ preventScroll: true }); review.scrollIntoView({ block: "start" }); }, "btn small plain")])]),
          g.missed.length ? advice(g) : null]),
        review,
        el("div", { class: "wrap block" }, el("div", { class: "row" }, [
          button("Take another exam", lobby), el("a", { class: "btn plain", href: "index.html" }, "Back to town")
        ]))]);
    if (target) review.scrollIntoView({ block: "start" });
  }

  addEventListener("hashchange", function () { if (!store.now) open(); });
  addEventListener("pagehide", function () { if (store.now && store.now.end !== null) { EXAM.pause(store.now, Date.now()); save(); } });
  addEventListener("pageshow", function (e) { if (e.persisted && store.now) { store = load(); open(); } });
  addEventListener("storage", function (e) { if (e.key === KEY || e.key === null) { store = load(); open(); } });   // changed in another tab
  store = load();
  open();
})();
