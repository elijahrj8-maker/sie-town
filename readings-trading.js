// The three preview readings and the options, trading and brokerage lessons.
// A section can quote an original summary by index or walk through a new example.
Object.assign(window.READINGS, {
  "bond-yields": {
    title: "How can a 5% bond yield 5.6%?",
    lead: "Zoe’s ten-year bond **trades at 90**. A corporate bond quote is a percentage of face value, also called par. With **$1,000 par**, Zoe pays 90% × $1,000 = **$900**.",
    visual: "coupon",
    columns: ["Yield", "Calculation", "Rate"],
    rows: [["Coupon rate", "$50 ÷ $1,000 par", "5%"], ["Current yield", "$50 ÷ $900 price", "≈ 5.6%"]],
    insight: "“Trades at 110” means $1,100 on this bond. The issuer still pays **$50 a year**. To find **current yield**, divide annual interest by the market price.",
    prompt: "At a quote of 110, what happens to the payment and current yield?",
    answer: "**It still pays $50.** The fixed coupon stays at 5%. Current yield falls to about 4.5% because $50 ÷ $1,100 is smaller.",
    covered: [0, 1, 2, 3],
    sections: [
      ["Which yield counts the $100 gain?",
        "If Zoe buys at $900 and the issuer repays $1,000 at maturity, she gains $100 on top of the interest.",
        "**Yield to maturity (YTM)** is the annualized return based on all scheduled payments, including repayment at par. Here it’s about **6.4%**. A shortcut gives 6.3% because it approximates when the money arrives.",
        "At $1,100, Zoe would lose $100 at maturity. That pulls YTM down to about **3.8%**, below the current yield."]
    ]
  },
  "options-basics": {
    title: "Who gets to choose?",
    lead: "The **buyer** pays a **premium** for the right to trade at a fixed price, the **strike**. If the buyer uses that right, the assigned **seller** must take the other side.",
    visual: "positions",
    columns: ["Option", "Buyer", "Seller"],
    rows: [["Call", "May **buy**", "Must **sell**"], ["Put", "May **sell**", "Must **buy**"]],
    insight: "Read **short put** one word at a time. **Short** means you sold the option. **Put** means the buyer can sell you the shares.",
    prompt: "Mia exercises a $40 call. Jax is the assigned seller. Who sells the shares, and at what price?",
    answer: "**Jax must sell at $40 per share.** Mia chose to buy at the strike. Jax collected the premium for making that promise. Another name for the seller is the **writer**.",
    covered: [0, 2, 3],
    beforePractice: 1,
    sections: [
      ["What does the premium buy?",
        "The stock trades at $73. You pay $5 per share for a call that lets you buy at $70. What does each dollar pay for?",
        { visual: "premium" },
        "**Intrinsic value** is what exercising would save today. For a call, subtract strike from stock price. For a put, reverse it. Stop at zero.",
        "**Time value** is the rest of the premium. At expiration it’s zero. If the stock stays at $73, this call ends up worth $3.",
        "One equity option contract usually covers **100 shares**. A $5 quote means you pay $500."],
      ["Which way do you want the stock to go?", 1]
    ]
  },
  "call-options": {
    title: "Who wins when the stock climbs?",
    lead: "In the video, Kai buys a **$50 call** for $3 per share. The seller has no shares to deliver. That makes it a **naked call** for the seller.",
    columns: ["At expiration", "Long call", "Naked short call"],
    rows: [
      ["Most to lose", "$3 paid", "Unlimited"],
      ["Most to gain", "Unlimited", "$3 received"],
      ["Break-even", "$53", "$53"]
    ],
    insight: "Add **strike + premium** for either side. At $53 the right to buy at $50 saves exactly the $3 Kai paid. All amounts are per share.",
    prompt: "The stock closes at $57 at expiration. How much did Kai make on one 100-share contract?",
    answer: "**$400.** The call is worth $7 per share. Subtract the $3 premium and multiply the $4 profit by 100.",
    covered: [0, 1],
    beforePractice: 1,
    sections: [["When does the call expire worthless?", 2], ["Why choose a call over shares?", 3]]
  },
  "put-options": {
    title: "How far must the stock fall?",
    lead: "A **put** lets its buyer sell at the strike. Suppose a $30 put costs $2 a share. On a 100-share contract, the buyer pays $200 and the seller receives it.",
    columns: ["At expiration", "Put buyer", "Put seller"],
    rows: [
      ["Break-even", "$30 − $2", "$30 − $2"],
      ["Most to gain", "$2,800", "$200"],
      ["Most to lose", "$200", "$2,800"]
    ],
    insight: "For puts, **strike − premium** gives the $28 break-even. If the stock goes to zero, that $28 times 100 is the buyer’s maximum gain and the seller’s maximum loss.",
    prompt: "If the stock closes at $31 at expiration, which side makes a $200 profit?",
    answer: "**The seller.** The buyer could sell for more than $30 in the market, so the put expires worthless.",
    covered: [0, 1],
    sections: [["Which sign goes with each option?", 2], ["What does a put seller expect?", 3]]
  },
  "covered-calls-protective-puts": {
    title: "Do you want income or protection?",
    lead: "You already own 100 shares. Selling a call brings in income and caps the gain. Buying a put pays for a floor under the shares.",
    columns: ["Position", "Covered call", "Protective put"],
    rows: [
      ["Add to stock", "Sell a call", "Buy a put"],
      ["Premium", "Receive it", "Pay it"],
      ["Break-even", "Stock cost − premium", "Stock cost + premium"]
    ],
    insight: "For one contract, the call caps your gain at **(strike − stock cost + premium) × 100**. The put caps your loss at **(stock cost − strike + premium) × 100**.",
    prompt: "You own 100 shares bought at $40 each and buy one $35 put for $2 per share. If the stock ends at $20 at expiration, how much do you lose overall?",
    answer: "**$700.** The right to sell at $35 limits the stock loss to $5 a share. Add the $2 premium and multiply by 100.",
    covered: [0, 1],
    beforePractice: 0,
    sections: [["Who stands behind listed options?", 2], ["When must the customer receive the disclosure?", 3]]
  },
  "closing-options": {
    title: "What trade gets you out?",
    lead: "An option buyer can sell, exercise or let the option expire. To **close** with a trade, reverse the opening transaction in the same option series.",
    columns: ["Position", "Open it", "Close it"],
    rows: [
      ["Long", "Opening purchase", "Closing sale"],
      ["Short", "Opening sale", "Closing purchase"]
    ],
    insight: "Match the stock, call or put, strike and expiration. Buying back a written option before assignment ends the writer’s obligation.",
    prompt: "You wrote a June $25 put. Does buying a July $25 put close it?",
    answer: "**No.** July has a different expiration. Buy back the June $25 put on the same stock to close the short position.",
    covered: [0],
    sections: [["When can you exercise?", 1], ["What changes hands at exercise?", 2], ["Which paperwork has a 15-day deadline?", 3]]
  },
  "straddles-and-spreads": {
    title: "How big a move does a straddle need?",
    lead: "Buy a call and a put on the same stock with the same **$50 strike and expiration**. That’s a long straddle. Say the two premiums total $5 per share.",
    columns: ["Stock at expiration", "Long straddle"],
    rows: [
      ["Below $45", "The put is worth more than $5."],
      ["$45 or $55", "Break-even. One option is worth $5."],
      ["$50", "Both expire worthless. Lose the $5 paid."],
      ["Above $55", "The call is worth more than $5."]
    ],
    insight: "Add and subtract the **total premium** from the strike to find both break-evens. The buyer risks only the premiums.",
    prompt: "If you sell both options instead and the stock ends at $50, how much do you keep?",
    answer: "**All $5 per share.** A short straddle earns the most in a quiet market. A sharp rise can cause unlimited losses on the uncovered call.",
    covered: [0],
    beforePractice: 2,
    sections: [["What risk does the seller take?", 1], ["What makes a spread different?", 2], ["What are LEAPS and combinations?", 3]]
  },
  "investment-risks": {
    title: "Can more stocks fix the problem?",
    lead: "Start with the reach of the event. A problem at one company can be diluted by other holdings. A marketwide shock can hit them all.",
    columns: ["Event", "Risk", "What helps?"],
    rows: [
      ["A recession, war or rate change", "Systematic (market)", "Hedge market exposure"],
      ["A product failure, lawsuit or scandal", "Nonsystematic", "Diversify across companies and industries"]
    ],
    insight: "Diversification reduces company and industry risk. Even a broad portfolio still carries **systematic risk**.",
    prompt: "A fund owns 400 stocks. Why could it still fall during a recession?",
    answer: "**Market risk remains.** A weak economy can reduce earnings across many industries at the same time.",
    covered: [0, 1],
    sections: [["Which payments buy less as prices rise?", 2], ["Which other risks should you recognize?", 3, "**Reinvestment risk** means the cash you get back may earn a lower rate when you invest it again."]]
  },
  "name-that-risk": {
    wideFirst: true,
    title: "What went wrong for the investor?",
    lead: "Losing money, missing a payment and struggling to sell can all hurt. Identify the event before naming the risk.",
    columns: ["Clue", "Risk"],
    rows: [
      ["You could lose the principal you invested.", "Capital"],
      ["The borrower cannot pay.", "Credit or default"],
      ["One firm’s product fails.", "Business"],
      ["A currency moves against you.", "Currency"]
    ],
    insight: "Business risk is **nonsystematic**. Spreading investments among firms can reduce it.",
    prompt: "A company misses an interest payment. Which risk does that missed payment illustrate most directly?",
    answer: "**Credit risk.** The borrower failed to make a promised payment.",
    covered: [0],
    sections: [["Why do calls and reinvestment risk go together?", 1], ["Did rates, purchasing power or the ability to sell change?", 2], ["Which tool fits each risk?", 3, "A limited partnership interest can be hard to sell. That’s **liquidity risk**. Buying index puts can hedge **systematic risk** from a marketwide drop."]]
  },
  "diversification": {
    title: "Did the rally change your plan?",
    lead: "Nora wants 60% in stocks and 40% in bonds. Stocks rise faster. Her account now holds $7,000 in stocks and $3,000 in bonds.",
    columns: ["Holding", "Now", "Target"],
    rows: [["Stocks", "$7,000", "$6,000"], ["Bonds", "$3,000", "$4,000"]],
    insight: "**Strategic allocation** sets the long-term mix. Rebalancing restores it. **Tactical allocation** deliberately shifts the mix to pursue a short-term opportunity.",
    prompt: "How can Nora get back to 60/40 without adding cash?",
    answer: "**Move $1,000 from stocks to bonds.** The account still totals $10,000, with $6,000 in stocks and $4,000 in bonds.",
    covered: [2],
    sections: [["What can diversification and hedging each do?", 0, 1], ["How sensitive is a stock to the market?", 3]]
  },
  "order-types": {
    title: "Which matters more, a fill or a price limit?",
    lead: "A **market order** seeks immediate execution at the best available price. A **limit order** sets the worst acceptable price but may never fill.",
    columns: ["Order", "What happens once the stop is reached?"],
    rows: [
      ["Stop", "Becomes a market order. The fill can be worse than the stop price."],
      ["Stop-limit", "Becomes a limit order. The price limit holds even if the order cannot fill."]
    ],
    insight: "A stop price is a **trigger**. After that, the type of order determines what can happen.",
    prompt: "A sell stop triggers at $40. The best available buyer offers $38. Can it sell at $38?",
    answer: "**Yes.** Once triggered, the market order takes the available price. A sell stop-limit with a $40 limit would reject $38 and could remain unfilled.",
    covered: [1, 2],
    sections: [["Where does each order go relative to the market?", 0], ["How long can an order stay open?", 3]]
  },
  "order-instructions": {
    title: "Can the order wait?",
    lead: "A customer wants **500 shares**. Only **300** are available. Can you fill part of the order? Can you wait for more?",
    visual: "orders",
    columns: ["Order", "Must fill all 500?", "Can wait?"],
    rows: [["Fill-or-kill", "Yes", "No"], ["All-or-none", "Yes", "Yes"], ["Immediate-or-cancel", "No", "No"]],
    insight: "With only 300 available, **FOK cancels the whole order.** AON can wait until all 500 can trade together. IOC fills what’s available immediately and cancels the rest.",
    prompt: "“Get what you can now and cancel the rest.” Which order fits?",
    answer: "**Immediate-or-cancel.** IOC allows a partial fill. Buy the 300 available now and cancel the remaining 200.",
    covered: [0],
    beforePractice: 0,
    sections: [["Who made the decision?", 2], ["When should the trade happen?", 1], ["Who keeps trading orderly?", 3]]
  },
  "bid-ask": {
    title: "Which price do you get?",
    lead: "A stock is quoted at **$20.10 bid and $20.15 ask**, size 5 × 8. To trade immediately, take the price the other side is offering.",
    columns: ["Quote", "Whose price?", "Available"],
    rows: [
      ["Bid $20.10", "Highest buyer", "500 shares"],
      ["Ask $20.15", "Lowest seller", "800 shares"]
    ],
    insight: "The ask is also called the **offer**. This quote uses lots of 100 shares. The five-cent gap is the **spread** a dealer can earn by buying at the bid and selling at the ask.",
    prompt: "You sell 100 shares immediately at this quote. How much do you receive before fees?",
    answer: "**$2,010.** You sell to the buyer at the $20.10 bid. If you were buying, you’d pay the $20.15 ask.",
    covered: [0, 1],
    beforePractice: 1,
    sections: [["What does the spread tell you about liquidity?", 2], ["Is the firm acting as agent or principal?", 3], ["What does a fair trade require?", 4]]
  },
  "long-and-short": {
    title: "Do you want the price to rise or fall?",
    lead: "Go **long** by buying shares. Go **short** by borrowing shares, selling them and later buying them back to return to the lender.",
    columns: ["For one share", "Long at $40", "Short at $40"],
    rows: [
      ["Price rises to $50", "$10 gain", "$10 loss"],
      ["Price falls to $30", "$10 loss", "$10 gain"],
      ["Price hits $0", "Lose $40", "Gain $40"]
    ],
    insight: "Ignoring costs, a long buyer can lose only the price paid. A short seller can earn at most the sale price but faces **unlimited loss** because there’s no ceiling on the buyback price.",
    prompt: "You short 100 shares at $40 and cover at $35. What is the result before costs?",
    answer: "**A $500 gain.** Covering means buying the shares back. You received $4,000 and spent $3,500 to replace them.",
    covered: [0, 1],
    beforePractice: 1,
    sections: [["Where do the borrowed shares come from?", 2, "Regulation T generally requires a 50% initial deposit on a short sale. If rising prices force short sellers to buy back shares, their purchases can drive the price still higher. That’s a **short squeeze**."], ["What happens to dividends while you’re short?", 3]]
  },
  "settlement": {
    title: "When do the securities and money change hands?",
    lead: "**Trade date (T)** is when the order fills. Settlement is when the buyer pays and the securities are delivered. Suppose the trade is on Friday and Monday is a business day.",
    columns: ["Settlement", "Timing", "In this case"],
    rows: [["Cash", "Same day", "Friday"], ["Regular way", "T + 1 business day", "Monday"]],
    insight: "Regular-way **T+1** applies to stocks, corporate and municipal bonds, U.S. government securities and options. The firm must send the confirmation at or before settlement.",
    prompt: "A regular-way stock trade takes place Friday. If Monday is a market holiday, when does it settle?",
    answer: "**Tuesday.** Count one business day after Friday, skipping the weekend and the holiday.",
    covered: [0, 4],
    sections: [["Why do older books say T+2?", 1], ["What is the Regulation T payment deadline?", 2], ["What happens if a customer freerides?", 3]]
  },
  "corporate-actions": {
    title: "Does the shareholder have a choice?",
    lead: "A **voluntary** action requires a decision by a deadline. A **mandatory** action applies to all affected holders.",
    columns: ["Action", "What happens?"],
    rows: [
      ["Tender offer", "Decide whether to sell for a set cash price, usually above market."],
      ["Exchange offer", "Decide whether to take other securities in exchange."],
      ["Rights offering", "Decide whether to buy more shares."],
      ["Split, spin-off or most mergers", "The change happens automatically."]
    ],
    prompt: "A company offers new bonds in return for old ones. What kind of offer is this?",
    answer: "**An exchange offer.** The investor chooses whether to accept replacement securities.",
    covered: [0, 2],
    sections: [["How long do holders have to decide?", 1], ["Who forwards notices and adjusts open orders?", 3]]
  },
  "margin": {
    title: "How much of the stock do you own outright?",
    lead: "You buy $10,000 of marginable stock using $5,000 of your money and a $5,000 loan. **Equity** is market value minus the loan. Ignore interest for this example.",
    columns: ["Stock value", "Loan", "Your equity"],
    rows: [["$10,000", "$5,000", "$5,000"], ["$11,000", "$5,000", "$6,000"], ["$9,000", "$5,000", "$4,000"]],
    insight: "Borrowing half doubles the percentage gain or loss on your money. A 10% drop in the stock costs 20% of your original equity. The broker can sell securities to protect the loan.",
    prompt: "If the stock rises to $12,000, what is your percentage return on the $5,000 you deposited?",
    answer: "**40%.** Equity rises to $7,000. The $2,000 gain divided by the original $5,000 is 40%.",
    covered: [],
    sections: [["How much must you deposit to start?", 0], ["When could you face a maintenance call?", 1, 2], ["Which day-trading rules are changing?", 3]]
  },
  "margin-paperwork": {
    title: "Which margin form can you decline?",
    lead: "A margin customer borrows money and pledges securities to secure the loan. Lending those securities to someone else is a separate choice.",
    columns: ["Form", "What it authorizes"],
    rows: [
      ["Credit agreement", "Required. Sets loan terms and interest charges."],
      ["Hypothecation agreement", "Required. Pledges securities as collateral."],
      ["Loan consent", "Optional. Lets the firm lend shares, often to short sellers."]
    ],
    prompt: "A customer wants a margin loan but refuses to lend shares to short sellers. Which form can they leave unsigned?",
    answer: "**Loan consent.** The customer can still sign the two required agreements to borrow against the shares.",
    covered: [0, 1],
    sections: [["Who owns shares in street name?", 2, "The firm can transfer shares electronically at settlement without waiting for the customer to sign and deliver a certificate. The customer keeps the economic benefits."], ["How are shares recorded, transferred and pledged?", 3, "Lending **fully paid shares** from a cash account requires a separate written securities lending agreement and collateral. Ordinary margin loan consent does not authorize this."]]
  },
  "short-margin": {
    title: "Why does a rising price reduce short equity?",
    lead: "A customer sells 100 shares short at $60. Add the **50% deposit** to the $6,000 sale proceeds to get a **$9,000 credit balance**. The credit stays fixed as the stock price moves.",
    columns: ["Share price", "Cost to cover", "Equity"],
    rows: [["$50", "$5,000", "$4,000"], ["$60", "$6,000", "$3,000"], ["$65", "$6,500", "$2,500"]],
    insight: "Short equity equals **credit balance minus market value**. A higher price makes the borrowed shares more expensive to replace.",
    prompt: "If the price falls to $55, how much equity is in the account?",
    answer: "**$3,500.** Subtract the $5,500 cost of replacing 100 shares from the $9,000 credit balance.",
    covered: [0],
    sections: [["Where is the maintenance threshold?", 1], ["What can you do with excess equity?", 2], ["How does portfolio margin work?", 3]]
  },
  "account-types": {
    title: "What can the representative choose?",
    lead: "A representative needs the customer’s written authorization and the firm’s approval through a principal to exercise **discretion** over any of the three A’s.",
    columns: ["Decision", "What the customer leaves open"],
    rows: [["Action", "Buy or sell?"], ["Asset", "Which security?"], ["Amount", "How many shares?"]],
    insight: "Once the customer specifies all three, the rep may generally choose the **time and price** for that day without discretionary authority.",
    prompt: "“Buy 100 shares of a bank stock today.” Which decision would require discretion?",
    answer: "**Asset.** The customer picked the action and amount. Choosing which bank’s shares to buy requires discretion.",
    covered: [0, 1],
    sections: [["Which accounts allow borrowing or short sales?", 2], ["When can an ongoing fee become a problem?", 3]]
  },
  "adviser-or-broker": {
    title: "When does the duty to the customer apply?",
    lead: "An **investment adviser** is paid for advice, often through an annual percentage of assets. A **broker-dealer** usually earns a commission or markup per transaction.",
    columns: ["Role", "Duty to the customer"],
    rows: [
      ["Adviser", "A fiduciary must put the client first throughout the advisory relationship."],
      ["Broker", "Each recommendation to a retail customer must be in that customer’s best interest."]
    ],
    insight: "Connect the **Investment Advisers Act of 1940** with advisers and **Regulation Best Interest** with broker-dealer recommendations.",
    prompt: "A client pays an annual fee for ongoing advice. Does the adviser’s fiduciary duty end between trades?",
    answer: "**No.** The duty continues throughout the advisory relationship, including periods without a trade.",
    covered: [0, 1],
    sections: [["Where do advisers register and disclose fees?", 2], ["Why might a hedge fund use a prime broker?", 3]]
  },
  "account-registrations": {
    title: "Who gets the account when one owner dies?",
    lead: "Two people hold an account together. The **registration** determines what happens to the deceased owner’s share.",
    columns: ["Registration", "Who inherits the share?"],
    rows: [
      ["Joint tenants with right of survivorship (JTWROS)", "The surviving joint owner takes the whole account."],
      ["Tenants in common (TIC)", "It goes to the deceased owner’s estate. Ownership shares can be unequal."]
    ],
    prompt: "Sam owns 70% as a tenant in common. If Sam dies, does the other owner automatically get that 70%?",
    answer: "**No.** Sam’s share goes to the estate. The other tenant keeps their original 30%.",
    covered: [0],
    sections: [["Who owns a minor’s account?", 1], ["How can an individual name a beneficiary?", 2], ["What must the firm do when a customer dies?", 3]]
  },
  "business-accounts": {
    title: "Which document gives someone authority to trade?",
    lead: "Before accepting an order, match the type of account with the document that identifies who can act.",
    columns: ["Account", "Evidence of authority"],
    rows: [
      ["Corporation", "Corporate resolution naming the authorized traders"],
      ["Partnership", "Partnership agreement identifying who can act"],
      ["Trust", "Trust agreement naming the trustee"],
      ["Estate", "Death certificate plus letters testamentary or letters of administration naming the representative"]
    ],
    insight: "A corporation’s charter or bylaws must also permit margin trading. A personal **power of attorney** ends at death.",
    prompt: "A partner wants to trade for the partnership. Which document should the firm check first?",
    answer: "**The partnership agreement.** It identifies which partners may act for the account.",
    covered: [0, 2],
    sections: [["Who manages a trust, and can it change?", 1], ["Which powers survive incapacity?", 3]]
  }
});
