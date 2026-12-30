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
  function reference() {
    var rows = [
      ["bond-yields", "Bond quotes", "A $1,000 corporate bond trades at 140. That means 140% of face value. Its price is 1.40 × $1,000 = $1,400 before accrued interest."],
      ["bond-yields", "Current yield", "A 7% coupon on $1,000 par pays $70 a year. Divide annual interest by market price. At 140, the yield is $70 ÷ $1,400 = 5%."],
      ["options-basics", "Intrinsic value", "For a call, subtract the strike from the stock price. For a put, subtract the stock price from the strike. The minimum is $0."],
      ["options-basics", "Time value", "Subtract intrinsic value from the quoted premium. With the stock at $54, a $50 call priced at $6 has $4 intrinsic value and $2 time value per share."],
      ["margin", "Long margin", "Equity = market value − loan. Buying $10,000 of marginable stock generally requires $5,000 initially under Regulation T. FINRA’s usual maintenance minimum is 25% of current market value. A firm can require more."],
      ["settlement", "Trade and settlement", "A regular stock trade settles one business day after the trade date (T+1). A Friday trade settles Monday if markets are open. A cash settlement trade settles the same day."],
      ["order-types", "Stop and stop-limit", "A triggered stop order becomes a market order, so execution price can vary. A triggered stop-limit order becomes a limit order and could go unfilled."],
      ["order-instructions", "IOC, FOK and AON", "You want 500 shares and 300 are available. Immediate-or-cancel buys 300 now and cancels 200. Fill-or-kill cancels all 500. All-or-none can wait for all 500."]
    ];
    return el("details", { id: "quick", class: "card" }, [
      el("summary", {}, "Quick reference · Formulas and commonly confused rules"),
      el("p", { class: "muted" }, "Choose a topic to open the full lesson."),
      el("dl", { class: "glossary" }, rows.map(function (row) {
        return el("div", {}, [el("dt", {}, el("a", { href: SIE.link(row[0]) + "#read" }, row[1])), el("dd", {}, row[2])]);
      })),
      el("p", { class: "fine" }, [
        "Official FINRA resources · ",
        el("a", { href: "https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam" }, "SIE exam overview"), " · ",
        el("a", { href: SIE.OFFICIAL }, "Practice test"), " · ",
        el("a", { href: "https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210" }, "Margin requirements")
      ])
    ]);
  }
  var quick = reference();
  root.append(el("div", { class: "wrap title" }, [el("h1", {}, "Numbers to know"), el("p", {}, "Review formulas, limits and deadlines before exam day.")]),
    el("div", { class: "wrap cols" }, [desk, el("section", { class: "how", "aria-labelledby": "how" }, [el("h2", { id: "how" }, "How to learn them"),
      el("p", {}, "Drill ten a day instead of reading the list over and over. Having to come up with the answer is what makes it stick."),
      el("p", {}, ["Rules can change. Check ", el("a", { href: "https://www.finra.org/rules-guidance/rulebooks/finra-rules" }, "FINRA’s rulebook"), " for current requirements."])])]),
    el("section", { class: "wrap block", "aria-label": "Final review" }, quick),
    el("section", { class: "wrap block", "aria-labelledby": "all" }, [el("h2", { id: "all" }, "The whole list"), el("label", { class: "tick" }, [hide, "Hide the answers so I can quiz myself"]), sheet]));
  paint();
  if (location.hash === "#go") start(); else lobby();
  function openReference() {
    if (location.hash !== "#quick") return;
    quick.open = true;
    quick.querySelector("summary").focus({ preventScroll: true });
    quick.scrollIntoView({ block: "start" });
  }
  addEventListener("hashchange", openReference);
  openReference();
})();
