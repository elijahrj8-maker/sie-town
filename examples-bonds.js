// Worked examples for splits and fixed income. All amounts are per share or per bond unless stated.
(function () {
  "use strict";
  function money(n) { return "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }

  Object.assign(window.EXAMPLES, {
    "splits-buybacks": {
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
