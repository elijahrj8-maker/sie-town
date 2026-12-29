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
    var tray = part("tray"), hint = SIE.el("div", { class: "bond-hint", role: "status" }), solved = false;
    var root = part("scene", [
      SIE.el("h4", {}, title), part("prompt", prompt), tray, hint
    ]);
    root.classList.add("bond-" + theme);
    return {
      root: root, tray: tray,
      tell: function (text, success) {
        hint.textContent = text;
        hint.classList.toggle("bond-right", !!success);
        if (success && !solved) { solved = true; done(text); }
      }
    };
  }

  function pizza(done) {
    var t = task("pizza", "Slice Kai’s pizza", "Each slice stands for one share. Turn 2 shares at $60 into a 4-for-1 split.", done);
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
      t.tell(count === 8 ? "2 × 4 = 8 shares. Each is worth $15, so Kai still owns $120." :
        count > 8 ? "That’s an 8-for-1 split. Join each pair of slices." :
        "Each cut doubles the shares and halves the price. Aim for eight slices.", count === 8);
    }
    var cut = press("Cut in half", function () { count *= 2; draw(); }, "primary");
    var undo = press("Join pairs", function () { count /= 2; draw(); });
    t.tray.append(part("pizzeria", [plate, figures]), part("actions", [undo, cut]));
    draw();
    return t.root;
  }

  function seesaw(done) {
    var t = task("park", "Tilt the bond seesaw", "Move the market yield until the $1,000 bond is worth about $1,035. Its modified duration is 7.", done);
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
      t.tell(change === -50 ? "A half-point fall in yield raises the estimated price by 3.5%, or $35." :
        change < -50 ? "A little too high. Nudge the yield up." : "Lower the yield to lift the price. The coupon stays fixed at $40 a year.", change === -50);
    }
    slider.addEventListener("input", draw);
    t.tray.append(stage, part("slider", ["3%", slider, "5%"]));
    draw();
    return t.root;
  }

  function receipt(done) {
    var t = task("counter", "Build the current yield", "Zoe paid $800 for a $1,000 bond paying $50 a year. Tap the two numbers in division order.", done);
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
      t.tell(!picks.length ? "Start with the dollars of interest Zoe earns each year." :
        picks.length === 1 ? "Now pick the amount to divide by." : right ? "$50 ÷ $800 = 6.25%. Buying below par lifts the current yield above the coupon." :
        picks[0] === 50 ? "That’s the 5% coupon. Try again using what Zoe paid." : "Start again with annual interest on top.", right);
    }
    var reset = press("Clear", function () { picks = []; draw(); });
    t.tray.append(part("paper", [part("receipt-label", "CURRENT YIELD"), part("equation", [part("fraction", [top, bottom]), "=", answer])]),
      part("actions", keys), reset);
    draw();
    return t.root;
  }

  function timeline(done) {
    var t = task("rail", "Trace both exits", "A bond bought for $920 pays back $1,000. Open each ticket, then stamp the lower yield.", done);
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
          t.tell(i ? "7.1% is the yield to worst. At a discount, repaying the $80 gain sooner helps the investor." :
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
    t.tell("The issuer can call in year 3 or repay at maturity in year 10.");
    return t.root;
  }

  function exchange(done) {
    var t = task("mint", "Exchange Mia’s bond", "Build the stack of shares Mia gets for a $1,000 par bond at a $40 conversion price.", done);
    var count = 0, stack = part("stack"), total = part("stack-sum");
    var cert = part("certificate", [part("seal", "★"), part("cert-label", "PAR VALUE"), part("big", "$1,000")]);
    var keys = [10, 5, -5].map(function (step) {
      return press((step > 0 ? "+" : "−") + Math.abs(step), function () { count += step; draw(); },
        step > 0 ? "primary" : "action", (step > 0 ? "Add " : "Remove ") + Math.abs(step) + " shares");
    });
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
      t.tell(count === 25 ? "25 shares! Divide the $1,000 par value by $40 to find the conversion ratio." :
        count > 25 ? "Too many shares. Remove a bundle to get closer to $1,000." :
        count ? "You still have " + money(1000 - count * 40) + " of par value to convert." : "Add shares until the stack uses all $1,000 of par value.", count === 25);
    }
    t.tray.append(part("exchange", [cert, part("trade", "→"), stack]), total, part("actions", keys));
    draw();
    return t.root;
  }

  function auction(done) {
    var t = task("auction", "Win the auction", "After noncompetitive bids, $18 billion remains. Win $6 billion at the highest possible yield.", done);
    var bids = [385, 395, 405], active = 2;
    var book = part("book"), bid = part("bid");
    function rate(bp) { return (bp / 100).toFixed(2) + "%"; }
    function draw(sent) {
      var left = 18, stop = 0;
      var lots = [["Group A", 390, 12], ["Group B", 400, 6], ["You", bids[active], 6]];
      book.replaceChildren();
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
      t.tell(!sent ? "Move your bid in line, then submit. Lower yields fill first." :
        active === 2 ? "Your bid was too high. Bids through " + rate(stop) + " took all $18 billion." :
        active === 0 ? "You won at " + rate(stop) + ". Try raising your bid one step to improve the yield." :
        "Your $6 billion fills the auction. Everyone who wins gets " + rate(stop) + ".", sent && active === 1);
    }
    var less = press("−", function () { active--; draw(false); }, "knob", "Lower your bid");
    var more = press("+", function () { active++; draw(false); }, "knob", "Raise your bid");
    t.tray.append(book, part("actions", [less, bid, more]), press("Submit bid", function () { draw(true); }, "primary"));
    draw(false);
    return t.root;
  }

  function spread(done) {
    var t = task("chart", "Narrow the spread", "Both bonds mature in 10 years. Move the corporate yield down to shrink the gap from 175 to 100 basis points.", done);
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
        gap < 100 ? "Too narrow. Move the corporate yield up slightly." : "Each step is 25 basis points. Lower the corporate yield to close the gap.", gap === 100);
    }
    levels.addEventListener("input", draw);
    t.tray.append(display, total, part("slider", ["4.5%", levels, "7%"]));
    draw();
    return t.root;
  }

  function taxWallet(done) {
    var t = task("tax", "Set aside the tax", "A corporate bond pays $500 in interest. Move 24% into the federal tax envelope. Ignore other taxes.", done);
    var tax = 0, kept = part("big"), sent = part("big");
    var wallet = part("wallet", [part("cash"), part("pocket", ["You keep", kept])]);
    var envelope = part("envelope", ["Federal tax", sent]);
    function transfer(sign) {
      var amount = sign * 20;
      return press(sign > 0 ? "Send $20 →" : "← Take $20", function () { tax += amount; draw(); }, sign > 0 ? "primary" : "action");
    }
    var pay = transfer(1), undo = transfer(-1);
    function draw() {
      kept.textContent = money(500 - tax);
      sent.textContent = money(tax);
      undo.disabled = tax === 0;
      pay.disabled = tax === 500;
      var pct = tax / 5;
      meter.style.width = pct + "%";
      caption.textContent = pct + "% set aside";
      t.tell(tax === 120 ? "You keep $380. That beats $350 in federally tax-free municipal interest on the same investment." :
        tax > 120 ? "Too much in the envelope. Take some back." : "Each $20 bill is 4% of the interest. Keep going until you reach 24%.", tax === 120);
    }
    var meter = part("meter-fill"), caption = part("tax-rate");
    t.tray.append(part("accounts", [wallet, envelope]), part("meter", meter), caption, part("actions", [undo, pay]));
    draw();
    return t.root;
  }

  Object.assign(window.EXAMPLES, {
    "splits-buybacks": {
      sceneView: pizza,
      actor: "kai",
      point: "Worked example",
      title: "Split Kai’s shares",
      scene: "Kai owns 200 shares worth $60 each. He paid $45 per share.",
      question: "A 3-for-2 split gives Kai 300 shares. What’s the new price per share?",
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
      sceneView: seesaw,
      point: "Duration",
      title: "Move rates, watch the price",
      scene: "A fixed-rate bond trading at $1,000 pays $40 a year. Its modified duration is 7.",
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
      sceneView: receipt,
      actor: "zoe",
      point: "Yield to maturity, the quick way",
      title: "What does Zoe earn?",
      scene: "Zoe’s 10-year bond pays 5% on $1,000 par. That’s $50 every year.",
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
          rows: [["Coupon", "5%"], ["Current yield", (5000 / price).toFixed(1) + "%"], ["Estimated YTM", (100 * (50 + annual) / average).toFixed(1) + "%"]],
          note: annual ? "Spread the " + money(Math.abs(1000 - price)) + (annual > 0 ? " gain" : " loss") + " over 10 years. Divide ($50 " + (annual > 0 ? "+" : "−") + " " + money(Math.abs(annual)) + ") by the average of price and par, " + money(average) + "." : "At par there’s no gain or loss at maturity. All three yields are 5%."
        };
      }
    },
    "yield-to-worst": {
      sceneView: timeline,
      point: "Do the comparison",
      title: "Which ending pays less?",
      scene: "A 6% bond pays interest twice a year. The issuer can repay $1,000 in year 3 or at maturity in year 10.",
      question: "At $1,080, the yield to call is 3.2% and the yield to maturity is 5.0%. What’s the yield to worst?",
      answers: ["3.2%", "5.0%", "6.0%"],
      correct: 0,
      feedback: [
        "The call gives the buyer only three years to earn back the $80 premium.",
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
      sceneView: exchange,
      actor: "mia",
      point: "Conversion math",
      title: "Trade the bond for stock?",
      scene: "Mia’s $1,000 par bond trades at $1,100. She can convert at $50 per share.",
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
      sceneView: auction,
      point: "Worked example",
      title: "Bid for Treasury notes",
      scene: "Of $40 billion in notes, $5 billion goes to noncompetitive bids. Other firms bid for $25 billion at 4.10% and $10 billion at 4.20%.",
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
      sceneView: spread,
      point: "Spread example",
      title: "How wide is the gap?",
      scene: "A 10-year Treasury yields 4%. Compare it with a BBB corporate bond that also matures in 10 years.",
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
      sceneView: taxWallet,
      point: "Which pays more?",
      title: "Which interest payment wins?",
      scene: "A muni yields 3.5% free of federal income tax. A corporate bond pays 5%. Ignore state and local taxes.",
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
