// Capital markets, equities and the first bond lessons. Each summary paragraph
// is either taught in the opening (covered) or read under a question (sections).
Object.assign(window.READINGS, {
  "regulators": {
    title: "Who makes the rules, and who enforces them?",
    lead: "Congress passes securities laws. The **SEC** is the federal agency that enforces them and oversees FINRA, a **self-regulatory organization (SRO)**.",
    columns: ["Group", "What it does"],
    rows: [
      ["FINRA", "Writes and enforces rules for member broker-dealers."],
      ["MSRB", "Writes municipal securities rules but cannot enforce them."],
      ["FINRA, SEC and bank regulators", "Enforce MSRB rules, depending on the firm."]
    ],
    prompt: "A brokerage firm breaks a municipal securities rule. Can the MSRB fine the firm?",
    answer: "**No.** The MSRB wrote the rule. FINRA or the SEC can enforce it against a member brokerage firm.",
    covered: [0, 1],
    sections: [["Who regulates securities at the state level?", 2], ["What if a bank or broker fails?", 3]],
    insight: "If a member brokerage fails and customer assets are missing, **SIPC** can cover up to $500,000 per customer, including up to $250,000 for cash. Market losses aren’t covered."
  },
  "securities-laws": {
    title: "Is the company issuing shares or are investors trading them?",
    lead: "Follow a share from its first public sale to the exchange. Two laws passed a year apart cover different parts of that journey.",
    columns: ["Law", "What it covers"],
    rows: [
      ["Securities Act of 1933", "New issues generally require registration and a prospectus for investors."],
      ["Securities Exchange Act of 1934", "Trading, exchanges, broker-dealers, margin and insider trading."]
    ],
    insight: "The **1934 act** also created the SEC. Later laws added protections for bondholders, fund investors and brokerage customers.",
    prompt: "A shareholder sells stock on an exchange a year after the company first went public. Which of these laws governs that trading?",
    answer: "**The 1934 act.** An existing shareholder is trading shares after the initial offering.",
    covered: [0],
    sections: [["Which laws cover bonds, funds and advisers?", 1], ["When can SIPC help a customer?", 2], ["What can insiders owe, and what must firms check?", 3]]
  },
  "the-fed": {
    title: "What happens when the Fed buys bonds?",
    lead: "The Federal Reserve (Fed) uses **monetary policy** to influence interest rates. Its Federal Open Market Committee (FOMC) sets a target for the fed funds rate and directs open market operations.",
    columns: ["Fed action", "Bank reserves", "Rate pressure"],
    rows: [
      ["Buys Treasuries", "Rise", "Down"],
      ["Sells Treasuries", "Fall", "Up"]
    ],
    insight: "Buying adds cash to banks. Lower rates can encourage borrowing (**easy money**). Selling drains cash. Higher rates can cool inflation (**tight money**).",
    prompt: "Borrowing has slowed. Which trade would the Fed use to put more money into banks?",
    answer: "**Buy Treasuries.** The Fed pays for the bonds, adding reserves. As market rates fall, existing fixed-rate bonds generally rise in price.",
    covered: [0, 1],
    sections: [["What other tools does the Fed have?", 2], ["Who controls taxes and spending?", 3]]
  },
  "business-cycle": {
    title: "Which way is the economy moving?",
    lead: "Track whether production and spending are rising or falling. A change in direction marks a turning point in the **business cycle**.",
    columns: ["Phase", "Economic activity"],
    rows: [
      ["Expansion", "Rising"],
      ["Peak", "At the top before a decline"],
      ["Contraction", "Falling"],
      ["Trough", "At the bottom before growth resumes"]
    ],
    insight: "**Leading** indicators can signal the next turn. **Lagging** indicators help confirm it later.",
    prompt: "Production has fallen for months, then begins a sustained rise. Which turning point did the economy pass?",
    answer: "**The trough.** Activity hit its low point between contraction and expansion.",
    covered: [0],
    sections: [["When might a downturn count as a recession?", 1], ["Which indicators move first?", 2], ["Which businesses hold up in a downturn?", 3]]
  },
  "money-and-inflation": {
    title: "Would you change spending or the money supply?",
    lead: "Economic growth has stalled. Listen to what each economist wants policymakers to change.",
    columns: ["Approach", "Policy choice"],
    rows: [
      ["Keynesian", "Use fiscal policy. Congress and the president can raise spending or cut taxes to boost demand."],
      ["Monetarist", "Focus on the money supply, which the Fed influences. Milton Friedman favored slow, steady growth in money."]
    ],
    prompt: "An economist wants Congress to fund new bridges so more people can earn and spend wages. Which approach fits?",
    answer: "**Keynesian.** The proposal uses government spending to raise demand, a form of fiscal policy.",
    covered: [0],
    sections: [["What counts as money in M1 and M2?", 1], ["Who loses purchasing power when prices rise?", 2], ["What if prices fall or growth stalls?", 3]]
  },
  "financial-statements": {
    title: "What’s left for shareholders?",
    lead: "A **balance sheet** shows what a company owns and owes on one date. Its **income statement** shows earnings over time, starting with sales and subtracting costs, interest and taxes to get net income.",
    columns: ["Balance sheet", "On June 30"],
    rows: [
      ["Assets", "$900 owned"],
      ["Liabilities", "$650 owed"],
      ["Shareholders’ equity", "$900 − $650 = $250"]
    ],
    insight: "**Assets = liabilities + shareholders’ equity.** If both sides of that equation fall by the same amount, it still balances.",
    prompt: "The company pays $50 of loan principal with cash. How much equity remains?",
    answer: "**Still $250.** Assets fall to $850 and liabilities to $600. Subtracting gives the same equity as before.",
    covered: [0, 1],
    sections: [["How do earnings compare with the share price?", 2], ["Can the company cover its short-term bills?", 3]]
  },
  "market-players": {
    title: "Who takes the order, and who holds your shares?",
    lead: "A single order can pass through several firms. A **broker** trades for customers. A **dealer** trades for its own account. A broker-dealer can do either.",
    columns: ["Role", "Job on the trade"],
    rows: [
      ["Introducing firm", "Works with you and sends on the order. Holds no customer assets."],
      ["Market maker", "Stands ready to buy and sell at quoted prices."],
      ["Carrying firm", "Also called a clearing firm. Holds customer cash and securities, keeps records and sends statements."]
    ],
    insight: "An order can go to an exchange or a market maker. The firm that took your order may have another firm handle custody.",
    prompt: "You signed up with Firm A, but Firm B holds your shares and sends your statements. Which is the carrying firm?",
    answer: "**Firm B.** Holding the assets and sending statements are the clues. Firm A introduced the account.",
    covered: [0, 1],
    sections: [["Where do shares go after the trade?", 2], ["Which investors can buy restricted offerings?", 3, "A **QIB** generally receives fewer regulatory protections than a retail investor. Regulators expect these large institutions to evaluate more of the risk themselves."]]
  },
  "four-markets": {
    title: "Who gets the money when a share changes hands?",
    lead: "A company can raise cash by selling new shares. Its shareholders can also sell shares they already own. Follow the proceeds to tell the two transactions apart.",
    columns: ["Sale", "Who gets paid?", "Market"],
    rows: [
      ["New shares", "The issuer", "Primary"],
      ["Existing shares", "The selling investor", "Secondary"]
    ],
    prompt: "A public company issues more stock to build a factory. Is the sale primary or secondary?",
    answer: "**Primary.** The company receives the proceeds from selling new shares, even though its other shares already trade.",
    covered: [0],
    sections: [["Where do investors trade with each other?", 1], ["What can a dark pool keep private?", 2, 3]]
  },
  "trading-halts": {
    title: "Does trading pause or stop for the day?",
    lead: "For a market-wide circuit breaker, measure the **S&P 500 decline from yesterday’s close**. Then check the time. These cutoffs apply on a regular trading day.",
    columns: ["First decline", "Before 3:25 p.m. ET", "3:25 p.m. ET or later"],
    rows: [
      ["Level 1 • 7%", "Pause 15 min", "Keep trading"],
      ["Level 2 • 13%", "Pause 15 min", "Keep trading"],
      ["Level 3 • 20%", "End trading", "End trading"]
    ],
    insight: "Each level can trigger only once a day. A halt in a **single stock** follows different rules.",
    prompt: "The market paused at Level 1 this morning. At 2 p.m. ET the S&P 500 first reaches a 13% decline. Does it pause again?",
    answer: "**Yes, for 15 minutes.** This is the first Level 2 trigger, and it’s before 3:25 p.m. ET.",
    covered: [0],
    sections: [["Why might just one stock stop trading?", 1], ["Who makes rules under SEC oversight?", 2, "FINRA and the Municipal Securities Rulemaking Board (MSRB) are also **self-regulatory organizations**. The MSRB writes municipal rules. Other regulators enforce them."], ["Who clears the trades and guarantees listed options?", 3]]
  },
  "ipo": {
    title: "When can a customer commit to buying IPO shares?",
    lead: "The **Securities Act of 1933** calls for full and fair disclosure to investors in new issues. In a registered initial public offering (IPO), filing with the SEC starts the wait.",
    columns: ["Stage", "What can the firm do?"],
    rows: [
      ["Before filing", "No offers or sales."],
      ["Cooling off", "Use the red herring, hold road shows and take nonbinding indications of interest. No sales."],
      ["Once effective", "Take orders and payment. Deliver the final prospectus."]
    ],
    insight: "The **red herring** is a preliminary prospectus. It leaves out the final offering price and effective date. The usual waiting period is 20 days, but the effective date can change. A **road show** is a presentation to potential investors.",
    prompt: "A customer receives a red herring and says, “I might buy 200 shares.” Can the firm record that interest?",
    answer: "**Yes, as a nonbinding indication of interest.** Neither side is committed. The firm must wait until the offering is effective to accept an order or payment.",
    covered: [0, 1, 2],
    sections: [["Does registration mean the SEC recommends the stock?", 3]]
  },
  "underwriting": {
    title: "Who takes the loss if new shares don’t sell?",
    lead: "Underwriters help a company sell its new shares. Check what the underwriters agreed to buy before deciding who bears the risk.",
    columns: ["Deal", "How it works", "Risk falls on"],
    rows: [
      ["Firm commitment", "Buy the whole issue and resell it.", "Syndicate"],
      ["Best efforts", "Sell as agents and return unsold shares.", "Issuer"]
    ],
    insight: "The **managing underwriter** forms the syndicate. In a firm commitment, its members share the risk. The **selling group** only helps sell.",
    prompt: "A selling group member finds no buyers for its allotment in a firm commitment. Must it buy the shares?",
    answer: "**No.** The underwriting syndicate bears the risk of unsold shares. The selling group member misses out on the selling concession, usually the largest piece of the underwriting spread.",
    covered: [0, 1],
    sections: [["When do investors get their money back?", 2], ["How is the underwriting spread divided?", 3]]
  },
  "going-public-paperwork": {
    title: "What can an IPO announcement tell you?",
    lead: "A **tombstone ad** announces the facts of a new issue. The prospectus makes the offer. An issuer and existing shareholders may both sell shares in an offering, so check who gets the proceeds.",
    columns: ["Item", "Sample tombstone ad"],
    rows: [
      ["Issuer", "Town Transit Inc."],
      ["Security and amount", "500,000 new common shares"],
      ["Price", "$20 per share"],
      ["Underwriters", "Hill Securities and Lake Capital"]
    ],
    insight: "**New shares** raise money for the company. When owners sell shares they already have, those owners receive the money.",
    prompt: "Could the ad add “An outstanding investment with great growth potential” below the price?",
    answer: "**No.** A tombstone ad gives basic facts. That sentence tries to persuade the reader to buy.",
    covered: [0],
    sections: [["Can underwriters support the price?", 1], ["What happens to the existing shareholders?", 2], ["How does the issuer file with the state?", 3]]
  },
  "ipo-extras": {
    title: "How many extra shares can the underwriters buy?",
    lead: "When demand is strong, a **greenshoe** lets underwriters buy up to 15% more shares from the issuer at the agreed offering price. This overallotment option takes its name from Green Shoe Manufacturing Company.",
    columns: ["Share count", "Example IPO"],
    rows: [
      ["Original offering", "400,000"],
      ["Maximum extra", "400,000 × 15% = 60,000"],
      ["Maximum total", "400,000 + 60,000 = 460,000"]
    ],
    insight: "A **free writing prospectus** is a different tool. It’s extra sales material that directs you to the official prospectus.",
    prompt: "An issuer offers 600,000 shares with a full greenshoe. What is the maximum number of extra shares?",
    answer: "**90,000 extra shares.** Multiply 600,000 by 0.15. Only add the original shares if the question asks for the total.",
    covered: [0],
    sections: [["What must the extra sales material include?", 1], ["When can a shareholder vote count as an offer?", 2], ["Which exemption fits the buyers or offering size?", 3]]
  },
  "exempt-offerings": {
    title: "Can you advertise a private placement?",
    lead: "An exemption from SEC registration can restrict who buys, how much the issuer raises or when buyers can resell. Under **Regulation D**, check how the issuer finds buyers.",
    columns: ["Rule", "Public ads?", "Who can buy?"],
    rows: [
      ["506(b)", "No", "Accredited plus up to 35 sophisticated non-accredited investors."],
      ["506(c)", "Yes", "Verified accredited investors only."]
    ],
    insight: "Under **506(c)** the issuer must take reasonable steps to verify accreditation. **Rule 144A** covers eligible resales to qualified institutional buyers (QIBs).",
    prompt: "A startup advertises online to the public. One interested buyer is sophisticated but isn’t accredited. Can that buyer join under 506(c)?",
    answer: "**No.** Rule 506(c) permits the ad but requires every buyer to be accredited. The 35-investor provision belongs to 506(b), which bars general advertising.",
    covered: [0],
    sections: [["Which rules limit dollars or location?", 1], ["When can restricted shares be resold?", 2], ["Does exemption remove antifraud protection?", 3]]
  },
  "strong-dollar": {
    title: "Does a stronger dollar help the buyer or the seller?",
    lead: "Suppose €10 used to cost $10 and now costs $12. It takes more dollars to buy the same euros. The **euro strengthened** and the **dollar weakened**.",
    columns: ["Dollar", "U.S. importers and travelers", "U.S. exporters"],
    rows: [
      ["Stronger", "Foreign goods and trips cost less.", "U.S. goods cost foreign buyers more."],
      ["Weaker", "Foreign goods and trips cost more.", "U.S. goods cost foreign buyers less."]
    ],
    insight: "**Gross domestic product (GDP)** measures the value of final goods and services produced inside a country. To study trade across borders, compare exports and imports.",
    prompt: "A U.S. shop pays a supplier in euros. The euro price is unchanged, but the dollar strengthens. What happens to the shop’s cost in dollars?",
    answer: "**It falls.** The shop imports the goods. It now needs fewer dollars to get the same euros.",
    covered: [0, 1],
    sections: [["How do we measure trade between countries?", 2], ["Can a stock gain abroad and lose money in dollars?", 3]]
  },
  "common-stock": {
    title: "How many votes can you give one candidate?",
    lead: "Common stock makes you a part owner with a vote and unlimited potential upside. Suppose you hold **60 shares** and there are **three board seats** to fill.",
    columns: ["Voting method", "Maximum for one candidate"],
    rows: [
      ["Statutory", "60 votes. One per share for each seat."],
      ["Cumulative", "60 × 3 = 180 votes. You can put them all on one candidate."]
    ],
    insight: "**Cumulative voting** helps a small shareholder concentrate votes behind a single director. In liquidation, common shareholders are last in line.",
    prompt: "You own 40 shares and two seats are open. Can you give one candidate 80 votes under statutory voting?",
    answer: "**No.** Statutory voting limits you to 40 votes for that candidate. Cumulative voting would let you combine the votes for both seats.",
    covered: [1],
    sections: [["What can owners decide, and what does the board decide?", 0], ["Which shares count as outstanding?", 2], ["How much can a shareholder lose?", 3]]
  },
  "preferred-stock": {
    title: "Does a skipped dividend carry over?",
    lead: "Preferred holders get dividend priority over common holders but usually give up voting rights and some growth potential. A 6% fixed dividend on $100 par is **$6 per year**. The board still has to declare it. Suppose it skipped last year’s dividend.",
    columns: ["Preferred type", "Due before common gets paid this year"],
    rows: [
      ["Cumulative preferred", "$6 missed + $6 current = $12"],
      ["Straight preferred", "$6 current only. No catch-up."]
    ],
    insight: "**Cumulative** means every missed dividend must be caught up before common gets paid. Straight preferred is noncumulative.",
    prompt: "The same 6% cumulative preferred misses three full years. What must be paid per share before common can get a dividend in year four?",
    answer: "**$24.** Count the three missed years and the current year. Four payments of $6 come to $24.",
    covered: [0, 1],
    sections: [["How many common shares can you get by converting?", 2], ["Why do interest rates matter?", 3]]
  },
  "dividend-dates": {
    title: "Does the buyer or the seller get the dividend?",
    lead: "For an ordinary cash dividend, buy **before the ex-dividend date** to qualify. A regular stock trade settles one business day later (T+1). Assume a normal week with a Thursday record date.",
    columns: ["Trade day", "Settlement", "Who gets paid?"],
    rows: [
      ["Wednesday", "Thursday", "Buyer"],
      ["Thursday (ex-date)", "Friday", "Seller"],
      ["Friday", "Monday", "Seller"]
    ],
    insight: "Since **May 28, 2024**, the ex-date and record date normally coincide. Older T+2 examples put the ex-date one business day earlier. Sellers give up the dividend before the ex-date and keep it on or after that date.",
    prompt: "The ex-date is Monday and there are no holidays. What is the last trading day to buy and receive this dividend?",
    answer: "**Friday.** A Friday purchase settles on Monday, the next business day. A Monday purchase would be too late.",
    covered: [1, 2, 4],
    sections: [["Which dates does the board set?", 0], ["Why doesn’t buying just before the ex-date guarantee a profit?", 3, "If everyone gets a proportional **stock dividend** with no cash choice, the original cost generally spreads over more shares. In a taxable account a gain or loss is generally recognized when the shares are sold."]]
  },
  "splits-buybacks": {
    title: "Does a higher share price make you richer?",
    lead: "Start with **100 shares at $20**, worth $2,000. Compare two possible splits of that same holding. The share count and price move in opposite directions.",
    columns: ["Split", "New share count", "New price"],
    rows: [
      ["2-for-1", "100 × 2 = 200", "$20 ÷ 2 = $10"],
      ["1-for-10 reverse", "100 ÷ 10 = 10", "$20 × 10 = $200"]
    ],
    insight: "Both holdings are still worth **$2,000** immediately after the split. A buyback instead reduces outstanding shares and can raise earnings per share.",
    prompt: "You own 80 shares worth $30 each. After a 2-for-1 split, how can you check your answer?",
    answer: "**Multiply the new count by the new price.** You now have 160 shares at $15. That gives the same $2,400 as 80 shares at $30.",
    covered: [0],
    sections: [["How does a stock dividend change your holding?", 1], ["Why can a buyback increase EPS?", 2], ["What other changes can shareholders face?", 3, "In a **tender offer**, a buyer publicly offers to buy investors’ shares at a specified price, usually above the market price."]]
  },
  "rights-warrants-adrs": {
    title: "Why offer a chance to buy more shares?",
    lead: "A company issues new shares. Existing holders can use **rights** to maintain their ownership percentage and avoid dilution. A **warrant** can make a new bond or preferred stock issue more attractive.",
    columns: ["Feature", "Right", "Warrant"],
    rows: [
      ["Typical life", "A few weeks", "Several years"],
      ["Exercise price at issue", "Below market", "Above market"]
    ],
    insight: "Compare the exercise price with the stock’s market price **when issued**. The stock price can change later.",
    prompt: "A new bond gives you five years to buy stock at $30 per share. The stock sells for $24 today. What did you receive with the bond?",
    answer: "**A warrant.** It lasts years and starts with an exercise price above the stock price. You can benefit if the stock rises above $30.",
    covered: [0, 1],
    sections: [["How can you trade a foreign company’s shares in dollars?", 2], ["Which risks remain for an ADR investor?", 3]]
  },
  "corporate-bonds": {
    title: "What backs the company’s promise?",
    lead: "An issuer pledges assets to back **secured bonds**. In liquidation, secured creditors have first claim on the pledged assets. A **debenture** is unsecured and relies on the issuer’s promise to pay. The **indenture** is the bond contract. A trustee monitors the issuer’s promises for bondholders.",
    columns: ["Asset pledged", "Type of secured bond"],
    rows: [
      ["Real estate", "Mortgage bond"],
      ["Vehicles or machinery", "Equipment trust certificate"],
      ["Stocks or bonds", "Collateral trust bond"]
    ],
    insight: "**Subordinated debentures** rank behind regular debentures. Investors generally demand more interest for accepting a lower place in line.",
    prompt: "A delivery company pledges its fleet of vans to back a bond. Which type of security is it?",
    answer: "**An equipment trust certificate.** The vans are the pledged equipment. If the company pledged a warehouse instead, it would be a mortgage bond.",
    covered: [1, 2, 3],
    sections: [["Where does each claim rank in liquidation?", 0], ["What does “trades at 105” mean?", "A corporate bond price is quoted as a **percentage of face value**. Each point is 1% of par. On $1,000 par, a quote of 105 means $1,050. A quote of 98½ means 98.5%, or $985, before accrued interest and fees."]]
  },
  "bond-prices": {
    title: "Why would a $1,000 bond sell for $851?",
    lead: "Mia’s bond has a **4% coupon on $1,000 par**. The $40 annual payment is fixed for the life of the bond. Now comparable new bonds pay 6% on the same par value.",
    columns: ["Bond", "Annual interest", "Price today"],
    rows: [
      ["Mia’s, 10 years left", "4% × $1,000 = $40", "About $851"],
      ["New 10-year bond", "6% × $1,000 = $60", "$1,000"]
    ],
    insight: "Rates and fixed-rate bond prices move in **opposite directions**. Below par, a bond trades at a **discount** and its yield to maturity exceeds its coupon rate. Above par, it trades at a **premium** and yields less than the coupon rate.",
    prompt: "If comparable market rates fall below 4%, what happens to Mia’s bond price and its annual interest payment?",
    answer: "**The price rises above par. The payment stays $40.** Investors will pay extra to get the higher fixed payment.",
    covered: [0, 1],
    sections: [["Which bonds move the most when rates change?", 2], ["What if Mia keeps her bond until maturity?", 3]]
  }
});
