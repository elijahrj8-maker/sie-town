// Investing examples for the Read step. Dollar amounts in the calculations are per share unless stated.
(function () {
  "use strict";

  function dollars(n) { return "$" + n.toLocaleString("en-US"); }
  function price(n) { return "$" + n.toFixed(2); }
  function millions(n) { return "$" + n + " million"; }

  Object.assign(window.EXAMPLES, {
    "mutual-funds": {
      point: "Worked example",
      title: "What’s one fund share worth?",
      scene: "A fund owes $2 million and has 2.5 million shares outstanding. Only the value of its assets changes.",
      question: "If the assets are worth $52 million, what’s the NAV per share?",
      answers: ["$10.00", "$20.00", "$20.80"],
      correct: 1,
      feedback: [
        "That would fit 5 million shares. This fund has half that many.",
        "Subtract the $2 million debt first. The remaining $50 million belongs to 2.5 million shares.",
        "You divided all the assets by the shares. What does the fund still owe?"
      ],
      control: "Total assets",
      range: { min: 32, max: 72, step: 5, format: millions },
      start: 52,
      show: function (assets) {
        var net = assets - 2, nav = net / 2.5;
        return {
          rows: [["Liabilities", "$2 million"], ["Net assets", millions(net)], ["NAV per share", price(nav)]],
          note: millions(net) + " ÷ 2.5 million shares = " + price(nav) + ". Every $5 million change in assets moves NAV by $2."
        };
      }
    },

    "fund-fees": {
      point: "Finding the public offering price",
      title: "What does the buyer pay?",
      scene: "A fund’s NAV is $18.60 per share. The front-end sales charge is a percentage of the public offering price (POP).",
      question: "With a 7% sales charge, what’s the POP?",
      answers: ["$18.60", "$19.90", "$20.00"],
      correct: 2,
      feedback: [
        "That’s the NAV. The buyer pays the sales charge too.",
        "Adding 7% to NAV uses the wrong base. The $18.60 represents 93% of what the buyer pays.",
        "At $20, the charge is $1.40. That leaves $18.60 invested."
      ],
      control: "Front-end sales charge",
      choices: ["0%", "5%", "7%"],
      start: 2,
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
      point: "Why daily resets hurt",
      title: "Two days in a 2× ETF",
      scene: "An index and a daily 2× ETF each start at 100. On day one the index gains 10% to reach 110. The ETF gains 20% to reach 120. Ignore fees.",
      question: "The index falls 10% on day two. Where does the ETF finish?",
      answers: ["96", "98", "100"],
      correct: 0,
      feedback: [
        "On day two the ETF loses 20% of 120. That’s 24 points, leaving 96.",
        "The index lost 1% over both days. The ETF targets twice each day’s move separately.",
        "The second move starts at 120. A 20% loss there costs more than the first day’s 20% gain."
      ],
      control: "Day two’s index move",
      choices: ["−10%", "0%", "+10%"],
      start: 0,
      show: function (i) {
        var move = i - 1, index = 110 + 11 * move, fund = 120 + 24 * move;
        return {
          rows: [["Index at close", String(index)], ["ETF at close", String(fund)], ["ETF two-day return", (fund > 100 ? "+" : "") + (fund - 100) + "%"]],
          note: [
            "The index ends down 1%. The ETF ends down 4% because its 20% drop comes off a higher starting value.",
            "Both stay flat today. The ETF keeps its day-one gain of 20%.",
            "The ETF adds 20% of 120, or 24 points. It’s up 44% over both days. Doubling the index’s two-day gain would give only 42%."
          ][i]
        };
      }
    },

    "diversification": {
      actor: "nora",
      point: "Rebalancing example",
      title: "Get Nora back to 60/40",
      scene: "Nora has $7,000 in stocks and $3,000 in bonds. Her target is 60% stocks and 40% bonds. Ignore taxes and fees.",
      question: "How much should she move from stocks to bonds?",
      answers: ["$700", "$1,000", "$2,000"],
      correct: 1,
      feedback: [
        "That’s 10% of her stocks. The target percentages apply to her entire $10,000.",
        "She needs $6,000 in stocks. Moving $1,000 to bonds leaves her with exactly $4,000 in bonds.",
        "That would leave equal amounts in stocks and bonds. Nora wants more in stocks."
      ],
      control: "Move from stocks to bonds",
      range: { min: 0, max: 2000, step: 200, format: dollars },
      start: 1000,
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
      actor: "mia",
      point: "Reading a quote",
      title: "Buy and sell a second later",
      scene: "Mia buys 100 shares and immediately sells them. The quote stays the same during both trades. Ignore fees.",
      question: "The bid is $20.10 and the ask is $20.15. How much does Mia lose?",
      answers: ["$5", "$0.05", "$0"],
      correct: 0,
      feedback: [
        "She pays the ask and receives the bid. Five cents per share times 100 shares is $5.",
        "That’s the spread on one share. How many shares did Mia trade?",
        "Even a steady quote has two prices. She pays the higher one to buy and receives the lower one to sell."
      ],
      control: "Ask price with a $20.10 bid",
      range: { min: 2011, max: 2030, step: 1, format: function (cents) { return price(cents / 100); } },
      start: 2015,
      show: function (cents) {
        // On 100 shares, each cent quoted per share costs one dollar in total.
        var spread = cents - 2010;
        return {
          rows: [["Cost to buy", dollars(cents)], ["Sale proceeds", "$2,010"], ["Loss on 100 shares", dollars(spread)]],
          note: price(spread / 100) + " spread × 100 shares = " + dollars(spread) + ". Each extra cent of spread costs Mia another dollar."
        };
      }
    },

    margin: {
      actor: "kai",
      point: "Watching it fall",
      title: "When does Kai get a margin call?",
      scene: "Kai buys $20,000 of stock with a $10,000 loan. His firm requires 25% equity on this long position. Ignore interest.",
      question: "If the stock falls to $12,000, how much cash is Kai short?",
      answers: ["$3,000", "$2,000", "$1,000"],
      correct: 2,
      feedback: [
        "That’s the required equity. Subtract what Kai already owns.",
        "That’s his equity after subtracting the loan. How far below $3,000 is it?",
        "Kai has $2,000 in equity and needs $3,000. A $1,000 cash deposit covers the gap."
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
      point: "Vesting example",
      title: "How much can Jax keep?",
      scene: "Jax contributes $3,000 to his 401(k). His employer adds $5,000 that vests 20% each year. Ignore investment gains and losses.",
      question: "If Jax leaves after three years, how much of the $8,000 belongs to him?",
      answers: ["$3,000", "$6,000", "$4,800"],
      correct: 1,
      feedback: [
        "That covers Jax’s own contribution. Add the part of the employer’s money that vested over three years.",
        "Jax keeps his $3,000 plus 60% of the employer’s $5,000.",
        "Only the employer’s money follows the vesting schedule. His own $3,000 is always his."
      ],
      control: "Completed years of service",
      range: { min: 0, max: 5, step: 1, format: function (n) { return n + (n === 1 ? " year" : " years"); } },
      start: 3,
      show: function (years) {
        var vested = years * 1000;
        return {
          rows: [["His contribution", "$3,000"], ["Vested employer money", dollars(vested)], ["Total he keeps", dollars(3000 + vested)]],
          note: years * 20 + "% of $5,000 = " + dollars(vested) + ". Jax’s own contribution is 100% vested from day one."
        };
      }
    },

    "investment-taxes": {
      point: "Holding period",
      title: "What difference does a day make?",
      scene: "Jax buys stock for $20 on April 2, 2024, in a taxable account. He sells for $30 the following spring.",
      question: "Which is the first day Jax can sell for a long-term gain?",
      answers: ["April 1, 2025", "April 2, 2025", "April 3, 2025"],
      correct: 2,
      feedback: [
        "He hasn’t reached the anniversary yet. Start counting the day after purchase.",
        "That’s exactly one year. A long-term gain requires more than a year.",
        "April 3 is the first day past the anniversary. The holding period starts the day after purchase and includes the sale date."
      ],
      control: "Sale date in 2025",
      choices: ["April 1", "April 2", "April 3"],
      start: 2,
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
