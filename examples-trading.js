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
    function showQuote(stock, price) {
      var intrinsic = call(stock, 50), time = price - intrinsic;
      var blocks = ui.box("blocks", Array.from({ length: price }, function (_, i) {
        return el("span", { class: i < intrinsic ? "ex-cash" : "ex-time" }, "$1");
      }));
      blocks.setAttribute("aria-hidden", "true");
      var legend = ui.box("legend", [el("b", {}, dollars(intrinsic) + " intrinsic"), el("b", {}, dollars(time) + " time")]);
      legend.style.gridTemplateColumns = intrinsic + "fr " + time + "fr";
      return ui.box("purchase", [
        ui.say("Stock " + dollars(stock) + " · Call premium " + dollars(price), "prompt"), blocks, legend,
        ui.say("Exercising saves " + dollars(stock) + " − $50 = " + dollars(intrinsic) + ". The rest of the current premium is time value, " +
          dollars(price) + " − " + dollars(intrinsic) + " = " + dollars(time) + ".")
      ]);
    }
    function switchTime(i) {
      if (i === 2) panel.replaceChildren(ui.say("Time value is now $0. Jax paid $6 originally. Find where he breaks even.", "prompt"), expiry);
      else panel.replaceChildren(i ? showQuote(55, 8) : showQuote(54, 6));
    }
    switchTime(1);
    var dates = ui.choices("Date", ["Purchase", "Later quote", "Expiration"], 1, function (i) {
      switchTime(i);
      ui.bringIntoView(dates);
    });
    return ui.box("experiment", [dates, panel]);
  }

  function orderDesk() {
    var qty = 800, later = false;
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
    var supply = ui.choices("Shares initially available", ["0", "600", "800", "1,000"], 2, function (i) {
      qty = [0, 600, 800, 1000][i]; later = false; draw();
    });
    draw();
    return ui.box("experiment", [el("b", {}, "Shares available at 10:00"), supply, board, jump]);
  }

  Object.assign(window.EXAMPLES, {
    "trading-halts": {
      topic: "Trading halts", review: [0, 1],
      bridge: "The size of the drop sets the level. The clock tells you whether trading pauses.",
      point: "Find the three levels", title: "Does the market halt?", icon: "clock",
      scene: "The S&P 500 closed at 5,000 yesterday. On a regular trading day it hits 4,650 for the first time.",
      hint: "Divide the drop by yesterday’s close. A first 7% or 13% drop triggers a halt only before 3:25 p.m. ET on a regular day.",
      question: "It’s 3:26 p.m. ET. What happens?",
      answers: ["A 15-minute halt", "Trading continues", "The market closes"],
      correct: 1, feedback: [
        "The drop is 7%, but check the clock. Level 1 has a cutoff.",
        "The 350-point drop is 350 ÷ 5,000 = 7%. It’s past the 3:25 p.m. cutoff, so trading continues.",
        "It takes a 20% drop to end trading for the day."
      ],
      control: "First 7% drop, Eastern time", choices: ["3:24 PM", "3:25 PM", "3:26 PM"], start: 2,
      show: function (i) {
        return { rows: [["Index drop", "350 points"], ["Level 1", "7%"], ["Market", i === 0 ? "15-minute halt" : "Still trading"]],
          note: i === 0 ? "350 ÷ 5,000 = 7%. This happened just before the cutoff." : "At or after 3:25, levels 1 and 2 no longer pause trading. A 20% drop still ends the day." };
      }
    },
    "options-basics": {
      topic: "Option premiums", review: [2, 3],
      bridge: "Jax pays for the right to buy at a fixed price. If the stock stays put, which part of the premium disappears at expiration?",
      point: "Split the premium", title: "Split the call premium", badge: "Split the premium",
      scene: "Jax pays $6 for a $50 call when the stock is at $54. Compare the premium at purchase with a later $8 quote. All figures are per share.",
      hint: "A call lets its owner buy at the strike. Find what exercising would save at today’s stock price, then subtract that saving from today’s premium.",
      checkScene: "Before expiration, Jax’s call with a $50 strike trades at $8 per share. The stock is at $55.",
      question: "How much of the $8 premium is time value per share?",
      answers: ["$0", "$2", "$3", "$5"], correct: 2,
      feedback: [
        "The option still trades for more than its exercise value.",
        "Compare the $55 stock price with the $50 strike. Then subtract the difference from $8.",
        "The right to buy at $50 saves $5. Subtract that intrinsic value from the $8 premium to get $3.",
        "That’s the intrinsic value. Which part of the $8 premium is left over?"
      ],
      build: premium,
      follow: {
        label: "Try a put", hint: "A put lets the owner sell at the strike. Subtract the benefit of selling above market from the premium.", question: "A $45 put costs $5 when the stock is $43. How much is time value per share?",
        answers: ["$2", "$3", "$0", "$5"], correct: 1, feedback: [
          "That’s the intrinsic value. Subtract it from the $5 premium.",
          "Selling at $45 instead of $43 gives $2 of intrinsic value. That leaves $3 of time value.",
          "The put is worth more than you would get by exercising today.",
          "That’s the whole premium. How much do you gain by selling above the market?"
        ]
      }
    },
    "call-options": {
      topic: "Call break-even", review: [0, 1, 3],
      bridge: "Kai broke even at $53 in the video. Try a new contract with a different strike and premium.",
      actor: "kai", point: "Worked example", title: "In the money, but ahead?",
      scene: "Kai buys a $40 call for $2 per share. One contract covers 100 shares. Ignore fees.",
      hint: "At expiration, the call is worth the amount the stock exceeds the strike, with a floor of zero. Subtract the premium per share, then multiply by 100.",
      question: "If the stock ends at $41, what’s his net result?",
      answers: ["$100 loss", "$100 profit", "$200 loss"], correct: 0,
      feedback: ["At $41, buying for $40 saves $1 a share. Subtract the $2 paid. A $1 loss on each of 100 shares totals $100.", "The call is worth $100. Remember what Kai paid.", "At $41 the right to buy at $40 still has value."],
      caption: "Buyer’s net per share", control: "Stock at expiration", range: prices(34, 50), start: 41,
      profit: function (p) { return call(p, 40) - 2; },
      show: function (p) {
        var value = call(p, 40);
        return { rows: [["Call per share", dollars(value)], ["Buyer’s net", dollars((value - 2) * 100)], ["Uncovered seller’s net", dollars((2 - value) * 100)]],
          note: p <= 40 ? "Below or at the strike, Kai loses the $200 premium." : p === 42 ? "Right at break-even. The $2 of intrinsic value covers the premium." : "Subtract $2 from " + dollars(value) + " and multiply by 100. Above $42, Kai earns $100 for every extra dollar the stock rises." };
      }
    },
    "put-options": {
      topic: "Selling a put", review: [0, 2, 4],
      bridge: "Mia bought the right to sell. Take the seller’s side. Why would you want the stock to stay flat or rise?",
      point: "Worked example", title: "Take the put seller’s side",
      scene: "You sell a $30 put for $2 per share. One contract covers 100 shares. Ignore fees.",
      hint: "The seller keeps the premium but must buy at the strike if assigned. Compare that cost with the stock’s value, include the premium, then multiply by 100.",
      question: "At expiration the stock is $25. You’re assigned and immediately sell the shares. What is your net result?",
      answers: ["$500 loss", "$300 profit", "$300 loss"], correct: 2,
      feedback: ["Include the $200 premium you received.", "The buyer can sell to you above the market price. Who takes that loss?", "Buying at $30 and selling at $25 loses $5 per share. The $2 premium cuts that to a $3 loss. On 100 shares you lose $300."],
      caption: "Seller’s net per share", control: "Stock at expiration", range: prices(0, 40), start: 25,
      profit: function (p) { return 2 - put(p, 30); },
      show: function (p) {
        var value = put(p, 30);
        return { rows: [["Put per share", dollars(value)], ["Premium received", "$200"], ["Seller’s net", dollars((2 - value) * 100)]],
          note: p >= 30 ? "The put expires worthless. The seller keeps the $200 premium." : p === 0 ? "The stock cannot go below $0. The seller’s largest possible loss is $2,800." : "The seller’s effective cost if assigned is $30 − $2 = $28 a share. That’s the break-even price." };
      }
    },
    "covered-calls-protective-puts": {
      topic: "Covered calls", review: [0, 2],
      bridge: "Selling a call on shares you own brings in a premium. How much upside do you give up if the stock keeps rising?",
      point: "Covered call, worked", title: "Covered call profit",
      scene: "You buy 100 shares at $30 and sell a $35 call for $1 a share. Ignore fees and dividends.",
      hint: "Below the strike, the call expires worthless. Add the premium received to the stock gain per share and multiply by 100.",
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
      topic: "Bull call spreads", review: [3],
      bridge: "A long straddle can profit from a large move either way. A bull call spread bets on a rise and caps the payoff.",
      point: "Spread, worked", title: "Profit on a call spread",
      scene: "Buy a $40 call for $5 and sell a $50 call for $2 on the same stock with the same expiration. Ignore fees.",
      hint: "At expiration each call is worth the stock price above its strike, or zero if below. Subtract the sold call’s value from the bought call’s value, then subtract your net cost.",
      question: "The stock closes at $47 at expiration. What’s your profit per share?",
      answers: ["$4", "$7", "$10"], correct: 0,
      feedback: ["The $40 call is worth $7 and the $50 call expires worthless. You paid $5 − $2 = $3 net, leaving $7 − $3 = $4 per share.", "That’s the spread’s value before subtracting your $3 net cost.", "That’s the strike difference. The stock finished below the upper strike."],
      control: "Stock at expiration", range: prices(34, 60), start: 47,
      profit: function (p) { return call(p, 40) - call(p, 50) - 3; },
      show: function (p) {
        var value = call(p, 40) - call(p, 50);
        return { rows: [["Spread value per share", dollars(value)], ["Net cost per share", "$3"], ["Net for 100 shares", dollars((value - 3) * 100)]],
          note: p >= 50 ? "Every extra dollar on the $40 call is offset by the $50 call. Your maximum gain is $700." : p <= 40 ? "Both calls expire worthless. Your loss is limited to the $300 you paid." : "The lower strike plus the $3 net cost gives a break-even price of $43." };
      }
    },
    "order-instructions": {
      topic: "Order instructions", review: [0, 1],
      bridge: "Take the counter at Stock Burger. Every order starts with the same supply. Only the instructions change.",
      point: "Same order, three endings", title: "Same order, three endings", badge: "Stock Burger", theme: "ex-burger", icon: "clock",
      scene: "Jax places an order to buy 1,000 shares with a $20 limit.",
      hint: "Two instructions require all 1,000 shares together. Look for the one that permits a partial purchase and ends immediately.",
      question: "Only 800 shares are available at $20. He buys those immediately and the remaining 200 are automatically canceled. Which instruction did he use?",
      answers: ["Fill-or-kill (FOK)", "Immediate-or-cancel (IOC)", "All-or-none (AON)"], correct: 1,
      feedback: ["FOK would cancel all 1,000 if they could not fill immediately.", "IOC allows an immediate partial fill and cancels the unfilled balance.", "AON requires a complete fill. Could it buy only 800?"],
      build: orderDesk,
      follow: {
        label: "Try a new order", hint: "An IOC order buys as many shares as it can immediately, up to the quantity requested.", question: "All 300 shares are available immediately at Jax’s price. How many does a 300-share IOC order buy?",
        answers: ["0", "150", "300"], correct: 2,
        feedback: ["Only shares that cannot be bought immediately are canceled.", "A partial fill is allowed. Is it required?", "IOC takes all 300 when they’re available immediately. Nothing gets canceled."]
      }
    },
    "long-and-short": {
      topic: "Short sales", review: [0, 1],
      bridge: "A short seller receives cash up front but still owes the shares. Find out how the buyback price determines profit.",
      actor: "mia", point: "Worked example", title: "Long vs. short",
      scene: "Mia buys 100 shares at $40. Jax sells short 100 shares at $40. Ignore fees, interest and dividends.",
      hint: "A long investor buys first. A short seller sells borrowed shares first, then buys them back. Who received the higher price and paid the lower one?",
      question: "Both close their positions when the stock reaches $30. Who makes $1,000?",
      answers: ["Mia", "Jax", "Both"], correct: 1,
      feedback: ["Mia paid $40 and received only $30.", "Jax sold at $40 and bought back at $30, keeping $10 × 100 = $1,000. Mia bought first, so she lost that amount.", "Their trades move in opposite directions."],
      caption: "Jax’s net per share", control: "Closing price", range: prices(0, 90), start: 30,
      profit: function (p) { return 40 - p; },
      show: function (p) {
        return { rows: [["Mia’s long position", dollars(100 * (p - 40))], ["Jax’s short position", dollars(100 * (40 - p))]],
          note: (p === 40 ? "Both break even at $40." : p > 40 ? "A short seller’s potential loss has no ceiling. This slider stops at $90, but the stock can keep rising." : "Every $1 drop earns Jax $100. The stock can only fall to zero.") };
      }
    }
  });
})();
