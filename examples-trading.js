// Prices and profits at expiration ignore fees and cover one 100-share contract.
(function () {
  "use strict";
  var ui = window.lessonExample, el = SIE.el;
  function dollars(n) { return (n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US"); }
  function prices(min, max) { return { min: min, max: max, step: 1, format: dollars }; }
  function call(price, strike) { return Math.max(0, price - strike); }
  function put(price, strike) { return Math.max(0, strike - price); }
  function net(price) { return call(price, 50) - 6; }

  function premium() {
    var panel = ui.box("premium"), expiry = ui.experiment({
      control: "Final stock price", range: prices(46, 61), start: 54, profit: net,
      show: function (price) {
        var gain = net(price);
        return {
          rows: [["Call value per share", dollars(call(price, 50))], ["Premium per share", "$6"], ["Net for 100 shares", dollars(100 * gain)]],
          note: price <= 50 ? "The call expires worthless. Jax loses the $600 he paid." :
            gain < 0 ? "In the money, still a loss. The call is worth " + dollars(-gain) + " less per share than Jax paid." :
            gain === 0 ? "Break-even! The $50 strike plus the $6 premium gives $56." :
            "The stock finished " + dollars(gain) + " above $56. That’s Jax’s profit per share."
        };
      }
    });
    var blocks = ui.box("blocks", Array.from({ length: 6 }, function (_, i) {
      return el("span", { class: i < 4 ? "ex-cash" : "ex-time" }, "$1");
    }));
    blocks.setAttribute("aria-hidden", "true");
    var purchase = ui.box("purchase", [blocks, ui.box("legend", ["$4 intrinsic", "$2 time"].map(function (s) { return el("b", {}, s); })),
      ui.say("$6 premium − $4 intrinsic value = $2 time value. The expiration date is fixed. Implied volatility can change how much that time is worth.")]);
    function switchTime(i) {
      panel.replaceChildren();
      if (i) panel.append(ui.say("At expiration, time value is $0. Find the price where Jax breaks even.", "prompt"), expiry);
      else panel.append(purchase);
    }
    switchTime(0);
    var dates = ui.choices("Date", ["At purchase", "At expiration"], 0, function (i) {
      switchTime(i);
      ui.bringIntoView(dates);
    });
    return ui.box("experiment", [dates, panel]);
  }

  function orderDesk() {
    var qty = 600, later = false;
    var board = el("div", { class: "ex-orders", "aria-live": "polite" });
    function count(n) { return n.toLocaleString("en-US"); }
    function row(name, bought, waiting) {
      var bars = ui.box("slots", Array.from({ length: 10 }, function (_, i) {
        var filled = 100 * i < bought;
        return el("span", { class: filled ? "ex-filled" : waiting ? "ex-open" : "ex-canceled" }, SIE.icon(filled ? "check" : waiting ? "clock" : "cross"));
      }));
      bars.setAttribute("aria-hidden", "true");
      var text = count(bought) + " bought";
      if (bought < 1000) text += waiting ? " · 1,000 open" : " · " + count(1000 - bought) + " canceled";
      return ui.box("order", [ui.box("control", [el("b", {}, name), el("span", {}, text)]), bars]);
    }
    function draw() {
      var full = qty === 1000;
      var note = full ? "All three fill at 10:00. IOC allows a partial fill but doesn’t require one." :
        later ? "Only AON was still open. The new shares fill it. Canceled orders stay canceled." :
        "FOK and IOC both end immediately. All-or-none can wait. Each box represents 100 shares.";
      board.replaceChildren(
        ui.say([SIE.icon("clock"), later ? "10:01 AM · 1,000 new shares at $20" : "10:00 AM · " + count(qty) + " available"], "prompt"),
        row("Fill-or-kill", full ? 1000 : 0, false),
        row("Immediate-or-cancel", qty, false),
        row("All-or-none", full || later ? 1000 : 0, !full && !later),
        ui.say(note)
      );
      jump.textContent = later ? "Back to 10:00" : "Jump ahead one minute";
    }
    var jump = SIE.button("", function () { later = !later; draw(); ui.bringIntoView(supply); }, "btn small ex-next ex-jump");
    var supply = ui.choices("Shares initially available", ["0", "600", "1,000"], 1, function (i) {
      qty = [0, 600, 1000][i]; draw();
    });
    draw();
    return ui.box("experiment", [el("b", {}, "Shares available at 10:00"), supply, board, jump]);
  }

  Object.assign(window.EXAMPLES, {
    "trading-halts": {
      point: "Find the three levels", title: "Beat the closing bell", icon: "clock",
      scene: "The S&P 500 closed at 5,000 yesterday. On a regular trading day it hits 4,650 for the first time.",
      question: "It’s 3:26 p.m. ET. What happens?",
      answers: ["A 15-minute halt", "Trading continues", "The market closes"],
      correct: 1, feedback: [
        "The drop is 7%, but check the clock. Level 1 has a cutoff.",
        "A 7% drop only pauses trading before 3:25 p.m. ET.",
        "It takes a 20% drop to end trading for the day."
      ],
      control: "First 7% drop, Eastern time", choices: ["3:24 PM", "3:25 PM", "3:26 PM"], start: 2,
      show: function (i) {
        return { rows: [["Index drop", "350 points"], ["Level 1", "7%"], ["Market", i === 0 ? "15-minute halt" : "Still trading"]],
          note: i === 0 ? "350 ÷ 5,000 = 7%. This happened just before the cutoff." : "At or after 3:25, levels 1 and 2 no longer pause trading. A 20% drop still ends the day." };
      }
    },
    "options-basics": {
      point: "Split the premium", title: "What did Jax pay for?", badge: "Split the premium",
      scene: "Jax buys a $50 call for $6 per share. The stock is at $54.",
      question: "Before expiration, the stock rises to $55 and the call trades at $8. How much of the new premium is time value per share?",
      answers: ["$0", "$2", "$3", "$5"], correct: 2,
      feedback: [
        "The option still trades for more than its exercise value.",
        "That was the time value at purchase. Use the new stock price and premium.",
        "The right to buy at $50 saves $5. Subtract that intrinsic value from the new $8 premium to get $3.",
        "That’s the intrinsic value. Which part of the $8 premium is left over?"
      ],
      build: premium,
      follow: {
        label: "Try a put", question: "A $45 put costs $5 when the stock is $43. How much is time value per share?",
        answers: ["$2", "$3", "$0", "$5"], correct: 1, feedback: [
          "That’s the intrinsic value. Subtract it from the $5 premium.",
          "Selling at $45 instead of $43 gives $2 of intrinsic value. That leaves $3 of time value.",
          "The put is worth more than you would get by exercising today.",
          "That’s the whole premium. How much do you gain by selling above the market?"
        ]
      }
    },
    "call-options": {
      actor: "kai", point: "Worked example", title: "In the money, but ahead?",
      scene: "Kai buys a $40 call for $2 per share. One contract covers 100 shares. Ignore fees.",
      question: "If the stock ends at $41, what’s his net result?",
      answers: ["$100 loss", "$100 profit", "$200 loss"], correct: 0,
      feedback: ["The call brings back $100 of the $200 cost. Kai is still down $100.", "The call is worth $100. Remember what Kai paid.", "At $41 the right to buy at $40 still has value."],
      caption: "Buyer’s net per share", control: "Stock at expiration", range: prices(34, 50), start: 41,
      profit: function (p) { return call(p, 40) - 2; },
      show: function (p) {
        var value = call(p, 40);
        return { rows: [["Call per share", dollars(value)], ["Buyer’s net", dollars((value - 2) * 100)], ["Uncovered seller’s net", dollars((2 - value) * 100)]],
          note: p <= 40 ? "Below or at the strike, Kai loses the $200 premium." : p === 42 ? "Right at break-even. The $2 of intrinsic value covers the premium." : "Subtract $2 from " + dollars(value) + " and multiply by 100. Above $42, Kai earns $100 for every extra dollar the stock rises." };
      }
    },
    "put-options": {
      point: "Worked example", title: "Take the put seller’s side",
      scene: "You sell a $30 put for $2 per share. One contract covers 100 shares. Ignore fees.",
      question: "At expiration the stock is $25. What’s your net result?",
      answers: ["$500 loss", "$300 profit", "$300 loss"], correct: 2,
      feedback: ["Include the $200 premium you received.", "The buyer can sell to you above the market price. Who takes that loss?", "Buying at $30 costs you $5 extra per share. The $2 premium offsets part of the loss."],
      caption: "Seller’s net per share", control: "Stock at expiration", range: prices(0, 40), start: 25,
      profit: function (p) { return 2 - put(p, 30); },
      show: function (p) {
        var value = put(p, 30);
        return { rows: [["Put per share", dollars(value)], ["Premium received", "$200"], ["Seller’s net", dollars((2 - value) * 100)]],
          note: p >= 30 ? "The put expires worthless. The seller keeps the $200 premium." : p === 0 ? "The stock cannot go below $0. The seller’s largest possible loss is $2,800." : "The seller’s effective cost if assigned is $30 − $2 = $28 a share. That’s the break-even price." };
      }
    },
    "covered-calls-protective-puts": {
      point: "Covered call, worked", title: "What did you give up?",
      scene: "You buy 100 shares at $30 and sell a $35 call for $1 a share. Ignore fees and dividends.",
      question: "If the stock closes at $33 at expiration, what is your total profit?",
      answers: ["$300", "$400", "$600"], correct: 1,
      feedback: ["Include the premium you collected.", "The call expires worthless. You keep the $100 premium and have a $300 gain on the stock.", "That’s the maximum profit. Did the stock reach the $35 strike?"],
      control: "Stock at expiration", range: prices(18, 52), start: 33,
      profit: function (p) { return Math.min(p, 35) - 29; },
      show: function (p) {
        return { rows: [["Stock gain or loss", dollars((p - 30) * 100)], ["Short call payoff", dollars(-call(p, 35) * 100)], ["Premium received", "$100"], ["Covered call net", dollars((Math.min(p, 35) - 29) * 100)]],
          note: p >= 35 ? "Your gain stops at $600. The call buyer gets the benefit of any rise above $35." : "The $100 premium cushions the first $1 per share of downside. You break even at $29." };
      }
    },
    "straddles-and-spreads": {
      point: "Spread, worked", title: "Find the spread’s ceiling",
      scene: "Buy a $40 call for $5 and sell a $50 call for $2 on the same stock with the same expiration. Ignore fees.",
      question: "The stock closes at $47 at expiration. What’s your profit per share?",
      answers: ["$4", "$7", "$10"], correct: 0,
      feedback: ["The $40 call is worth $7 and the $50 call expires worthless. Subtract the $3 net cost to get $4.", "That’s the spread’s value before subtracting your $3 net cost.", "That’s the strike difference. The stock finished below the upper strike."],
      control: "Stock at expiration", range: prices(34, 60), start: 47,
      profit: function (p) { return call(p, 40) - call(p, 50) - 3; },
      show: function (p) {
        var value = call(p, 40) - call(p, 50);
        return { rows: [["Spread value per share", dollars(value)], ["Net cost per share", "$3"], ["Net for 100 shares", dollars((value - 3) * 100)]],
          note: p >= 50 ? "Every extra dollar on the $40 call is offset by the $50 call. Your maximum gain is $700." : p <= 40 ? "Both calls expire worthless. Your loss is limited to the $300 you paid." : "The lower strike plus the $3 net cost gives a break-even price of $43." };
      }
    },
    "order-instructions": {
      point: "Same order, three endings", title: "Same order, three endings", badge: "Stock Burger", theme: "ex-burger", icon: "clock",
      scene: "Jax wants 1,000 shares at his $20 limit.",
      question: "He immediately buys 800 at $20. The remaining 200 are canceled. Which instruction did he use?",
      answers: ["Fill-or-kill (FOK)", "Immediate-or-cancel (IOC)", "All-or-none (AON)"], correct: 1,
      feedback: ["FOK would cancel all 1,000 if they could not fill immediately.", "IOC allows an immediate partial fill and cancels the unfilled balance.", "AON requires a complete fill. Could it buy only 800?"],
      build: orderDesk,
      follow: {
        label: "Try a new order", question: "All 300 shares are available immediately at Jax’s price. How many does a 300-share IOC order buy?",
        answers: ["0", "150", "300"], correct: 2,
        feedback: ["Only shares that cannot be bought immediately are canceled.", "A partial fill is allowed. Is it required?", "IOC takes all 300 when they’re available immediately. Nothing gets canceled."]
      }
    },
    "long-and-short": {
      actor: "mia", point: "Worked example", title: "Take both sides of a trade",
      scene: "Mia buys 100 shares at $40. Jax sells short 100 shares at $40. Ignore fees, interest and dividends.",
      question: "Both close their positions at $30. Who makes $1,000?",
      answers: ["Mia", "Jax", "Both"], correct: 1,
      feedback: ["Mia paid $40 and received only $30.", "Jax sold first at $40 and bought back at $30, keeping $10 per share.", "Their trades move in opposite directions."],
      caption: "Jax’s net per share", control: "Closing price", range: prices(0, 90), start: 30,
      profit: function (p) { return 40 - p; },
      show: function (p) {
        return { rows: [["Mia’s long position", dollars(100 * (p - 40))], ["Jax’s short position", dollars(100 * (40 - p))]],
          note: (p === 40 ? "Both break even at $40." : p > 40 ? "A short seller’s potential loss has no ceiling. This slider stops at $90, but the stock can keep rising." : "Every $1 drop earns Jax $100. The stock can only fall to zero.") };
      }
    }
  });
})();
