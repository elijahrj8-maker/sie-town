// The practice exam. The rules come first (tested by studio/test_exam.js), then the page.
window.EXAM = (function () {
  "use strict";
  var MINUTES = 105, PASS = 70, ASLEEP = 120000;
  var ABOUT_THE_TEST = "exam-day";                    // these questions are about the exam, not on it
  var REPEATS = ["Who declares a dividend?"];         // the common stock lesson asks the same thing
  var LAST = /^(both|neither|(all|none) of (these|the above))$/i;

  function key(it) { return it[0] + ":" + it[1]; }
  // A question is [lesson, number]: 0 to 4 are the lesson's quiz, and "x0", "x1"... are exam-only questions.
  function extra(id) { return (window.EXAM_ONLY || {})[id] || []; }
  function isNew(it) { return typeof it[1] === "string"; }
  function ask(it) { return isNew(it) ? extra(it[0])[Number(it[1].slice(1))] : LESSONS[it[0]].quiz[it[1]]; }
  function shuffle(list, rnd) {
    for (var i = list.length - 1; i > 0; i--) { var k = Math.floor(rnd() * (i + 1)), t = list[i]; list[i] = list[k]; list[k] = t; }
    return list;
  }
  function questionsOf(id) {
    if (id === ABOUT_THE_TEST) return [];
    return LESSONS[id].quiz.map(function (q, k) { return [id, k]; }).filter(function (it) { return REPEATS.indexOf(ask(it).q) < 0; })
      .concat(extra(id).map(function (q, k) { return [id, "x" + k]; }));
  }
  function pool() { return SECTIONS.reduce(function (all, s) { return all.concat.apply(all, s.lessons.map(questionsOf)); }, []); }

  // One question at a time: from the lesson used least in this exam, then the one with the most questions you haven't had.
  // Half come from the quizzes and half are exam-only, unless that would repeat a question while an unseen one is left.
  function draw(seen, rnd) {
    function times(it) { return it ? seen[key(it)] || 0 : Infinity; }
    var all = [];
    SECTIONS.forEach(function (s) {
      var want = [Math.floor(s.count / 2 + rnd()), 0];                         // [quiz, exam-only]
      want[1] = s.count - want[0];
      var groups = shuffle(s.lessons.map(function (id) {
        var qs = shuffle(questionsOf(id), rnd).sort(function (a, b) { return times(a) - times(b); });
        return { taken: 0, kinds: [qs.filter(function (it) { return !isNew(it); }), qs.filter(isNew)] };
      }), rnd);
      function best(g) { return Math.min(times(g.kinds[0][0]), times(g.kinds[1][0])); }
      function fresh(g) { var b = best(g); return g.kinds[0].concat(g.kinds[1]).filter(function (it) { return times(it) === b; }).length; }
      for (var n = 0; n < s.count; n++) {
        groups = groups.filter(function (g) { return best(g) < Infinity; });
        groups.sort(function (a, b) { return a.taken - b.taken || best(a) - best(b) || fresh(b) - fresh(a); });
        var g = groups[0], k = want[1] > want[0] || (want[1] === want[0] && rnd() < .5) ? 1 : 0;
        if (times(g.kinds[k][0]) > times(g.kinds[1 - k][0])) k = 1 - k;
        want[k] -= 1;
        g.taken += 1;
        all.push(g.kinds[k].shift());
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

  // The clock: "end" is when time runs out; while paused it is null and "left" holds the time.
  function start(seen, rnd, now) {
    var items = draw(seen, rnd);
    return { items: items, picks: items.map(function () { return null; }), marks: items.map(function () { return false; }), at: 0, left: MINUTES * 60000, end: now + MINUTES * 60000 };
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
  return { MINUTES: MINUTES, PASS: PASS, key: key, ask: ask, pool: pool, draw: draw, grade: grade, start: start, left: left, pause: pause, resume: resume, slept: slept, usable: usable };
})();

(function () {
  "use strict";
  if (typeof document === "undefined") return;
  var root = document.getElementById("exam");
  if (!root) return;
  var KEY = "sie-exam-v1", el = SIE.el, button = SIE.button, many = SIE.many, kept = true, timer = null, last = 0, store, typing = null;

  function load() {
    var d = SIE.exam();
    return { now: EXAM.usable(d.now) ? d.now : null, last: d.last && EXAM.usable(d.last.exam) ? d.last : null, seen: d.seen, past: d.past };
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
    if (!store.now) return store.last && location.hash === "#results" ? results(store.last) : lobby();
    if (store.now.end === null) return paused();
    running();
  }

  function address(hash) { try { history.replaceState(null, "", location.pathname + hash); } catch (e) { /* Back just shows the start page */ } }

  function lobby() {
    address("");
    var rules = ["Skip a question or mark it for review, then come back whenever you like.", "Answers and explanations show at the end.", "If you pause or leave, the clock stops and your answers are saved in this browser.",
      "About half the questions are new and half come from your lesson quizzes. The real exam has different questions, plus 5 that don't count."];
    var kids = [el("div", { class: "wrap cols" }, [
      el("div", { class: "desk card ready" }, [el("div", {}, [el("h2", {}, "How it works"),
        el("ul", { class: "rules" }, rules.map(function (t) { return el("li", {}, [SIE.icon("check"), el("span", {}, t)]); })),
        el("div", { class: "row" }, [button("Start the exam", function () { store.now = EXAM.start(store.seen, Math.random, Date.now()); save(); running(); }), store.last ? button("Review your last exam", function () { results(store.last); }, "btn plain") : null])]),
        SIE.actor("principal", "point")]),
      el("section", { class: "how", "aria-labelledby": "early" }, [el("h2", { id: "early" }, "Don't feel ready?"),
        el("p", {}, "Take it anyway. Trying questions before you know the answers helps you learn them later."),
        el("p", {}, "At the end you'll see your weakest topics, with a video and practice questions for each.")])])];
    if (store.past.length) {
      var rows = store.past.map(function (p) {
        return el("tr", {}, [el("td", {}, new Date(p.at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })),
          el("td", {}, p.percent + "%"), el("td", {}, el("span", { class: "chip " + (p.percent >= EXAM.PASS ? "strong" : "shaky") }, p.percent >= EXAM.PASS ? "Passed" : "Not yet")), el("td", {}, many(p.minutes, "minute"))]);
      });
      kids.push(el("section", { class: "wrap block" }, [el("h2", {}, "Your past exams"),
        el("div", { class: "card" }, el("table", {}, [el("thead", {}, el("tr", {}, ["Date", "Score", "Result", "Time"].map(function (t) { return el("th", { scope: "col" }, t); }))), el("tbody", {}, rows)]))]));
    }
    show("Practice exam", ["75 questions in 105 minutes, split across the four sections like the real SIE. You need " + EXAM.PASS + "% to pass."], kids);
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
    show("Exam paused", [note], [el("div", { class: "wrap" }, el("div", { class: "card result" }, [SIE.actor(SIE.me(), "talk"), el("div", {}, [el("h2", {}, clock(x.left) + " left"), el("p", {}, "You've answered " + n + " of " + x.items.length + ". Everything is saved."), warning(), box])]))]);
  }

  function running() {
    address("");
    document.body.classList.add("busy");
    var x = store.now, total = x.items.length;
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
      where.textContent = "Question " + (x.at + 1) + " of " + total + (x.marks[x.at] ? ", marked for review" : "");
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
      stage.replaceChildren(field);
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
      var k = "abcd".indexOf(e.key.toLowerCase()), box = stage.querySelectorAll("input")[k < 0 ? "1234".indexOf(e.key) : k];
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
    x.items.forEach(function (it) { var k = EXAM.key(it); store.seen[k] = (store.seen[k] || 0) + 1; });
    var minutes = Math.max(1, Math.round((EXAM.MINUTES * 60000 - x.left) / 60000));
    store.last = { exam: x, late: late, minutes: minutes };
    store.past = [{ at: now, percent: g.percent, right: g.right, minutes: minutes }].concat(store.past).slice(0, 20);
    store.now = null;
    save();
    LEARN.change(function (st) { LEARN.count(st, store); LEARN.did(st, "exam", now); });       // every answer counts toward your weak spots
    SIE.shell();
    results(store.last);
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
    address("#results");                                       // so Back from a lesson returns here
    var x = done.exam, g = EXAM.grade(x.items, x.picks), before = store.past[1], up = store.last === done && before ? g.percent - before.percent : 0;
    var line = el("span", { class: "line" }), main = el("div", { class: "gauge" + (g.passed ? "" : " call"), role: "img", "aria-label": g.percent + " percent. Passing is " + EXAM.PASS + "." }, [el("i"), line]);
    main.firstChild.style.width = g.percent + "%";
    main.style.setProperty("--at", EXAM.PASS + "%");
    var parts = g.sections.map(function (s) {
      var share = s.right / s.total;
      return el("li", {}, [el("span", {}, s.name), SIE.meter(share, s.name + ": " + s.right + " of " + s.total + " right", 100 * share >= EXAM.PASS ? "" : "weak"), el("span", {}, s.right + " of " + s.total)]);
    });
    var all = el("input", { type: "checkbox" }), list = el("div", { class: "answers" });
    function review() {
      var pick = numbers(x, function (i) { return all.checked || x.picks[i] !== EXAM.ask(x.items[i]).c; });
      list.replaceChildren.apply(list, pick.map(function (i) {
        var it = x.items[i], q = EXAM.ask(it), mine = x.picks[i], id = q.see || it[0];
        return el("article", { class: "card" }, [el("h3", {}, (i + 1) + ". " + q.q),
          el("ul", {}, it[2].map(function (c) {
            var good = c === q.c, tag = good ? (c === mine ? "Your answer, correct" : "Correct answer") : c === mine ? "Your answer" : "";
            return el("li", { class: good ? "right" : c === mine ? "wrong" : "" }, [good ? SIE.icon("check") : c === mine ? SIE.icon("cross") : null, el("span", {}, q.a[c]), tag ? el("b", {}, tag) : null]);
          })),
          el("p", {}, (mine === null ? "You left this blank. " : "") + q.why),
          el("p", {}, el("a", { href: SIE.link(id) }, "Lesson: " + LESSONS[id].title))]);
      }));
    }
    all.addEventListener("change", review);
    all.checked = !g.missed.length;
    review();
    show(g.percent + "%: " + (g.passed ? "you passed!" : "not yet"),
      [(done.late ? "Time ran out. " : "") + "You got " + g.right + " of " + g.total + " right in " + many(done.minutes, "minute") + ". Passing is " + EXAM.PASS + "%." + (up > 0 ? " That's up " + many(up, "point") + " from your last exam." : "")],
      [el("div", { class: "wrap" }, warning()),
        el("div", { class: "wrap report" }, [
          el("section", { class: "card result", "aria-label": "Your score by section" }, [SIE.actor(SIE.me(), g.passed ? "joy" : "talk"), el("div", {}, [main, el("p", { class: "muted under" }, EXAM.PASS + "% to pass"), el("ul", { class: "parts" }, parts)])]),
          g.missed.length ? advice(g) : null]),
        el("section", { class: "wrap block" }, [el("h2", {}, g.missed.length ? "The ones you missed" : "Your answers"), el("label", { class: "tick" }, [all, "Show the ones I got right too"]), list,
          el("div", { class: "row" }, [button("Take another exam", lobby), el("a", { class: "btn plain", href: "index.html" }, "Back to town")])])]);
  }

  addEventListener("pagehide", function () { if (store.now && store.now.end !== null) { EXAM.pause(store.now, Date.now()); save(); } });
  addEventListener("pageshow", function (e) { if (e.persisted && store.now) { store = load(); open(); } });
  addEventListener("storage", function (e) { if (e.key === KEY || e.key === null) { store = load(); open(); } });   // changed in another tab
  store = load();
  open();
})();
