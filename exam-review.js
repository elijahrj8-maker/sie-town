// A completed exam keeps its original picks. Follow-ups are ordinary study
// questions, stored with learning progress and never scored as another exam.
SIE.examReview = function (x, target, address, filter) {
  "use strict";
  var el = SIE.el, button = SIE.button, all = [], missed = [], guesses = [];
  x.items.forEach(function (it, i) {
    all.push(i);
    if (x.picks[i] !== EXAM.ask(it).c) missed.push(i);
    if (EXAM.guessed(x, i)) guesses.push(i);
  });
  var filters = [["Missed", missed], ["Guessed", guesses], ["All", all]];
  var group = filters[filter] && filters[filter][1].includes(target) ? filters[filter] : filters.find(function (f) { return target === null ? f[1].length : f[1].includes(target); }) || filters[2];
  var tabs = el("div", { class: "review-tabs", role: "group", "aria-label": "Filter answers" });
  var nav = el("div", { class: "review-nav" }), card = el("article", { class: "card review-item" });
  var box = el("section", { class: "wrap block coaching", tabindex: "-1", "aria-label": "Exam review" }, [
    el("h2", {}, "Exam review"),
    guesses.length ? el("p", {}, "You marked " + guesses.length + (guesses.length === 1 ? " guess" : " guesses") + ". " +
      (guesses.length - guesses.filter(function (i) { return missed.includes(i); }).length) + " correct. Correct guesses count toward your score and come back in daily review.") : null,
    tabs, nav, card
  ]);
  filters.forEach(function (f) {
    var b = button(f[0] + " · " + f[1].length, function () { group = f; draw(f[1][0]); }, "review-tab");
    b.disabled = !f[1].length;
    tabs.append(b);
  });

  function draw(i, focus) {
    var it = x.items[i], q = EXAM.ask(it), id = q.see || it[0], key = EXAM.key(it);
    var guide = (window.EXAM_GUIDE || {})[key], mine = x.picks[i], right = mine === q.c, guess = EXAM.guessed(x, i);
    var list = group[1], at = list.indexOf(i);
    var title = el("h3", { tabindex: "-1" }, q.q);
    Array.from(tabs.children).forEach(function (b, n) { b.setAttribute("aria-pressed", String(group === filters[n])); });
    var prev = button("← Prev", function () { draw(list[at - 1], true); }, "btn plain small");
    var next = button("Next →", function () { draw(list[at + 1], true); }, "btn plain small");
    prev.disabled = !at;
    next.disabled = at === list.length - 1;
    var jump = el("select", { "aria-label": "Review question", on: { change: function () { draw(Number(jump.value), true); } } },
      list.map(function (index) { return el("option", { value: index }, "Question " + (index + 1)); }));
    jump.value = String(i);
    nav.replaceChildren(prev, jump, next);
    function choice(n) { return n === null ? "Left blank" : "ABCD"[it[2].indexOf(n)] + " · " + q.a[n]; }
    function pick(n, text, ok) {
      return el("div", { class: "review-pick " + (ok ? "yes" : "no") }, [
        el("span", {}, [SIE.icon(ok ? "check" : "cross"), text]), el("b", {}, choice(n))
      ]);
    }
    function reason(n) { return guide && guide.notes[n - 1]; } // exam-only keys always use c = 0
    var rest = it[2].filter(function (n) { return n !== mine && n !== q.c; });
    var more = el("details", { class: "reasons" }, [el("summary", {}, guide ? "Why the other choices don’t work" : "Other choices")].concat(
      rest.map(function (n) { return el("div", {}, [el("b", {}, choice(n)), el("p", {}, reason(n))]); })));
    var mode = x.mini ? "mini" : "results", track = filters.indexOf(group);
    var hashForQuestion = "#" + mode + "-" + (i + 1) + "-" + track;
    var lesson = SIE.link(id) + "&exam=" + (i + 1) + "&view=" + mode + "&filter=" + track;
    function link(hash, label, icon) {
      return el("a", { class: "btn plain small", href: lesson + "#" + hash, on: { click: function () { address(hashForQuestion); } } },
        [SIE.icon(icon), label]);
    }
    // A mini exam uses a practice item. Reuse its reading link, not an exam answer.
    var topic = guide;
    if (x.mini) {
      var related = Object.keys(EXAM_GUIDE).find(function (k) {
        if (EXAM_GUIDE[k].practice !== it[1]) return false;
        var parts = k.split(":");
        return (EXAM.ask(parts).see || parts[0]) === id;
      });
      if (related) topic = EXAM_GUIDE[related];
    }
    var help = el("div", { class: "review-links" }, [
      link(topic ? topic.read : "read", "Read the rule", "book"),
      topic && topic.activity ? link("example", "Try the activity", "desk") : null
    ]);
    var coach = id.startsWith("bond-") ? "zoe" : id.includes("option") ? "jax" : "mia";
    var steps = guide && guide.steps;
    card.replaceChildren(
      el("div", { class: "review-topic" }, [el("span", {}, LESSONS[id].title), el("span", {}, (at + 1) + " of " + list.length)]),
      title,
      el("div", { class: "review-picks" }, [
        right ? null : pick(mine, guess ? "Your guess" : "Your answer", false),
        pick(q.c, right ? (guess ? "Correct guess" : "Your answer · Correct") : "Correct answer", true)
      ]),
      el("div", { class: "coach" }, [el("img", { src: "art/face-" + coach + ".webp", width: 44, height: 44, alt: "" }),
        el("b", {}, right && guess ? "Why your guess works" : right || mine === null ? "Why it works" : "Check your choice")]),
      el("p", {}, [!right && mine !== null && reason(mine) ? el("strong", {}, reason(mine) + " ") : null,
        steps ? steps.intro : q.why]),
      more, help);
    if (steps) more.before(el("div", { class: "work" }, steps.rows.map(function (row) {
      return el("div", {}, [el("span", {}, row[0]), el("b", {}, row[1])]);
    })));
    if (guide) {
      var practice = el("div", { class: "followup" });
      practice.append(button("Try another question", function () {
        var practiceKey = id + ":" + guide.practice;
        var follow = LEARN.question(practiceKey, Math.random);
        var task = SIE.ask(follow, { count: "Practice · Your exam score stays the same", lesson: false, done: function (correct) {
          var now = Date.now();
          LEARN.change(function (st) {
            LEARN.answer(st, practiceKey, correct, now);
            if (!right || guess) {
              var tomorrow = LEARN.day(now) + 1;
              if (correct) {
                var record = st.a[practiceKey];
                record[2] = 1;
                record[3] = tomorrow;
              }
              if (guide.later) {
                var later = id + ":" + guide.later;
                if (!st.a[later] && !st.follow[later]) st.follow[later] = tomorrow;
              }
            }
          });
          SIE.shell();
          var recap = "Exam · " + (right ? "Correct" : "Missed") + (guess ? " (guessed)" : "") + "   /   Practice · " + (correct ? "Correct" : "Missed");
          return el("div", { class: "mini-recap" }, [
            el("b", {}, recap),
            el("p", {}, !correct ? "Try this again in daily review." : !right || guess ? "Check this topic again in tomorrow’s review." : "Keep going with your review."),
            next.disabled ? el("a", { class: "btn small", href: "review.html" }, "Daily review") :
              button("Next in review →", function () { draw(list[at + 1], true); }, "btn small")
          ]);
        } });
        practice.replaceChildren(task);
        task.focusTitle();
        practice.scrollIntoView({ block: "start" });
      }));
      card.append(practice);
    }
    if (box.isConnected) {
      address(hashForQuestion);
      if (focus) title.focus({ preventScroll: true });
      tabs.scrollIntoView({ block: "start" });
    }
  }
  draw(group[1].includes(target) ? target : group[1][0]);
  return box;
};
