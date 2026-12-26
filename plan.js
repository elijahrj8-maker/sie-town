// The study plan: pick an exam day, and see what to do on every day until then. The rules are in learn.js.
(function () {
  "use strict";
  var el = SIE.el, button = SIE.button, many = SIE.many, root = document.getElementById("plan"), DAY = 86400000, YEAR = 366, TIGHT = 180;

  function iso(day) { return new Date(day * DAY).toISOString().slice(0, 10); }
  function time(min) {
    var m = Math.max(5, Math.round(min / 5) * 5), h = Math.floor(m / 60);
    return h ? h + " hr" + (m % 60 ? " " + m % 60 + " min" : "") : m + " min";
  }
  function sum(list) { return list.reduce(function (n, d) { return n + d.minutes; }, 0); }
  function set(end) {
    var ok = false;
    LEARN.change(function (st) { ok = LEARN.aim(st, end, Date.now()); LEARN.settle(st, SIE.bests(), Date.now()); });
    if (ok) { draw(); scrollTo(0, 0); root.querySelector("h1").focus({ preventScroll: true }); }
    return ok;
  }
  function dateForm(label, text, value) {
    var t = LEARN.day(Date.now()), input = el("input", { type: "date", id: "when", min: iso(t + 1), max: iso(t + YEAR), value: value }), say = el("p", { role: "status" });
    return el("form", { class: "when", novalidate: "", on: { submit: function (e) {
      e.preventDefault();
      var day = input.value ? Math.round(Date.parse(input.value + "T00:00:00Z") / DAY) : NaN;
      if (!(day > t) || day > t + YEAR || !set(day)) { say.textContent = "Pick a day between tomorrow and a year from now."; input.focus(); }
    } } }, [el("label", { for: "when" }, label), el("div", { class: "row" }, [input, el("button", { type: "submit", class: "btn" }, text)]), say]);
  }
  function how(hours) {
    return el("section", { class: "how", "aria-labelledby": "how" }, [el("h2", { id: "how" }, "How the plan works"),
      el("p", {}, "About two thirds of the time goes to lessons. The rest goes to practice exams, with a day after each one to fix what you missed. Exam days take over two hours."),
      el("p", {}, "Every day starts with ten minutes of review. If you miss a day, the plan spreads the work over the days you have left."),
      el("p", {}, (hours ? "This plan comes to about " + hours + " hours. " : "") + "Study guides disagree, but many tell beginners to expect 50 to 80 hours. Give the hard topics extra time."),
      el("p", {}, ["New to the site? ", el("a", { href: "how.html" }, "See how it all fits together"), ". The last lesson covers signing up: ", el("a", { href: SIE.link("exam-day") }, LESSONS["exam-day"].title), "."])]);
  }

  function setup(st, bests, now, past) {
    var paces = [[28, "4 weeks"], [42, "6 weeks"], [56, "8 weeks"]].map(function (x) {
      var s = LEARN.tidy(JSON.parse(JSON.stringify(st)));
      LEARN.aim(s, LEARN.day(now) + x[0], now);
      var days = LEARN.schedule(s, bests, now);
      return el("li", {}, button([el("b", {}, x[1]), el("span", {}, "About " + time(sum(days) / days.length) + " a day")], function () { set(LEARN.day(Date.now()) + x[0]); }, "pace"));
    });
    root.replaceChildren(el("div", { class: "wrap title" }, [el("h1", { tabindex: "-1" }, past ? "How did it go?" : "Make a study plan"),
      el("p", {}, past ? "Your exam day has passed. If you're taking it again, set the new date here." : "Tell the site when your exam is, and it tells you what to do each day.")]),
      el("div", { class: "wrap cols" }, [el("div", { class: "desk card" }, [el("h2", {}, "When is your exam?"), dateForm("Exam day", "Make my plan", null),
        el("h2", { class: "or" }, "No date yet?"), el("p", {}, "Pick a pace, and change it whenever you like. If finance is new to you, take 6 weeks or more."), el("ul", { class: "paces" }, paces),
        past ? el("div", { class: "row" }, button("Take the plan away", clear, "btn small plain")) : null]), how()]));
  }
  function clear() { LEARN.change(function (st) { LEARN.aim(st, null, Date.now()); }); draw(); scrollTo(0, 0); }

  function what(d, bests) {                          // one day's work, in words
    if (d.lessons.length) return el("ul", {}, d.lessons.map(function (id) { return el("li", {}, [bests[id] >= SIE.PASS ? SIE.icon("check") : null, el("a", { href: SIE.link(id) }, LESSONS[id].title), bests[id] >= SIE.PASS ? el("span", { class: "unseen" }, " (passed)") : null]); }));
    if (d.exam) return el("p", {}, [el("a", { href: "exam.html" }, "Practice exam"), ", then read why you missed what you missed"]);
    if (d.finra) return el("p", {}, [el("a", { href: "progress.html#ready" }, "FINRA's own practice test"), ", 75 questions on finra.org"]);
    if (d.light) return el("p", {}, ["A light review and the ", el("a", { href: "numbers.html" }, "numbers to know"), ". Get some sleep"]);
    return el("p", {}, [el("a", { href: "review.html?focus=weak" }, "Weak spots"), " and a ", el("a", { href: "numbers.html" }, "numbers drill")]);
  }
  function calendar(days, end, bests, now) {
    var weeks = [], t = LEARN.day(now);
    days.concat({ day: end }).forEach(function (d) {
      var w = Math.floor((d.day - t) / 7);
      (weeks[w] = weeks[w] || []).push(d);
    });
    return el("div", { class: "weeks" }, weeks.map(function (w, i) {
      var work = w.filter(function (d) { return d.minutes; }), n = work.reduce(function (k, d) { return k + d.lessons.length; }, 0), x = work.filter(function (d) { return d.exam; }).length, last = w[w.length - 1].day === end;
      var sums = [n ? many(n, "lesson") : "", x ? many(x, "practice exam") : "", last ? "exam day" : ""].filter(Boolean).join(", ") || "review and practice";
      return el("details", Object.assign({ class: "card topic" }, i ? {} : { open: "" }), [
        el("summary", {}, [el("h3", {}, i ? "Week " + (i + 1) : "This week"), el("span", { class: "muted took" }, work.length ? "About " + time(sum(work)) : ""), el("span", { class: "muted sums" }, sums[0].toUpperCase() + sums.slice(1))]),
        el("ol", {}, w.map(function (d) {
          return el("li", { class: d.day === t ? "now" : "" }, [el("b", {}, d.day === t ? "Today" : SIE.date(d.day, { weekday: "short", month: "short", day: "numeric" })), d.minutes ? what(d, bests) : el("p", {}, [SIE.icon("star"), " Exam day. Good luck!"]), el("span", { class: "muted" }, d.minutes ? time(d.minutes) : "")]);
        }))]);
    }));
  }
  function show(st, bests, now) {
    var p = st.plan, t = LEARN.day(now), n = p.end - t, days = LEARN.schedule(st, bests, now), passed = LEARN.order().filter(function (id) { return bests[id] >= SIE.PASS; }).length, all = LEARN.order().length;
    var rest = Math.round(sum(days) / 60), busy = days.length ? sum(days) / days.length : 0;
    root.replaceChildren.apply(root, [el("div", { class: "wrap title" }, [el("h1", { tabindex: "-1" }, n ? many(n, "day") + " to go" : "It's exam day"),
      el("p", {}, n ? "Your exam is on " + SIE.date(p.end) + ". You've passed " + passed + " of " + all + " lessons." : "Eat something, bring your ID, and answer every question. A guess can only help.")]),
      busy > TIGHT ? el("div", { class: "wrap" }, el("p", { class: "note" }, "This is a tight plan, at about " + time(busy) + " a day. If you can move your exam later, do it.")) : null,
      el("div", { class: "wrap cols" }, [el("div", {}, [days.length ? calendar(days, p.end, bests, now) : null, el("p", { class: "muted fine" }, "Times are estimates for someone new to finance. Lessons are counted at 12 minutes each, for the video, the reading and the quiz.")]),
        el("div", {}, [el("section", { class: "card", "aria-labelledby": "change" }, [el("h2", { id: "change" }, "Change your plan"), dateForm("Exam day", "Save", iso(p.end)), button("Take the plan away", clear, "quiet")]), how(rest)])])].filter(Boolean));
  }
  function draw() {
    var now = Date.now(), st = SIE.state(), bests = SIE.bests(), a = LEARN.agenda(st, bests, now);
    if (!a || a.over) setup(st, bests, now, !!a); else show(st, bests, now);
  }
  addEventListener("storage", function (e) { if (e.key === null || /^sie-(progress|learn)/.test(e.key)) draw(); });      // changed in another tab
  addEventListener("pageshow", function (e) { if (e.persisted) draw(); });
  draw();
})();
