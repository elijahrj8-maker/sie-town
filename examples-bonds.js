// Worked examples for splits and fixed income. All amounts are per share or per bond unless stated.
(function () {
  "use strict";
  function money(n) { return "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }

  function part(kind, children) {
    return SIE.el("div", { class: "bond-" + kind }, children);
  }
  function press(label, act, kind, name) {
    var b = SIE.button(label, act, "bond-btn bond-" + (kind || "action"));
    if (name) b.setAttribute("aria-label", name);
    return b;
  }
  // SVG fragments below use only fixed drawing coordinates and calculated numeric values.
  function art(width, height, drawing) {
    var node = SIE.svg("svg", { viewBox: "0 0 " + width + " " + height, "aria-hidden": "true", class: "bond-art" });
    node.innerHTML = drawing;
    return node;
  }
  function task(theme, title, prompt, done) {
    var tray = part("tray"), hint = SIE.el("div", { class: "bond-hint", role: "status" });
    var root = part("scene", [
      SIE.el("h3", {}, title), part("prompt", prompt), tray, hint
    ]);
    root.classList.add("bond-" + theme);
    return {
      root: root, tray: tray,
      tell: function (text, success) {
        hint.textContent = text;
        hint.classList.toggle("bond-right", !!success);
        done(success ? text : null);
      }
    };
  }

  function pizza(done) {
    var t = task("pizza", "Slice Kai’s pizza", "Kai owns 2 shares at $60 each. In a 4-for-1 split, each old share becomes four. Cut every slice in half until the pizza shows his new share count.", done);
    var count = 2, plate = part("plate"), figures = part("figures");
    function draw() {
      var topping = "", cuts = "";
      for (var j = 0; j < 8; j++) {
        topping += '<g transform="rotate(' + (j * 45 + 22.5) + ' 90 90)"><circle cx="90" cy="38" r="11" fill="#c8432c" stroke="#a03727" stroke-width="2"/><circle cx="87" cy="34" r="2" fill="#f9855a"/><path d="M83 58q13-8 16 6-11 4-16-6" fill="#328050"/></g>';
      }
      for (var i = 0; i < count; i++) cuts += '<path d="M90 90V10" stroke="#753a23" stroke-width="3" transform="rotate(' + (i * 360 / count) + ' 90 90)"/>';
      plate.replaceChildren(art(180, 180,
        '<circle cx="90" cy="90" r="89" fill="white"/><circle cx="90" cy="90" r="78" fill="#f69c43" stroke="#a95723" stroke-width="3"/><circle cx="90" cy="90" r="66" fill="#ffd456" stroke="#c3502c" stroke-width="4"/>' + topping + cuts));
      figures.replaceChildren(part("big", count + " shares"), part("each", money(120 / count) + " each"), part("total", "$120 total"));
      cut.disabled = count === 16;
      undo.disabled = count === 2;
      t.tell(count === 8 ? "2 × 4 = 8 shares. The same $120 divided by 8 makes each share worth $15. The split alone adds no wealth." :
        count > 8 ? "That’s an 8-for-1 split. Join each pair of slices." :
        "The pizza still represents $120. Watch what happens to the price per share as you add slices.", count === 8);
    }
    var cut = press("Cut in half", function () { count *= 2; draw(); }, "primary");
    var undo = press("Join pairs", function () { count /= 2; draw(); });
    t.tray.append(part("pizzeria", [plate, figures]), part("actions", [undo, cut]));
    draw();
    return t.root;
  }

  function seesaw(done) {
    var t = task("park", "Why bond prices move", "This $1,000 bond pays a fixed $40 a year. Lower market yields make its fixed payments more valuable. Slide the yield until the estimated price is $1,035.", done);
    var picture = art(300, 163,
      '<path fill="#fff" d="M4 32q0-14 16-12 8-23 27-9 8 4 7 12 16-2 17 9ZM219 18q1-10 14-9 14-18 28 1 10-2 15 8Z"/>' +
      '<path d="M0 132Q61 88 154 131Q234 87 300 126V163H0Z" fill="#88caa3"/><path d="M0 147Q131 117 300 140V163H0Z" fill="#52ae89"/>' +
      '<ellipse cx="150" cy="151" rx="54" ry="6" fill="#32856a"/><path d="M150 94L117 150H183Z" fill="#ffc439" stroke="#8b5624" stroke-width="3"/>' +
      '<g class="bond-beam"><rect x="16" y="91" width="268" height="13" rx="6" fill="#9b5032"/><rect x="16" y="91" width="268" height="8" rx="4" fill="#e78845"/></g>' +
      '<circle cx="150" cy="97" r="9" fill="#173651"/><circle cx="150" cy="97" r="4" fill="#b2d1de"/>');
    var left = part("left"), right = part("right"), stage = part("see", [picture, left, right]);
    var slider = SIE.el("input", { type: "range", min: 300, max: 500, step: 25, value: 400, "aria-label": "Market yield" });
    var ex = this;
    function draw() {
      var change = slider.valueAsNumber - 400, result = ex.show(change);
      var rate = (slider.valueAsNumber / 100).toFixed(2) + "%", price = result.rows[1][1];
      left.replaceChildren("Yield", part("big", rate));
      right.replaceChildren("Est. price", part("big", price));
      slider.setAttribute("aria-valuetext", rate + ", estimated price " + price);
      picture.querySelector(".bond-beam").setAttribute("transform", "rotate(" + change * 0.17 + " 150 97)");
      left.style.bottom = (44 + change * 0.17) + "%";
      right.style.bottom = (44 - change * 0.17) + "%";
      var points = Math.abs(change) / 100;
      t.tell(!change ? "Duration measures price sensitivity. With a modified duration of 7, a one-point rise in yield cuts the price by about 7%." :
        "Yield " + (change < 0 ? "fell " : "rose ") + points + " point" + (points === 1 ? "" : "s") +
        ". With duration 7, price " + (change < 0 ? "rises" : "falls") + " about 7 × " + points + "% = " + (7 * points) + "%." +
        (change === -50 ? " That adds $35 to $1,000." : change < -50 ? " Raise the yield a little." : " Try a lower yield."), change === -50);
    }
    slider.addEventListener("input", draw);
    t.tray.append(stage, part("slider", ["3%", slider, "5%"]));
    draw();
    return t.root;
  }

  function receipt(done) {
    var t = task("counter", "Build the current yield", "Zoe pays $800 for a bond with $1,000 face value. It pays $50 a year. Current yield measures annual interest per dollar invested. Tap the interest first, then the price paid.", done);
    var picks = [], top = part("slot"), bottom = part("slot"), answer = part("quotient");
    var keys = [800, 1000, 50].map(function (value) {
      return press(money(value), function () {
        if (picks.length === 2) picks = [];
        picks.push(value); draw();
      }, "key");
    });
    function draw() {
      var right = picks[0] === 50 && picks[1] === 800;
      top.textContent = picks.length ? money(picks[0]) : "Tap first";
      bottom.textContent = picks.length > 1 ? money(picks[1]) : "Tap next";
      answer.textContent = picks.length === 2 ? (100 * picks[0] / picks[1]).toFixed(2) + "%" : "?%";
      keys.forEach(function (b, i) { b.disabled = picks.length === 1 && [800, 1000, 50][i] === picks[0]; });
      t.tell(!picks.length ? "Coupon rate uses face value. Current yield uses the purchase price." :
        picks.length === 1 ? (picks[0] === 50 ? "Now use the price Zoe paid. Face value is what she receives at maturity." : "Annual interest goes on top. Tap Clear to start again.") :
        right ? "$50 ÷ $800 = 6.25% current yield. Only yield to maturity also counts the $200 gain when she gets $1,000 back." :
        picks[0] === 50 ? "Using $1,000 gives the 5% coupon rate. Try again with the $800 purchase price." : "Start again with annual interest on top.", right);
    }
    var reset = press("Clear", function () { picks = []; draw(); });
    t.tray.append(part("paper", [part("receipt-label", "CURRENT YIELD"), part("equation", [part("fraction", [top, bottom]), "=", answer])]),
      part("actions", keys), reset);
    draw();
    return t.root;
  }

  function timeline(done) {
    var t = task("rail", "Find the yield to worst", "You pay $920 for a 6% bond. The issuer can repay $1,000 early (a call) or at maturity. Which date gives you the lower annual yield?", done);
    var visited = [false, false], yields = this.show(0).rows;
    var rail = art(300, 59, '<path d="M17 32H274" stroke="#155570" stroke-width="13" stroke-linecap="round"/><path d="M17 32H274" stroke="#dbecff" stroke-width="8" stroke-dasharray="3 7"/>' +
      '<g fill="#ffcf43" stroke="#123753" stroke-width="3"><circle cx="17" cy="32" r="7"/><circle cx="94" cy="32" r="9"/><circle cx="274" cy="32" r="9"/></g>' +
      '<g fill="#143757" font-size="12" font-weight="700"><text x="5" y="14">Buy</text><text x="72" y="14">3 years</text><text x="242" y="14">10 years</text></g>');
    var cards = ["Call", "Maturity"].map(function (name, i) {
      var value = part("big", "Reveal");
      var b = press([name, value, part("stamp", "Year " + (i ? 10 : 3))], function () {
        if (visited[0] && visited[1]) {
          cards.forEach(function (c) { c.classList.remove("bond-mark"); });
          b.classList.add("bond-mark");
          t.tell(i ? "Maturity gives the lower yield, 7.1%. Either way you gain $80 on repayment. Getting it in year 3 instead of year 10 raises your annual return." :
            "That pays more. Stamp the ticket with the lower yield.", !!i);
          return;
        }
        visited[i] = true;
        value.textContent = yields[i][1];
        if (visited[0] && visited[1]) {
          cards.forEach(function (c) { c.lastChild.textContent = "Stamp"; });
          t.tell("Tap the ticket with the lower yield to stamp it.");
        } else t.tell("Open the other ticket to see the second possible ending.");
      }, "ticket");
      return b;
    });
    t.tray.append(rail, part("actions", cards));
    t.tell("Open both tickets to see the quoted yields, then tap the lower one. That’s the yield to worst.");
    return t.root;
  }

  function exchange(done) {
    var t = task("mint", "Convert a bond to stock", "Mia can exchange her bond for shares. Each share uses $40 of the $1,000 face value. Add shares until you use all $1,000.", done);
    var count = 0, stack = part("stack"), total = part("stack-sum");
    var cert = part("certificate", [part("seal", "★"), part("cert-label", "PAR VALUE"), part("big", "$1,000")]);
    var keys = [10, 5, -5].map(function (step) {
      return press((step > 0 ? "+" : "−") + Math.abs(step), function () { count += step; draw(); },
        step > 0 ? "primary" : "action", (step > 0 ? "Add " : "Remove ") + Math.abs(step) + " shares");
    });
    // Face value determines the share count. Market value determines parity.
    var match = part("match", "The bond trades for $1,100. At what price per share would 25 shares be worth just as much?");
    var prices = part("actions", [40, 44, 50].map(function (price) {
      return press(money(price), function () {
        var value = price * count;
        var gap = value - 1100;
        total.textContent = count + " × " + money(price) + " = " + money(value);
        t.tell(!gap ? "That’s parity. $1,000 ÷ $40 gives 25 shares. The $1,100 market price divided by 25 gives $44 per share." :
          "That puts the shares " + money(Math.abs(gap)) + (gap < 0 ? " below" : " above") + " the bond’s market value. Divide $1,100 by 25.", !gap);
      }, "primary");
    }));
    match.append(prices);
    var adjust = part("actions", keys);
    function draw() {
      stack.replaceChildren();
      for (var i = 5; i <= count; i += 5) {
        var bundle = part("bundle", count + " shares");
        if (i < count) bundle.setAttribute("aria-hidden", "true");
        stack.append(bundle);
      }
      total.textContent = count + " × $40 = " + money(count * 40);
      keys[0].disabled = count > 30;
      keys[1].disabled = count >= 40;
      keys[2].disabled = count === 0;
      adjust.hidden = count === 25;
      match.hidden = !adjust.hidden;
      if (adjust.hidden) {
        total.textContent = "$1,000 ÷ $40 = 25 shares";
        prices.firstChild.focus({ preventScroll: true });
      }
      t.tell(count === 25 ? "This is called parity. Match the stock value to the bond’s market price." :
        count > 25 ? "Too many shares. Remove five to get closer to $1,000." :
        count ? "You still have " + money(1000 - count * 40) + " of face value to convert." : "Conversion ratio = face value ÷ conversion price.");
    }
    t.tray.append(part("exchange", [cert, part("trade", "→"), stack]), total, adjust, match);
    draw();
    return t.root;
  }

  function auction(done) {
    var t = task("auction", "Bid for Treasury notes", "After noncompetitive orders, $18 billion remains. The Treasury takes the lowest yields first. Use + or − to find the highest yield that wins your $6 billion.", done);
    var bids = [385, 395, 405], active = 2;
    var book = part("book"), bid = part("bid");
    function rate(bp) { return (bp / 100).toFixed(2) + "%"; }
    function draw(sent) {
      var left = 18, stop = 0;
      var lots = [["Firm A", 390, 6], ["Firm B", 390, 6], ["Firm C", 400, 6], ["You", bids[active], 6]];
      book.replaceChildren(part("lot bond-head", ["Bidder", "Size", "Yield", "Result"].map(function (s) { return SIE.el("span", {}, s); })));
      lots.sort(function (a, b) { return a[1] - b[1]; }).forEach(function (lot) {
        var win = left >= lot[2];
        if (win) { left -= lot[2]; stop = lot[1]; }
        var row = part("lot", [part("owner", lot[0]), "$" + lot[2] + "B", part("quote", rate(lot[1])), part("award", sent ? win ? "Won" : "Out" : "—")]);
        if (lot[0] === "You") row.classList.add("bond-mine");
        book.append(row);
      });
      bid.textContent = rate(bids[active]);
      less.disabled = active === 0;
      more.disabled = active === bids.length - 1;
      t.tell(!sent ? "Only three $6 billion bids can win. The last winning bid sets the yield for all three." :
        active === 2 ? "The other three firms took all $18 billion. Each earns " + rate(stop) + ". Try a lower bid." :
        active === 0 ? "You won at " + rate(stop) + ". Try raising your bid one step to improve the yield." :
        "Firms A and B take $6 billion each. Your bid wins the last $6 billion, so all three winners earn " + rate(stop) + ".", sent && active === 1);
    }
    var less = press("−", function () { active--; draw(false); }, "knob", "Lower your bid");
    var more = press("+", function () { active++; draw(false); }, "knob", "Raise your bid");
    t.tray.append(book, part("actions", [less, bid, more]), press("Submit bid", function () { draw(true); }, "primary"));
    draw(false);
    return t.root;
  }

  function spread(done) {
    var t = task("chart", "Measure the credit spread", "The spread is the extra yield on a corporate bond over a Treasury of the same maturity. Slide the corporate yield until the spread is 100 basis points.", done);
    var display = part("plot");
    var total = part("spread");
    var levels = SIE.el("input", { type: "range", min: 450, max: 700, step: 25, value: 575, "aria-label": "Corporate yield" });
    function draw() {
      var bp = levels.valueAsNumber, gap = bp - 400, end = 133 - gap * 0.38, rate = (bp / 100).toFixed(2) + "%";
      levels.setAttribute("aria-valuetext", rate + " yield, " + gap + " basis point spread");
      display.replaceChildren(art(300, 163,
        '<defs><linearGradient id="bond-shade" x2="0" y2="1"><stop stop-color="#38e0d6" stop-opacity=".46"/><stop offset="1" stop-color="#38e0d6" stop-opacity=".04"/></linearGradient></defs>' +
        '<path d="M12 19H284 M12 57H284 M12 95H284 M12 133H284" stroke="#395c79" stroke-dasharray="3 4"/>' +
        '<path d="M12 66H70L197 ' + end + ' H286V133H12Z" fill="url(#bond-shade)"/>' +
        '<path d="M12 66H70L197 ' + end + 'H286" fill="none" stroke="#55edce" stroke-width="3"/>' +
        '<path d="M12 133H286" stroke="#ffcf43" stroke-width="3"/>' +
        '<path d="M211 ' + end + 'V133" stroke="#daefff" stroke-width="2" stroke-dasharray="3 3"/>' +
        '<circle cx="211" cy="' + end + '" r="5" fill="#55edce" stroke="#112d4c" stroke-width="2"/><circle cx="211" cy="133" r="4" fill="#ffcf43"/>' +
        '<g font-weight="600" font-size="14"><text x="12" y="53" fill="#86ffed">Corporate</text><text x="284" y="' + (end - 6) + '" text-anchor="end" fill="#86ffed">' + rate + '</text><text x="12" y="154" fill="#ffe082">Treasury</text><text x="284" y="154" text-anchor="end" fill="#ffe082">4.00%</text></g>'));
      total.textContent = "Spread   " + gap + " bp";
      t.tell(gap === 100 ? "5% − 4% = 1 percentage point, or 100 basis points. Investors now demand less extra yield." :
        gap < 100 ? "Too narrow. Move the corporate yield up slightly." : rate + " − 4.00% gives a gap of " + gap / 100 + " percentage points. Each point is 100 basis points.", gap === 100);
    }
    levels.addEventListener("input", draw);
    t.tray.append(display, total, part("slider", ["4.5%", levels, "7%"]));
    draw();
    return t.root;
  }

  function taxWallet(done) {
    var t = task("tax", "Which bond leaves more?", "On $10,000, a corporate bond pays $500 taxable interest. A municipal bond pays $350 free of federal tax. Set aside 24% of the $500. Ignore other taxes.", done);
    var tax = 0, kept = part("big"), sent = part("big");
    var wallet = part("wallet", [part("cash"), part("pocket", ["You keep", kept])]);
    var envelope = part("envelope", ["Federal tax", sent]);
    function transfer(sign) {
      var amount = sign * 20;
      return press(sign > 0 ? "Send $20 →" : "← Take $20", function () { tax += amount; draw(); }, sign > 0 ? "primary" : "action");
    }
    var pay = transfer(1), undo = transfer(-1);
    var transfers = part("actions", [undo, pay]);
    var choices = part("match", ["Which pays more after tax?", part("actions", [
      press("Municipal", function () {
        t.tell("The $350 is tax free, but compare it with what’s left in the green wallet.");
      }),
      press("Corporate", function () {
        t.tell("$500 × 24% = $120 in tax. The corporate bond leaves $380, or $30 more than the municipal bond. A higher tax rate can change the winner.", true);
      })
    ])]);
    function draw() {
      kept.textContent = money(500 - tax);
      sent.textContent = money(tax);
      undo.disabled = tax === 0;
      pay.disabled = tax === 500;
      var pct = tax / 5;
      meter.style.width = pct + "%";
      caption.textContent = pct + "% set aside";
      choices.hidden = tax !== 120;
      transfers.hidden = !choices.hidden;
      if (!choices.hidden) choices.querySelector("button").focus({ preventScroll: true });
      t.tell(tax === 120 ? "Compare the wallet balance with the full $350 from the municipal bond." :
        "Each $20 is 4% of $500. Tap Send $20 to move money from interest to tax.");
    }
    var meter = part("meter-fill"), caption = part("tax-rate");
    t.tray.append(part("accounts", [wallet, envelope]), part("meter", meter), caption, transfers, choices);
    draw();
    return t.root;
  }

  // Annualized YTM for Zoe’s ten-year bond. Compare the discounted payments
  // with the selected price. All slider prices have a yield between 0 and 10%.
  function zoeYield(price) {
    var low = 0, high = 0.1;
    for (var i = 0; i < 32; i++) {
      var rate = (low + high) / 2, value = 1000;
      for (var half = 0; half < 20; half++) value = (value + 25) / (1 + rate / 2);
      if (value > price) low = rate; else high = rate;
    }
    return (100 * rate).toFixed(1) + "%";
  }

  Object.assign(window.EXAMPLES, {
    "splits-buybacks": {
      topic: "Stock splits", review: [0, 1, 3],
      bridge: "Try a 4-for-1 split. What happens to the price of each share if the total stays the same?",
      sceneView: pizza,
      actor: "kai",
      point: "Worked example",
      title: "Split Kai’s shares",
      scene: "Kai owns 200 shares worth $60 each. He paid $45 per share. Assume the market is unchanged apart from the split.",
      hint: "A split keeps the total market value the same at the instant of the split. Find the value of 200 shares at $60, then divide by the new share count.",
      question: "A 3-for-2 split gives him 300 shares. What is the new market price per share?",
      answers: ["$30", "$40", "$90"],
      correct: 1,
      feedback: [
        "$30 would work if the share count doubled. This time it goes from 200 to 300.",
        "The same $12,000 is now spread over 300 shares. That’s $40 each.",
        "A forward split gives Kai more shares, so the price per share must fall."
      ],
      control: "Split ratio",
      choices: ["2-for-1", "3-for-2", "1-for-5"],
      start: 1,
      show: function (i) {
        var shares = [400, 300, 40][i], price = 12000 / shares;
        return {
          rows: [["New share count", String(shares)], ["Price per share", money(price)], ["Cost per share", money(9000 / shares)]],
          note: shares + " × " + money(price) + " = $12,000. " + (i === 2 ? "Even a reverse split leaves" : "The split leaves") + " both the total value and the $9,000 cost basis unchanged."
        };
      }
    },
    "bond-prices": {
      topic: "Bond prices", review: [0, 1, 3],
      bridge: "Longer maturities and lower coupons generally make prices more sensitive to yield changes. Duration measures that sensitivity.",
      sceneView: seesaw,
      point: "Duration",
      title: "Move rates, watch the price",
      scene: "A fixed-rate bond trading at $1,000 pays $40 a year. Its modified duration is 7.",
      hint: "For each percentage point that yield rises, the price falls by about the modified duration in percent. Apply that percentage to $1,000.",
      question: "If market yields rise by one percentage point, about how much will the bond be worth?",
      answers: ["$930", "$990", "$1,070"],
      correct: 0,
      feedback: [
        "A one-point rise means roughly a 7% drop. Subtract $70 from $1,000.",
        "The yield rose one point. Multiply that change by 7 to estimate the percentage change in price.",
        "Higher yields make the old $40 payment less attractive. The price falls."
      ],
      control: "Change in market yield",
      range: { min: -100, max: 100, step: 25, format: function (n) { return (n > 0 ? "+" : "") + n + " bp"; } },
      start: 100,
      show: function (bp) {
        var change = -7 * bp / 100;
        return {
          rows: [["Est. price change", (change > 0 ? "+" : "") + change + "%"], ["Est. price", money(1000 + 10 * change)], ["Annual interest", "$40"]],
          note: "100 basis points (bp) = 1 percentage point. " + (bp ? "Multiply the yield change in points by 7 and reverse the sign to estimate the price change in percent." : "With no change in yield, the estimated price stays at $1,000.")
        };
      }
    },
    "bond-yields": {
      topic: "Current yield", review: [0, 2, 3],
      bridge: "Zoe paid $900 in the video. Now suppose she buys the same bond for $800. Which part of her return changes?",
      sceneView: receipt,
      actor: "zoe",
      point: "Yield to maturity, the quick way",
      title: "Which yield counts the gain?",
      scene: "Zoe’s 10-year bond pays 5% on $1,000 par. That’s $25 every six months, or $50 a year.",
      hint: "A coupon rate uses par. Current yield uses the price paid. Both look only at annual interest. Which measure also counts what happens when the issuer repays the bond?",
      question: "If Zoe pays $900, which yield includes the $100 gain when the bond matures at par?",
      answers: ["Coupon", "Current yield", "Yield to maturity"],
      correct: 2,
      feedback: [
        "The coupon is set at issue. It uses par value, regardless of what Zoe paid.",
        "Current yield divides the $50 interest by $900. Where does the extra $100 come in?",
        "Yield to maturity includes both interest and the change from the purchase price to par."
      ],
      control: "Purchase price",
      range: { min: 800, max: 1200, step: 50, format: money },
      start: 900,
      show: function (price) {
        var annual = (1000 - price) / 10, average = (price + 1000) / 2;
        return {
          rows: [["Coupon", "5%"], ["Current yield", (5000 / price).toFixed(1) + "%"],
            ["YTM shortcut", (100 * (50 + annual) / average).toFixed(1) + "%"], ["Calculator YTM", zoeYield(price)]],
          note: annual ? "The shortcut spreads the " + money(Math.abs(1000 - price)) + (annual > 0 ? " gain" : " loss") + " over 10 years. Divide ($50 " + (annual > 0 ? "+" : "−") + " " + money(Math.abs(annual)) + ") by the average of price and par, " + money(average) + ". A calculator uses the timing of every payment." :
            "At par there’s no gain or loss at maturity. All three yields are 5%."
        };
      }
    },
    "yield-to-worst": {
      topic: "Yield to worst", review: [0, 1, 4],
      bridge: "The issuer decides whether to call the bond on the allowed date. Yield to worst assumes no default.",
      sceneView: timeline,
      point: "Do the comparison",
      title: "Find the yield to worst",
      scene: "A 6% bond pays interest twice a year. The issuer can repay $1,000 in year 3 or at maturity in year 10.",
      hint: "Use the lower of the two quoted yields. The issuer chooses when to repay. The 6% coupon describes only the interest payments.",
      question: "At $1,080, the yield to call is 3.2% and the yield to maturity is 5.0%. What’s the yield to worst?",
      answers: ["3.2%", "5.0%", "6.0%"],
      correct: 0,
      feedback: [
        "3.2% is lower than 5.0%. The early call leaves just three years of interest to offset the $80 loss on repayment.",
        "Holding to maturity earns more, but the issuer can repay early.",
        "6% is the coupon. Compare the two possible repayment dates."
      ],
      control: "Bond price",
      choices: ["$920", "$1,000", "$1,080"],
      start: 2,
      show: function (i) {
        // Annualized semiannual yields, rounded to one decimal place.
        var call = [9.1, 6, 3.2][i], maturity = [7.1, 6, 5][i];
        return {
          rows: [["Yield to call", call.toFixed(1) + "%"], ["Yield to maturity", maturity.toFixed(1) + "%"], ["Yield to worst", Math.min(call, maturity).toFixed(1) + "%"]],
          note: [
            "At a discount, an early call delivers the $80 gain sooner. Maturity gives the lower yield.",
            "At par, either ending pays back exactly what the investor paid. Both yields equal the coupon.",
            "At a premium, an early call leaves less time to offset the $80 loss. The call gives the lower yield."
          ][i]
        };
      }
    },
    "ratings-and-calls": {
      topic: "Convertible bonds", review: [3],
      bridge: "Mia can keep her bond or exchange it for stock. At what share price would the two choices be worth the same?",
      sceneView: exchange,
      actor: "mia",
      point: "Conversion math",
      title: "Find the parity price",
      scene: "Mia’s $1,000 par bond trades at $1,100. She can convert at $50 per share.",
      hint: "Find the number of shares first. Divide par by the conversion price. Then ask what each of those shares must be worth to total $1,100.",
      question: "At what stock price would the shares equal the bond’s market value?",
      answers: ["$20", "$50", "$55"],
      correct: 2,
      feedback: [
        "20 is the number of shares Mia would receive. Divide the bond’s market value by that number.",
        "$50 determines the share count. At $50 each, those shares would be worth only $1,000.",
        "$1,000 ÷ $50 gives 20 shares. Divide $1,100 by 20 to find the parity price of $55."
      ],
      control: "Stock price",
      range: { min: 40, max: 70, step: 1, format: money },
      start: 55,
      show: function (price) {
        var stock = price * 20, gap = stock - 1100;
        return {
          rows: [["Conversion ratio", "20 shares"], ["Value of shares", money(stock)], ["Value of bond", "$1,100"]],
          note: "20 × " + money(price) + " = " + money(stock) + ". " + (gap === 0 ? "The two values match. That’s parity." : "The shares are worth " + money(Math.abs(gap)) + (gap > 0 ? " more" : " less") + " than the bond.")
        };
      }
    },
    "treasury-auctions": {
      topic: "Treasury auctions", review: [1, 2],
      bridge: "After filling noncompetitive bids, the Treasury ranks competitive bids from lowest yield to highest. Can you win an allocation?",
      sceneView: auction,
      point: "Worked example",
      title: "Bid for Treasury notes",
      scene: "Of $40 billion in notes, $5 billion goes to noncompetitive bids. Two firms bid $12.5 billion each at 4.10%. A third bids $10 billion at 4.20%.",
      hint: "Subtract the noncompetitive awards first. Fill the rest from lowest yield to highest. The last accepted yield applies to every winner.",
      question: "Your firm bids for $10 billion at 4.05%. What yield does your firm get?",
      answers: ["4.05%", "4.10%", "4.20%"],
      correct: 1,
      feedback: [
        "Your low bid wins first, but everyone gets the highest accepted yield.",
        "Your $10 billion plus $25 billion at 4.10% fills the $35 billion left. Everyone gets 4.10%.",
        "The Treasury runs out of notes before it reaches 4.20%. Only accepted bids set the yield."
      ],
      control: "Your $10 billion bid",
      choices: ["4.05%", "4.15%", "4.25%"],
      start: 0,
      show: function (i) {
        return {
          rows: [["For competitive bids", "$35 billion"], ["Your allocation", i === 2 ? "$0" : "$10 billion"], ["All winners earn", ["4.10%", "4.15%", "4.20%"][i]]],
          note: [
            "Your bid fills first among competitive bids. The $25 billion at 4.10% finishes the auction.",
            "After the $25 billion at 4.10%, your bid fills the remaining $10 billion. Your yield sets the rate for everyone.",
            "The bids at 4.10% and 4.20% take all $35 billion. Your firm’s 4.25% bid gets nothing."
          ][i]
        };
      }
    },
    "yield-curve": {
      topic: "Credit spreads", review: [2],
      bridge: "A yield curve compares maturities. To measure a credit spread, hold the maturity fixed and compare issuers.",
      sceneView: spread,
      point: "Spread example",
      title: "Measure the credit spread",
      scene: "A 10-year Treasury yields 4%. Compare it with a BBB corporate bond that also matures in 10 years.",
      hint: "Subtract the Treasury yield from the corporate yield. Each percentage point of difference equals 100 basis points.",
      question: "If the corporate bond yields 5.5%, what is the credit spread in basis points?",
      answers: ["15", "150", "550"],
      correct: 1,
      feedback: [
        "One percentage point is 100 basis points. This gap is larger than one point.",
        "Subtract 4% from 5.5%. The 1.5 percentage point gap equals 150 basis points.",
        "550 basis points is the full corporate yield. Subtract the Treasury yield first."
      ],
      control: "Corporate yield",
      range: { min: 4.5, max: 7, step: 0.25, format: function (n) { return n + "%"; } },
      start: 5.5,
      show: function (yieldRate) {
        var bp = Math.round((yieldRate - 4) * 100);
        return {
          rows: [["Treasury yield", "4%"], ["Corporate yield", yieldRate + "%"], ["Credit spread", bp + " bp"]],
          note: (bp / 100) + " percentage " + (bp === 100 ? "point" : "points") + " × 100 = " + bp + " basis points. " +
            (bp === 150 ? "Both bonds mature in 10 years, so this compares credit quality." : "Compared with 150 bp, investors are asking for " + (bp > 150 ? "more" : "less") + " extra yield for credit risk.")
        };
      }
    },
    "municipal-bonds": {
      topic: "After-tax yield", review: [0, 2],
      bridge: "Nora’s tax-free bond won in the video. Now try a 3.5% municipal bond against a 5% corporate bond in the 24% tax bracket.",
      sceneView: taxWallet,
      point: "Which pays more?",
      title: "Compare after-tax yields",
      scene: "For the same investment, a municipal bond (muni) yields 3.5% free of federal income tax. A taxable corporate bond yields 5%. Ignore other taxes.",
      hint: "For every $1 of corporate interest you keep 68 cents. Multiply the corporate rate by 0.68, then compare it with the full municipal rate.",
      question: "In a 32% federal tax bracket, which pays more after tax?",
      answers: ["Muni", "Corporate", "They tie"],
      correct: 0,
      feedback: [
        "The corporate yield drops to 5% × 0.68 = 3.4%. The muni keeps its 3.5% yield.",
        "The corporate interest is taxable. Multiply 5% by the 68% you keep.",
        "They would tie if you kept 70% of the corporate interest. In this bracket you keep 68%."
      ],
      control: "Federal tax rate",
      choices: ["12%", "24%", "32%"],
      start: 2,
      show: function (i) {
        var tax = [12, 24, 32][i], keep = (100 - tax) / 100;
        return {
          shares: [["Interest kept", 100 - tax], ["Federal tax", tax]],
          rows: [["Corporate after tax", (5 * keep).toFixed(1) + "%"], ["Muni after tax", "3.5%"], ["Tax-equivalent yield", (3.5 / keep).toFixed(2) + "%"]],
          note: (i === 2 ? "The muni" : "The corporate bond") + " pays more after tax. A taxable bond would need to yield 3.5% ÷ " + keep + " = " + (3.5 / keep).toFixed(2) + "% to match the muni."
        };
      }
    }
  });
})();
