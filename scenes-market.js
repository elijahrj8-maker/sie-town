// Interactive illustrations for four market mechanics. Each can be replayed in place.
(function () {
  "use strict";
  var el = SIE.el, svg = SIE.svg, button = SIE.button;
  function box(name, children) { return el("div", { class: "mkt-" + name }, children); }
  function action(name, text, fn) { return button(text, fn, "mkt-" + name); }
  function label(text) { return el("b", {}, text); }
  function message() { return el("div", { class: "mkt-note", role: "status" }); }
  function draw(viewBox, kids) { return svg("svg", { viewBox: viewBox, "aria-hidden": "true" }, kids); }
  function path(d, fill) { return svg("path", { d: d, fill: fill }); }
  function dollars(n) { return (n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US"); }
  function scene(name, title, task, children) {
    return el("div", { class: "mkt-scene mkt-" + name }, [
      el("h3", {}, title), el("p", {}, task)
    ].concat(children));
  }

  // Three o'clock in New York. Compare independent first crossings, one minute apart.
  window.lessonExample.registerScene("trading-halts", function (done) {
    var minute = 22, solved = false;
    var hand = svg("g", {}, [path("M67 77 L70 17 L73 77Z", "#d94f38")]);
    var ticks = Array.from({ length: 60 }, function (_, i) {
      return svg("path", { d: "M70 10v" + (i % 5 ? 4 : 9), transform: "rotate(" + i * 6 + " 70 70)",
        stroke: "#214962", "stroke-width": i % 5 ? 1 : 2.8 });
    });
    var numbers = [12, 3, 6, 9].map(function (n, i) {
      return svg("text", { x: [70, 116, 70, 24][i], y: [31, 75, 122, 75][i], "text-anchor": "middle" }, String(n));
    });
    var dial = draw("0 0 140 140", [
      svg("circle", { cx: 70, cy: 70, r: 66, fill: "#fffef5", stroke: "#85aec4", "stroke-width": 6 }),
      svg("g", {}, ticks), svg("g", {}, numbers),
      path("M64 67 L107 76 L106 82 L64 73Z", "#13324c"), hand,
      svg("circle", { cx: 70, cy: 70, r: 5, fill: "#13324c" })
    ]);
    var time = label(""), sign = label(""), lamp = box("lamp"), note = message();
    var back = action("switch", "−1 min", function () { set(minute - 1); });
    var ahead = action("switch", "+1 min", function () { set(minute + 1); });
    var signal = box("signal", [box("ticker", "S&P 500   ▼ 7%"), lamp, sign]);
    var floor = scene("bell", "Find the cutoff", "On a regular trading day, find the first minute when a 7% S&P 500 drop no longer pauses trading.", [
      box("console", [dial, signal]), box("knobs", [back, time, ahead]), note
    ]);
    function set(n) {
      minute = n;
      hand.setAttribute("transform", "rotate(" + n * 6 + " 70 70)");
      time.textContent = "3:" + n + " PM ET";
      back.disabled = n === 15;
      ahead.disabled = n === 35;
      signal.classList.toggle("mkt-open", n >= 25);
      sign.textContent = n < 25 ? "15 min halt" : "Trading";
      note.textContent = "At 3:" + n + ", " + (n < 25 ? "a first 7% drop still triggers a halt. Move forward." :
        n > 25 ? "trading continues. Try an earlier minute." : "the cutoff has arrived. Move back a minute to see the difference.");
      if (!solved && n === 25) {
        solved = true;
        done("At 3:25 p.m. ET, 7% and 13% drops no longer trigger a halt. A 20% drop still closes the market.");
      }
    }
    set(minute);
    return floor;
  });

  function balloon(color, shadow) {
    return draw("0 0 64 76", [
      path("M26 63 22 48H24L28 63M38 63 42 48H40L36 63", "#65432e"),
      path("M23 51C-5 32 4 2 32 2S69 32 41 51Z", shadow),
      path("M26 51C3 23 17 2 32 2S61 23 38 51Z", color),
      path("M30 51C20 23 24 2 32 2S44 23 34 51Z", "#fff5cf"),
      path("M22 51H42L39 56H25Z", shadow),
      path("M23 62H41L39 73H25Z", "#924c29"),
      path("M23 61H41V65H23Z", "#edac52")
    ]);
  }

  window.lessonExample.registerScene("covered-calls-protective-puts", function (done) {
    var ex = this, price = 30, solved = false;
    var stock = box("balloon", balloon("#ff896e", "#d94f38"));
    var covered = box("balloon", balloon("#24b89a", "#067b67"));
    var plainNet = label(""), coveredNet = label(""), ticker = label(""), note = message();
    var down = action("pump", "− $5", function () { move(-5); });
    var up = action("pump", "+ $5", function () { move(5); });
    var sky = box("sky", [
      box("flight", [stock]), box("flight", [box("roof", "$35 strike"), covered])
    ]);
    var root = scene("cap", "Fly past the strike", "You bought 100 shares at $30 and sold a $35 call for $1 per share. Raise the final price until one balloon stops.", [
      sky, box("profits", [box("score", ["Stock only", plainNet]), box("score", ["Covered call", coveredNet])]),
      box("knobs", [down, ticker, up]), note
    ]);
    function move(by) {
      price += by;
      var net = ex.profit(price) * 100;
      down.disabled = price === 20;
      up.disabled = price === 50;
      ticker.textContent = "Stock " + dollars(price);
      plainNet.textContent = dollars((price - 30) * 100);
      coveredNet.textContent = dollars(net);
      stock.style.bottom = (price - 20) * 3 + "px";
      covered.style.bottom = (Math.min(35, price) - 20) * 3 + "px";
      sky.classList.toggle("mkt-hit", price >= 35);
      note.textContent = "At " + dollars(price) + ", the covered call nets " + dollars(net) + ". " +
        (price > 35 ? "The stock keeps rising, but you agreed to sell at $35." :
          price === 35 ? "You’re at the strike. Raise the price again." :
          "The $100 premium cushions the first $1 per share of loss.");
      if (!solved && price > 35) {
        solved = true;
        done("At expiration, the $500 stock gain plus $100 premium caps your profit at $600 before fees and dividends.");
      }
    }
    move(0);
    return root;
  });

  window.lessonExample.registerScene("straddles-and-spreads", function (done) {
    var legs = [], solved = false, note = message();
    var calls = [[40, 5], [45, 3], [50, 2], [55, 1]];
    var tickets = calls.map(function (c, i) {
      var ticket = action("ticket", [label("$" + c[0] + " call"), el("span", {}, "$" + c[1] + " premium"), el("em")], function () {
        if (legs.includes(i)) legs.splice(legs.indexOf(i), 1);
        else if (legs.length === 2) legs = [i];
        else legs.push(i);
        stamp();
      });
      return ticket;
    });
    var cost = label(""), ceiling = label("");
    var root = scene("spread", "Stamp a bull call spread", "Tap a call to buy, then a higher strike to sell. Spend exactly $3 per share. Same stock and expiration.", [
      box("tickets", tickets),
      box("receipt", [box("entry", ["Net premium", cost]), box("entry", ["Max gain per share", ceiling])]), note
    ]);
    function stamp() {
      tickets.forEach(function (t, i) {
        var k = legs.indexOf(i);
        t.setAttribute("aria-pressed", String(k >= 0));
        t.classList.toggle("mkt-sold", k === 1);
        t.lastChild.textContent = ["BUY", "SELL"][k] || "Tap";
      });
      var a = calls[legs[0]], b = calls[legs[1]];
      var debit = b ? a[1] - b[1] : 0;
      cost.textContent = b ? dollars(Math.abs(debit)) + (debit < 0 ? " credit" : " debit") : a ? dollars(a[1]) + " paid" : "—";
      ceiling.textContent = b ? dollars(Math.max(0, b[0] - a[0]) - debit) : "—";
      note.textContent = !a ? "Start with the call you want to own." : !b ? "You bought the $" + a[0] + " call. Sell another call to offset part of the cost." :
        debit < 0 ? "That’s a bear spread. Tap a lower strike to start over." :
        debit !== 3 ? "You paid $" + a[1] + " and collected $" + b[1] + ". Tap a stamped ticket to change the pair." :
        "A $10 strike gap minus the $3 debit leaves $7 maximum gain. Tap a ticket to change the pair.";
      if (debit === 3 && !solved) {
        solved = true;
        done("You bought the $40 call and sold the $50 call. Your $3 debit is also the most you can lose per share.");
      }
    }
    stamp();
    return root;
  });

  window.lessonExample.registerScene("long-and-short", function (done) {
    var ex = this, stage = 0, price = 0, solved = false;
    var note = message(), cash = label(""), owed = label("");
    var cert = box("cert", [label("100"), "shares"]);
    var route = box("road", [
      box("stop", [el("img", { src: "art/brokerage.webp", alt: "" }), "Broker"]),
      box("stop", [el("img", { src: "art/face-jax.webp", alt: "" }), "Jax"]),
      box("stop", [el("img", { src: "art/exchange.webp", alt: "" }), "Market"]),
      cert
    ]);
    var quotes = box("quotes", [52, 37, 32].map(function (p) {
      return action("quote", "$" + p, function () { price = p; stage = 3; update(); });
    }));
    var step = action("send", "", function () { stage = (stage + 1) % 5; update(); });
    var desk = scene("delivery", "Bring the shares back", "Earn at least $500 on a short sale. Borrow 100 shares, sell at $40, then buy them back and return them. Ignore fees.", [
      route, box("ledger", [box("due", ["Shares owed", owed]), box("due", ["Net cash flow", cash])]), note, quotes, step
    ]);
    function update() {
      var net = ex.profit(price) * 100;
      cert.style.left = [16.67, 50, 83.33, 50, 16.67][stage] + "%";
      owed.textContent = stage === 0 || stage === 4 ? "0" : "100";
      cash.textContent = dollars(stage < 2 ? 0 : stage === 2 ? 4000 : net);
      var messages = [
        "Jax needs the broker’s shares before he can sell them.",
        "Jax has the shares and owes 100 back to the broker.",
        "You sold for $4,000. Choose a price to buy back all 100 shares.",
        "You spent " + dollars(price * 100) + " on the shares. Return them to close the loan.",
        "Net result " + dollars(net) + ". " + (net < 0 ? "Buying back higher cost you money. A short sale can lose without limit." :
          net < 500 ? "Try a buyback price at least $5 below $40." : "You sold high and bought back lower.")
      ];
      note.textContent = messages[stage];
      quotes.hidden = stage !== 2;
      step.hidden = stage === 2;
      step.textContent = ["Borrow 100 shares", "Sell at $40 a share", "", "Return the shares", "Trade again"][stage];
      if (stage === 2) quotes.firstChild.focus({ preventScroll: true });
      if (stage === 3) step.focus({ preventScroll: true });
      if (stage === 4 && net >= 500 && !solved) {
        solved = true;
        done("Selling for $4,000 and buying back for " + dollars(price * 100) + " gives Jax a " + dollars(net) + " profit before costs.");
      }
    }
    update();
    return desk;
  });
})();
