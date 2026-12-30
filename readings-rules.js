// Saving, customer care, taxes, conduct and exam day. Numbers refer to L.summary.
Object.assign(window.READINGS, {
  "retirement-accounts": {
    title: "When does the IRS get its share?",
    lead: "Imagine putting part of your paycheck into an IRA. A **traditional IRA** may give you a deduction today. With a **Roth IRA**, you pay tax on that income now.",
    columns: ["IRA", "What happens at withdrawal?"],
    rows: [
      ["Traditional", "Taxable dollars count as ordinary income."],
      ["Roth", "Qualified withdrawals, including earnings, are tax free."]
    ],
    insight: "Before age 59½, a taxable traditional IRA withdrawal usually carries a **10% additional tax**. For a Roth retirement withdrawal to qualify, look for age 59½ or older and at least five tax years since the first Roth IRA contribution year.",
    prompt: "Lee is 63 and first contributed to a Roth IRA eight years ago. Does Lee owe tax on earnings withdrawn now?",
    answer: "**No.** Lee meets both the age and five-year tests. The qualified Roth withdrawal is tax free.",
    covered: [1],
    sections: [
      ["Who can contribute to an IRA?", 0],
      ["When must withdrawals begin?", 2],
      ["Which plan can an employer offer?", 3]
    ]
  },
  "deferred-comp": {
    title: "What happens if the employer goes broke?",
    lead: "A **qualified 401(k)** holds plan assets in a separate trust. With **nonqualified deferred compensation**, the employer promises to pay an employee later. Its ability to pay matters.",
    columns: ["Plan feature", "401(k)", "Nonqualified promise"],
    rows: [
      ["Who gets in?", "Fair access rules", "Can select key staff"],
      ["Annual contributions", "IRS limits", "No IRS cap"],
      ["At bankruptcy", "Separate trust", "Unsecured claim"]
    ],
    insight: "A qualified company plan must meet IRS and ERISA rules. The trust protects plan assets from the employer’s creditors. The investments can still lose value.",
    prompt: "A firm offers only its three executives part of their pay in ten years, with no separate assets set aside. Which risk should they check?",
    answer: "**The employer’s ability to pay.** This nonqualified promise leaves executives with unsecured claims if the company fails.",
    covered: [0, 1],
    sections: [
      ["When do the employee and the company report the pay?", 2],
      ["Who can afford to take that risk?", 3],
      ["How much of a 401(k) match can you keep?", "Your own contributions are always yours. **Vesting** determines how much of an employer match belongs to you. If the employer contributed $6,000 and you’re 75% vested when you leave, you keep $4,500 of the match."]
    ]
  },
  "tax-perk-accounts": {
    title: "Can the boss skip a contribution?",
    lead: "Compare two workplace IRAs by following the money. A **SEP** lets the employer decide each year whether to contribute. A **SIMPLE** lets employees save from pay and requires employer funding.",
    columns: ["Feature", "SEP IRA", "SIMPLE IRA"],
    rows: [
      ["Plan funding", "Employer only", "Workers can save too"],
      ["Employer rule", "Same pay percentage for eligible workers", "Match savings or contribute for all eligible workers"]
    ],
    insight: "With a SEP, the employer may change the percentage each year and workers own contributions immediately. SIMPLE plans generally serve employers with 100 or fewer workers. **Keogh** plans serve the self-employed. **Coverdell** accounts fund education.",
    prompt: "A shop with 25 staff wants payroll savings and will match employee contributions. Which of the two IRAs fits?",
    answer: "**SIMPLE IRA.** Staff can save from their pay and an employer match satisfies the employer funding requirement.",
    covered: [0, 1],
    sections: [
      ["Which plans fit other workplaces?", 2],
      ["How much can a family save for school?", 3]
    ]
  },
  "know-your-customer": {
    title: "Can you open the account yet?",
    lead: "The **customer identification program (CIP)** tells a firm what to collect before opening an individual account. Recommending a suitable investment in a retail customer’s best interest takes more information.",
    columns: ["Task", "What the firm needs"],
    rows: [
      ["Identify the customer", "Name, birth date, address and ID number"],
      ["Assess the finances", "Age, financial situation and tax status"],
      ["Understand the goal", "Objectives, experience and time horizon"],
      ["Check constraints", "Liquidity needs and risk tolerance"]
    ],
    insight: "The firm must verify identity. The other rows help build the **investment profile**. A long time horizon can give a growth investment time to recover from a drop.",
    prompt: "A customer provides a name, address, birth date and annual income. Which CIP item is missing?",
    answer: "**An identification number.** Income helps build the investment profile but cannot establish that part of the customer’s identity.",
    covered: [0, 1],
    sections: [
      ["What does the broker owe a retail customer?", 2, "A broker-dealer must deliver **Form CRS** to a retail investor at or before the first of these events — a recommendation about a security, strategy or account type, placing an order, or opening a brokerage account. If the recommendation comes first, waiting for account opening is too late."],
      ["Who can help when the firm cannot reach the customer?", 3]
    ]
  },
  "suitability": {
    title: "Can good trades add up to a bad strategy?",
    lead: "One trade can make sense while the whole series costs the customer too much. The three **suitability** checks look at different parts of a recommendation.",
    columns: ["Check", "Ask before recommending"],
    rows: [
      ["Reasonable-basis", "Do I understand it? Could it suit some investors?"],
      ["Customer-specific", "Does it fit this person’s investment profile?"],
      ["Quantitative", "Would the trades together be excessive?"]
    ],
    prompt: "A product fits the investor, but frequent switches between funds are piling up charges. Which check catches that pattern?",
    answer: "**Quantitative suitability.** Review the frequency and cost of the whole series, even if each switch looks reasonable in isolation.",
    covered: [0],
    sections: [
      ["Does advice to hold count?", 1],
      ["Which standard applies to this customer?", 2],
      ["When can an institution judge risk for itself?", 3]
    ]
  },
  "money-laundering": {
    title: "Which report does the firm file?",
    lead: "Money laundering moves through **placement**, **layering** and **integration**. A broker-dealer checks both cash volume and suspicious activity. Both reports go to Treasury’s Financial Crimes Enforcement Network (FinCEN).",
    columns: ["Report", "What triggers it?"],
    rows: [
      ["Currency transaction report (CTR)", "Cash over $10,000 for one person in a business day"],
      ["Suspicious activity report (SAR)", "Suspicious transactions totaling $5,000 or more"]
    ],
    insight: "Splitting cash deposits to avoid a CTR is **structuring**. File a SAR generally within 30 days of detecting suspicious activity. Telling the customer a SAR was filed is illegal.",
    prompt: "A customer deposits exactly $10,000 in cash with no other transactions that day. The firm suspects structuring. Which threshold is met?",
    answer: "**The SAR threshold.** The suspicious amount reaches $5,000. Exactly $10,000 does not exceed the CTR threshold.",
    covered: [0, 1, 2],
    sections: [["What else must the firm have in place?", 3]]
  },
  "measuring-returns": {
    title: "How much did you really earn?",
    lead: "You buy a share for **$50**, collect **$2** in dividends and sell a year later for **$54**. Total return counts both the price change and the cash you received.",
    columns: ["Step", "Calculation"],
    rows: [
      ["Price change", "$54 − $50 = $4"],
      ["Add income", "$4 + $2 = $6"],
      ["Divide by cost", "$6 ÷ $50 = **12%**"],
      ["Allow for 4% inflation", "12% − 4% ≈ **8% real return**"]
    ],
    insight: "To judge performance, use a **benchmark** holding similar investments. The S&P 500 is a common comparison for a large-company U.S. stock fund.",
    prompt: "Keep the $50 purchase and $2 dividend, but sell for $48. What is your total return?",
    answer: "**0%.** The $2 dividend offsets the $2 price drop. Divide the net change of $0 by the original $50.",
    covered: [0, 1],
    sections: [
      ["How does the tax treatment depend on the holding period?", 2],
      ["Can you claim a loss if you buy the shares back?", 3]
    ]
  },
  "investment-taxes": {
    title: "Is the gain still on paper?",
    lead: "In a taxable account, the sale usually turns a paper gain or loss into a tax event. Start with **cost basis**, the amount invested including commissions.",
    columns: ["One share", "What changes?"],
    rows: [
      ["Buy for $30", "Starting basis is $30 with no fees."],
      ["Price rises to $42", "$12 unrealized gain while you own it."],
      ["Sell for $42", "$12 realized gain counts for taxes."]
    ],
    insight: "A **return of capital** reduces basis. A gain on shares held more than a year usually gets a lower tax rate.",
    prompt: "You buy at $30 with no fees. The stock falls to $23 and you keep it. Can you claim the $7 price drop as a realized loss?",
    answer: "**No.** It is an unrealized loss. Selling at $23 would realize the $7 loss before any tax adjustments.",
    covered: [0],
    sections: [
      ["Which rates apply to gains and investment income?", 1],
      ["How do you track the cost of each share?", 2],
      ["What if the shares came from someone else?", 3]
    ]
  },
  "market-indexes": {
    title: "Which stock moves the index more?",
    lead: "A company can have a high share price and still be smaller than a rival. Check how the index assigns **weight** before you decide which stock matters more.",
    columns: ["Index", "What determines the weight?"],
    rows: [
      ["Dow Jones Industrial Average", "**Price per share.** The Dow tracks 30 large companies."],
      ["S&P 500", "**Market value.** This benchmark tracks about 500 large U.S. companies."]
    ],
    insight: "In the Dow, equal dollar moves have equal impact. For the same percentage change, a higher-priced stock moves the Dow more.",
    prompt: "Two Dow stocks priced at $40 and $120 each gain 5%. Which contributes more to the rise?",
    answer: "**The $120 stock.** It gains $6 while the $40 stock gains $2. Its impact on the Dow is three times as large.",
    covered: [0, 1],
    sections: [
      ["Which indexes track smaller companies or Nasdaq listings?", 2],
      ["Can you buy an index directly?", 3]
    ]
  },
  "market-manipulation": {
    title: "What looks real to other investors?",
    lead: "**Market manipulation** creates a false impression of demand, trading activity or price. Look at what other investors see and what the trader actually intends.",
    columns: ["Apparent signal", "What’s really happening?"],
    rows: [
      ["Great news", "**Pump and dump.** Buy cheaply, spread misleading claims, then sell to the buyers attracted by the hype."],
      ["Heavy trading", "**Wash trades** move shares without a real ownership change. **Matched orders** use prearranged trades to fake volume."],
      ["Strong demand", "**Spoofing** shows orders the trader never intends to fill."],
      ["High final price", "**Marking the close** uses trades to manipulate the closing price."]
    ],
    prompt: "Two traders coordinate opposite orders to make a quiet stock look busy. Which clue points to matched orders?",
    answer: "**The trades were arranged in advance to fake volume.** Other investors see activity that looks like genuine interest.",
    covered: [0, 1],
    sections: [
      ["Who trades first, and who must honor a quote?", 2, "Under FINRA Rule 6438, a firm displaying prices for the same OTC equity security in multiple real-time quotation systems generally must show the same bid and offer prices in each."],
      ["Which law and rule prohibit deceptive trading?", 3]
    ]
  },
  "research-rules": {
    title: "Who can act on an unpublished report?",
    lead: "A firm is preparing a new stock rating. Its trading desk, investment bankers and research supervisors have different responsibilities.",
    columns: ["Team", "What can it do?"],
    rows: [
      ["Trading desk", "**Rule 5280** bars changing the firm’s position based on advance knowledge of its research."],
      ["Investment bankers", "**Rule 2241** bars directing research or reviewing it for approval. Bankers cannot sign off."],
      ["Research supervisors", "A qualified supervisory analyst can approve a report."]
    ],
    insight: "Research reports must disclose conflicts. An analyst’s pay cannot depend on a particular investment banking deal.",
    prompt: "A manager offers an analyst a bonus if the firm wins a specific underwriting deal. Is that allowed if the report discloses it?",
    answer: "**No.** Disclosure does not permit pay tied to a particular banking deal. The analyst must be free to reach an independent conclusion.",
    covered: [0, 1],
    sections: [
      ["How long is the quiet period after an offering?", 2],
      ["What stops a firm from driving up the offering price?", 3]
    ]
  },
  "insider-trading": {
    title: "What makes a tip off limits?",
    lead: "The same fact can be harmless after a public announcement and dangerous before it. Check both parts of **material nonpublic information**.",
    columns: ["Test", "What to ask"],
    rows: [
      ["Material", "Would a reasonable investor care, or would the news likely move the price?"],
      ["Nonpublic", "Is the news still private, awaiting release to the market?"]
    ],
    insight: "If both apply, avoid trading or tipping and alert compliance. Liability can reach the tipper and the person who trades, including employees, family, friends, lawyers and printers.",
    prompt: "A lawyer sees a confidential draft announcing a severe earnings shortfall. Which two clues matter?",
    answer: "**The size of the shortfall and the confidential draft.** Investors would likely care about the earnings surprise, and it has not been released to the market.",
    covered: [0, 1],
    sections: [
      ["How do civil and criminal penalties differ?", 2],
      ["How can a firm keep confidential news away from traders?", 3]
    ]
  },
  "records-and-privacy": {
    wideFirst: true,
    title: "Which records stay on file the longest?",
    lead: "Start by identifying what the record documents. An order ticket and a complaint about that same order can have different retention periods.",
    columns: ["Record", "Keep for at least"],
    rows: [
      ["Communications, order tickets and confirmations", "**3 years**"],
      ["Written customer complaints", "**4 years**"],
      ["Customer account records, blotters and ledgers", "**6 years**"],
      ["Corporate documents such as articles of incorporation", "**Life of the firm**"]
    ],
    prompt: "A customer emails a complaint about a missing trade. Which period applies to the firm’s complaint record?",
    answer: "**Four years.** The email alleges a problem with the account, so keeping it only for the ordinary three-year communications period would be too short.",
    covered: [2],
    sections: [
      ["How must the firm protect private customer data?", 0],
      ["How do customers reach their assets during a disaster?", 1],
      ["How often should customers receive statements?", 3]
    ]
  },
  "customer-money": {
    title: "Whose money is the rule protecting?",
    lead: "A brokerage must safeguard customer property and have enough liquid assets of its own to wind down. Two SEC rules separate those jobs.",
    columns: ["Rule", "What it requires"],
    rows: [
      ["Customer protection (15c3-3)", "Keep possession or control of fully paid and excess margin securities."],
      ["Customer cash (15c3-3)", "Put net customer cash in a special reserve bank account exclusively for customers."],
      ["Net capital (15c3-1)", "Maintain enough of the firm’s own liquid capital to close in an orderly way."]
    ],
    prompt: "A brokerage needs cash to pay its own bills. Can it use the customer reserve account?",
    answer: "**No.** Only customers can benefit from the reserve. The firm has to fund its own expenses separately.",
    covered: [0, 1],
    sections: [
      ["What makes a paper certificate good delivery?", 2],
      ["What happens to your holdings if a firm fails?", 3]
    ]
  },
  "prohibited-conduct": {
    title: "Can a profitable account still be mistreated?",
    lead: "Yes. A gain on the statement does not excuse trading without permission, promising to cover losses or mishandling customer money.",
    columns: ["Warning sign", "What to check"],
    rows: [
      ["High turnover and costs", "**Churning** is excessive trading to generate commissions."],
      ["Customer assets mixed with personal or firm funds", "**Commingling** puts customer property in the wrong hands."],
      ["A loan between rep and customer", "Borrowing and lending are allowed only in narrow cases under the firm’s written rules."]
    ],
    prompt: "A rep moves a customer’s money into a personal account overnight and returns every dollar. Which rule is at issue?",
    answer: "**Commingling.** Mixing the funds was the problem. Repaying the customer the next day does not erase it.",
    covered: [0, 2],
    sections: [
      ["What separates sharing an account from guaranteeing a return?", 1],
      ["When can a firm pause a suspicious withdrawal?", 3]
    ]
  },
  "more-violations": {
    wideFirst: true,
    title: "Did the firm put the customer first?",
    lead: "Follow a customer’s order from the desk to the market. A firm can hurt the customer by jumping the line or routing the trade through an unnecessary intermediary.",
    columns: ["What happened?", "Violation"],
    rows: [
      ["The firm buys for itself ahead of the customer’s held buy order at the same price.", "**Trading ahead**"],
      ["The firm routes an order through an extra dealer who charges a fee without improving the trade.", "**Interpositioning**"]
    ],
    prompt: "A rep routes a customer’s order through a friend’s firm so the friend earns a fee. The customer gets no benefit. Which violation fits?",
    answer: "**Interpositioning.** The extra firm adds a cost without improving the trade. The clue is the unnecessary middleman.",
    covered: [1],
    sections: [
      ["Who is restricted from buying shares in an IPO?", 0],
      ["Who may sign a form or receive commissions?", 2],
      ["What must be in writing for outside accounts and held mail?", 3]
    ]
  },
  "registration": {
    title: "Can you sell securities after passing the SIE?",
    lead: "Passing the SIE shows a firm that you understand the basics. To conduct securities business, you also need sponsorship, the right qualification exam and an effective registration.",
    columns: ["Milestone", "What it means"],
    rows: [
      ["Taking the SIE", "Anyone **18 or older** can take it without a sponsor."],
      ["Passing on your own", "Your result is valid for **four years**. You can apply for jobs with member firms."],
      ["Joining a member firm", "The firm files **Form U4**. A representative provides fingerprints for a background check."],
      ["Qualifying for the role", "Pass the required exam, such as the Series 7 for general securities."]
    ],
    insight: "Keep Form U4 current. Most changes must be reported within **30 days**. Customers can use FINRA’s free **BrokerCheck** service to research a broker’s disciplinary history.",
    prompt: "Jordan passed the SIE two years ago and has never joined a member firm. Can Jordan take orders from customers?",
    answer: "**No.** The SIE result is still valid, but Jordan needs a sponsoring firm, the appropriate qualification exam and registration before taking orders.",
    covered: [0, 1],
    sections: [
      ["What must the firm file when you leave?", 2],
      ["Which events can disqualify an applicant?", 3]
    ]
  },
  "permanent-record": {
    title: "Which form goes into the broker’s record?",
    lead: "FINRA runs the **Central Registration Depository (CRD)**. It holds registration forms, exam results, employment history and disclosures. BrokerCheck displays the public portion.",
    columns: ["Event", "Form and timing"],
    rows: [
      ["Start at a firm", "The firm files **Form U4** to register the person."],
      ["Report a change", "Update the U4 generally within **30 days**. A statutory disqualification event has a **10-day** deadline."],
      ["Leave a firm", "The firm files **Form U5** within **30 days**, explains why and gives the person a copy."]
    ],
    insight: "Fingerprints help the firm check for a criminal record. Keeping disclosures current remains important after hiring.",
    prompt: "A broker moves to a new firm. Who explains the departure, and which form does the new firm use?",
    answer: "**The former firm explains the departure on Form U5.** The new firm files Form U4 to register the broker. Both filings feed the CRD.",
    covered: [0, 1],
    sections: [
      ["Which details can customers see on BrokerCheck?", 2],
      ["Which warning signs should a supervisor investigate?", 3]
    ]
  },
  "continuing-education": {
    title: "Does one training course satisfy both requirements?",
    lead: "Registered people complete two kinds of **continuing education** each year. The source of the training tells you which requirement it meets.",
    columns: ["Annual training", "Who sets it?"],
    rows: [
      ["Regulatory Element", "**FINRA** assigns online training due by December 31."],
      ["Firm Element", "**The employer** plans training around its own business and risks."]
    ],
    prompt: "A rep finishes every course the employer designed. What else should the rep check before year-end?",
    answer: "**The Regulatory Element.** The rep still needs to complete FINRA’s separate online training by December 31.",
    covered: [0, 2],
    sections: [
      ["What happens if you miss the deadline?", 1],
      ["How can you keep qualifications during a career break?", 3]
    ]
  },
  "communications": {
    title: "Who receives the message?",
    lead: "For a written message, count the retail investors it reaches over **30 calendar days**. A single additional reader can change how the firm reviews it.",
    columns: ["Audience", "Category and review"],
    rows: [
      ["1 to 25 retail investors", "**Correspondence.** The firm supervises and reviews it."],
      ["26 or more retail investors", "**Retail communication.** A registered principal generally approves it before use."],
      ["Institutions only", "**Institutional communication.** The firm follows its institutional review procedures."]
    ],
    insight: "Every message must be fair and balanced. Avoid guarantees and explain material risks.",
    prompt: "A rep emails the same update to 15 retail investors on Monday and 12 different retail investors on Friday. How is it classified?",
    answer: "**Retail communication.** All 27 people count within the same 30-day period, even though each mailing went to fewer than 25 people.",
    covered: [0],
    sections: [
      ["Which messages also need filing with FINRA?", 1],
      ["How does a profile differ from a live social media reply?", 2],
      ["Whose time zone controls a cold call?", 3]
    ]
  },
  "gifts-and-side-jobs": {
    title: "Did the host go to the game?",
    lead: "A wholesaler offers tickets to a representative at another firm. First decide whether the tickets count as a business gift or as hosted entertainment.",
    columns: ["What happens?", "How to treat it"],
    rows: [
      ["The host gives away the tickets.", "**Gift.** Count the value toward the annual limit for the recipient."],
      ["The host attends with the guest.", "**Business entertainment.** It must be reasonable and cannot be lavish or too frequent."]
    ],
    insight: "FINRA and the MSRB raised the business gift limit from $100 to **$300 per person per year** in 2026. Add up gifts from the same firm. Older books may show $100, so check the current rules before the exam.",
    prompt: "One employee sends a $125 business gift and a coworker sends $200 in tickets to the same recipient that year. Neither attends. Are they within the limit?",
    answer: "**No.** Both gifts count toward one recipient’s total. The $325 combined value exceeds $300 by $25.",
    covered: [0, 1],
    sections: [
      ["Which outside activities require notice or approval?", 2],
      ["How could a political donation cost the firm municipal business?", 3]
    ]
  },
  "complaints-and-arbitration": {
    title: "Who decides how a dispute ends?",
    lead: "If a customer writes that the firm mishandled an account, record and respond to the complaint. An email or text qualifies. If a dispute follows, check who has the power to decide.",
    columns: ["Process", "Who controls the outcome?"],
    rows: [
      ["Mediation", "**The parties.** Participation is voluntary. A mediator helps them negotiate, and a signed settlement binds them."],
      ["Arbitration", "**The arbitrators.** The award is binding, with very limited grounds for a court challenge."]
    ],
    insight: "Disputes between brokerage firms or brokers generally go to arbitration. In mediation, either side can turn down an offer.",
    prompt: "A mediator suggests a $12,000 payment. The broker agrees but the customer refuses. Must the customer accept it?",
    answer: "**No.** Mediation leaves the decision to the parties. They have not agreed to a settlement.",
    covered: [0, 1],
    sections: [
      ["How old can a claim be, and which claims are simplified?", 2],
      ["Which sanctions and reporting deadlines can follow?", 3]
    ]
  },
  "finra-discipline": {
    title: "When does the 25-day clock start?",
    lead: "FINRA’s **Code of Procedure** governs discipline. There are two separate 25-day deadlines. Look for whether the broker has received a complaint or a decision.",
    columns: ["Stage", "What happens next?"],
    rows: [
      ["Complaint", "FINRA’s Enforcement Department files it. The person charged has **25 days** to answer in writing."],
      ["Hearing", "A hearing panel decides the case."],
      ["First appeal", "Appeal the decision to the **National Adjudicatory Council (NAC)** within **25 days**."],
      ["Further review", "The next steps are the SEC and then a federal appeals court."]
    ],
    prompt: "A rep received a complaint yesterday and wants to appeal directly to the NAC. What should the rep do first?",
    answer: "**Answer the complaint in writing within 25 days.** There is no hearing panel decision to appeal yet.",
    covered: [0, 1],
    sections: [
      ["What does the rep give up by signing an AWC?", 2],
      ["Which events belong on Form U4, and where do money disputes go?", 3]
    ]
  },
  "exam-day": {
    title: "Where should you spend your study time?",
    lead: "You have **105 minutes** for 80 questions. FINRA scores 75 and mixes in 5 unscored questions that you cannot identify. The passing score is **70**.",
    columns: ["Section", "Scored questions", "Weight"],
    rows: [
      ["Capital markets", "12", "16%"],
      ["Products and risks", "33", "44%"],
      ["Trading, accounts and prohibited activities", "23", "31%"],
      ["Regulatory framework", "7", "9%"]
    ],
    insight: "Products and trading together account for **56 of 75** scored questions. There’s no penalty for guessing. Answer every question, flag hard ones and return if time allows.",
    prompt: "A practice test shows equal trouble with products and the regulatory framework. Which section gives you more chances to gain points?",
    answer: "**Products and risks.** It accounts for 33 scored questions compared with 7 for the regulatory framework. Make time to review both.",
    covered: [0, 1, 2],
    sections: [["How soon can you retake the SIE?", 3]]
  }
});
