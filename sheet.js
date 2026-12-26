// Numbers to know: a drill of ten, and the whole list to read or to quiz yourself with. The cards are in numbers.js.
(function () {
  "use strict";
  var el = SIE.el, button = SIE.button, root = document.getElementById("numbers"), desk = el("div", { class: "desk card" });

  function lobby() {
    var all = LEARN.order().reduce(function (n, id) { return n + (NUMBERS[id] || []).length; }, 0), st = SIE.state(), known = Object.keys(st.a).filter(function (k) { return /:n\d+$/.test(k) && !LEARN.wrong(st, k); }).length;
    desk.replaceChildren(el("h2", {}, "Ten at a time"), el("p", {}, known ? "You got " + known + " of " + all + " right the last time you saw them. Ones you missed come first." : "There are " + all + " in all. Any you miss join your daily review."), SIE.meter(known / all, known + " of " + all + " known"),
      el("div", { class: "row" }, button("Drill ten numbers", start)));
  }
  function start() {
    SIE.run(desk, LEARN.drill(SIE.state(), Math.random), { focus: true, again: true, end: function (r) {
      LEARN.change(function (s) { LEARN.did(s, "numbers", Date.now()); });
      SIE.shell();
      var miss = r.missed.length;
      SIE.result(SIE.me(), miss < 4 ? "joy" : "talk", miss ? "You got " + r.right + " of " + r.of + " on the first try" : "All ten on the first try", [
        el("p", {}, miss ? "The ones you missed come back in your daily review." : "They'll wait longer before they come back."),
        el("div", { class: "row" }, [button("Ten more", start), el("a", { class: "btn plain", href: "index.html" }, "Back to town")])]).show(desk);
      if (!miss) SIE.confetti();
    } });
  }

  var hide = el("input", { type: "checkbox", on: { change: paint } }), sheet = el("div", { class: "sheets" });
  function paint() {
    sheet.replaceChildren.apply(sheet, NUMBER_GROUPS.map(function (name, g) {
      var rows = [];
      LEARN.order().forEach(function (id) { (NUMBERS[id] || []).forEach(function (c) { if (c.g === g) rows.push([id, c]); }); });
      rows.sort(function (a, b) { return a[1].p - b[1].p; });                  // the order they were written in, so related ones sit together
      return el("section", { class: "card", "aria-labelledby": "g" + g }, [el("h3", { id: "g" + g }, name), el("dl", {}, rows.map(function (x) {
        var c = x[1], answer = el("dd");
        function show() { answer.replaceChildren(el("b", {}, c.a[c.c]), el("small", {}, [c.why + " ", el("a", { href: SIE.link(x[0]), "aria-label": "Lesson: " + LESSONS[x[0]].title }, "Lesson")])); }
        if (hide.checked) answer.append(button("Show", function () { show(); answer.setAttribute("tabindex", "-1"); answer.focus({ preventScroll: true }); }, "btn small plain")); else show();
        return el("div", {}, [el("dt", {}, c.q), answer]);
      }))]);
    }));
  }
  root.append(el("div", { class: "wrap title" }, [el("h1", {}, "Numbers to know"), el("p", {}, "The limits, percentages and deadlines the exam likes to ask about.")]),
    el("div", { class: "wrap cols" }, [desk, el("section", { class: "how", "aria-labelledby": "how" }, [el("h2", { id: "how" }, "How to learn them"),
      el("p", {}, "Drill ten a day instead of reading the list over and over. Having to come up with the answer is what makes it stick."),
      el("p", {}, "Rules change. Most of these were checked against official sources in December 2026.")])]),
    el("section", { class: "wrap block", "aria-labelledby": "all" }, [el("h2", { id: "all" }, "The whole list"), el("label", { class: "tick" }, [hide, "Hide the answers so I can quiz myself"]), sheet]));
  paint();
  if (location.hash === "#go") start(); else lobby();
})();
