// Hands-on tasks in the Read step. Keep the student's work local to this card.
(function () {
  "use strict";
  var el = SIE.el, svg = SIE.svg, icon = SIE.icon, button = SIE.button;
  function div(cls, items) { return el("div", { class: "st-" + cls }, items); }
  function label(text) { return el("span", {}, text); }
  function bold(text) { return el("b", {}, text); }
  function title(text) { return el("h3", {}, text); }
  function prompt(text) { return el("p", { class: "st-prompt" }, text); }
  function status() { return el("p", { class: "st-message", role: "status" }); }
  function money(n) { return (n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US"); }
  function action(text, fn) { return button(text, fn, "st-action"); }
  function pair(name, value) { return div("pair", [label(name), bold(value)]); }
  function repeat(n, fn) { return Array.from({ length: n }, function (_, i) { return fn(i); }); }

  // The ticket uses the concert analogy from the video. Coins are interchangeable.
  window.lessonExample.registerScene("options-basics", function (done) {
    var count = 0, hint = status(), intrinsic = bold("$0"), time = bold("$6");
    var tiles = repeat(6, function (i) {
      var coin = button("$1", function () {
        var selected = coin.getAttribute("aria-pressed") !== "true";
        coin.setAttribute("aria-pressed", String(selected));
        count += selected ? 1 : -1;
        intrinsic.textContent = money(count);
        time.textContent = money(6 - count);
        hint.textContent = "";
      }, "st-coin");
      coin.setAttribute("aria-label", "Count dollar " + (i + 1) + " as intrinsic value");
      coin.setAttribute("aria-pressed", "false");
      return coin;
    });
    var check = action("Check my split", function () {
      if (count !== 4) {
        hint.textContent = count > 4 ? "Too much. Exercising saves only the difference between $54 and $50." :
          "Jax can buy for $50 instead of $54. Tap one coin for each dollar he saves.";
        return;
      }
      hint.textContent = "";
      tiles.forEach(function (t) { t.disabled = true; });
      check.replaceWith(expire);
      expire.focus({ preventScroll: true });
      done("At purchase, the $6 premium included $4 of intrinsic value and $2 of time value. Only intrinsic value remains at expiration.");
    });
    var expire = action([icon("clock"), "Go to expiration"], function () {
      var end = root.classList.toggle("st-expired");
      expire.replaceChildren(icon("clock"), end ? "Back to purchase" : "Go to expiration");
      time.textContent = end ? "$0" : "$2";
      hint.textContent = end ? "Same $54 stock. The call is worth $4 now. Jax paid $6, so he loses $2 per share." :
        "At purchase, $4 intrinsic + $2 time value = $6.";
    });
    var ticket = div("ticket", [
      div("admit", [label("SIE TOWN  /  ADMIT ONE"), label("No. 047")]),
      div("ticket-face", [div("pass", [title("Jax’s $50 call"), label("Right to buy at $50")]), div("jax")]),
      div("stub", [pair("Stock now", "$54"), pair("Paid", "$6"), div("barcode")])
    ]);
    var root = div("night", [
      ticket, prompt(["Tap the dollars that represent ", bold("intrinsic value"), ". The rest is time value."]),
      div("coins", tiles),
      div("tally", [div("in", [label("Intrinsic"), intrinsic]), div("tv", [label("Time value"), time])]),
      hint, check
    ]);
    return root;
  });

  // Students choose an expiration price on the payoff line itself, then test the pin.
  window.lessonExample.registerScene("call-options", function (done) {
    var ex = this, range = ex.range, spot = 37, hint = status();
    var price = bold(""), net = bold(""), marker = svg("g", {}, [
      svg("path", { d: "M0 0", stroke: "#9dc6f2", "stroke-dasharray": "3 4" }),
      svg("circle", { r: 12, fill: "#fff", opacity: ".18" }),
      svg("circle", { r: 6, fill: "#ffd34e", stroke: "#fff", "stroke-width": 2 })
    ]);
    function x(n) { return 18 + 18 * (n - range.min); }
    function y(n) { return 105 - 11 * ex.profit(n); }
    var line = svg("polyline", { points: [34, 40, 50].map(function (p) { return x(p) + "," + y(p); }).join(" "),
      fill: "none", "stroke-width": 4, stroke: "#68edc5", "stroke-linecap": "round" });
    var chart = svg("svg", { viewBox: "0 0 324 164", "aria-hidden": "true" }, [
      svg("path", { d: "M18 105H306V17L162 105Z", fill: "#21d4b9", opacity: ".15" }),
      svg("path", { d: "M18 105H162L126 127H18Z", fill: "#ff8977", opacity: ".3" }),
      svg("path", { d: "M18 105H306", stroke: "#c1dcf4", "stroke-dasharray": "5 5" }),
      svg("text", { x: 18, y: 97 }, "$0 net"), line, marker
    ]);
    [34, 38, 42, 46, 50].forEach(function (n) { chart.append(svg("text", { x: x(n), y: 155, "text-anchor": "middle" }, money(n))); });
    var track = el("input", { type: "range", min: range.min, max: range.max, step: 1, value: spot, "aria-label": "Stock price at expiration" });
    function update() {
      spot = track.valueAsNumber;
      marker.setAttribute("transform", "translate(" + x(spot) + " " + y(spot) + ")");
      marker.firstChild.setAttribute("d", "M0 0V" + (137 - y(spot)));
      price.textContent = money(spot);
      net.textContent = money(ex.profit(spot) * 100);
      net.className = ex.profit(spot) < 0 ? "st-loss" : "st-positive";
      hint.textContent = "";
      track.setAttribute("aria-valuetext", price.textContent + " stock, " + net.textContent + " net per contract");
    }
    track.addEventListener("input", update);
    // A tap on the graph itself also sets the closing price.
    chart.addEventListener("click", function (e) {
      var point = new DOMPoint(e.clientX, e.clientY).matrixTransform(chart.getScreenCTM().inverse());
      track.value = range.min + Math.round((point.x - 18) / 18);
      update();
    });
    update();
    var pin = action("Pin my break-even", function () {
      if (ex.profit(spot) !== 0) {
        hint.textContent = spot < 42 ? "Move right. The call needs to earn back the full $2 premium." : "That’s already a profit. Move left toward the $0 line.";
        return;
      }
      hint.textContent = "Break-even pinned at $42.";
      pin.disabled = true;
      chart.append(svg("circle", { cx: x(spot), cy: y(spot), r: 9, fill: "none", stroke: "#ffd34e", "stroke-width": 2 }));
      done("Strike plus premium gives $42. Between $40 and $42 the call has value, but Kai still loses money.");
    });
    return div("ticker", [title("Find the break-even point"),
      prompt("Kai paid $2 a share for a $40 call. Move the dot until he breaks even at expiration."),
      div("readout", [div("quote", [label("Stock price"), price]), div("quote", [label("Net · 100 shares"), net])]),
      chart, track, hint, pin]);
  });

  window.lessonExample.registerScene("put-options", function (done) {
    var units = 100, strike = 30, premium = 2, market = 26;
    var ledger = div("ledger"), total = bold("$0"), hint = status(), actions = div("stamps"), step = 0, balance = 0;
    var rows = [["Sell the put", units * premium], ["Buy 100 shares at $30", -units * strike], ["Sell 100 shares at $26", units * market]];
    var request = prompt("");
    var questions = ["You sell a $30 put for $2 a share. Does the premium come in or go out?",
      "The stock ends at $26. You’re assigned and must buy 100 shares at $30. Which way does the cash go?",
      "You immediately sell all 100 shares at the market price of $26. Which way does the cash go?"];
    function post(incoming) {
      var row = rows[step];
      if ((row[1] > 0) !== incoming) {
        hint.textContent = ["The seller collects the premium.", "On assignment the put seller pays the strike price.", "You’re selling the stock now. The buyer pays you."][step];
        return;
      }
      step++;
      balance += row[1];
      total.textContent = money(balance);
      ledger.append(div("entry", [label(row[0]), bold((incoming ? "+" : "") + money(row[1]))]));
      hint.textContent = "";
      if (step === rows.length) {
        request.textContent = "Trade closed. The $400 stock loss used up the $200 premium and another $200.";
        actions.replaceChildren(div("closed", "SETTLED"));
        done("The seller lost $2 per share. Subtract the $2 premium from the $30 strike to find the $28 break-even price.");
      } else request.textContent = questions[step];
    }
    request.textContent = questions[0];
    actions.append(button("Cash in", function () { post(true); }, "st-incoming"), button("Cash out", function () { post(false); }, "st-outgoing"));
    return div("clerk", [title("Balance the put seller’s books"),
      div("book", [div("booktop", [bold("CASH JOURNAL"), label("1 contract · No fees")]), ledger, div("sum", [label("Net cash flow"), total])]),
      request, hint, actions]);
  });

  // Each layer is $500. The towers move in opposite directions without changing the total.
  window.lessonExample.registerScene("diversification", function (done) {
    var units = 14, stocks = div("units"), bonds = div("units"), stockValue = bold(""), bondValue = bold("");
    var goal = status(), stockPile = div("tower", [stockValue, stocks, label("Stocks")]), bondPile = div("tower", [bondValue, bonds, label("Bonds")]);
    function move(delta) {
      units = Math.min(20, Math.max(0, units + delta));
      stockValue.textContent = units * 5 + "%";
      bondValue.textContent = 100 - units * 5 + "%";
      [stocks, bonds].forEach(function (node, i) {
        var n = i ? 20 - units : units;
        node.style.setProperty("--count", n);
        node.setAttribute("aria-label", money(n * 500));
        node.title = money(n * 500);
      });
      toStock.disabled = units === 20;
      toBond.disabled = units === 0;
      goal.textContent = money(units * 500) + " in stocks  ·  " + money((20 - units) * 500) + " in bonds";
      if (units === 12 && delta) done("Moving $1,000 from stocks into bonds restores the 60/40 mix. Nora still has $10,000 in total.");
      target.classList.toggle("st-on-target", units === 12);
    }
    var target = div("target", "Target  ·  60% stocks / 40% bonds");
    var toStock = button("← To stocks", function () { move(1); }, "st-stock-buy");
    var toBond = button("To bonds →", function () { move(-1); }, "st-bond-buy");
    move(0);
    return div("district", [title("Rebuild Nora’s portfolio"), target,
      div("towers", [stockPile, bondPile]), goal,
      prompt("Move $500 at a time to restore her target mix."),
      div("transfers", [toStock, toBond])]);
  });

  window.lessonExample.registerScene("margin", function (done) {
    var cash = 0, amount = bold("$0"), needle = div("needle"), percent = bold(""), hint = status();
    var buttons = [100, 500, 1000].map(function (n) {
      return button(money(n), function () { deposit(cash + n); }, "st-bill");
    });
    var undo = button("Clear", function () { deposit(0); }, "st-clear");
    var check = action("Check my deposit", function () {
      var gap = 1200 - cash;
      if (gap !== 0) {
        hint.textContent = gap > 0 ? "Still short. The firm wants 25% of $14,400, or $3,600 in equity." : "That clears the call, but you can deposit less. Try the minimum.";
        return;
      }
      hint.textContent = "";
      done("The starting equity was $2,400. Adding $1,200 gets Kai to $3,600, exactly 25% of $14,400.");
    });
    function deposit(n) {
      cash = n;
      var pct = 100 * (2400 + cash) / 14400;
      percent.textContent = pct.toFixed(1) + "%";
      amount.textContent = money(cash);
      needle.style.left = pct / 40 * 100 + "%";
      buttons.forEach(function (b, i) { b.disabled = cash + [100, 500, 1000][i] > 3200; });
      undo.disabled = !cash;
      hint.textContent = "";
    }
    deposit(0);
    return div("margin", [title("Meet Kai’s margin call"),
      prompt("His stock is worth $14,400. He owes $12,000. Deposit the least cash needed for 25% equity."),
      div("gauge", [div("readout", [label("Equity now"), percent]), div("meter", [div("limit"), needle]),
        div("scale", [label("0%"), label("25% required"), label("40%")])]),
      div("deposit", [label("Cash deposit"), amount, undo]), div("bills", buttons), hint, check]);
  });

  function burger() {
    var art = svg("svg", { viewBox: "0 0 50 42", "aria-hidden": "true", stroke: "#3b2933", "stroke-width": "2", "stroke-linejoin": "round" });
    [["M4 17C4-3 46-3 46 17Z", "#ffb84b"], ["M5 18h40q6 5-1 7H6q-7-2-1-7Z", "#67b862"],
      ["M7 24h36q7 4 0 8H7q-7-4 0-8Z", "#984f36"], ["M9 23h23l-8 6Z", "#ffda45"],
      ["M4 32h42q0 8-9 8H13q-9 0-9-8Z", "#ffc35f"]].forEach(function (r) { art.append(svg("path", { d: r[0], fill: r[1] })); });
    art.append(svg("path", { d: "M14 11l3-2m6 4 3-2m5-3 3 2", stroke: "#fff4c6", "stroke-width": 2.6, "stroke-linecap": "round" }));
    return art;
  }
  window.lessonExample.registerScene("order-instructions", function (done) {
    var orders = ["Immediate-or-cancel", "Fill-or-kill", "All-or-none"];
    var idx = 0, filled = 0, supply = 600, waiting = false;
    var order = bold(orders[0]), number = label("1 / 3"), stock = bold(""), tray = div("tray"), hint = status(), line = div("serve");
    var submit = action("Next customer →", function () {
      idx++; filled = 0; waiting = false; supply = 600;
      order.textContent = orders[idx]; number.textContent = (idx + 1) + " / 3";
      hint.textContent = "";
      draw();
      line.firstChild.focus({ preventScroll: true });
    });
    function finish(text) {
      hint.textContent = text;
      line.replaceChildren();
      if (idx === 2) {
        done("All three orders began with only 600 shares available. Only all-or-none stayed open long enough to buy all 1,000.");
      } else {
        line.append(submit);
        submit.focus({ preventScroll: true });
      }
    }
    function draw() {
      stock.textContent = filled ? filled.toLocaleString("en-US") + " bought" : supply.toLocaleString("en-US") + " available";
      tray.replaceChildren(...repeat(5, function (i) {
        return div(i * 200 < filled ? "bought" : i * 200 < supply ? "ready" : "empty", i * 200 < supply ? burger() : "–");
      }));
      var buy = button("Buy " + (supply - filled).toLocaleString("en-US"), function () {
        if (supply < 1000 && idx !== 0) { hint.textContent = "This order needs all 1,000 shares together. Can it wait?"; return; }
        filled = supply;
        draw();
        if (filled === 1000) finish("All 1,000 bought together once they became available.");
        else {
          hint.textContent = "600 bought. What happens to the other 400?";
          line.firstChild.focus({ preventScroll: true });
        }
      }, "st-buy");
      var cancel = button("Cancel " + (1000 - filled).toLocaleString("en-US"), function () {
        if (idx === 1) {
          stock.textContent = "Order canceled";
          finish("Nothing bought. Fill-or-kill needed every share immediately.");
        }
        else if (filled === 600) finish("600 bought, 400 canceled. IOC takes what it can immediately.");
        else hint.textContent = idx === 0 ? "Buy what’s available before canceling any remainder." : "All-or-none can stay open. Give it a minute.";
      }, "st-cancel");
      var wait = button("Wait 1 min", function () {
        if (idx !== 2) { hint.textContent = "This instruction requires immediate action. No part can wait."; return; }
        waiting = true; supply = 1000;
        draw();
        hint.textContent = "One minute later, all 1,000 are on offer at $20.";
        line.firstChild.focus({ preventScroll: true });
      }, "st-wait");
      if (waiting) line.replaceChildren(buy);
      else if (filled) line.replaceChildren(cancel, wait);
      else line.replaceChildren(buy, cancel, wait);
    }
    draw();
    return div("diner", [
      div("awning", repeat(12, function () { return el("i"); })),
      div("shop", [burger(), title("Stock Burger")]),
      prompt("Handle three separate buy orders. Each burger represents 200 shares."),
      div("receipt", [div("booktop", [label("ORDER TICKET"), number]), order, label("Buy 1,000 shares at $20")]),
      div("counter", [stock, tray]), hint, line
    ]);
  });
})();
