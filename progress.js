// The progress page: what to work on, how ready you are, every topic, exam scores, study days, badges, and moving your progress to another browser.
(function () {
  "use strict";
  var el = SIE.el, svg = SIE.svg, many = SIE.many, button = SIE.button, root = document.getElementById("progress"), PASS = 70, DAY = 86400000;

  function date(ms, long) { return new Date(ms).toLocaleDateString(undefined, long ? { month: "long", day: "numeric", year: "numeric" } : { month: "short", day: "numeric" }); }
  function card(id, title, kids, cls) { return el("section", { class: "card " + (cls || ""), "aria-labelledby": id }, [el("h2", { id: id }, title)].concat(kids)); }
  function row(kids) { return el("div", { class: "row" }, kids); }
  function link(href, text, cls) { return el("a", { class: cls || "btn", href: href }, text); }

  // ---------------------------------------------------------------- what to work on, and the five signs you're ready
  function snapshot(d) {
    // Never infer a guess, a first attempt or recall from an older exam score.
    var past = d.past.filter(function (p) {
      return Array.isArray(p.parts) && p.parts.length === 4 && p.parts.every(function (v, i) {
        return Array.isArray(v) && v[1] === SECTIONS[i].count && Number.isInteger(v[0]) && v[0] >= 0 && v[0] <= v[1];
      });
    }).slice(0, 2);
    var tracked = past.filter(function (p) {
      return [p.old, p.freshRight, p.guesses, p.freshGuesses, p.guessedRight].every(function (v) { return Number.isInteger(v) && v >= 0 && v <= 75; }) &&
        p.freshRight <= 75 - p.old && p.freshGuesses <= 75 - p.old && p.guessedRight <= p.guesses;
    });
    function total(rows, name) { return rows.reduce(function (sum, p) { return sum + p[name]; }, 0); }
    function pct(a, n) { return n ? Math.round(100 * a / n) + "%" : "—"; }
    function stat(label, pair, empty) {
      return el("div", {}, [el("dt", {}, label), el("dd", {}, [
        el("b", {}, pct(pair[0], pair[1])), el("small", {}, pair[1] ? pair[0] + " of " + pair[1] : empty)
      ])]);
    }
    var newItems = 75 * tracked.length - total(tracked, "old"), guesses = total(tracked, "guesses");
    var skills = el("dl", { class: "training-stats" }, [
      stat("First attempts", d.st.metrics.first, "Answer a new question"),
      stat("Recall after 7+ days", d.st.metrics.week, "Waiting for a later review"),
      stat("Unseen exam accuracy", [total(tracked, "freshRight"), newItems], "No new exam items yet"),
      stat("Guessed on unseen items", [total(tracked, "freshGuesses"), newItems], "No new exam items yet")
    ]);
    var parts = past.length ? el("ul", { class: "parts" }, SECTIONS.map(function (s, i) {
      var correct = past.reduce(function (sum, p) { return sum + p.parts[i][0]; }, 0), of = s.count * past.length;
      return el("li", {}, [el("span", {}, s.name), el("span", {}, pct(correct, of)),
        SIE.meter(correct / of, s.name + " " + correct + " of " + of, 100 * correct / of < LEARN.PART ? "weak" : "")]);
    })) : null;
    var avg = pct(total(past, "right"), past.length * 75);
    return el("section", { class: "wrap block card snapshot", "aria-labelledby": "snapshot" }, [
      el("div", {}, [el("h2", { id: "snapshot" }, "Exam readiness"),
        el("p", {}, past.length ? "Practice average · " + avg + " over " + (past.length === 1 ? "one exam" : "your last two exams") : "Your scores by section will appear after a full practice exam."),
        parts]),
      el("div", {}, [skills, guesses ? el("p", { class: "guess-count" }, "Across all exam questions, you got " + total(tracked, "guessedRight") + " of " + guesses + " guesses right.") : null,
        el("details", {}, [el("summary", {}, "How these numbers work"),
        el("p", {}, "First attempts count your first recorded answers to new questions across study and exams. Recall counts answers given without a marked guess after at least seven days away from the same question. Self-ratings and instant retries are excluded."),
        el("p", {}, "Exam figures use up to two recent full exams. Unseen questions are ones you hadn’t faced on a previous exam. The guess rate includes both correct and incorrect guesses on those questions. New measures start when tracking begins. Your practice results can’t predict a passing score.")]),
        row([link("review.html", "Daily training", "btn small"), link("exam.html", "Practice exam", "btn small plain")])])
    ]);
  }

  function focus(d) {
    var weak = LEARN.weak(d.st, d.bests, d.now);
    if (weak.length) return card("focus", "Focus on these next", [SIE.focusList(weak.slice(0, 5)), weak.length > 5 ? el("details", {}, [el("summary", {}, "Show " + (weak.length - 5) + " more"), SIE.focusList(weak.slice(5))]) : null,
      row(link("review.html?focus=weak", "Practice a mix of these"))]);
    return card("focus", "Focus on these next", d.asked ? [el("p", {}, "No weak topics right now. Your daily review keeps it that way."), row(link("review.html", "Go to daily review"))]
      : [el("p", {}, "Nothing here yet. Once you've answered some questions, the topics you miss the most will show up here."), row(link(SIE.link(LEARN.order()[0]), "Start the first lesson"))]);
  }
  function ready(d) {
    var r = LEARN.ready(d.st, d.bests, d.exam, d.now), last = d.past[0], all = r.every(function (x) { return x.done; });
    var text = {
      lessons: function (x) { return ["Pass every lesson", x.have + " of " + x.need + " passed"]; },
      weak: function (x) { return ["No topic that needs work", x.done ? "Every topic is in good shape" : x.left ? many(x.left, "topic") + (x.left === 1 ? " needs" : " need") + " work" : d.asked ? "None right now, with more lessons to go" : "Not started"]; },
      exams: function (x) { return ["Two practice exams in a row at " + LEARN.GOAL + "% or more", !last ? "No practice exams yet" : !last.parts ? "Your older exams reused lesson questions, so take a new one" : x.have + " of " + x.need + ", and your last score was " + last.percent + "%"
        + (last.old > 8 ? ". It repeated " + last.old + " questions, so it needs " + LEARN.REPEATS + "%" : "")]; },
      parts: function (x) { return ["Every section at " + LEARN.PART + "% or more", x.percent === null ? "Counted over your last two practice exams" : x.done ? "Your lowest is " + SECTIONS[x.low].name + " at " + x.percent + "%" : SECTIONS[x.low].name + " is at " + x.percent + "%"]; },
      finra: function (x) { return ["FINRA's own practice test at 80% or more", x.right === null ? "Free on finra.org. Count how many you get right" : "You got " + x.right + " of 75 right"]; }
    };
    return card("ready", "Ready for the real exam?", [
      el("ul", { class: "signs" }, r.map(function (x) {
        var t = text[x.kind](x);
        return el("li", { class: x.done ? "done" : "" }, [el("span", { class: "mark", "aria-hidden": "true" }, x.done ? SIE.icon("check") : null), el("div", {}, [el("b", {}, t[0]), el("p", {}, t[1]), x.kind === "lessons" && !x.done ? SIE.meter(x.have / x.need, t[1], "plain") : x.kind === "finra" ? theirs(x.right) : null])]);
      })),
      el("p", { class: "muted" }, all ? "You've got all five. That's a strong sign you're ready to book it, though no study site can promise a pass." : "The real exam takes " + PASS + "% to pass. Its questions are different from these, so aim well above that here.")]);
  }
  function theirs(right) {                           // FINRA's practice test happens on their site, so the score is typed in here
    var input = el("input", { type: "number", id: "theirs", "aria-label": "How many you got right, out of 75", min: 0, max: 75, inputmode: "numeric", value: right === null ? null : right }), say = el("p", { role: "status" });
    return el("form", { class: "theirs", novalidate: "", on: { submit: function (e) {
      e.preventDefault();
      var n = input.value.trim() === "" ? NaN : Number(input.value), ok = false;
      LEARN.change(function (s) { ok = LEARN.official(s, n, Date.now()); if (ok) LEARN.did(s, "finra", Date.now()); });
      if (!ok) { say.textContent = "Type a number from 0 to 75."; input.focus(); return; }
      draw();
      document.getElementById("theirs").focus({ preventScroll: true });
    } } }, [el("a", { class: "btn small plain", href: SIE.OFFICIAL, target: "_blank", rel: "noopener" }, "Open FINRA's test"),
      el("span", { class: "score75" }, [el("label", { for: "theirs" }, "I got"), input, "of 75", el("button", { class: "btn small", type: "submit" }, "Save")]), say]);
  }

  // ---------------------------------------------------------------- every topic
  function topics(d) {
    return el("section", { class: "wrap block", "aria-labelledby": "topics" }, [el("h2", { id: "topics" }, "How well you know each topic"),
      el("p", { class: "lead" }, "This counts lesson quizzes, reviews, games and practice exams. Newer answers count more. Open a part to see its lessons."),
      el("div", { class: "topics" }, LEARN.sections(d.st, d.bests, d.now).map(function (s, i) {
        var level = LEARN.level(s.score);
        return el("details", { class: "card topic" }, [
          el("summary", {}, [el("h3", {}, s.name), SIE.chip(level), SIE.meter(s.score || 0, s.name + ": " + SIE.LEVEL[level], level), el("span", { class: "muted" }, s.known + " of " + many(s.total, "lesson") + " started")]),
          el("ul", {}, SECTIONS[i].lessons.map(function (id) {
            var k = LEARN.know(d.st, d.bests, id, d.now), n = LEARN.stars(d.st, d.bests, id);
            return el("li", {}, [el("a", { href: SIE.link(id) }, LESSONS[id].title), n ? SIE.stars(n) : null, SIE.chip(k.level)]);
          }))]);
      }))]);
  }

  // ---------------------------------------------------------------- exam scores over time
  function scores(d) {
    if (!d.past.length) return card("scores", "Practice exam scores", [el("p", {}, "No practice exams yet. Take one any time. It shows you exactly what to study."), row(link("exam.html", "Go to the practice exam"))]);
    var list = d.past.slice().reverse(), box = el("div", { class: "scores" }), tip = el("p", { class: "tip-box", hidden: "" }), s = svg("svg", { role: "group", "aria-label": "Practice exam scores, oldest first" });
    box.append(s, tip);
    function say(p) { return date(p.at) + ": " + p.percent + "%, " + p.right + " right in " + many(p.minutes, "minute"); }
    function paint() {
      var W = box.clientWidth || 480, H = 250, L = 46, R = 24, T = 22, B = 34, n = list.length;
      function X(i) { return n === 1 ? (L + W - R) / 2 : L + 14 + i * (W - L - R - 28) / (n - 1); }
      function Y(v) { return H - B - v / 100 * (H - T - B); }
      function text(x, y, t, cls) { return svg("text", { x: x, y: y, class: cls || "" }, t); }
      s.setAttribute("viewBox", "0 0 " + W + " " + H);
      s.setAttribute("height", H);
      var kids = [];
      [0, 50, 100].forEach(function (v) { kids.push(svg("path", { d: "M" + L + " " + Y(v) + "H" + (W - R), class: "grid-line" }), text(L - 8, Y(v) + 5, v + "%", "end")); });
      kids.push(svg("path", { d: "M" + L + " " + Y(PASS) + "H" + (W - R), class: "base-line" }), text(L - 8, Y(PASS) + 5, PASS + "%", "end strong"), text(W - R, Y(PASS) + 18, "Passing", "end"));
      if (n > 1) kids.push(svg("path", { d: "M" + list.map(function (p, i) { return X(i).toFixed(1) + " " + Y(p.percent).toFixed(1); }).join("L"), class: "curve" }));
      list.forEach(function (p, i) {
        var g = svg("g", { class: "point", tabindex: "0", role: "img", "aria-label": say(p), on: { pointerenter: on, focus: on, pointerleave: off, blur: off } },
          [svg("circle", { cx: X(i), cy: Y(p.percent), r: Math.min(20, n > 1 ? (X(1) - X(0)) / 2 : 20), class: "hit" }), svg("circle", { cx: X(i), cy: Y(p.percent), r: 6 })]);
        function on() { tip.textContent = say(p); tip.hidden = false; tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, X(i) - tip.offsetWidth / 2)) + "px"; tip.style.top = (Y(p.percent) > 74 ? Y(p.percent) - tip.offsetHeight - 14 : Y(p.percent) + 16) + "px"; }
        function off() { tip.hidden = true; }
        kids.push(g);
        if (i === n - 1) kids.push(text(X(i), Y(p.percent) - 14, p.percent + "%", "value mid"));
        if (i === 0 || i === n - 1) kids.push(text(n === 1 ? X(i) : i ? W - R : L, H - 8, date(p.at), n === 1 ? "mid" : i ? "end" : ""));
      });
      s.replaceChildren.apply(s, kids);
    }
    addEventListener("resize", function () { if (box.isConnected) paint(); });
    setTimeout(paint, 0);
    return card("scores", "Practice exam scores", [box, el("details", {}, [el("summary", {}, "See the numbers"), el("table", {}, [el("thead", {}, el("tr", {}, ["Date", "Score", "Right", "Time"].map(function (t) { return el("th", { scope: "col" }, t); }))),
      el("tbody", {}, d.past.map(function (p) { return el("tr", {}, [date(p.at), p.percent + "%", String(p.right), p.minutes + " min"].map(function (t) { return el("td", {}, t); })); }))])])]);
  }

  // ---------------------------------------------------------------- study days: the last five weeks
  function days(d) {
    var today = LEARN.day(d.now), first = today - new Date(d.now).getDay() - 28, run = LEARN.streak(d.st, d.now), n = 0, cells = [], names = [];
    for (var i = 0; i < 7; i++) names.push(el("span", { class: "dow" }, new Date((first + i) * DAY).toLocaleDateString(undefined, { weekday: "narrow", timeZone: "UTC" })));
    for (var t = first; t < first + 35; t++) {
      var on = d.st.days.indexOf(t) >= 0;
      if (on) n += 1;
      cells.push(el("span", { class: (on ? "on" : "") + (t === today ? " today" : "") + (t > today ? " later" : "") }, String(new Date(t * DAY).getUTCDate())));
    }
    return card("days", "Study days", [el("p", {}, run ? el("b", {}, many(run, "day") + " in a row") : "Study today to start a streak."), el("div", { class: "days", role: "img", "aria-label": "You studied on " + many(n, "day") + " in the last five weeks" }, names.concat(cells)),
      el("p", { class: "muted" }, "Miss one day and your streak is safe. Miss two in a row and it starts over.")]);
  }

  // ---------------------------------------------------------------- badges
  function badges(d) {
    var all = GAMES.badges(d.st, d.bests, d.exam), n = all.filter(function (b) { return b.got; }).length;
    return el("section", { class: "wrap block", "aria-labelledby": "badges" }, [el("h2", { id: "badges" }, "Badges"), el("p", { class: "lead" }, n ? "You have " + n + " of " + all.length + "." : "Earn these as you go."),
      el("ul", { class: "badges" }, all.map(function (b) {
        return el("li", { class: b.got ? "got" : "" }, [el("span", { class: "medal", "aria-hidden": "true" }, b.who ? el("img", { src: "art/face-" + b.who + ".webp", alt: "", width: 72, height: 72, loading: "lazy" }) : SIE.icon(b.icon)),
          el("b", {}, b.name), el("small", {}, b.how), el("span", { class: "unseen" }, b.got ? "Earned" : "Not earned yet")]);
      }))]);
  }

  // ---------------------------------------------------------------- moving progress to another browser
  function move() {
    var say = el("div", { class: "say", role: "status" }), file = el("input", { type: "file", accept: ".json,application/json", class: "unseen", tabindex: "-1", "aria-hidden": "true", on: { change: read } });
    var back = button("Load a copy", function () { file.click(); }, "btn small plain");
    function tell(text, kids) { say.replaceChildren(el("p", {}, text)); if (kids) say.append(row(kids)); }
    function sum(p, x) { return many(Object.keys(p).filter(function (id) { return p[id] >= LEARN.PASS; }).length, "lesson") + " passed and " + many((x.past || []).length, "practice exam"); }
    function save() {
      var now = Date.now(), t = new Date(now), name = "sie-town-progress-" + [t.getFullYear(), ("0" + (t.getMonth() + 1)).slice(-2), ("0" + t.getDate()).slice(-2)].join("-") + ".json";
      var url = URL.createObjectURL(new Blob([LEARN.pack({ progress: SIE.bests(), exam: SIE.exam(), learn: SIE.state(), me: SIE.me() }, now)], { type: "application/json" })), a = el("a", { href: url, download: name });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
      tell("Look for " + name + " in your downloads.");
    }
    function read() {
      var f = file.files[0];
      file.value = "";
      if (!f) return;
      (f.size > 8e6 ? Promise.resolve("") : f.text()).then(function (text) {
        var c = LEARN.unpack(text);
        if (!c) return tell("That file isn't a copy of your progress. Pick one whose name starts with sie-town-progress.");
        var yes = button("Replace what's here", function () { load(c); }, "btn small"), no = button("Keep what's here", function () { say.replaceChildren(); back.focus(); }, "btn small plain");
        tell("This copy" + (c.at ? " from " + date(c.at, true) : "") + " has " + sum(c.progress, c.exam) + ". This browser has " + sum(SIE.bests(), SIE.exam()) + ". Loading the copy replaces what's here.", [no, yes]);
        no.focus();
      }, function () { tell("Your browser couldn't read that file. Try picking it again."); });
    }
    function load(c) {
      try {
        localStorage.setItem("sie-progress-v1", JSON.stringify(c.progress));
        localStorage.setItem("sie-exam-v1", JSON.stringify(c.exam));
        localStorage.setItem(LEARN.KEY, JSON.stringify(c.learn));
        localStorage.setItem("sie-me", c.me);
        localStorage.removeItem("sie-spot");
      } catch (e) { return tell("Your browser is blocking saved data, so the copy can't be loaded here."); }
      SIE.shell();
      draw();
      var note = document.querySelector(".say");
      note.replaceChildren(el("p", {}, "Done. Your progress is loaded."));
      note.scrollIntoView({ block: "center" });
    }
    return el("section", { class: "wrap block", "aria-labelledby": "move" }, [el("h2", { id: "move" }, "Back up or move your progress"),
      el("p", {}, "Your progress is saved in this browser only. Save a copy to keep it safe, or to carry on in another browser or on another computer."),
      row([button("Save a copy", save, "btn small plain"), back, file]), say]);
  }

  function draw() {
    var now = Date.now(), st = SIE.state(), exam = SIE.exam(), bests = SIE.bests(), tally = LEARN.tally(st), passed = Object.keys(bests).filter(function (id) { return LESSONS[id] && bests[id] >= LEARN.PASS; }).length;
    var d = { now: now, st: st, exam: exam, bests: bests, past: exam.past, asked: tally.asked || Object.keys(bests).length };
    root.replaceChildren(
      el("div", { class: "wrap title" }, [el("h1", {}, "Your progress"), el("p", {}, !d.asked ? "Finish your first lesson to get this page going." : "You've passed " + passed + " of " + LEARN.order().length + " lessons." + (tally.asked ? " You've answered " + many(tally.asked, "different question") + ", and got " + tally.right + " right the last time you saw them." : ""))]),
      snapshot(d), el("div", { class: "wrap two block" }, [focus(d), ready(d)]), topics(d), el("div", { class: "wrap two block" }, [scores(d), days(d)]), badges(d), move());
  }
  addEventListener("storage", function (e) { if (e.key === null || /^sie-(progress|exam|learn)/.test(e.key)) draw(); });      // changed in another tab
  draw();
  if (location.hash === "#ready") document.getElementById("ready").closest(".card").scrollIntoView({ block: "center" });
})();
