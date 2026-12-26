// Definition cards: see the term, say what it means, flip, and mark whether you knew it. Ones you didn't come back. The rules are in learn.js and games2.js.
(function () {
  "use strict";
  var el = SIE.el, button = SIE.button, many = SIE.many, C = GAMES.cards, root = document.getElementById("cards"), desk = el("div", { class: "desk card" });
  var one = Object.prototype.hasOwnProperty.call(LESSONS, SIE.param("lesson") || "") ? SIE.param("lesson") : null, pick = one ? "one" : "all", back = SIE.kept("sie-cards") === "back";
  var every = LEARN.deck(LEARN.tidy(null), {}, {}, 0, Math.random).sort(function (a, b) { return name(a).localeCompare(name(b)); });

  function name(k) { return LEARN.term(k)[0]; }
  function lesson(k) { return k.slice(0, k.lastIndexOf(":")); }
  function want() { return pick === "one" ? { id: one } : pick === "missed" ? { missed: true } : pick === "all" ? {} : { part: Number(pick) }; }
  function deck() { return LEARN.deck(SIE.state(), SIE.bests(), want(), Date.now(), Math.random); }
  function known() { var st = SIE.state(), a = st.a; return every.filter(function (k) { return a[k] && !LEARN.wrong(st, k); }).length; }

  function lobby() {
    var missed = LEARN.deck(SIE.state(), SIE.bests(), { missed: true }, Date.now(), Math.random).length, n = known(), side = el("input", { type: "checkbox", on: { change: function () { back = side.checked; SIE.keep("sie-cards", back ? "back" : "front"); } } });
    side.checked = back;
    var choices = (one ? [["one", LESSONS[one].title]] : []).concat([["all", "All topics"]], SECTIONS.map(function (s, i) { return [String(i), s.name]; }), missed ? [["missed", "Only the " + missed + " I missed"]] : []);
    if (pick === "missed" && !missed) pick = "all";
    desk.replaceChildren(el("fieldset", { class: "pills" }, [el("legend", {}, "Which cards?")].concat(choices.map(function (x) {
      var input = el("input", { type: "radio", name: "part", value: x[0], on: { change: function () { pick = x[0]; } } });
      input.checked = x[0] === pick;
      return el("label", {}, [input, el("span", {}, x[1])]);
    }))), el("label", { class: "tick" }, [side, "Show me the meaning, and I'll name the term"]),
      el("p", {}, n ? "You knew " + n + " of " + every.length + " terms the last time you saw them." : "There are " + every.length + " terms, " + C.HAND + " at a time."), SIE.meter(n / every.length, n + " of " + every.length + " known"), el("div", { class: "row" }, button("Start flipping", start)));
  }
  function start() {
    var hand = C.start(deck()), marks = [], tops = {};
    if (!hand.of) return lobby();
    show(true);
    function show(focus) {
      if (C.over(hand)) return end();
      var k = hand.left[0], t = LEARN.term(k), seen = tops[k] !== undefined, open = false;
      var card = button("", flip, "flip big-card"), trail = el("div", {}, SIE.dots(hand.of, seen ? -1 : marks.length, marks));
      var no = button("Not yet", function () { mark(false); }, "btn plain"), yes = button("I knew it", function () { mark(true); }), ask = el("div", { class: "row marks" }, [no, yes]), hint = el("p", { class: "muted under-card" }, back ? "Which term is it? Say it, then flip the card." : "Say what it means out loud, then flip the card.");
      card.append(el("span", { class: "front" + (back ? " long" : "") }, back ? t[1] : t[0]), el("span", { class: "back" }, [el("b", {}, t[0]), t[1]]));
      card.setAttribute("aria-expanded", "false");
      card.querySelector(".back").setAttribute("aria-hidden", "true");
      ask.hidden = true;
      desk.replaceChildren(trail, el("p", { class: "count" }, seen ? "Once more" : "Card " + (marks.length + 1) + " of " + hand.of), card, hint, ask, el("p", { class: "muted from-lesson" }, ["From ", el("a", { href: SIE.link(lesson(k)) }, LESSONS[lesson(k)].title)]));
      if (focus) { card.focus({ preventScroll: true }); SIE.toTop(desk); }
      addEventListener("keydown", keys);
      function keys(e) {
        if (!card.isConnected) return removeEventListener("keydown", keys);
        if (!open || e.metaKey || e.ctrlKey || e.altKey) return;
        if (e.key === "1" || e.key === "ArrowLeft") mark(false); else if (e.key === "2" || e.key === "ArrowRight") mark(true);
      }
      function flip() {
        var on = card.getAttribute("aria-expanded") !== "true";
        card.setAttribute("aria-expanded", String(on));
        card.querySelector(".back").setAttribute("aria-hidden", String(!on));
        card.querySelector(".front").setAttribute("aria-hidden", String(on));
        if (open) return;
        open = true;
        hint.textContent = "Did you know it? Be honest, it only helps you.";
        ask.hidden = false;
        yes.focus({ preventScroll: true });
      }
      function mark(knew) {
        removeEventListener("keydown", keys);
        C.mark(hand, knew);
        LEARN.change(function (st) { LEARN.answer(st, k, knew, Date.now(), true); });
        if (!seen) { tops[k] = knew; marks.push(knew); }
        show(true);
      }
    }
    function end() {
      LEARN.change(function (st) { LEARN.did(st, "cards", Date.now()); });
      SIE.shell();
      var miss = hand.missed.length;
      SIE.result(SIE.me(), miss > hand.of / 2 ? "talk" : "joy", miss ? "You knew " + hand.knew + " of " + hand.of + " right away" : "You knew all " + hand.of, [
        miss ? el("div", {}, [el("p", {}, "These come back in your daily review, as questions:"), el("dl", { class: "terms-list" }, hand.missed.map(function (k) { return el("div", {}, [el("dt", {}, name(k)), el("dd", {}, LEARN.term(k)[1])]); }))]) : el("p", {}, "They'll come back as questions in about a week, to make sure."),
        el("div", { class: "row" }, [button(C.HAND + " more", start), button("Change cards", lobby, "btn plain"), one ? el("a", { class: "btn plain", href: SIE.link(one) }, "Back to the lesson") : null])]).show(desk);
      if (!miss) SIE.confetti();
    }
  }

  // ---------------------------------------------------------------- every term, A to Z
  var list = el("dl", { class: "glossary" }), none = el("p", { class: "muted", role: "status" }), find = el("input", { type: "search", id: "word", placeholder: "Try: yield, margin, call", autocomplete: "off", on: { input: paint } });
  function paint() {
    var w = find.value.trim().toLowerCase(), got = every.filter(function (k) { var t = LEARN.term(k); return !w || t[0].toLowerCase().indexOf(w) >= 0 || (w.length > 2 && t[1].toLowerCase().indexOf(w) >= 0); });
    if (w) got.sort(function (a, b) { return (name(a).toLowerCase().indexOf(w) < 0) - (name(b).toLowerCase().indexOf(w) < 0); });
    list.replaceChildren.apply(list, got.map(function (k) { return el("div", {}, [el("dt", {}, name(k)), el("dd", {}, [LEARN.term(k)[1] + " ", el("a", { href: SIE.link(lesson(k)), "aria-label": "Lesson: " + LESSONS[lesson(k)].title }, "Lesson")])]); }));
    none.textContent = !w ? "" : got.length ? many(got.length, "term") : "No term matches that. Try a shorter word.";
  }
  root.append(el("div", { class: "wrap title" }, [el("h1", {}, "Definition cards"), el("p", {}, "Every term in the lessons. Say what it means before you flip the card.")]),
    el("div", { class: "wrap cols" }, [desk, el("section", { class: "how", "aria-labelledby": "how" }, [el("h2", { id: "how" }, "Get the most out of them"),
      el("p", {}, "Say the answer out loud first. Reading both sides feels like learning, but having to come up with it is what makes it stick."),
      el("p", {}, "Ones you didn't know come back a few cards later, and again in your daily review."),
      el("p", {}, "Marking a card \u201cI knew it\u201d doesn't change your topic levels. Only questions do that.")])]),
    el("section", { class: "wrap block", "aria-labelledby": "az" }, [el("h2", { id: "az" }, "Every term, A to Z"), el("div", { class: "find" }, [el("label", { for: "word" }, "Find a term"), el("span", { class: "field" }, [SIE.icon("search"), find]), none]), el("div", { class: "card" }, list)]));
  paint();
  if (location.hash === "#go") start(); else lobby();
})();
