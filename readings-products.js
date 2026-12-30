// Read openings for lessons 24–46. Each summary paragraph is taught here
// (covered) or appears under one of the follow-up questions (sections).
Object.assign(window.READINGS, {
  "bond-fine-print": {
    title: "Why is the bill higher than the bond price?",
    lead: "Mia buys a corporate bond with **$1,000 par** and a 6% coupon. The seller earned three months of interest since the last payment. Mia pays that **accrued interest** on top of the price.",
    columns: ["On Mia’s bill", "Amount"],
    rows: [
      ["Bond price", "$1,000"],
      ["Seller’s interest", "$60 a year × 3/12 = $15"],
      ["Total due", "**$1,015**"]
    ],
    insight: "Count through the day before settlement. The buyer earns interest starting on settlement day and receives the whole next coupon.",
    prompt: "The next six-month coupon is $30. How much of it did Mia earn?",
    answer: "**$15.** She receives $30, but she already paid the seller $15 for the first three months.",
    covered: [0],
    sections: [
      ["Which calendar should you use?", 1],
      ["How do you identify a bond?", 2],
      ["Why might a bond be retired early?", 3]
    ]
  },
  "yield-to-worst": {
    title: "What if the bond ends early?",
    lead: "You pay **$1,080** for a 6% bond that repays **$1,000**. The issuer can call it once, in year 3. **Call protection** prevents an earlier call. Compare the quoted yields for an early call and for holding to maturity, assuming no default.",
    columns: ["Possible ending", "Annual yield"],
    rows: [
      ["Call in year 3", "Yield to call ≈ **3.2%**"],
      ["Maturity in year 10", "Yield to maturity ≈ **5.0%**"]
    ],
    insight: "Yield to call usually assumes the first permitted call date unless another is specified. **Yield to worst** is the lowest yield across all allowed calls and maturity. For a premium bond, an early call at par usually gives you less time to recover the extra money you paid.",
    prompt: "A different bond has one call date. It yields 5.7% to call and 4.9% to maturity. Which yield should you use for the worst case?",
    answer: "**4.9%.** Here, holding to maturity gives the lower yield. Compare the figures even when a bond can be called.",
    covered: [0],
    sections: [
      ["How does paying above or below par change the order?", 1, 2],
      ["What if the investor decides when to sell it back?", 3]
    ]
  },
  "ratings-and-calls": {
    wideFirst: true,
    title: "What does a downgrade cost you?",
    lead: "A bond’s rating falls from **A to BB**. Investors see a greater risk of default. They want a higher yield, but the bond’s fixed payments stay the same.",
    columns: ["What changes?", "After a downgrade"],
    rows: [
      ["Credit risk", "Higher"],
      ["Yield investors want", "Higher"],
      ["Price of the old bond", "**Lower**"]
    ],
    insight: "A call adds a different risk. When rates fall, the issuer may repay early, leaving you to reinvest at a lower rate. Investors usually ask for extra yield to take that risk.",
    prompt: "A company’s credit improves. If market rates stay the same, what would you expect its existing fixed-rate bonds to do?",
    answer: "**Rise in price.** Investors accept a lower yield for less credit risk, so they’ll pay more for the same payments.",
    covered: [1],
    sections: [
      ["Where does investment grade end?", 0],
      ["When can the issuer call the bond?", 2],
      ["What can you do with a $1,000 convertible bond?", 3]
    ]
  },
  "treasuries": {
    title: "How can a bill earn interest without a coupon?",
    lead: "Pay **$970** for a Treasury bill and receive **$1,000** at maturity. The $30 discount becomes your interest. No separate coupon check arrives.",
    columns: ["U.S. Treasury", "Original term", "Coupons"],
    rows: [
      ["Bill", "1 year or less", "None"],
      ["Note", "2 to 10 years", "Every 6 months"],
      ["Bond", "20 or 30 years", "Every 6 months"]
    ],
    insight: "U.S. government backing keeps credit risk low. Prices can still move when rates change, especially for long-term securities with no coupons.",
    prompt: "You buy a six-month bill for $4,890 and hold it until it pays $5,000. How much interest do you earn, and when?",
    answer: "**$110 at maturity.** Subtract the $4,890 cost from the $5,000 repayment.",
    covered: [0],
    sections: [
      ["Which Treasuries adjust for inflation or pay only at maturity?", 1],
      ["Who taxes the interest?", 2, "In a taxable account, a long-term zero-coupon bond issued at a discount can create **phantom income**. Part of the original issue discount generally counts as taxable interest each year even without a coupon payment. This applies to corporate zeros as well as Treasury STRIPS."],
      ["Which housing securities have federal backing?", 3]
    ]
  },
  "treasury-auctions": {
    title: "Can you earn more than the yield you bid?",
    lead: "The Treasury sells bills, notes and bonds at scheduled **single-price auctions**. Everyone who wins gets the same yield.",
    columns: ["Step", "How the Treasury fills orders"],
    rows: [
      ["1. Noncompetitive", "Fill these bids first, in full."],
      ["2. Competitive", "Start at the lowest yield and work up until sold out."],
      ["3. Set the yield", "Use the highest yield accepted for all winners."]
    ],
    insight: "That last winning yield is the **stop-out yield**. A competitive bid above it gets nothing.",
    prompt: "You bid 4.05%. The last winning bid is 4.15%. What yield do you get?",
    answer: "**4.15%.** Your lower bid wins a place in the auction. The stop-out yield sets what everyone earns.",
    covered: [0, 1],
    sections: [
      ["How much can you buy without naming a yield?", 2],
      ["Who is expected to bid at every auction?", 3]
    ]
  },
  "yield-curve": {
    title: "Does lending for longer pay more?",
    lead: "A **yield curve** compares yields at different maturities. Use Treasuries to keep credit quality the same. Read each row from the two-year yield to the ten-year yield.",
    columns: ["Curve", "2 years", "10 years"],
    rows: [
      ["Normal (ascending)", "3%", "4%"],
      ["Flat", "3%", "3%"],
      ["Inverted (descending)", "3%", "2%"]
    ],
    insight: "Lenders normally want more for tying up money longer. A flat curve pays about the same at both ends. When short yields exceed long yields, the inversion can warn of a recession.",
    prompt: "A two-year Treasury yields 4%. The ten-year yield falls from 4.5% to 3.5%. How did the curve change?",
    answer: "**Normal to inverted.** The longer bond started half a percentage point above the shorter one and finished half a point below it.",
    covered: [0, 1, 3],
    sections: [
      ["What if the bonds mature together but differ in credit quality?", 2, "If investors expect rates to fall, they may lock in longer yields now. In a **flight to quality**, increased demand pushes Treasury prices up and yields down."]
    ]
  },
  "municipal-bonds": {
    title: "When does 4% beat 5%?",
    lead: "Nora compares a municipal bond with a corporate bond in a **taxable account**. Most municipal interest is free of federal income tax. In the 32% federal bracket, she keeps 68% of taxable interest. Ignore other taxes.",
    columns: ["Yield to compare", "Calculation"],
    rows: [
      ["Municipal", "**4%** tax-free"],
      ["Corporate after tax", "5% × 0.68 = **3.4%**"],
      ["Taxable yield needed to tie", "4% ÷ 0.68 ≈ **5.9%**"]
    ],
    insight: "For **after-tax yield**, multiply the taxable yield by the share you keep (1 − tax rate). For **tax-equivalent yield**, divide the muni yield by that share. Higher tax brackets make the exemption more valuable.",
    prompt: "In the same 32% bracket, would a 6% corporate bond leave more than the 4% muni?",
    answer: "**Yes.** The corporate bond leaves 6% × 0.68 = 4.08% after federal tax. That edges out 4%.",
    covered: [0, 1],
    sections: [
      ["What backs the promise to repay?", 2, "A **tax anticipation note (TAN)** bridges a short-term cash gap until the issuer collects taxes. A **bond anticipation note (BAN)** is repaid from a future bond sale."],
      ["What else should a muni buyer check?", 3, "In a **traditional IRA**, interest already grows tax deferred. The usual federal exemption on municipal interest adds little there. Profits on sales in a taxable account can still trigger capital gains tax."]
    ]
  },
  "more-munis": {
    title: "Who actually repays the town’s bond?",
    lead: "The city’s name appears on all four bonds. Find the source of repayment or the promise of help to tell them apart.",
    columns: ["Bond", "Whose money?"],
    rows: [
      ["Special assessment", "Charges only on properties that benefit"],
      ["Industrial development revenue", "Rent from the private company using the facility"],
      ["Moral obligation", "The state may help cover a shortfall"],
      ["Double-barreled", "Project income plus the issuer’s taxing power"]
    ],
    insight: "A moral obligation is **nonbinding**. For an industrial development bond, check the company’s credit. The town builds the facility for that business, and the bond’s interest may count toward the **alternative minimum tax (AMT)**.",
    prompt: "A town builds a warehouse for a private tenant. Only the tenant’s lease payments back the bonds. What happens if the tenant stops paying?",
    answer: "**Bondholders could lose money.** This industrial development revenue bond depends on the tenant. The town hasn’t pledged its tax revenue.",
    covered: [0, 1, 2],
    sections: [
      ["Who checks the bond, and how is the underwriter chosen?", 3]
    ]
  },
  "taxable-munis": {
    wideFirst: true,
    title: "Which part of a muni can be taxed?",
    lead: "Start with two questions. Does the interest qualify for a federal exemption? Did the investor earn anything by selling the bond?",
    columns: ["In a taxable account", "Federal treatment"],
    rows: [
      ["Interest on most munis", "Generally exempt"],
      ["Interest on a taxable muni", "Taxable"],
      ["Private activity bond interest", "May count toward AMT"],
      ["Profit on a sale", "**Taxable gain**"]
    ],
    insight: "Some projects don’t qualify for the tax break, so their bonds generally offer higher rates. **Build America Bonds**, issued in 2009 and 2010, are a taxable example.",
    prompt: "Zoe earns $40 of tax-exempt interest and sells her bond for $75 above her cost. Which amount is taxable?",
    answer: "**The $75 gain.** The interest keeps its exemption. Selling at a profit creates a separate tax event.",
    covered: [0],
    sections: [
      ["When does the alternative minimum tax matter?", 1],
      ["Which accounts benefit from tax-free interest?", 2],
      ["What will repay a town’s short-term note?", 3]
    ]
  },
  "money-market": {
    title: "Where can a company park cash for three months?",
    lead: "The **money market** deals in short-term debt, generally high quality and easy to sell, with maturities of one year or less. The trade-off for quick access and relative safety is a low return.",
    columns: ["Instrument", "Look for this clue"],
    rows: [
      ["Commercial paper", "Company borrows on its credit alone"],
      ["Banker’s acceptance", "Finances imports or exports"],
      ["Negotiable (jumbo) CD", "Bank time deposit of $100,000 or more that you can resell"],
      ["Repo", "Short loan backed by securities, usually Treasuries"]
    ],
    insight: "Commercial paper usually sells at a discount. To qualify for the short-term commercial paper registration exemption, its maturity can’t exceed **270 days**.",
    prompt: "Two companies borrow for 90 days. One pledges Treasury securities in a repurchase agreement. The other sells an unsecured IOU. Which one issued commercial paper?",
    answer: "**The second company.** The unsecured IOU relies on its credit. The first company used a repo with securities as collateral.",
    covered: [0, 1],
    sections: [
      ["How safe is a money market fund?", 2],
      ["What if you leave the money there for years?", 3]
    ]
  },
  "mortgage-securities": {
    title: "Why can getting paid early hurt?",
    lead: "A **mortgage pass-through** sends investors a share of homeowners’ monthly payments. Each payment includes interest and principal. When homeowners refinance, investors can get much more principal back at once.",
    columns: ["Market rates", "Homeowners", "Investor’s risk"],
    rows: [
      ["Fall", "Refinance faster", "**Prepayment**"],
      ["Rise", "Refinance less", "**Extension**"]
    ],
    insight: "With prepayment, cash returns early when new investments pay less. With extension, your money stays tied up longer while new investments pay more.",
    prompt: "A homeowner replaces a 7% mortgage with one at 5%. What happens to the investor in the old loan?",
    answer: "**The old principal comes back early.** That’s prepayment risk. The investor now faces lower rates when reinvesting.",
    covered: [0, 1],
    sections: [
      ["How does a CMO divide the timing risk?", 2],
      ["Who taxes the interest?", 3]
    ]
  },
  "mutual-funds": {
    title: "Which price will you get?",
    lead: "A mutual fund pools investors’ money. When you buy or redeem shares with the fund, **forward pricing** bases your order on the next net asset value (NAV) calculated after the fund receives it.",
    columns: ["Fund calculation", "Amount"],
    rows: [
      ["Assets", "$52 million"],
      ["Subtract liabilities", "$52 million − $2 million = $50 million"],
      ["Divide by 2.5 million shares outstanding", "**$20 NAV per share**"]
    ],
    insight: "The fund calculates NAV at least once each business day, usually at 4 p.m. ET. You can submit an order during the day, but the shares don’t trade continuously like stocks.",
    prompt: "A fund calculates NAV only at 4 p.m. ET. It receives your order at 4:15 p.m. on Friday. If Monday is a business day, which NAV applies?",
    answer: "**Monday’s 4 p.m. NAV.** Friday’s price was already calculated when your order arrived.",
    covered: [0, 1],
    sections: [
      ["Why is the fund called open-end?", 2],
      ["Which trades are restricted?", 3],
      ["What keeps an index fund’s expenses low?", 4]
    ]
  },
  "fund-fees": {
    title: "How much of your payment gets invested?",
    lead: "A Class A mutual fund share costs **$20**. That’s the public offering price (POP). The net asset value (NAV) is $19. The difference is the front-end sales charge, also called a load.",
    columns: ["What to find", "Calculation"],
    rows: [
      ["Sales charge", "$20 − $19 = $1"],
      ["Percentage of POP", "$1 ÷ $20 = **5%**"],
      ["Offering price", "$19 NAV + $1 charge = $20"]
    ],
    insight: "The maximum front-end charge is **8.5% of POP** under FINRA’s rules. Always tell customers about discounts for larger purchases, called **breakpoints**. Small yearly fees also add up over time.",
    prompt: "You pay $25 for a share with a $24 NAV. The charge is still $1. Is it still 5%?",
    answer: "**No, it’s 4%.** Divide the $1 charge by the $25 you paid. The same dollar charge takes a smaller share of a larger payment.",
    covered: [0],
    sections: [
      ["Which share class charges when?", 1],
      ["What does a 12b-1 fee pay for?", 2],
      ["How can purchases qualify for a breakpoint?", 3]
    ]
  },
  "fund-discounts": {
    title: "Could investing more cost less in fees?",
    lead: "A **breakpoint** is the purchase amount at which a fund lowers its front-end sales charge. Here the rate falls from 5.75% to 4.5% at $50,000.",
    columns: ["Purchase", "Rate", "Charge"],
    rows: [
      ["$48,000", "5.75%", "$2,760"],
      ["$50,000", "4.5%", "$2,250"]
    ],
    insight: "The $50,000 purchase costs **$510 less** in sales charges. Encouraging a customer to buy just below the discount without explaining it is a violation called a **breakpoint sale**.",
    prompt: "A rep recommends investing $49,900 in this fund. What should the rep explain before the customer decides?",
    answer: "**Another $100 would qualify for 4.5%.** The lower rate would apply to the full $50,000 purchase.",
    covered: [0],
    sections: [
      ["Can you count money you plan to add?", 1],
      ["Can past purchases count too?", 2],
      ["Which fees come out every year?", 3]
    ]
  },
  "etfs-and-friends": {
    title: "Can you trade it during the day?",
    lead: "An **exchange-traded fund (ETF)** and a closed-end fund both trade on exchanges throughout the day. A mutual fund purchase uses the next calculated net asset value (NAV).",
    columns: ["Product", "How it works"],
    rows: [
      ["ETF", "Usually tracks an index. Can be sold short or bought on margin."],
      ["Closed-end fund", "Fixed share count at IPO. Supply and demand set the price."]
    ],
    insight: "Above NAV means a **premium**. Below NAV means a **discount**. Divide the gap by NAV to find the percentage.",
    prompt: "A closed-end fund trades at $24 when its NAV is $20. Is that a premium or a discount, and how large is it?",
    answer: "**A 20% premium.** Investors pay $4 above NAV. Divide $4 by $20 to get 20%.",
    covered: [0, 1],
    sections: [
      ["Which is a fixed portfolio, and which is a bank’s promise?", 2],
      ["Why does a daily reset matter?", 3]
    ]
  },
  "reits-and-private-funds": {
    title: "Does the income come from rent or interest?",
    lead: "A **real estate investment trust (REIT)** lets you invest in real estate by buying shares. Start with what it owns.",
    columns: ["REIT", "What generates income?"],
    rows: [
      ["Equity", "Tenants pay rent on properties."],
      ["Mortgage", "Borrowers pay interest on real estate loans."],
      ["Hybrid", "Both rent and loan interest."]
    ],
    insight: "A REIT passes **income** to shareholders. It can’t pass them its losses to deduct. Many REITs trade on exchanges. Selling a non-traded REIT can be much harder.",
    prompt: "A REIT finances apartment buildings but owns no apartments. Tenants pay rent to the landlords. What income does the REIT collect?",
    answer: "**Interest on the loans.** The landlords pay the mortgage REIT for borrowing money.",
    covered: [1],
    sections: [
      ["How much income must a REIT distribute?", 0],
      ["Why can a hedge fund tie up your money?", 2, "A common U.S. hedge fund structure is a **limited partnership**. The general partner directs the fund. Investors participate as limited partners."],
      ["How does private equity earn a return?", 3]
    ]
  },
  "reit-types": {
    title: "Does SEC registration mean you can sell quickly?",
    lead: "Check two things separately. Does the REIT file regular reports with the SEC? Can you sell its shares on an exchange?",
    columns: ["REIT", "SEC reports?", "Exchange trading?"],
    rows: [
      ["Listed", "Yes", "Yes"],
      ["Registered non-listed", "Yes", "No"],
      ["Private", "Generally no", "No"]
    ],
    insight: "Listed REITs are SEC-registered. Exchange trading makes prices visible and shares generally easier to sell. A registered non-listed REIT can be hard to value and sell, often charges high upfront fees and may fund distributions with borrowed money or new investors’ cash.",
    prompt: "An investor reads a REIT’s regular SEC filings but can’t find an exchange quote for its shares. Which category fits?",
    answer: "**Registered non-listed.** The REIT reports to the SEC, but its shares don’t trade on an exchange.",
    covered: [0, 1],
    sections: [
      ["Who can buy a private REIT?", 2],
      ["What does the REIT own, earn and pay out?", 3]
    ]
  },
  "limited-partnerships": {
    title: "Who runs the business and who risks more?",
    lead: "In a limited partnership, **limited partners** supply money. The **general partner** runs the business and has unlimited liability.",
    columns: ["What a limited partner does", "Effect on protection"],
    rows: [
      ["Inspects the books", "Keeps limited liability"],
      ["Votes on major issues", "Keeps limited liability"],
      ["Takes over daily management", "Can lose limited liability"]
    ],
    insight: "Limited liability generally caps the investor’s loss at the amount invested. The general partner can face claims against personal assets.",
    prompt: "One limited partner asks to see financial statements. Another starts directing employees each day. Whose protection is at risk?",
    answer: "**The second partner’s.** Checking the books is an investor right. Directing employees is part of managing the business.",
    covered: [1],
    sections: [
      ["What passes directly to the investors?", 0],
      ["Which income can a passive loss offset?", 2],
      ["How do you get in, and who gets paid first at the end?", 3]
    ]
  },
  "oil-and-gas": {
    title: "Has anyone found oil there yet?",
    lead: "The less you know about what’s underground, the more you risk drilling a dry hole. All three programs can be hard to sell.",
    columns: ["Program", "Where the money goes"],
    rows: [
      ["Exploratory (wildcat)", "Unproven ground. Highest risk and potential reward."],
      ["Developmental", "New drilling near proven wells. Intermediate risk."],
      ["Income", "Wells already producing. Lowest risk of the three."]
    ],
    prompt: "A partnership will drill a new well beside a working oil field. Why isn’t this an income program?",
    answer: "**It’s developmental.** The neighboring wells have proven the area, but the partnership still has to drill. An income program buys wells already producing.",
    covered: [0],
    sections: [
      ["Which costs can the investor write off?", 1],
      ["How do leasing and real estate programs differ?", 2],
      ["What does a tenant in common own?", 3]
    ]
  },
  "annuities": {
    title: "Who bears the investment risk?",
    lead: "An **annuity** can turn savings into retirement income for life. The contract determines who bears the risk when investments fall.",
    columns: ["Feature", "Fixed", "Variable"],
    rows: [
      ["Investment risk", "Insurer", "Owner"],
      ["Return", "Guaranteed rate", "Varies with a separate account"],
      ["Security?", "No", "Yes, sold with a prospectus"]
    ],
    insight: "With a variable annuity, the owner chooses among investments in the insurer’s **separate account**. The account’s performance can change the owner’s payments.",
    prompt: "A customer sees a prospectus and can choose stock and bond portfolios inside the contract. Which kind of annuity is this?",
    answer: "**Variable.** The customer’s investment choices affect the return, and the customer bears that investment risk.",
    covered: [1],
    sections: [
      ["When does the customer receive income?", 0],
      ["How are withdrawals from a nonqualified contract taxed?", 2],
      ["How do payout choices and surrender charges affect the customer?", 3]
    ]
  },
  "annuity-units": {
    title: "Can a positive return mean a smaller check?",
    lead: "After a variable annuity starts paying, compare the separate account’s return with the insurer’s **assumed interest rate (AIR)**. Suppose that target is 4%.",
    columns: ["Return", "Next payment"],
    rows: [
      ["6% beats 4%", "Rises"],
      ["4% matches 4%", "Stays the same"],
      ["2% misses 4%", "Falls"]
    ],
    insight: "The AIR helps determine payments. The actual return can be higher or lower. The AIR plays no role while the owner is still accumulating savings.",
    prompt: "The account earned 7% last time and 5% this time. With a 4% AIR, which way does the next check move?",
    answer: "**Up.** The return slowed down, but 5% still beats the 4% target. Compare the return to the AIR each time.",
    covered: [2, 3],
    sections: [
      ["What do contributions buy before payouts start?", 0],
      ["What changes when the contract is annuitized?", 1]
    ]
  },
  "variable-life": {
    title: "Which life policy puts cash value at risk?",
    lead: "A life policy can pay a **death benefit** to beneficiaries and build **cash value** for its owner. Check how long coverage lasts and what happens to the cash.",
    columns: ["Policy", "Coverage", "Cash value"],
    rows: [
      ["Term", "Set term", "None"],
      ["Whole life", "Lifetime", "Grows at a guaranteed rate"],
      ["Variable life", "Lifetime", "Rises or falls with the separate account"]
    ],
    insight: "These comparisons assume required premiums are paid. In variable life, the policy owner bears the investment risk. That makes the policy a **security**.",
    prompt: "A policy lasts for life. A market decline causes its cash value to fall. Which policy fits both clues?",
    answer: "**Variable life.** The investments in its separate account can lose value. Whole life guarantees cash value growth, and term has no cash value.",
    covered: [0],
    sections: [
      ["What is guaranteed, and who can sell the policy?", 1],
      ["When can the owner change the premiums?", 2],
      ["Which exchanges can defer the tax bill?", 3]
    ]
  },
  "529-and-able": {
    title: "Which 529 plan takes market risk?",
    lead: "A **529 plan** helps families save for education. Contributions get no federal deduction. Growth and withdrawals are federally tax-free when used for qualified education expenses.",
    columns: ["529 plan", "What the family buys"],
    rows: [
      ["Savings", "Investments in funds. Their value can fall."],
      ["Prepaid", "Future tuition at participating schools at a locked-in price."]
    ],
    insight: "Some states offer a state income tax deduction. Check the home state’s plan first. **ABLE accounts** offer similar federal tax benefits for qualified disability expenses.",
    prompt: "A parent wants to lock in tuition at a participating school. Which plan fits, and can the parent deduct the contribution on a federal return?",
    answer: "**A prepaid 529, with no federal deduction.** State tax benefits depend on the state’s rules.",
    covered: [0, 1],
    sections: [
      ["What if the beneficiary changes or the money goes elsewhere?", 2],
      ["Who qualifies for ABLE, and which plans are municipal fund securities?", 3]
    ]
  }
});
