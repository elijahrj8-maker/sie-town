// The daily review: what's due today, missed ones until they're right. Also practice on one weak topic (?focus=lesson) or on several (?focus=weak).
(function () {
  "use strict";
  var el = SIE.el, many = SIE.many, root = document.getElementById("review"), focus = SIE.param("focus"), now = Date.now();
  var st = SIE.state(), bests = SIE.bests(), one = LESSONS[focus] ? focus : null, weak = LEARN.weak(st, bests, now), mixed = focus === "weak" && weak.length > 0;
  var desk = el("div", { class: "desk card" });

  function end(r) {
    LEARN.change(function (s) { LEARN.did(s, one || mixed ? "weak" : "review", Date.now()); });
    SIE.shell();
    var good = r.right / r.of, miss = r.missed.length, s = SIE.state(), k = one && LEARN.know(s, SIE.bests(), one, Date.now()), later = LEARN.due(s, Date.now()).length;
    SIE.result(SIE.me(), good >= .6 ? "joy" : "talk", miss ? "You got " + r.right + " of " + r.of + " on the first try" : "All " + r.of + " right on the first try", [
      el("p", {}, miss ? "Then you fixed " + (miss === 1 ? "the one you missed. It comes" : (miss === 2 ? "both" : "all " + miss) + " misses. They come") + " back tomorrow to make sure." : "These will wait longer before they come back."),
      one ? el("p", { class: "status" }, [SIE.chip(k.level), el("span", {}, LESSONS[one].title)]) : null,
      one ? null : SIE.rewatch(r.missed),
      el("div", { class: "row" }, one ? [el("a", { class: "btn", href: "index.html" }, "Back to town"), SIE.button("Practice it again", function () { st = SIE.state(); start(); }, "btn plain"), el("a", { class: "btn plain", href: SIE.link(one) }, "Watch the video")]
        : [later ? SIE.button("Keep going: " + later + " more due", function () { location.href = "review.html"; }) : el("a", { class: "btn", href: "index.html" }, "Back to town"), el("a", { class: "btn plain", href: "games.html" }, "Play a game")])
    ]).show(desk);
    if (good === 1) SIE.confetti();
  }
  function start() {
    var keys = one ? LEARN.practice(st, one, Math.random) : mixed ? LEARN.practice(st, weak.slice(0, 4).map(function (w) { return w.id; }), Math.random) : LEARN.review(st, bests, now, Math.random);
    SIE.run(desk, keys, { focus: true, again: true, end: end });
  }

  function card(title, text, kids) { desk.replaceChildren(el("h2", {}, title), el("p", {}, text), el("div", { class: "row" }, kids)); }
  function open() {
    if (one || mixed) return start();
    var due = LEARN.due(st, now), n = due.length && LEARN.review(st, bests, now, Math.random).length, first = LEARN.order()[0];
    if (!Object.keys(bests).length && !Object.keys(st.a).length) return card("Nothing to review yet", "Finish your first lesson, and its questions will start coming back here on the right days.", el("a", { class: "btn", href: SIE.link(first) }, "Start the first lesson"));
    if (n && location.hash === "#go") return start();
    if (n) return card(many(n, "question") + " for today", (due.length > n ? "You have " + due.length + " due, and these are the most important. " : "") + "It takes about " + many(Math.max(1, Math.ceil(n / 2)), "minute") + ". Anything you miss comes back until you get it right.", SIE.button("Start today's review", start));
    var soon = Object.keys(st.a).map(function (k) { return st.a[k][3]; }).sort(function (a, b) { return a - b; })[0], days = soon - LEARN.day(now);
    card("You're all caught up", soon ? "The next questions come back " + (days <= 1 ? "tomorrow" : "in " + days + " days") + ". Want extra practice anyway?" : "Want some extra practice?", [SIE.button("Practice a few more", start), el("a", { class: "btn plain", href: "index.html" }, "Back to town")]);
  }
  root.append(el("div", { class: "wrap title" }, [el("h1", {}, one ? "Practice: " + LESSONS[one].title : mixed ? "Practice your weak spots" : "Daily review"),
    el("p", {}, one ? "Questions you missed come first." : mixed ? "A mix of the topics you've had the most trouble with." : "A few questions a day, right before you'd forget them.")]),
    el("div", { class: "wrap cols" }, [desk, el("section", { class: "how", "aria-labelledby": "how" }, [el("h2", { id: "how" }, "Why questions come back"),
      el("p", {}, "Pulling an answer out of your head, then doing it again days later, helps you remember far longer than rereading."),
      el("p", {}, "A question you know comes back in a week, then two weeks, then a month. One you missed comes back the same day, the next day, then after 3 days, until it sticks."),
      el("h2", {}, "Numbers to know"), el("p", {}, "The exam loves limits, percentages and deadlines."), el("a", { class: "btn small plain", href: "numbers.html" }, "See and drill the numbers"),
      el("h2", { class: "or" }, "Definition cards"), el("p", {}, "Every term in the lessons, on cards you flip."), el("a", { class: "btn small plain", href: "cards.html" }, "Flip some cards")])]));
  open();
})();
