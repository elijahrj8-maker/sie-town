// Investing examples for the Read step. Dollar amounts in the calculations are per share unless stated.
(function () {
  "use strict";

  function dollars(n) { return "$" + n.toLocaleString("en-US"); }
  function price(n) { return "$" + n.toFixed(2); }
  function millions(n) { return "$" + n + " million"; }

  function block(cls, children) { return SIE.el("div", { class: "inv-" + cls }, children); }
  function text(tag, value) { return SIE.el(tag, {}, value); }
  function action(label, fn, cls) { return SIE.button(label, fn, "inv-" + cls); }
  function status() { return SIE.el("p", { class: "inv-note", role: "status" }); }
  function scene(cls, heading, task, parts) {
    return block("scene inv-" + cls, [text("h3", heading), text("p", task)].concat(parts));
  }
  function pair(name, value) { return block("pair", [text("span", name), text("b", value)]); }
  function drawing(viewBox, children) { return SIE.svg("svg", { viewBox: viewBox, "aria-hidden": "true" }, children); }

  // Each operation on the ledger has different units. Divide only after the liability is removed.
  function navDesk(done) {
    var fund = this, result = fund.show(52), paid = false, note = status();
    var assets = block("assets"), ledger = block("ledger");
    function draw(split) {
      var cols = Array.from({ length: 5 }, function (_, i) {
        var y = split ? 25 : [38, 26, 15, 13, 30][i];
        return SIE.svg("g", {}, [SIE.svg("rect", { x: 9 + 51 * i, y: y, rx: 6, width: 39, height: 56 - y, fill: "#127965" }),
          SIE.svg("path", { d: "M" + (14 + 51 * i) + " " + (y + 8) + "h29", stroke: "#75e7bc", "stroke-width": 4 })]);
      });
      assets.replaceChildren(drawing("0 0 261 60", cols));
      ledger.replaceChildren(pair("Fund assets", "$52 million"), pair("Less liabilities", paid ? "−$2 million" : "Pending"),
        pair("Net assets", paid ? result.rows[1][1] : "—"), pair("NAV per share", split ? result.rows[2][1] : "—"));
    }
    var deduct = action("Subtract debt", function () {
      paid = !paid;
      done(null);
      draw(false);
      deduct.textContent = paid ? "Undo subtraction" : "Subtract debt";
      note.textContent = paid ? "The fund has $50 million left for shareholders. Divide it among 2.5 million shares." : "Debt restored. Find net assets first.";
    }, "primary");
    var divide = action("Divide by shares", function () {
      if (!paid) {
        note.textContent = "$52 million ÷ 2.5 million gives $20.80. That includes money owed to creditors. Subtract the debt first.";
        return;
      }
      draw(true);
      note.textContent = "$50 million ÷ 2.5 million shares = $20 per share.";
      done("NAV = (assets − liabilities) ÷ shares outstanding. Using all $52 million would count money the fund owes to creditors.");
    }, "secondary");
    draw(false);
    return scene("nav", "What is one share worth?", "Net asset value (NAV) is what’s left for each share after debts. The fund owes $2 million and has 2.5 million shares. Choose the calculation steps in order.", [
      block("statement", [assets, ledger]), block("actions", [deduct, divide]), note
    ]);
  }

  function checkout(done) {
    var target = this.show(2), tender = 0, note = status(), receipt = block("receipt");
    function add(n) {
      tender = Math.max(0, tender + n);
      var net = Math.round(tender * 93) / 100;
      receipt.replaceChildren(block("receipt-head", ["Fund receipt", text("span", "1 share")]),
        pair("You pay", price(tender)), pair("Sales charge · 7%", (tender ? "−" : "") + price(tender - net)), pair("Invested", price(net)));
      undo.disabled = clear.disabled = !tender;
      note.textContent = net < 18.60 ? price(18.60 - net) + " still needed in the fund." :
        net > 18.60 ? "The fund gets " + price(net - 18.60) + " too much. Take back $1 or clear the payment." :
        "Exact payment. " + target.rows[2][1] + " paid less " + target.rows[1][1] + " leaves $18.60.";
      done(net === 18.60 ? "The fund keeps 93 cents of every dollar you pay. Divide the $18.60 NAV by 0.93 to find the $20 public offering price." : null);
    }
    var undo = action("−$1", function () { add(-1); }, "undo");
    var clear = action("Clear", function () { add(-tender); }, "undo");
    var bills = [1, 5, 10].map(function (n) {
      return action("+$" + n, function () { add(n); }, "bill");
    });
    add(0);
    return scene("checkout", "What does the buyer pay?", "One share has a net asset value (NAV) of $18.60. The sales charge takes 7% of what you pay. Tap the bills until the other 93% equals $18.60.", [
      receipt, block("bills", bills.concat(undo)), note, clear
    ]);
  }

  function drawEtf(chart, values) {
    function y(n) { return 110 - (n - 92) * 1.73; }
    function line(first, last, color, offset) {
      return SIE.svg("g", {}, [SIE.svg("polyline", { points: "27," + y(100) + " 141," + y(first) + " 245," + y(last),
        stroke: color, "stroke-width": 3.5, "stroke-linejoin": "round", fill: "none" }),
        SIE.svg("circle", { cx: 141, cy: y(first), r: 4, fill: color }),
        SIE.svg("circle", { cx: 245, cy: y(last), r: 5, fill: color }),
        SIE.svg("text", { x: 291, y: y(last) + 5 + offset, "text-anchor": "end", fill: color }, String(last))]);
    }
    var gap = values[1] - values[0];
    var offset = Math.abs(gap) < 5 ? (gap < 0 ? 6 : -6) : 0;
    chart.replaceChildren(block("chart-key", [text("span", "Index · " + values[0]), text("span", "2× ETF · " + values[1])]),
      drawing("0 0 295 135", [
        SIE.svg("path", { d: "M27 8V113M141 8V113M245 8V113M27 96H245", stroke: "#496987", fill: "none", "stroke-dasharray": "4 4" }),
        line(120, values[1], "#ffdc63", offset), line(110, values[0], "#6ef2da", -offset),
        SIE.svg("text", { x: 20, y: 84, fill: "white" }, "100"),
        SIE.svg("text", { x: 12, y: 131, fill: "#d4e6ff" }, "Start"),
        SIE.svg("text", { x: 122, y: 131, fill: "#d4e6ff" }, "Day 1"),
        SIE.svg("text", { x: 226, y: 131, fill: "#d4e6ff" }, "Day 2")
      ]));
  }

  // Keep the check's −5% case out of the opening challenge. Explore can replay all four moves.
  function etfExplore() {
    var fund = this, chart = block("chart");
    var control = window.lessonExample.experiment({
      choices: fund.choices, control: fund.control, start: fund.start,
      show: function (i) {
        var result = fund.show(i);
        drawEtf(chart, result.rows.map(function (r) { return r[1]; }));
        return result;
      }
    });
    return block("etf-explore", [chart, control]);
  }

  function resetChart(done) {
    var fund = this, seen = [false, false, false], chart = block("chart"), note = status();
    var moves = [0, 2, 3];
    function draw(i) {
      var result = fund.show(moves[i]), values = result.rows.map(function (r) { return r[1]; });
      drawEtf(chart, values);
      buttons.forEach(function (button, k) { button.setAttribute("aria-pressed", String(i === k)); });
      seen[i] = true;
      note.textContent = i === 1 ? "On day one, the index rose 10% to 110 and the ETF rose 20% to 120. Each starts day two from its own balance." :
        "ETF ends at " + values[1] + " (" + values[2] + "). " + (i ? "20% of 120 adds 24." : "20% of 120 takes away 24.") +
        (!seen[2 - i] ? " Try " + fund.choices[moves[2 - i]] + " next." : "");
      if (seen[0] && seen[2]) done("From 120, a 20% move takes the ETF to 96 or 144. The 2× target applies to one day. Over several days, compounding changes the result. These funds generally suit short holding periods.");
    }
    var buttons = moves.map(function (move, i) {
      return action(fund.choices[move], function () { draw(i); }, "shift");
    });
    draw(1);
    return scene("etf", "Why a daily reset matters", "A daily 2× ETF targets twice the index’s daily percentage move. Both started at 100. Try −10% and +10% on day two. Ignore fees.", [
      chart, block("actions", buttons), note
    ]);
  }

  function quoteDesk(done) {
    var ex = this, step = 0, amount = 2015, note = status(), log = block("tape");
    var buttons = ["Bid", "Ask"].map(function (side, i) {
      return action([side, text("b", "")], function () {
        if (step === 2) return;
        if (i === step) {
          note.textContent = step === 0 ? "The bid is what buyers offer. To buy immediately, find a seller’s price." :
            "The ask is what sellers want. To sell immediately, find a buyer’s price.";
          return;
        }
        step++;
        draw();
      }, "quote");
    });
    var replay = action("Trade a wider spread", function () {
      step = 0; amount = amount === 2015 ? 2030 : 2015; draw(); buttons[0].focus({ preventScroll: true });
    }, "replay");
    function draw() {
      var result = ex.show(amount);
      buttons.forEach(function (b, i) {
        b.disabled = step === 2;
        b.querySelector("b").textContent = price(i ? amount / 100 : 20.10);
      });
      log.replaceChildren(pair("Bought 100", step ? "−" + result.rows[0][1] : "—"),
        pair("Sold 100", step === 2 ? "+" + result.rows[1][1] : "—"),
        pair("Net result", step === 2 ? "−" + result.rows[2][1] : "—"));
      replay.hidden = step !== 2;
      replay.textContent = amount === 2015 ? "Try a wider spread" : "Try a tighter spread";
      note.textContent = step === 0 ? "Mia needs a seller. Tap the price she pays now." :
        step === 1 ? "Mia paid the ask. Now she needs a buyer. Tap the price she receives." : result.note;
      done(step === 2 ? "Buying at the ask and selling at the bid costs the spread on every share, even when the quote stays the same." : null);
    }
    draw();
    return scene("trade", "Buy at the ask, sell at the bid", "The bid is what buyers offer. The ask is what sellers want. Trade 100 shares immediately at these quotes, first buying, then selling. Ignore fees.", [
      block("quotes", buttons), log, note, replay
    ]);
  }

  function vault(done) {
    var plan = this, note = status(), total = text("b", ""), bar = block("vesting");
    function lock(open) {
      return drawing("0 0 40 46", [
        SIE.svg("path", { d: open ? "M10 24V13a10 10 0 0 1 20 0" : "M10 24V13a10 10 0 0 1 20 0V24", stroke: "currentColor", "stroke-width": 5, "stroke-linecap": "round", fill: "none" }),
        SIE.svg("rect", { x: 2, y: 18, width: 36, height: 26, rx: 6, fill: open ? "#ffcf43" : "#c3d4e7" }),
        SIE.svg("path", { d: open ? "M13 31l5 5 10-11" : "M20 28v6", stroke: "#13324c", "stroke-width": 4, "stroke-linecap": "round", fill: "none" })
      ]);
    }
    function show(year) {
      var result = plan.show(year);
      keys.forEach(function (b, i) {
        b.setAttribute("aria-pressed", String(i + 1 === year));
        b.classList.toggle("inv-unlocked", i < year);
        b.replaceChildren(lock(i < year), "Yr " + (i + 1));
      });
      total.textContent = result.rows[2][1];
      bar.replaceChildren(pair("Jax’s money", "$3,000"), pair("Employer’s vested part", result.rows[1][1]));
      note.textContent = year ? year * 20 + "% vested. Jax keeps " + result.rows[2][1] + " if he leaves now." : "Jax keeps all $3,000 of his own contributions from day one.";
      done(year === 3 ? "Jax keeps his $3,000 plus 60% of $5,000, or $6,000 total. His 401(k) assets are held in a separate trust. Nonqualified deferred pay is an unsecured promise from the employer." : null);
    }
    var keys = [1, 2, 3, 4, 5].map(function (n) {
      return action("", function () { show(n); }, "lock");
    });
    show(0);
    return scene("vault", "Jax’s 401(k) match", "Jax keeps his own $3,000. Each year he earns the right to keep 20% of the original $5,000 employer match. Tap the first year he can leave with $6,000. Ignore market moves.", [
      block("safe", [block("owned", ["Jax keeps", total]), block("locks", keys)]), bar, note
    ]);
  }

  function taxCalendar(done) {
    var stock = this, note = status(), tear = block("tear"), result = block("taxed");
    function show(i) {
      var data = stock.show(i);
      days.forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === i)); });
      tear.replaceChildren(text("span", ["Tuesday", "Wednesday", "Thursday"][i]), text("b", "April " + (i + 1)), text("span", "2025"));
      result.replaceChildren(text("span", "Time held"), text("b", data.rows[0][1]), text("span", "$10 gain"), text("b", data.rows[2][1]));
      note.textContent = data.note;
      done(i === 2 ? "Count from the day after purchase through the sale date. April 2, 2025 is exactly one year. April 3 is the first day beyond a year." : null);
    }
    var days = ["April 1", "April 2", "April 3"].map(function (s, i) {
      return action(s, function () { show(i); }, "date");
    });
    show(0);
    return scene("tax", "Cross the one-year mark", "Jax bought stock on April 2, 2024. A gain is long-term only after more than one year. Pick the first qualifying sale date in 2025.", [
      block("planner", [tear, result]), block("actions", days), note
    ]);
  }

  Object.assign(window.EXAMPLES, {
    "mutual-funds": {
      topic: "Fund share price", review: [0],
      bridge: "Before the fund can price your order, it needs to know how much of its assets belongs to each share.",
      sceneView: navDesk,
      point: "Worked example",
      title: "What’s one fund share worth?",
      scene: "A fund owes $2 million and has 2.5 million shares outstanding.",
      hint: "Net asset value per share is what the fund owns minus what it owes, divided by shares outstanding. All three quantities are in millions.",
      question: "If the assets are worth $62 million, what’s the NAV per share?",
      answers: ["$12.00", "$24.00", "$24.80"],
      correct: 1,
      feedback: [
        "That would fit 5 million shares. This fund has half that many.",
        "Subtract the $2 million debt first. The remaining $60 million belongs to 2.5 million shares, or $24 each.",
        "You divided all the assets by the shares. What does the fund still owe?"
      ],
      control: "Total assets",
      range: { min: 32, max: 72, step: 5, format: millions },
      start: 62,
      show: function (assets) {
        var net = assets - 2, nav = net / 2.5;
        return {
          rows: [["Liabilities", "$2 million"], ["Net assets", millions(net)], ["NAV per share", price(nav)]],
          note: millions(net) + " ÷ 2.5 million shares = " + price(nav) + ". Every $5 million change in assets moves NAV by $2."
        };
      }
    },

    "fund-fees": {
      topic: "Sales charges", review: [0],
      bridge: "The sales charge comes out of the buyer’s payment. Work backward from the amount that actually gets invested.",
      sceneView: checkout,
      point: "Finding the public offering price",
      title: "What does the buyer pay?",
      scene: "A fund’s NAV is $18.60 per share. The front-end sales charge is a percentage of the public offering price (POP).",
      hint: "The buyer pays 100% of the offering price. With 5% going to the sales charge, $18.60 represents the other 95%. What number multiplied by 0.95 gives $18.60?",
      question: "With a 5% sales charge, what’s the POP to the nearest cent?",
      answers: ["$18.60", "$19.53", "$19.58"],
      correct: 2,
      feedback: [
        "That’s the NAV. The buyer pays the sales charge too.",
        "The $18.60 represents 95% of what the buyer pays. Divide by 0.95.",
        "$18.60 ÷ 0.95 gives a price of $19.58, rounded to cents."
      ],
      control: "Front-end sales charge",
      choices: ["0%", "5%", "7%"],
      start: 1,
      show: function (i) {
        var fee = [0, 5, 7][i], pop = 18.60 / (1 - fee / 100);
        return {
          rows: [["NAV", "$18.60"], ["Sales charge", price(pop - 18.60)], ["Offering price", price(pop)]],
          shares: [["Invested", 100 - fee], ["Charge", fee]],
          note: fee ? "$18.60 ÷ " + (1 - fee / 100).toFixed(2) + " = " + price(pop) + " per share, rounded to cents." :
            "With no front-end charge, the full purchase price goes into the fund. Other fees can still apply."
        };
      }
    },

    "etfs-and-friends": {
      topic: "Daily ETF resets", review: [4],
      bridge: "With a leveraged ETF, yesterday’s closing value becomes the starting point for today’s percentage move.",
      sceneView: resetChart,
      build: etfExplore,
      point: "Why daily resets hurt",
      title: "Two days in a 2× ETF",
      scene: "An index and a daily 2× ETF each start at 100. On day one the index gains 10% to reach 110. The ETF gains 20% to reach 120. Ignore fees.",
      hint: "Double the index’s percentage move for day two. Apply that change to the ETF’s day-one closing value of 120.",
      question: "The index falls 5% on day two. Where does the ETF finish?",
      answers: ["108", "110", "114"],
      correct: 0,
      feedback: [
        "The ETF loses 10% of 120. That’s 12 points, leaving 108.",
        "A 10% fall is measured from 120 on day two.",
        "That applies the index’s 5% drop directly. Double the daily percentage move for this ETF."
      ],
      control: "Day two’s index move",
      choices: ["−10%", "−5%", "0%", "+10%"],
      start: 1,
      show: function (i) {
        var move = [-10, -5, 0, 10][i], index = 110 + 110 * move / 100, fund = 120 + 120 * 2 * move / 100;
        return {
          rows: [["Index at close", String(index)], ["ETF at close", String(fund)], ["ETF two-day return", (fund > 100 ? "+" : "") + (fund - 100) + "%"]],
          note: [
            "The index ends down 1%. The ETF ends down 4% because its 20% drop comes off a higher starting value.",
            "The index falls 5% from 110 to 104.5. The ETF falls 10% from 120 to 108, leaving an 8% two-day gain.",
            "Both stay flat today. The ETF keeps its day-one gain of 20%.",
            "The ETF adds 20% of 120, or 24 points. It’s up 44% over both days. Doubling the index’s two-day gain would give only 42%."
          ][i]
        };
      }
    },

    "diversification": {
      topic: "Rebalancing", review: [1],
      bridge: "Choosing a mix is only the first step. A rally can leave Nora with more stock risk than she planned.",
      actor: "nora",
      point: "Rebalancing example",
      title: "Get Nora back to 60/40",
      scene: "Nora starts with $7,000 in stocks and $3,000 in bonds. Her target is 60% stocks and 40% bonds. Ignore taxes and fees.",
      hint: "Find 60% of the whole portfolio. Compare that target with the dollars still in stocks after the $800 transfer.",
      question: "After moving $800 from stocks into bonds, how much more should she transfer to reach her target?",
      answers: ["$80", "$200", "$1,000"],
      correct: 1,
      feedback: [
        "Calculate the target using all $10,000. Then compare it with what’s left in stocks.",
        "The first transfer leaves $6,200 in stocks. Her target is $6,000, so she moves another $200.",
        "That’s the total transfer she needs. She has already moved $800 of it."
      ],
      control: "Move from stocks to bonds",
      range: { min: 0, max: 2000, step: 200, format: dollars },
      start: 800,
      show: function (amount) {
        var stocks = 7000 - amount, bonds = 3000 + amount, off = stocks - 6000;
        return {
          rows: [["Stocks", dollars(stocks)], ["Bonds", dollars(bonds)], ["Portfolio value", "$10,000"]],
          shares: [["Stocks", stocks], ["Bonds", bonds]],
          note: off === 0 ? "Right on target. Rebalancing restores Nora’s chosen mix. She still faces market risk." :
            "Nora has " + dollars(Math.abs(off)) + (off > 0 ? " too much in stocks." : " too little in stocks.") + " Aim for $6,000 in stocks."
        };
      }
    },

    "bid-ask": {
      topic: "The bid–ask spread", review: [0, 2],
      bridge: "Mia buys and sells at the same quote. See how she can lose money even when neither price moves.",
      sceneView: quoteDesk,
      actor: "mia",
      point: "Reading a quote",
      title: "What does the spread cost?",
      scene: "Mia buys 100 shares and immediately sells them. The quote stays the same during both trades. Ignore fees.",
      hint: "An immediate buyer pays the seller’s ask. An immediate seller gets the buyer’s bid. Multiply the price gap by the number of shares.",
      question: "The bid is $20.10 and the ask is $20.22. How much does Mia lose?",
      answers: ["$12", "$0.12", "$0"],
      correct: 0,
      feedback: [
        "She pays the ask and receives the bid. Twelve cents per share times 100 shares is $12.",
        "That’s the spread on one share. How many shares did Mia trade?",
        "Even a steady quote has two prices. She pays the higher one to buy and receives the lower one to sell."
      ],
      control: "Ask price with a $20.10 bid",
      range: { min: 2011, max: 2030, step: 1, format: function (cents) { return price(cents / 100); } },
      start: 2022,
      show: function (cents) {
        // On 100 shares, each cent quoted per share costs one dollar in total.
        var spread = cents - 2010;
        return {
          rows: [["Cost to buy", dollars(cents)], ["Sale proceeds", "$2,010"], ["Loss on 100 shares", dollars(spread)]],
          note: price(spread / 100) + " spread × 100 shares = " + dollars(spread) + ". Each extra cent of spread costs Mia another dollar." + (spread > 5 ? " A wider spread often signals less liquidity." : "")
        };
      }
    },

    margin: {
      topic: "Maintenance margin", review: [1, 2],
      bridge: "The opening deposit gets Kai into the trade. Now check whether he has enough equity to stay in it.",
      actor: "kai",
      point: "Watching it fall",
      title: "How much cash is missing?",
      scene: "Kai buys $20,000 of stock with a $10,000 loan. His firm requires 25% equity on this long position. Ignore interest.",
      hint: "Calculate required equity as 25% of the current stock value. Actual equity is the current stock value minus the loan. Deposit only the shortfall.",
      question: "If the stock falls to $12,000, how much cash is Kai short?",
      answers: ["$3,000", "$2,000", "$1,000"],
      correct: 2,
      feedback: [
        "That’s the required equity. Subtract what Kai already owns.",
        "That’s his equity after subtracting the loan. How far below $3,000 is it?",
        "$12,000 − $10,000 leaves $2,000 of equity. The firm requires 25% × $12,000 = $3,000. Kai needs $1,000 more."
      ],
      control: "Current stock value",
      range: { min: 10000, max: 20000, step: 500, format: dollars },
      start: 12000,
      show: function (value) {
        var equity = value - 10000, required = value / 4, gap = required - equity;
        return {
          rows: [["Equity", dollars(equity)], ["25% required", dollars(required)], ["Cash needed", dollars(Math.max(0, gap))]],
          note: gap > 0 ? "Margin call. " + dollars(required) + " required − " + dollars(equity) + " in equity = " + dollars(gap) + " short." :
            "No call. Equity is " + dollars(-gap) + " above the minimum. The loan stays at $10,000 as the stock price changes."
        };
      }
    },

    "deferred-comp": {
      topic: "401(k) vesting", review: [3],
      bridge: "A trust protects plan assets from the employer’s creditors. Vesting tells Jax how much of the employer’s match he owns.",
      sceneView: vault,
      point: "Vesting example",
      title: "How much can Jax keep?",
      scene: "Jax contributes $3,000 to his 401(k). His employer adds $5,000 that vests 20% each year. Ignore investment gains and losses.",
      hint: "Jax keeps all of his own money. Multiply the employer’s contribution by the percentage earned over two years, then add Jax’s contribution.",
      question: "If Jax leaves after two years, how much of the $8,000 belongs to him?",
      answers: ["$3,000", "$5,000", "$3,200"],
      correct: 1,
      feedback: [
        "That covers Jax’s own contribution. Add the part of the employer’s money that vested over two years.",
        "Two years earn 40% of the match, or $2,000. Jax keeps that plus all $3,000 of his own money, for $5,000 total.",
        "Only the employer’s money follows the vesting schedule. His own $3,000 is always his."
      ],
      control: "Completed years of service",
      range: { min: 0, max: 5, step: 1, format: function (n) { return n + (n === 1 ? " year" : " years"); } },
      start: 2,
      show: function (years) {
        var vested = years * 1000;
        return {
          rows: [["His contribution", "$3,000"], ["Vested employer money", dollars(vested)], ["Total he keeps", dollars(3000 + vested)]],
          note: years * 20 + "% of $5,000 = " + dollars(vested) + ". Jax’s own contribution is 100% vested from day one."
        };
      }
    },

    "investment-taxes": {
      topic: "Holding periods", review: [0, 1],
      bridge: "Selling turns a paper gain into a realized gain. Move only the sale date to see how its tax treatment changes.",
      sceneView: taxCalendar,
      point: "Holding period",
      title: "Short-term or long-term?",
      scene: "Jax buys stock for $20 on April 2, 2024, in a taxable account. He sells for $30 the following spring.",
      hint: "Selling realizes the gain. A long-term gain requires more than a year. Compare the sale date with the first anniversary of the purchase.",
      question: "He sells on April 2, 2025. What’s his result per share?",
      answers: ["$10 long-term gain", "$10 unrealized gain", "$10 short-term gain"],
      correct: 2,
      feedback: [
        "The sale is exactly on the anniversary. What does “more than one year” mean?",
        "The sale has already happened, so the gain is realized.",
        "Selling for $30 after paying $20 realizes a $10 gain. Exactly one year is still short-term. April 3 would qualify as long-term."
      ],
      control: "Sale date in 2025",
      choices: ["April 1", "April 2", "April 3"],
      start: 1,
      show: function (i) {
        return {
          rows: [["Time held", ["Under a year", "Exactly a year", "Over a year"][i]], ["Gain per share", "$10"], ["Gain type", i === 2 ? "Long-term" : "Short-term"]],
          note: [
            "The $10 gain is short-term. The anniversary is still a day away.",
            "The anniversary still counts as short-term. The gain is taxed at ordinary income rates.",
            "Now the gain is long-term. Changing the sale date changed the tax treatment while the gain stayed at $10."
          ][i]
        };
      }
    }
  });
})();
