// Made by studio/build_site.py from studio/rounds.py. Cards, orders and messages for the newer games, and which game each lesson has.
window.ROUNDS = {
"sort": {
"regulators": {
"q": "Whose job is it?",
"piles": [
"SEC",
"FINRA",
"MSRB"
],
"cards": [
[
"A federal agency",
0
],
[
"Polices broker-dealers under the SEC",
1
],
[
"Writes rules for municipal bonds",
2
],
[
"Oversees FINRA",
0
],
[
"Gives brokers their exams",
1
],
[
"Writes rules but can't enforce them",
2
],
[
"Enforces federal securities laws",
0
]
],
"tip": "The SEC is the federal agency on top. FINRA polices brokers under it. The MSRB only writes municipal rules."
},
"securities-laws": {
"q": "Which law is it?",
"piles": [
"Act of 1933",
"Act of 1934"
],
"cards": [
[
"New issues must be registered",
0
],
[
"Created the SEC",
1
],
[
"Buyers must get a prospectus",
0
],
[
"Covers trading on exchanges",
1
],
[
"Covers a company's first stock sale",
0
],
[
"Covers margin",
1
],
[
"Bans insider trading",
1
]
],
"tip": "1933 is about new issues. 1934 is about trading after that, and it created the SEC."
},
"the-fed": {
"q": "Tight money or easy money?",
"piles": [
"Tight money",
"Easy money"
],
"cards": [
[
"The Fed sells Treasuries",
0
],
[
"The Fed buys Treasuries",
1
],
[
"The discount rate goes up",
0
],
[
"Banks can hold smaller reserves",
1
],
[
"Cash leaves the banking system",
0
],
[
"Loans get cheaper",
1
],
[
"Reserve requirements go up",
0
]
],
"tip": "Selling Treasuries pulls cash out, so rates rise. Buying them adds cash, so rates fall."
},
"business-cycle": {
"q": "When does it move?",
"piles": [
"Leading",
"Coincident",
"Lagging"
],
"cards": [
[
"Stock prices",
0
],
[
"Payrolls",
1
],
[
"How long people stay unemployed",
2
],
[
"Building permits",
0
],
[
"Industrial production",
1
],
[
"The prime rate",
2
],
[
"New orders for goods",
0
]
],
"tip": "Leading signs move before the economy, coincident ones move with it, and lagging ones move after."
},
"money-and-inflation": {
"q": "Who would say it?",
"piles": [
"Keynes",
"Friedman"
],
"cards": [
[
"The government should spend more",
0
],
[
"Watch the money supply",
1
],
[
"Cut taxes to boost demand",
0
],
[
"Too much money causes inflation",
1
],
[
"Congress should step in",
0
],
[
"The Fed's job matters most",
1
]
],
"tip": "Keynes wanted government spending and tax changes. Friedman's monetarism is about how much money is out there."
},
"financial-statements": {
"q": "Which report is it on?",
"piles": [
"Balance sheet",
"Income statement"
],
"cards": [
[
"What the company owns today",
0
],
[
"Sales for the year",
1
],
[
"What the company owes",
0
],
[
"Net income",
1
],
[
"Shareholders' equity",
0
],
[
"Cost of goods sold",
1
],
[
"Cash in the bank",
0
]
],
"tip": "The balance sheet is a photo of one day. The income statement is a movie of the whole year."
},
"market-players": {
"q": "Which firm does it?",
"piles": [
"Introducing firm",
"Carrying firm"
],
"cards": [
[
"Works with the customer but holds no assets",
0
],
[
"Holds the cash and securities",
1
],
[
"Sends the account statements",
1
],
[
"Passes trades to another firm to clear",
0
],
[
"Keeps the account records",
1
],
[
"Hands custody to someone else",
0
]
],
"tip": "The introducing firm brings in the customer. The carrying firm carries the money, the stock and the records."
},
"four-markets": {
"q": "Primary or secondary market?",
"piles": [
"Primary",
"Secondary"
],
"cards": [
[
"A company sells new shares in an IPO",
0
],
[
"You sell your shares to another investor",
1
],
[
"The issuer gets the money",
0
],
[
"A trade on the NYSE",
1
],
[
"A city sells brand-new bonds",
0
],
[
"Two funds trade in a dark pool",
1
],
[
"An investor gets the money",
1
]
],
"tip": "Ask who gets the money. The issuer means primary. Another investor means secondary."
},
"trading-halts": {
"q": "How long does trading stop?",
"piles": [
"15 minutes",
"Rest of the day"
],
"cards": [
[
"S&P 500 down 7% at 11 a.m.",
0
],
[
"S&P 500 down 20% at 2 p.m.",
1
],
[
"S&P 500 down 13% at 1 p.m.",
0
],
[
"S&P 500 down 22% at 10 a.m.",
1
],
[
"Level 2 breaker at noon",
0
],
[
"Level 3 breaker at any time",
1
]
],
"tip": "7% and 13% stop trading for 15 minutes. 20% ends the day."
},
"ipo": {
"q": "Which phase is it?",
"piles": [
"Before filing",
"Cooling off",
"After approval to sell"
],
"cards": [
[
"No offers of any kind",
0
],
[
"The red herring goes out",
1
],
[
"Shares are sold",
2
],
[
"Firms collect indications of interest",
1
],
[
"Buyers get the final prospectus",
2
],
[
"The company is still writing its paperwork",
0
],
[
"Lasts at least 20 days",
1
]
],
"tip": "Before filing: silence. Cooling off: red herrings and interest only. Once it's effective: sales with a final prospectus."
},
"underwriting": {
"q": "Who gets stuck with unsold shares?",
"piles": [
"The underwriters",
"The issuer"
],
"cards": [
[
"Firm commitment",
0
],
[
"Best efforts",
1
],
[
"The banks bought every share first",
0
],
[
"The banks only promised to try",
1
],
[
"All-or-none",
1
],
[
"The company is sure to get its money",
0
],
[
"Mini-max",
1
]
],
"tip": "In a firm commitment, the underwriters buy everything. In any best efforts deal, unsold shares go back to the issuer."
},
"going-public-paperwork": {
"q": "Who gets the money?",
"piles": [
"The company",
"Selling owners"
],
"cards": [
[
"A follow-on offering of new shares",
0
],
[
"A founder sells old shares",
1
],
[
"A shelf offering of new shares",
0
],
[
"A secondary offering",
1
],
[
"New stock sold to build a factory",
0
],
[
"An early investor cashes out",
1
]
],
"tip": "New shares raise money for the company. A secondary offering pays the owners who are selling."
},
"ipo-extras": {
"q": "Which rule is it?",
"piles": [
"Reg A",
"Rule 144A",
"Rule 147"
],
"cards": [
[
"Up to $75 million in 12 months",
0
],
[
"Only giant institutions",
1
],
[
"Buyers in one state",
2
],
[
"Almost anyone can buy",
0
],
[
"QIBs trade with each other",
1
],
[
"A local company sells to its neighbors",
2
]
],
"tip": "Reg A is a small public offering. 144A is for giant institutions. 147 stays inside one state."
},
"exempt-offerings": {
"q": "506(b) or 506(c)?",
"piles": [
"506(b)",
"506(c)"
],
"cards": [
[
"No general advertising",
0
],
[
"Ads are allowed",
1
],
[
"Up to 35 non-accredited investors",
0
],
[
"Every buyer must be accredited",
1
],
[
"The seller must verify each buyer's status",
1
],
[
"Sold quietly, without ads",
0
]
],
"tip": "506(b) stays quiet and lets in up to 35 regular investors. 506(c) can advertise, but only to sell to verified accredited investors."
},
"strong-dollar": {
"q": "The dollar gets weaker. What does it do?",
"piles": [
"Helps them",
"Hurts them"
],
"cards": [
[
"A U.S. company selling tractors abroad",
0
],
[
"A U.S. store importing French wine",
1
],
[
"An American on vacation in Rome",
1
],
[
"A foreign tourist in New York",
0
],
[
"A U.S. investor who owns foreign stocks",
0
],
[
"A U.S. factory buying foreign parts",
1
]
],
"tip": "A weak dollar makes U.S. goods cheap abroad and foreign goods expensive here."
},
"common-stock": {
"q": "Who decides?",
"piles": [
"Shareholders vote",
"The board decides"
],
"cards": [
[
"Who sits on the board",
0
],
[
"Whether to pay a cash dividend",
1
],
[
"A merger",
0
],
[
"A stock split",
0
],
[
"The dividend's record date",
1
],
[
"How big the dividend is",
1
]
],
"tip": "Shareholders vote on directors and big changes. Dividends are always up to the board."
},
"preferred-stock": {
"q": "Common or preferred?",
"piles": [
"Common",
"Preferred"
],
"cards": [
[
"Pays a fixed dividend rate",
1
],
[
"Elects the board",
0
],
[
"Acts a lot like a bond",
1
],
[
"Last in line in a liquidation",
0
],
[
"Can catch up on missed dividends",
1
],
[
"Gains the most if the company takes off",
0
]
],
"tip": "Preferred gets steady payments and a better place in line. Common gets votes and growth."
},
"dividend-dates": {
"q": "The ex-date is Thursday. Who gets the dividend?",
"piles": [
"The buyer",
"The seller"
],
"cards": [
[
"The trade is on Wednesday",
0
],
[
"The trade is on Thursday",
1
],
[
"The trade is on Friday",
1
],
[
"The trade is on Tuesday",
0
],
[
"The trade is the day before the ex-date",
0
],
[
"The trade is on the ex-date",
1
]
],
"tip": "Buy before the ex-date and the dividend is yours. On or after it, the seller keeps it."
},
"splits-buybacks": {
"q": "What happens to your share count?",
"piles": [
"More shares",
"Fewer shares"
],
"cards": [
[
"2-for-1 split",
0
],
[
"1-for-10 reverse split",
1
],
[
"10% stock dividend",
0
],
[
"1-for-5 split",
1
],
[
"3-for-2 split",
0
],
[
"The price jumps from $2 to $20 in a split",
1
],
[
"The price drops from $80 to $40 in a split",
0
]
],
"tip": "If the first number is bigger, you get more shares at a lower price. The total value stays the same."
},
"rights-warrants-adrs": {
"q": "Right, warrant or ADR?",
"piles": [
"Right",
"Warrant",
"ADR"
],
"cards": [
[
"Lasts a few weeks",
0
],
[
"Lasts for years",
1
],
[
"Foreign shares held by a U.S. bank",
2
],
[
"The price is below the market",
0
],
[
"Attached to a bond as a sweetener",
1
],
[
"Pays foreign dividends in dollars",
2
],
[
"Protects owners from dilution",
0
]
],
"tip": "Rights are short and cheap, for current owners. Warrants are long and start above the market. ADRs are foreign stock."
},
"corporate-bonds": {
"q": "Secured or unsecured?",
"piles": [
"Secured",
"Unsecured"
],
"cards": [
[
"Mortgage bond",
0
],
[
"Debenture",
1
],
[
"Equipment trust certificate",
0
],
[
"Subordinated debenture",
1
],
[
"Collateral trust bond",
0
],
[
"Backed only by a promise",
1
],
[
"Backed by a fleet of airplanes",
0
]
],
"tip": "If something can be taken and sold, it's secured. A debenture is only a promise."
},
"bond-prices": {
"q": "What happens to your bond's price?",
"piles": [
"It rises",
"It falls"
],
"cards": [
[
"Interest rates go up",
1
],
[
"Interest rates go down",
0
],
[
"New bonds pay more than yours",
1
],
[
"New bonds pay less than yours",
0
],
[
"Rates drop from 6% to 4%",
0
],
[
"The Fed pushes rates higher",
1
]
],
"tip": "Rates up, prices down. Rates down, prices up."
},
"bond-yields": {
"q": "Discount bond or premium bond?",
"piles": [
"Discount",
"Premium"
],
"cards": [
[
"It sells for $900",
0
],
[
"It sells for $1,100",
1
],
[
"Yield to maturity is above the coupon",
0
],
[
"Current yield is below the coupon",
1
],
[
"5% coupon, 6.4% yield to maturity",
0
],
[
"5% coupon, 3.8% yield to maturity",
1
]
],
"tip": "Below par, the yields sit above the coupon. Above par, they sit below it."
},
"bond-fine-print": {
"q": "How is its accrued interest counted?",
"piles": [
"30/360",
"Actual days",
"None, it trades flat"
],
"cards": [
[
"Corporate bond",
0
],
[
"Treasury note",
1
],
[
"Zero-coupon bond",
2
],
[
"Municipal bond",
0
],
[
"Treasury bond",
1
],
[
"Bond in default",
2
]
],
"tip": "Corporates and munis pretend every month has 30 days. Treasuries count real days. Zeros and defaults trade flat."
},
"yield-to-worst": {
"q": "Who does it help?",
"piles": [
"The investor",
"The issuer"
],
"cards": [
[
"A put feature",
0
],
[
"A call feature",
1
],
[
"Selling the bond back at par",
0
],
[
"Paying the bond off early",
1
],
[
"The extra yield on a callable bond",
0
],
[
"The lower yield on a put bond",
1
]
],
"tip": "A put belongs to the investor, and a call belongs to the issuer. Whoever gives up the right gets paid for it."
},
"ratings-and-calls": {
"q": "Investment grade or junk?",
"piles": [
"Investment grade",
"Junk"
],
"cards": [
[
"AAA",
0
],
[
"BB+",
1
],
[
"BBB-",
0
],
[
"Baa3",
0
],
[
"Ba1",
1
],
[
"CCC",
1
],
[
"A",
0
]
],
"tip": "The cutoff is BBB- at S&P and Baa3 at Moody's. Anything lower is junk."
},
"treasuries": {
"q": "Bill, note or bond?",
"piles": [
"T-bill",
"T-note",
"T-bond"
],
"cards": [
[
"Matures in 6 months",
0
],
[
"Matures in 5 years",
1
],
[
"Matures in 30 years",
2
],
[
"Pays no coupon",
0
],
[
"Matures in 10 years",
1
],
[
"Matures in 20 years",
2
],
[
"Sold at a discount",
0
]
],
"tip": "Bills last a year or less, notes 2 to 10 years, and bonds 20 or 30."
},
"treasury-auctions": {
"q": "Which kind of bid?",
"piles": [
"Competitive",
"Noncompetitive"
],
"cards": [
[
"Names the yield it wants",
0
],
[
"Takes whatever yield wins",
1
],
[
"Might not be filled",
0
],
[
"Always filled in full",
1
],
[
"Limited to $10 million",
1
],
[
"Filled from the lowest yield up",
0
]
],
"tip": "A noncompetitive bidder accepts the winning yield and always gets filled. A competitive bidder names a yield and might miss out."
},
"yield-curve": {
"q": "Which curve is it?",
"piles": [
"Normal",
"Inverted",
"Flat"
],
"cards": [
[
"2-year pays 3%, 30-year pays 5%",
0
],
[
"2-year pays 5%, 30-year pays 4%",
1
],
[
"2-year and 30-year both pay 4%",
2
],
[
"Often shows up before a recession",
1
],
[
"Longer loans pay more",
0
],
[
"Every maturity pays about the same",
2
]
],
"tip": "Longer usually pays more. When short pays more, the curve is upside down."
},
"municipal-bonds": {
"q": "GO bond or revenue bond?",
"piles": [
"GO bond",
"Revenue bond"
],
"cards": [
[
"Backed by the power to tax",
0
],
[
"Repaid by bridge tolls",
1
],
[
"Usually needs voter approval",
0
],
[
"Repaid by airport fees",
1
],
[
"Property taxes pay it back",
0
],
[
"Water bills pay it back",
1
]
],
"tip": "Taxes mean general obligation. Money from a project means revenue."
},
"more-munis": {
"q": "Which muni is it?",
"piles": [
"Special assessment",
"Industrial development",
"Double-barreled"
],
"cards": [
[
"Homes along a new sidewalk pay for it",
0
],
[
"Builds a factory for a company",
1
],
[
"Backed by tolls and by taxes",
2
],
[
"A company's lease payments back it",
1
],
[
"Only the properties that benefit pay",
0
],
[
"Has two ways to get repaid",
2
]
],
"tip": "Special assessment: neighbors pay. Industrial development: a company pays. Double-barreled: revenue plus taxes."
},
"taxable-munis": {
"q": "Do tax-free munis fit?",
"piles": [
"Good fit",
"Poor fit"
],
"cards": [
[
"A surgeon in a top tax bracket",
0
],
[
"An IRA",
1
],
[
"A pension fund",
1
],
[
"A high earner's regular account",
0
],
[
"A student in the lowest bracket",
1
],
[
"A rich couple buying home-state bonds",
0
]
],
"tip": "The tax break is worth the most in a high bracket. An IRA or pension already has its own."
},
"money-market": {
"q": "Is it a money market security?",
"piles": [
"Yes",
"No"
],
"cards": [
[
"Commercial paper",
0
],
[
"30-year Treasury bond",
1
],
[
"Banker's acceptance",
0
],
[
"Common stock",
1
],
[
"Repo",
0
],
[
"10-year corporate bond",
1
],
[
"Jumbo CD",
0
]
],
"tip": "The money market is for short, safe loans, usually a year or less."
},
"mortgage-securities": {
"q": "Which risk is it?",
"piles": [
"Prepayment risk",
"Extension risk"
],
"cards": [
[
"Rates fall",
0
],
[
"Rates rise",
1
],
[
"Homeowners refinance",
0
],
[
"You wait longer than planned",
1
],
[
"Your money comes back too soon",
0
],
[
"Homeowners keep their old loans",
1
]
],
"tip": "Rates fall and people refinance, so money comes back early. Rates rise and they stay put, so you wait."
},
"mutual-funds": {
"q": "Can you do it with a regular mutual fund?",
"piles": [
"Yes",
"No"
],
"cards": [
[
"Sell shares back to the fund",
0
],
[
"Trade at 11 a.m. at a live price",
1
],
[
"Get the next NAV after your order",
0
],
[
"Sell it short",
1
],
[
"Buy brand-new shares from the fund",
0
],
[
"Buy new shares on margin",
1
]
],
"tip": "Mutual funds price once a day and trade only with the fund. No shorting, and no margin on new shares."
},
"fund-fees": {
"q": "Which share class?",
"piles": [
"Class A",
"Class B",
"Class C"
],
"cards": [
[
"Charges you when you buy",
0
],
[
"Charges you if you sell too soon",
1
],
[
"Charges a level fee every year",
2
],
[
"Has breakpoint discounts",
0
],
[
"Its sales charge shrinks over time",
1
],
[
"Often best for a very large purchase",
0
]
],
"tip": "A is up front, B is at the back, and C is a constant yearly charge."
},
"fund-discounts": {
"q": "Which discount is it?",
"piles": [
"Letter of intent",
"Rights of accumulation"
],
"cards": [
[
"A promise to invest within 13 months",
0
],
[
"Counts what you already own",
1
],
[
"Can be backdated 90 days",
0
],
[
"Has no time limit",
1
],
[
"A discount now for money you'll add later",
0
],
[
"Your old purchases help this one",
1
]
],
"tip": "A letter of intent looks ahead. Rights of accumulation look back."
},
"etfs-and-friends": {
"q": "Mutual fund or ETF?",
"piles": [
"Mutual fund",
"ETF"
],
"cards": [
[
"Priced once a day",
0
],
[
"Trades all day",
1
],
[
"Can be sold short",
1
],
[
"You get the next NAV",
0
],
[
"You can use a limit order",
1
],
[
"Bought from the fund company itself",
0
],
[
"Can be bought on margin",
1
]
],
"tip": "An ETF trades like a stock. A mutual fund gives everyone the same price at the end of the day."
},
"reits-and-private-funds": {
"q": "Which investment is it?",
"piles": [
"REIT",
"Hedge fund",
"Private equity"
],
"cards": [
[
"Pays out 90% of its taxable income",
0
],
[
"Often sells short and borrows",
1
],
[
"Buys whole companies to fix up",
2
],
[
"Collects rent from malls",
0
],
[
"Bets that some stocks will fall",
1
],
[
"Sells its companies years later",
2
]
],
"tip": "REITs own property. Hedge funds trade with few limits. Private equity buys entire companies."
},
"reit-types": {
"q": "Which REIT is it?",
"piles": [
"Listed",
"Non-traded",
"Private"
],
"cards": [
[
"Trades on an exchange",
0
],
[
"Files with the SEC but has no exchange",
1
],
[
"Sold in an exempt offering",
2
],
[
"The easiest one to sell",
0
],
[
"Registered, but hard to value",
1
],
[
"Files no regular reports with the SEC",
2
]
],
"tip": "Listed is registered and easy to sell. Non-traded is registered and hard to sell. Private is neither."
},
"limited-partnerships": {
"q": "Which partner is it?",
"piles": [
"General partner",
"Limited partner"
],
"cards": [
[
"Runs the business",
0
],
[
"Can lose only what they put in",
1
],
[
"Has unlimited liability",
0
],
[
"Stays out of daily decisions",
1
],
[
"Accepts or rejects new investors",
0
],
[
"Is paid last in a liquidation",
0
],
[
"Loses protection by taking charge",
1
]
],
"tip": "The general partner runs it and risks everything. A limited partner only invests."
},
"oil-and-gas": {
"q": "Which program is it?",
"piles": [
"Exploratory",
"Developmental",
"Income"
],
"cards": [
[
"Drills in unproven areas",
0
],
[
"Drills near proven wells",
1
],
[
"Buys wells that already produce",
2
],
[
"The most risk and the most reward",
0
],
[
"The least risky of the three",
2
],
[
"Also called wildcatting",
0
],
[
"Risk in the middle",
1
]
],
"tip": "Unproven land is exploratory, next door to a good well is developmental, and a working well is income."
},
"annuities": {
"q": "Fixed or variable annuity?",
"piles": [
"Fixed",
"Variable"
],
"cards": [
[
"Guarantees a rate",
0
],
[
"Is a security",
1
],
[
"Uses a separate account",
1
],
[
"The insurer takes the investment risk",
0
],
[
"Must be sold with a prospectus",
1
],
[
"Isn't a security",
0
],
[
"Payments can change with the market",
1
]
],
"tip": "Fixed is a promise from the insurer. Variable rides the market, so it's a security."
},
"annuity-units": {
"q": "What happens to the next check?",
"piles": [
"It rises",
"It stays the same",
"It falls"
],
"cards": [
[
"AIR is 4%, the account earns 7%",
0
],
[
"AIR is 4%, the account earns 4%",
1
],
[
"AIR is 4%, the account earns 2%",
2
],
[
"AIR is 5%, the account earns 5%",
1
],
[
"AIR is 3%, the account earns 6%",
0
],
[
"AIR is 5%, the account earns 4%",
2
]
],
"tip": "Compare the return with the AIR. Beat it and the check rises. Even a gain below the AIR makes it fall."
},
"variable-life": {
"q": "Which life insurance is it?",
"piles": [
"Term",
"Whole life",
"Variable life"
],
"cards": [
[
"No cash value",
0
],
[
"Cash value grows at a guaranteed rate",
1
],
[
"Cash value can fall",
2
],
[
"Covers 20 years, then ends",
0
],
[
"Uses a separate account",
2
],
[
"Needs a securities registration to sell",
2
],
[
"Lasts for life with steady growth",
1
]
],
"tip": "Term is temporary. Whole life is steady. Variable life follows the market, so it's a security."
},
"529-and-able": {
"q": "You use 529 money for it. How are the earnings taxed?",
"piles": [
"Tax free",
"Tax plus a penalty"
],
"cards": [
[
"College tuition",
0
],
[
"A new boat",
1
],
[
"College textbooks",
0
],
[
"A trip to Hawaii",
1
],
[
"Community college classes",
0
],
[
"A down payment on a house",
1
]
],
"tip": "School costs come out tax free. Anything else means income tax plus 10% on the earnings."
},
"options-basics": {
"q": "In the money or out?",
"piles": [
"In the money",
"Out of the money"
],
"cards": [
[
"50 call, stock at $56",
0
],
[
"50 call, stock at $44",
1
],
[
"50 put, stock at $44",
0
],
[
"50 put, stock at $56",
1
],
[
"30 call, stock at $35",
0
],
[
"30 put, stock at $35",
1
]
],
"tip": "Calls are in the money above the strike, and puts are in the money below it."
},
"call-options": {
"q": "Who is it?",
"piles": [
"Call buyer",
"Uncovered seller"
],
"cards": [
[
"Can lose only the premium",
0
],
[
"Can make only the premium",
1
],
[
"Has no limit on gains",
0
],
[
"Has no limit on losses",
1
],
[
"Wants the stock to soar",
0
],
[
"Is happy if the call expires worthless",
1
]
],
"tip": "The buyer risks a little for a lot. The uncovered seller does the opposite."
},
"put-options": {
"q": "Bullish or bearish?",
"piles": [
"Bullish",
"Bearish"
],
"cards": [
[
"Buy a call",
0
],
[
"Buy a put",
1
],
[
"Sell a put",
0
],
[
"Sell a call",
1
],
[
"Long put",
1
],
[
"Short put",
0
],
[
"Short call",
1
],
[
"Long call",
0
]
],
"tip": "Call buyers and put sellers want the stock to rise. Put buyers and call sellers want it to fall."
},
"covered-calls-protective-puts": {
"q": "Covered call or protective put?",
"piles": [
"Covered call",
"Protective put"
],
"cards": [
[
"Own the stock and sell a call",
0
],
[
"Own the stock and buy a put",
1
],
[
"Earns a little extra income",
0
],
[
"Works like insurance",
1
],
[
"Puts a ceiling on your gain",
0
],
[
"Puts a floor under your loss",
1
]
],
"tip": "Sell a call to get paid and give up the big gains. Buy a put to pay for protection."
},
"closing-options": {
"q": "Does it open or close a position?",
"piles": [
"Opens it",
"Closes it"
],
"cards": [
[
"Buy a call you don't have yet",
0
],
[
"Sell a call you own",
1
],
[
"Write a new put",
0
],
[
"Buy back a put you wrote",
1
],
[
"Take on a new obligation",
0
],
[
"End your obligation as a writer",
1
]
],
"tip": "Buyers get out by selling. Writers get out by buying."
},
"straddles-and-spreads": {
"q": "Which strategy is it?",
"piles": [
"Long straddle",
"Short straddle",
"Spread"
],
"cards": [
[
"Buy a call and a put at the same strike",
0
],
[
"Sell a call and a put at the same strike",
1
],
[
"Buy one call and sell a higher one",
2
],
[
"Hopes for a big move either way",
0
],
[
"Hopes the stock sits still",
1
],
[
"Limits both the gain and the loss",
2
]
],
"tip": "Buy both sides to bet on a big move. Sell both to bet on nothing happening. Buy one and sell one to limit everything."
},
"investment-risks": {
"q": "Which kind of risk?",
"piles": [
"Systematic",
"Nonsystematic"
],
"cards": [
[
"A recession",
0
],
[
"A product recall",
1
],
[
"Interest rates jump",
0
],
[
"A CEO scandal",
1
],
[
"A war",
0
],
[
"A lawsuit against one company",
1
],
[
"Owning many stocks reduces it",
1
]
],
"tip": "If it hits everyone, it's systematic. If it hits one company, you can diversify it away."
},
"name-that-risk": {
"q": "Name that risk",
"piles": [
"Call risk",
"Interest rate risk",
"Liquidity risk"
],
"cards": [
[
"Your bond is paid off early",
0
],
[
"Rates rise and your bond loses value",
1
],
[
"You can't sell quickly at a fair price",
2
],
[
"It shows up when rates fall",
0
],
[
"It hits long bonds the hardest",
1
],
[
"Nobody wants your partnership share",
2
]
],
"tip": "Paid off early is call risk. Rates up, price down is interest rate risk. Stuck with it is liquidity risk."
},
"diversification": {
"q": "Strategic or tactical?",
"piles": [
"Strategic",
"Tactical"
],
"cards": [
[
"Sets a long-term mix",
0
],
[
"Chases a short-term chance",
1
],
[
"Rebalances back to the plan",
0
],
[
"Moves into tech for a few months",
1
],
[
"60% stocks and 40% bonds, year after year",
0
],
[
"Loads up on energy because oil is hot",
1
]
],
"tip": "Strategic sticks to the plan. Tactical bends it for an opportunity."
},
"order-types": {
"q": "Above or below today's price?",
"piles": [
"Above",
"Below"
],
"cards": [
[
"Buy limit",
1
],
[
"Sell limit",
0
],
[
"Buy stop",
0
],
[
"Sell stop",
1
],
[
"Protects a short seller",
0
],
[
"Protects a stock you own",
1
],
[
"Takes a profit on a stock you own",
0
],
[
"Waits to buy it cheaper",
1
]
],
"tip": "Below the price: buy limits and sell stops. Above it: sell limits and buy stops."
},
"order-instructions": {
"q": "Which instruction is it?",
"piles": [
"Fill-or-kill",
"Immediate-or-cancel",
"All-or-none"
],
"cards": [
[
"All of it right now, or nothing",
0
],
[
"Fill what you can now, cancel the rest",
1
],
[
"All of it, but it can wait",
2
],
[
"A partial fill is fine",
1
],
[
"Can stay open until the full amount shows up",
2
],
[
"Every share this second, or forget it",
0
]
],
"tip": "FOK: everything, now. IOC: whatever you can, now. AON: everything, but later is fine."
},
"bid-ask": {
"q": "Bid or ask?",
"piles": [
"Bid",
"Ask"
],
"cards": [
[
"You buy at the market",
1
],
[
"You sell at the market",
0
],
[
"The highest price a buyer offers",
0
],
[
"The lowest price a seller will take",
1
],
[
"The dealer buys from you here",
0
],
[
"The dealer sells to you here",
1
]
],
"tip": "You buy at the higher price (ask) and sell at the lower one (bid). The gap is the spread."
},
"long-and-short": {
"q": "Long or short?",
"piles": [
"Long",
"Short"
],
"cards": [
[
"Wants the price to rise",
0
],
[
"Wants the price to fall",
1
],
[
"Has no limit on losses",
1
],
[
"Can lose only what was paid",
0
],
[
"Needs a margin account",
1
],
[
"Collects the dividends",
0
],
[
"Owes the dividends",
1
]
],
"tip": "Long means you own it. Short means you borrowed it, sold it, and have to buy it back."
},
"settlement": {
"q": "No holidays this week. When does it settle?",
"piles": [
"Monday",
"Tuesday",
"Wednesday"
],
"cards": [
[
"Stock bought last Friday",
0
],
[
"Stock bought on Monday",
1
],
[
"Bond bought on Tuesday",
2
],
[
"Cash trade on Monday",
0
],
[
"Option bought on Monday",
1
],
[
"Muni bond bought on Tuesday",
2
],
[
"Cash trade on Tuesday",
1
]
],
"tip": "A regular trade settles the next business day (T+1). A cash trade settles the same day."
},
"corporate-actions": {
"q": "Do you get to decide?",
"piles": [
"You decide",
"It just happens"
],
"cards": [
[
"Tender offer",
0
],
[
"Stock split",
1
],
[
"Exchange offer",
0
],
[
"Spin-off",
1
],
[
"Rights offering",
0
],
[
"Reverse split",
1
]
],
"tip": "Offers need an answer by a deadline. Splits and spin-offs happen to everybody."
},
"margin": {
"q": "The minimum is 25%. Is there a margin call?",
"piles": [
"No call",
"Margin call"
],
"cards": [
[
"$10,000 of stock, $5,000 loan",
0
],
[
"$6,000 of stock, $5,000 loan",
1
],
[
"$8,000 of stock, $5,000 loan",
0
],
[
"$6,500 of stock, $5,000 loan",
1
],
[
"$20,000 of stock, $16,000 loan",
1
],
[
"$20,000 of stock, $12,000 loan",
0
]
],
"tip": "Equity is the stock minus the loan. Divide it by the stock's value. Under 25% means a call."
},
"margin-paperwork": {
"q": "Which paper is it?",
"piles": [
"Credit agreement",
"Hypothecation agreement",
"Loan consent"
],
"cards": [
[
"Explains how interest is charged",
0
],
[
"Pledges your stock as collateral",
1
],
[
"Lets the firm lend out your shares",
2
],
[
"It's optional",
2
],
[
"Covers the terms of the loan",
0
],
[
"Lets the firm use your stock to borrow",
1
]
],
"tip": "Credit is about the loan, hypothecation is about the collateral, and the loan consent is about lending your shares."
},
"short-margin": {
"q": "You're short 100 shares. What happens to your equity?",
"piles": [
"It goes up",
"It goes down"
],
"cards": [
[
"The stock falls from $60 to $50",
0
],
[
"The stock climbs from $60 to $70",
1
],
[
"The company reports a terrible year",
0
],
[
"A buyer offers a big price for the company",
1
],
[
"You deposit more cash",
0
],
[
"The stock pays a dividend, and you owe it",
1
]
],
"tip": "Your credit balance stays put, and the stock is what you owe. A lower price means more equity."
},
"account-types": {
"q": "Does the broker need written discretion?",
"piles": [
"Yes, written",
"No"
],
"cards": [
[
"\"Buy something good for me\"",
0
],
[
"\"Buy 100 ABC today, whenever you like\"",
1
],
[
"\"Put $5,000 in a stock you pick\"",
0
],
[
"\"Sell my 200 XYZ at a good price today\"",
1
],
[
"\"Buy ABC, as many as you think\"",
0
],
[
"\"Buy 50 ABC at the market\"",
1
]
],
"tip": "Picking the action, the asset or the amount takes discretion. Picking only the time and price doesn't."
},
"adviser-or-broker": {
"q": "Adviser or broker-dealer?",
"piles": [
"Adviser",
"Broker-dealer"
],
"cards": [
[
"Paid a yearly percentage of assets",
0
],
[
"Paid a commission on each trade",
1
],
[
"A fiduciary the whole time",
0
],
[
"Follows Reg BI for each recommendation",
1
],
[
"Files Form ADV",
0
],
[
"Earns markups",
1
]
],
"tip": "Advisers are paid for advice and owe loyalty all the time. Brokers are paid for trades."
},
"account-registrations": {
"q": "JTWROS or tenants in common?",
"piles": [
"JTWROS",
"Tenants in common"
],
"cards": [
[
"The survivor gets the whole account",
0
],
[
"Each share goes to the owner's estate",
1
],
[
"Owners can split it 70 and 30",
1
],
[
"The other owner takes over at death",
0
],
[
"Your heirs get your share",
1
],
[
"Has rights of survivorship",
0
]
],
"tip": "With JTWROS the survivor gets everything. With tenants in common, each share goes to that owner's estate."
},
"business-accounts": {
"q": "Which account needs it?",
"piles": [
"Corporation",
"Trust",
"Estate"
],
"cards": [
[
"A corporate resolution",
0
],
[
"A trust agreement",
1
],
[
"Letters testamentary",
2
],
[
"A death certificate",
2
],
[
"A charter that allows margin",
0
],
[
"A trustee to place the trades",
1
]
],
"tip": "Every account needs a paper that shows who can act: a resolution, a trust agreement, or letters from the court."
},
"retirement-accounts": {
"q": "Traditional or Roth?",
"piles": [
"Traditional IRA",
"Roth IRA"
],
"cards": [
[
"Taxed when you take it out",
0
],
[
"Tax free in retirement",
1
],
[
"Withdrawals must start at age 73",
0
],
[
"No required withdrawals for the owner",
1
],
[
"Pay taxes later",
0
],
[
"Pay taxes now",
1
]
],
"tip": "Traditional: pay taxes later. Roth: pay them now and never again, if you follow the rules."
},
"deferred-comp": {
"q": "Qualified or nonqualified?",
"piles": [
"Qualified",
"Nonqualified"
],
"cards": [
[
"A 401(k)",
0
],
[
"Can be offered to only a few executives",
1
],
[
"Money is held in a trust",
0
],
[
"You're a general creditor if the firm fails",
1
],
[
"Has yearly IRS limits",
0
],
[
"Has no IRS contribution limit",
1
]
],
"tip": "Qualified plans are fair, limited and kept safe in a trust. Nonqualified ones are only a promise."
},
"tax-perk-accounts": {
"q": "Which account is it?",
"piles": [
"SEP IRA",
"SIMPLE IRA",
"Coverdell"
],
"cards": [
[
"Only the employer puts money in",
0
],
[
"For 100 or fewer workers",
1
],
[
"Up to $2,000 a year per child",
2
],
[
"Employees save from their pay",
1
],
[
"Everyone gets the same percentage of pay",
0
],
[
"Pays for kindergarten through college",
2
]
],
"tip": "SEP: employer only. SIMPLE: small employers, with workers saving too. Coverdell: school money for a child."
},
"know-your-customer": {
"q": "Why does the firm ask?",
"piles": [
"To verify identity",
"To give good advice"
],
"cards": [
[
"Date of birth",
0
],
[
"Risk tolerance",
1
],
[
"Home address",
0
],
[
"Time horizon",
1
],
[
"ID number",
0
],
[
"Liquidity needs",
1
],
[
"Investment goals",
1
]
],
"tip": "Name, birth date, address and ID number prove who you are. The rest shows what fits you."
},
"suitability": {
"q": "Which test does it fail?",
"piles": [
"Reasonable-basis",
"Customer-specific",
"Quantitative"
],
"cards": [
[
"The rep doesn't understand the product",
0
],
[
"A risky fund for a retiree who needs cash",
1
],
[
"40 trades a month in one account",
2
],
[
"The product makes sense for nobody",
0
],
[
"A 10-year lock-up for money needed soon",
1
],
[
"Each trade is fine, but there are too many",
2
]
],
"tip": "Ask in order: could it suit anyone, does it suit this customer, and is it too many trades? All three have to pass."
},
"money-laundering": {
"q": "Which report fits?",
"piles": [
"CTR",
"SAR"
],
"cards": [
[
"$12,000 in cash, nothing odd",
0
],
[
"$9,500 in cash three days in a row",
1
],
[
"$10,500 in cash in one day, nothing odd",
0
],
[
"$8,000 wired in and out for no reason",
1
],
[
"Asks how to avoid paperwork, then brings $9,900",
1
],
[
"A shop's normal $15,000 cash deposit",
0
]
],
"tip": "Cash over $10,000 in a day is a CTR. Anything suspicious of $5,000 or more is a SAR."
},
"measuring-returns": {
"q": "Long-term or short-term gain?",
"piles": [
"Long-term",
"Short-term"
],
"cards": [
[
"Held for 8 months",
1
],
[
"Held for 3 years",
0
],
[
"Held for exactly one year",
1
],
[
"Held for a year and a day",
0
],
[
"Taxed like a paycheck",
1
],
[
"Usually taxed at a lower rate",
0
]
],
"tip": "Long-term means more than one year. Exactly one year is still short-term."
},
"investment-taxes": {
"q": "In a regular account: taxed now or not yet?",
"piles": [
"Taxed now",
"Not yet"
],
"cards": [
[
"You sold a stock for a gain",
0
],
[
"A stock you still own has doubled",
1
],
[
"Corporate bond interest arrived",
0
],
[
"A return of capital, with basis left",
1
],
[
"A qualified dividend was paid",
0
],
[
"A $5,000 gain on paper",
1
]
],
"tip": "Paper gains wait until you sell. Dividends and interest count when you get them."
},
"market-indexes": {
"q": "Which index is it?",
"piles": [
"Dow",
"S&P 500",
"Russell 2000"
],
"cards": [
[
"30 large companies",
0
],
[
"About 500 large companies",
1
],
[
"Small companies",
2
],
[
"Weighted by share price",
0
],
[
"The usual yardstick for large U.S. stocks",
1
],
[
"The right yardstick for a small-company fund",
2
]
],
"tip": "The Dow is 30 stocks weighted by price. The S&P 500 is about 500 weighted by size. The Russell 2000 is the small ones."
},
"market-manipulation": {
"q": "What's the trick?",
"piles": [
"Pump and dump",
"Front running",
"Marking the close"
],
"cards": [
[
"Hype it, then sell to the crowd",
0
],
[
"Buy just before a customer's huge order",
1
],
[
"Trade at 3:59 to push the last price",
2
],
[
"Spread false rumors about a cheap stock",
0
],
[
"Use a client's order for your own trade",
1
],
[
"Make the final price look better",
2
]
],
"tip": "Pump and dump is hype. Front running is jumping ahead of a customer. Marking the close is faking the last price."
},
"research-rules": {
"q": "Is it allowed?",
"piles": [
"Allowed",
"Not allowed"
],
"cards": [
[
"A banker approves the analyst's report",
1
],
[
"The report lists the firm's conflicts",
0
],
[
"The firm buys before its own report comes out",
1
],
[
"A report 15 days after the IPO",
0
],
[
"Pay tied to one banking deal",
1
],
[
"A paid ad that's clearly labeled",
0
],
[
"Secretly paying a blogger to praise a stock",
1
]
],
"tip": "Research has to be independent, open about conflicts, and never a tip for the firm's own trading."
},
"insider-trading": {
"q": "Can you trade on it?",
"piles": [
"Yes, it's public",
"No, it's inside info"
],
"cards": [
[
"News on every website",
0
],
[
"A merger you heard about in the elevator",
1
],
[
"Bad earnings a friend at the company whispered",
1
],
[
"The company's published annual report",
0
],
[
"A secret deal you saw at the print shop",
1
],
[
"Your own math on public numbers",
0
]
],
"tip": "If it's important and not public, don't trade and don't tell. It doesn't matter how you heard it."
},
"records-and-privacy": {
"q": "How long does the firm keep it?",
"piles": [
"3 years",
"4 years",
"6 years"
],
"cards": [
[
"Emails with customers",
0
],
[
"A customer's complaint",
1
],
[
"Account records",
2
],
[
"Order tickets",
0
],
[
"Ledgers",
2
],
[
"A letter saying \"your broker lied to me\"",
1
],
[
"Trade confirmations",
0
],
[
"Blotters",
2
]
],
"tip": "Communications, tickets and confirmations: 3. Complaints: 4. Account records, blotters and ledgers: 6."
},
"customer-money": {
"q": "The brokerage fails. Does SIPC cover it?",
"piles": [
"Covered",
"Not covered"
],
"cards": [
[
"Missing shares of stock",
0
],
[
"A stock that dropped 40%",
1
],
[
"$200,000 of cash waiting to be invested",
0
],
[
"Commodity futures",
1
],
[
"Missing bonds",
0
],
[
"A fixed annuity",
1
]
],
"tip": "SIPC replaces missing securities and cash, up to its limits. It never covers a bad market."
},
"prohibited-conduct": {
"q": "Is it allowed?",
"piles": [
"Allowed",
"Not allowed"
],
"cards": [
[
"Promise a customer they can't lose",
1
],
[
"Share an account with written approval, in proportion",
0
],
[
"Trade nonstop to earn commissions",
1
],
[
"Put a customer's check in your own account",
1
],
[
"Hold a suspicious withdrawal for a 70-year-old",
0
],
[
"Trade first and tell the customer later",
1
],
[
"Borrow from a customer when the firm's rules allow it",
0
]
],
"tip": "No guarantees, no mixing money, no trading without permission. Sharing and borrowing need the firm's rules."
},
"more-violations": {
"q": "Is it allowed?",
"piles": [
"Allowed",
"Not allowed"
],
"cards": [
[
"A broker buys a hot IPO for herself",
1
],
[
"Sign for a customer who says it's fine",
1
],
[
"Pay a retired rep who has a contract for it",
0
],
[
"Split a commission with an unregistered friend",
1
],
[
"Open an outside account with written consent",
0
],
[
"Trade ahead of a customer's order",
1
],
[
"Hold mail because the customer asked in writing",
0
]
],
"tip": "The safe answers all have something in writing. Convenience is never a good reason."
},
"registration": {
"q": "Form U4 or Form U5?",
"piles": [
"Form U4",
"Form U5"
],
"cards": [
[
"You join a firm",
0
],
[
"You leave a firm",
1
],
[
"Your home address changes",
0
],
[
"Says why you left",
1
],
[
"Goes with your fingerprints",
0
],
[
"Due within 30 days of your last day",
1
]
],
"tip": "U4 is for coming in and staying current. U5 is for leaving."
},
"permanent-record": {
"q": "Red flag or nothing unusual?",
"piles": [
"Red flag",
"Nothing unusual"
],
"cards": [
[
"A broker who never takes a day off",
0
],
[
"A two-week vacation in July",
1
],
[
"A sports car on a tiny salary",
0
],
[
"Ten complaints in one year",
0
],
[
"A side job the firm approved",
1
],
[
"A second job nobody knew about",
0
],
[
"A new address reported on Form U4",
1
]
],
"tip": "Supervisors watch for complaints, sudden money, secret jobs, and people who are afraid to be away."
},
"continuing-education": {
"q": "Which training is it?",
"piles": [
"Regulatory Element",
"Firm Element"
],
"cards": [
[
"Assigned by FINRA",
0
],
[
"Planned by your firm",
1
],
[
"Miss it and your registration goes inactive",
0
],
[
"Covers the firm's new products",
1
],
[
"Due by December 31 every year",
0
],
[
"Built around the firm's own business",
1
]
],
"tip": "FINRA sets the Regulatory Element. Your firm plans the Firm Element."
},
"communications": {
"q": "What kind of communication?",
"piles": [
"Correspondence",
"Retail",
"Institutional"
],
"cards": [
[
"An email to 10 customers",
0
],
[
"A TV ad",
1
],
[
"Slides shown only to pension funds",
2
],
[
"A letter to 25 regular investors",
0
],
[
"A letter to 26 regular investors",
1
],
[
"The firm's public website",
1
],
[
"A report sent only to banks",
2
]
],
"tip": "25 or fewer regular investors in 30 days is correspondence. More than 25 is retail. Institutions only is institutional."
},
"gifts-and-side-jobs": {
"q": "OK or over the line?",
"piles": [
"OK",
"Breaks a rule"
],
"cards": [
[
"A $250 watch for a client's manager",
0
],
[
"A $400 gift to a trader at another firm",
1
],
[
"A normal dinner with a client, and you're there",
0
],
[
"$900 concert tickets, and you don't go",
1
],
[
"A weekend job your firm knows about in writing",
0
],
[
"Selling a friend's private deal in secret",
1
]
],
"tip": "Gifts stop at $300 a year per person. Entertainment means you're there. Outside work means telling your firm in writing."
},
"complaints-and-arbitration": {
"q": "Mediation or arbitration?",
"piles": [
"Mediation",
"Arbitration"
],
"cards": [
[
"The decision is binding",
1
],
[
"Someone helps both sides make a deal",
0
],
[
"Very few ways to appeal",
1
],
[
"Completely voluntary",
0
],
[
"Where two firms settle a money fight",
1
],
[
"Either side can walk away without a deal",
0
]
],
"tip": "A mediator helps people agree. An arbitrator decides, and the decision sticks."
},
"finra-discipline": {
"q": "Discipline case or arbitration?",
"piles": [
"Discipline",
"Arbitration"
],
"cards": [
[
"FINRA says a broker broke a rule",
0
],
[
"A customer wants lost money back",
1
],
[
"It can end in a fine or a bar",
0
],
[
"Two firms fight over money",
1
],
[
"Can settle with an AWC",
0
],
[
"\"Pay me back for those bad trades!\"",
1
],
[
"Appeals go to the NAC",
0
]
],
"tip": "Broken rules go to discipline. Money fights go to arbitration."
},
"exam-day": {
"q": "True or false?",
"piles": [
"True",
"False"
],
"cards": [
[
"75 of the questions count",
0
],
[
"A wrong guess costs you points",
1
],
[
"You need a 70 to pass",
0
],
[
"You need a job at a firm to take it",
1
],
[
"Products and risks is the biggest section",
0
],
[
"Leave the hard questions blank",
1
],
[
"You can flag a question and come back",
0
]
],
"tip": "Answer everything, since guessing is free. Flag the hard ones and come back."
}
},
"steps": {
"business-cycle": {
"q": "Start with a growing economy",
"steps": [
"Expansion",
"Peak",
"Contraction",
"Trough"
],
"tip": "Up, top, down, bottom, and around again."
},
"ipo": {
"q": "Take a company public",
"steps": [
"The company files with the SEC",
"The red herring goes out",
"The SEC lets sales begin",
"Buyers get the final prospectus"
],
"tip": "File, cool off, become effective, then sell."
},
"dividend-dates": {
"q": "Follow one dividend",
"steps": [
"The board declares it",
"The last day to buy and still get it",
"The ex-date and record date",
"The payable date"
],
"tip": "Declare, last chance, ex-date, payday."
},
"corporate-bonds": {
"q": "The company died. Who gets paid first?",
"steps": [
"Secured creditors",
"Regular debentures",
"Subordinated debt",
"Preferred stock",
"Common stock"
],
"tip": "Collateral first, then promises, then owners."
},
"bond-yields": {
"q": "This bond sells at a discount. Go from lowest to highest",
"steps": [
"Coupon yield",
"Current yield",
"Yield to maturity"
],
"tip": "Below par, every yield is higher than the coupon."
},
"yield-to-worst": {
"q": "This bond sells at a premium. Go from highest to lowest",
"steps": [
"Coupon yield",
"Current yield",
"Yield to maturity",
"Yield to call"
],
"tip": "Above par, the yields step down, and a call is the worst case."
},
"ratings-and-calls": {
"q": "Safest to riskiest",
"steps": [
"AAA",
"A",
"BBB",
"BB",
"CCC"
],
"tip": "More letters and earlier letters are safer. Junk starts below BBB-."
},
"treasury-auctions": {
"q": "Run a Treasury auction",
"steps": [
"Noncompetitive bids are filled",
"The lowest competitive yield is filled",
"The last bid sets the stop-out yield",
"Every winner gets that same yield"
],
"tip": "Noncompetitive first, then lowest yields up, then one price for all."
},
"mutual-funds": {
"q": "Follow one mutual fund order",
"steps": [
"You place an order at 1 p.m.",
"The market closes at 4 p.m.",
"The fund figures out its NAV",
"You get that price"
],
"tip": "You order first and find out the price later. That's forward pricing."
},
"limited-partnerships": {
"q": "The partnership is liquidated. Who gets paid first?",
"steps": [
"Secured lenders",
"Other creditors",
"Limited partners",
"General partner"
],
"tip": "Lenders first, and the general partner always last."
},
"oil-and-gas": {
"q": "Least risky to most risky",
"steps": [
"Income program",
"Developmental program",
"Exploratory program"
],
"tip": "Working wells, then the well next door, then the wild unknown."
},
"annuities": {
"q": "The life of an annuity",
"steps": [
"You pay money in",
"It grows tax deferred",
"You annuitize",
"Checks arrive every month"
],
"tip": "Accumulate first, then get paid."
},
"closing-options": {
"q": "Open an options account",
"steps": [
"The customer gets the disclosure document",
"A principal approves the account",
"The first trade is placed",
"The signed agreement is back within 15 days"
],
"tip": "The booklet comes first, and the signed agreement has 15 days."
},
"long-and-short": {
"q": "Sell a stock short",
"steps": [
"Borrow the shares",
"Sell them at today's price",
"Wait for the price to fall",
"Buy them back for less",
"Return the shares"
],
"tip": "Sell first, buy later, and give them back."
},
"settlement": {
"q": "Buy a stock in a cash account",
"steps": [
"The trade happens",
"It settles the next business day",
"The Regulation T deadline passes with no payment",
"The firm sells the position"
],
"tip": "T+1 to settle, then two more business days to pay under Regulation T."
},
"margin": {
"q": "How a margin call happens",
"steps": [
"You deposit 50%",
"The firm lends you the rest",
"The stock falls",
"Your equity drops below 25%",
"You get a margin call"
],
"tip": "The loan never shrinks, so every dollar of loss is yours."
},
"account-registrations": {
"q": "A customer dies. What does the firm do?",
"steps": [
"Mark the account",
"Cancel open orders",
"Wait for the estate's papers",
"Follow the executor's instructions"
],
"tip": "Freeze it first, then wait for proof of who's in charge."
},
"money-laundering": {
"q": "How dirty money gets clean",
"steps": [
"Cash goes into the bank",
"It hops between accounts to hide its trail",
"It buys a business and looks clean"
],
"tip": "Placement, layering, integration."
},
"market-manipulation": {
"q": "Run down a pump and dump",
"steps": [
"Quietly buy a cheap stock",
"Spread false hype",
"Buyers push the price up",
"Sell everything",
"The price crashes"
],
"tip": "Buy, hype, sell, crash."
},
"registration": {
"q": "You're a student with no job yet",
"steps": [
"Pass the SIE",
"Get hired by a member firm",
"The firm files your Form U4",
"You leave, and the firm files Form U5"
],
"tip": "Anyone can take the SIE. The U4 needs a firm, and the U5 ends it."
},
"continuing-education": {
"q": "You skip your training",
"steps": [
"December 31 passes",
"Your registration goes inactive",
"Two years go by",
"Your registration is terminated"
],
"tip": "Inactive first. Two years of that, and it's gone."
},
"finra-discipline": {
"q": "Follow a FINRA case",
"steps": [
"FINRA files a complaint",
"The person answers within 25 days",
"A hearing panel decides",
"Appeal to the NAC",
"Appeal to the SEC",
"Appeal to a federal court"
],
"tip": "Panel, NAC, SEC, court."
}
},
"mail": {
"communications": [
{
"kind": "post",
"frm": "Red, broker",
"about": "Public profile",
"lines": [
"Helping families invest since 2019.",
"My fund picks always beat the market.",
"Message me to set up a call."
],
"bad": 1,
"right": "It promises results",
"wrong": [
"It needs a prospectus",
"It breaks the do-not-call rules",
"It's insider information"
],
"why": "No message can promise or exaggerate results, on any site."
},
{
"kind": "text",
"frm": "Jax, broker",
"about": "To a new prospect",
"lines": [
"Hi, it's Jax from Oak Street Securities.",
"I'll call you tonight at 9:45 your time.",
"We can talk about your retirement goals."
],
"bad": 1,
"right": "Cold calls must end by 9 p.m.",
"wrong": [
"Text messages are banned",
"Retirement can't be discussed",
"It guarantees a profit"
],
"why": "Cold calls are allowed from 8 a.m. to 9 p.m. in the customer's local time."
},
{
"kind": "email",
"frm": "Zoe, marketing",
"about": "To the whole team",
"lines": [
"The new brochure is ready for our website.",
"Post it today, and a principal can look at it next week.",
"It lists the fund's main risks on page two."
],
"bad": 1,
"right": "A principal must approve it first",
"wrong": [
"Brochures can't ever be put online",
"Risks can't be mentioned",
"The SEC has to write every brochure"
],
"why": "Retail communications generally need a principal's approval before they're used."
},
{
"kind": "email",
"frm": "Mia, broker",
"about": "To 12 customers",
"lines": [
"Our office is closed on Monday for the holiday.",
"All investments involve risk, including loss of money.",
"Call me on Tuesday with any questions."
],
"right": "Nothing, it follows the rules",
"wrong": [
"It should be filed as an ad",
"It hides the risks",
"It went to too many people"
],
"why": "It's correspondence to a small group, and it's fair and balanced."
}
],
"insider-trading": [
{
"kind": "text",
"frm": "Remy",
"about": "To his brother",
"lines": [
"Dinner on Sunday?",
"My company is being bought on Thursday. Nobody knows yet.",
"Buy some stock before then, and don't say I told you."
],
"bad": 1,
"right": "It's a tip about secret, important news",
"wrong": [
"Family members can't own the same stock",
"Mergers are illegal",
"He forgot to include a prospectus"
],
"why": "A merger that hasn't been announced is material and nonpublic. The tipper and the tippee can both be guilty."
},
{
"kind": "email",
"frm": "Nora, analyst",
"about": "To her manager",
"lines": [
"I read the company's public annual report.",
"Sales grew 12%, and it's all on their website.",
"I think the stock looks cheap."
],
"right": "Nothing, it follows the rules",
"wrong": [
"She used inside information",
"Analysts can't read annual reports",
"She tipped a customer"
],
"why": "Her own work on public information is exactly what analysts are supposed to do."
},
{
"kind": "text",
"frm": "Mayor",
"about": "To his golf buddy",
"lines": [
"Great game today.",
"I cleaned out the printer room and saw a secret merger file.",
"I just bought 5,000 shares."
],
"bad": 2,
"right": "He traded on inside information",
"wrong": [
"Mayors can't own stocks",
"He bought too many shares at once",
"He should have used a limit order"
],
"why": "It doesn't matter that he found it by accident. Trading on it is illegal for anyone."
}
],
"market-manipulation": [
{
"kind": "post",
"frm": "Red",
"about": "Stock chat room",
"lines": [
"I loaded up on PENY at 40 cents.",
"Huge news coming! It's guaranteed to hit $10!",
"Tell all your friends before it's too late."
],
"bad": 1,
"right": "It's hype to pump up the price",
"wrong": [
"Cheap stocks can't be discussed",
"Chat rooms are banned",
"It's a wash sale"
],
"why": "Buy cheap, spread false hype, then sell to the crowd: that's a pump and dump."
},
{
"kind": "text",
"frm": "Trader",
"about": "To another trader",
"lines": [
"A client wants 200,000 shares of ABC.",
"Let me buy some for myself before I send it in.",
"The price will jump when the order hits."
],
"bad": 1,
"right": "Front running",
"wrong": [
"Marking the close",
"Freeriding",
"Churning"
],
"why": "Trading ahead of a customer's big order, to profit from it, is front running."
},
{
"kind": "text",
"frm": "Trader",
"about": "At 3:58 p.m.",
"lines": [
"The month ends today.",
"Buy a few hundred at the bell so ABC closes higher.",
"It'll make our numbers look better."
],
"bad": 1,
"right": "Marking the close",
"wrong": [
"Front running",
"Insider trading",
"Backing away"
],
"why": "Trades meant to push the final price are a fake signal to everyone else."
},
{
"kind": "text",
"frm": "Trader",
"about": "To the trading desk",
"lines": [
"A client just sent an order for 50,000 ABC.",
"Send it to the market now, before anything of ours.",
"I'll call the client when it's filled."
],
"right": "Nothing, it follows the rules",
"wrong": [
"It's front running",
"Big orders are banned",
"It's marking the close"
],
"why": "The customer's order goes first. That's how it should be."
}
],
"prohibited-conduct": [
{
"kind": "email",
"frm": "Red, broker",
"about": "To a worried customer",
"lines": [
"I know last month was rough.",
"If you lose money again, I'll pay you back myself.",
"Let's talk on Friday."
],
"bad": 1,
"right": "Guaranteeing a customer against loss",
"wrong": [
"Contacting customers by email at all",
"Talking about losses",
"Charging a commission on the trade"
],
"why": "Nobody can promise a customer they won't lose money."
},
{
"kind": "text",
"frm": "Red, broker",
"about": "To a customer",
"lines": [
"Your check came in today. Thanks!",
"I put it in my account to keep things simple.",
"I'll move it over next week."
],
"bad": 1,
"right": "Mixing customer money with his own",
"wrong": [
"Taking checks from customers by mail",
"Trading too often",
"Missing a prospectus"
],
"why": "Commingling is never allowed, even for a day."
},
{
"kind": "email",
"frm": "Grandma's broker",
"about": "To Grandma, age 78",
"lines": [
"A stranger asked us to wire $40,000 from your account.",
"It looked like a scam, so we put a hold on it.",
"Please call the number on your statement."
],
"right": "Nothing, it follows the rules",
"wrong": [
"Firms can't delay a withdrawal",
"He guaranteed her money",
"He traded without permission"
],
"why": "A firm can place a temporary hold when it suspects someone 65 or older is being exploited."
},
{
"kind": "text",
"frm": "Red, broker",
"about": "To a customer on vacation",
"lines": [
"Hope the beach is nice!",
"I sold your bonds this morning and bought a tech stock.",
"I'll explain when you're back."
],
"bad": 1,
"right": "Trading without permission",
"wrong": [
"Bonds can't be sold on vacation",
"Tech stocks are banned",
"Texting at the beach"
],
"why": "Without the customer's OK or written discretion, that's unauthorized trading."
}
],
"more-violations": [
{
"kind": "text",
"frm": "Jax, broker",
"about": "To his sister, who isn't registered",
"lines": [
"Thanks for sending me your neighbor.",
"I'll split my commission with you.",
"Pizza on Friday?"
],
"bad": 1,
"right": "Paying someone who isn't registered",
"wrong": [
"Family members can't suggest a broker",
"Commissions are illegal",
"It's a gift over $300"
],
"why": "Commissions can be paid only to registered people, with a narrow exception for retired reps."
},
{
"kind": "email",
"frm": "Assistant",
"about": "To a broker",
"lines": [
"Mrs. Lee forgot to sign one page.",
"She said I can sign her name to save time.",
"I'll send it in today."
],
"bad": 1,
"right": "Signing for a customer",
"wrong": [
"Using paper forms",
"Contacting her by phone",
"Sending it too quickly"
],
"why": "A signature of convenience is a violation, even when the customer agrees."
},
{
"kind": "email",
"frm": "Zoe, broker",
"about": "To her manager",
"lines": [
"I'd like to open an account at another firm.",
"Here's my request for your written consent.",
"I won't open it until you say yes."
],
"right": "Nothing, it follows the rules",
"wrong": [
"Brokers can't invest",
"She has to quit first",
"Only the SEC can say yes"
],
"why": "Written consent before opening an outside account is exactly what the rule asks for."
},
{
"kind": "text",
"frm": "Red, broker",
"about": "To his cousin",
"lines": [
"That hot IPO comes out tomorrow.",
"I got 500 shares for my own account.",
"It's going to pop."
],
"bad": 1,
"right": "Brokers generally can't buy new issues",
"wrong": [
"IPOs can't be talked about",
"500 shares is over the buying limit",
"He needed a stop order"
],
"why": "People who work at broker-dealers are restricted from new stock issues."
}
],
"gifts-and-side-jobs": [
{
"kind": "email",
"frm": "Fund company",
"about": "To a broker at another firm",
"lines": [
"Thanks for a great year.",
"Enclosed is a $900 watch, just for you.",
"Looking forward to next year."
],
"bad": 1,
"right": "The gift is over the yearly limit",
"wrong": [
"Thank-you gifts are always banned",
"Watches aren't allowed",
"It needed a prospectus"
],
"why": "The limit is $300 per person per year."
},
{
"kind": "text",
"frm": "Jax, broker",
"about": "To a friend",
"lines": [
"I'm raising money for my buddy's new restaurant.",
"Put in $20,000 and I get a cut. My firm doesn't know.",
"It's a sure thing."
],
"bad": 1,
"right": "Selling away from the firm",
"wrong": [
"Restaurants can't raise money",
"It's a wash trade",
"It breaks the cold-call hours"
],
"why": "Private deals for pay need the firm's written approval first."
},
{
"kind": "email",
"frm": "Tess, broker",
"about": "To her manager",
"lines": [
"I'd like to teach yoga on Saturdays.",
"This is my written notice before I start.",
"It has nothing to do with investments."
],
"right": "Nothing, it follows the rules",
"wrong": [
"Brokers can't have hobbies",
"She needs SEC approval",
"Teaching is a private securities deal"
],
"why": "Outside business needs prior written notice to the firm, and she gave it."
}
],
"money-laundering": [
{
"kind": "text",
"frm": "New customer",
"about": "To his broker",
"lines": [
"I've got $27,000 in cash to put in.",
"I'll bring $9,000 a day so nobody files that report.",
"See you at noon."
],
"bad": 1,
"right": "Structuring",
"wrong": [
"Freeriding",
"Churning",
"Selling away"
],
"why": "Splitting up cash to stay under $10,000 is a crime, even when the money is clean."
},
{
"kind": "email",
"frm": "Red, broker",
"about": "To a customer",
"lines": [
"We noticed the odd wires in your account.",
"Just so you know, we filed a suspicious activity report on you.",
"Have a nice weekend."
],
"bad": 1,
"right": "Telling the customer about a SAR",
"wrong": [
"Watching a customer's wire transfers",
"Filing a report at all",
"Sending it on a Friday"
],
"why": "It's illegal to tip off a customer that a SAR was filed."
},
{
"kind": "email",
"frm": "Teller",
"about": "To the compliance desk",
"lines": [
"The car wash deposited $14,000 in cash today.",
"That's normal for them.",
"I've filled out the currency transaction report."
],
"right": "Nothing, it follows the rules",
"wrong": [
"A CTR isn't needed for cash",
"He should have refused the cash",
"It was filed too early"
],
"why": "Cash over $10,000 in a day gets a CTR, even when nothing looks wrong."
}
],
"suitability": [
{
"kind": "email",
"frm": "Red, broker",
"about": "To a retired customer",
"lines": [
"You told me you need this money for rent.",
"Put all of it in this oil drilling partnership.",
"You can't sell it for ten years, but it's exciting."
],
"bad": 1,
"right": "It doesn't fit this customer",
"wrong": [
"Oil funds can't be recommended to anyone",
"Retirees can't invest",
"It's front running"
],
"why": "Someone who needs cash soon shouldn't be locked in for ten years."
},
{
"kind": "text",
"frm": "Broker",
"about": "To a customer",
"lines": [
"That's trade number 38 this month.",
"Let's sell what we bought on Tuesday and start over.",
"I only earn a little each time."
],
"bad": 1,
"right": "There are too many trades",
"wrong": [
"Tuesday trades are banned",
"He didn't use a limit order",
"Selling needs a prospectus"
],
"why": "Each trade might look fine, but together they're excessive. That's the quantitative test."
},
{
"kind": "email",
"frm": "Mia, broker",
"about": "To a customer",
"lines": [
"You asked me about XYZ stock on your own.",
"I haven't recommended it.",
"I'll mark the order unsolicited."
],
"right": "Nothing, it follows the rules",
"wrong": [
"She has to refuse the order",
"She has to call it a recommendation",
"Customers can't pick stocks"
],
"why": "The customer's own idea is an unsolicited order, and she marked it correctly."
}
],
"research-rules": [
{
"kind": "email",
"frm": "Investment banker",
"about": "To the research analyst",
"lines": [
"We're trying to win ABC's stock offering.",
"Change your report to a buy, and I'll approve it.",
"Your bonus will thank you."
],
"bad": 1,
"right": "Bankers can't approve research",
"wrong": [
"Analysts can't rate stocks",
"Reports can't say buy",
"Reports can't mention new offerings"
],
"why": "Research has to be independent of the bankers."
},
{
"kind": "text",
"frm": "Trading desk",
"about": "Inside the firm",
"lines": [
"Our report on ABC comes out at 2 p.m.",
"Buy 10,000 shares for the firm at 1:30.",
"Then we sell into the jump."
],
"bad": 1,
"right": "Trading ahead of research",
"wrong": [
"Marking the close",
"Buying in the afternoon",
"Missing a tombstone ad"
],
"why": "A firm can't change its position because it knows a report is coming."
},
{
"kind": "post",
"frm": "Research team",
"about": "Bottom of a report",
"lines": [
"We rate ABC a hold.",
"Our firm helped ABC sell stock last year.",
"Our analyst doesn't own any ABC shares."
],
"right": "Nothing, it follows the rules",
"wrong": [
"Conflicts must be kept secret",
"A hold rating isn't allowed",
"It guarantees a return"
],
"why": "Reports have to disclose conflicts, and this one does."
}
],
"records-and-privacy": [
{
"kind": "email",
"frm": "Office manager",
"about": "To the staff",
"lines": [
"We're cleaning out the storage room.",
"Shred last year's customer complaints.",
"Lunch is on me."
],
"bad": 1,
"right": "Complaints are kept for 4 years",
"wrong": [
"Shredding is always banned",
"Complaints are kept for 30 days",
"Only the SEC can clean a storage room"
],
"why": "Customer complaints have to be kept for four years."
},
{
"kind": "text",
"frm": "Broker",
"about": "To a friend at a loan company",
"lines": [
"Business is slow.",
"I'll send you my customers' names and balances.",
"Some of them may need a loan."
],
"bad": 1,
"right": "Sharing private customer data",
"wrong": [
"Suggesting a loan",
"Texting a friend from a work phone",
"Working on a slow day"
],
"why": "Under Regulation S-P, customers get a privacy notice and a chance to opt out first."
},
{
"kind": "email",
"frm": "The firm",
"about": "To customers",
"lines": [
"Someone broke into one of our computers last week.",
"Your account number may have been seen.",
"Here's what we're doing and how to protect yourself."
],
"right": "Nothing, it follows the rules",
"wrong": [
"Firms must keep a breach secret",
"It should wait for a year",
"Only FDIC can tell customers"
],
"why": "Affected customers have to hear about a data breach within 30 days."
}
],
"permanent-record": [
{
"kind": "text",
"frm": "Red",
"about": "To a coworker",
"lines": [
"I'm starting at a new firm on Monday.",
"I left my old fraud charge off the Form U4.",
"They'll never check."
],
"bad": 1,
"right": "Hiding something on Form U4",
"wrong": [
"Changing firms",
"Starting on a Monday",
"Talking to a coworker about his past"
],
"why": "Willfully leaving out a reportable event can lead to statutory disqualification."
},
{
"kind": "email",
"frm": "Supervisor",
"about": "To the head office",
"lines": [
"Our top broker had nine complaints this year.",
"He also won't take a day off. I'm not worried.",
"Please send him a trophy."
],
"bad": 1,
"right": "Ignoring red flags",
"wrong": [
"Giving a trophy",
"Counting complaints",
"Emailing the head office"
],
"why": "Many complaints and never taking time off are warning signs a supervisor should follow up on."
},
{
"kind": "email",
"frm": "Kai, broker",
"about": "To compliance",
"lines": [
"I moved to a new apartment last week.",
"Please update my Form U4.",
"My new address is attached."
],
"right": "Nothing, it follows the rules",
"wrong": [
"Brokers can't move",
"That belongs on Form U5",
"Addresses aren't on Form U4"
],
"why": "Form U4 has to stay current, generally within 30 days of a change."
}
],
"ipo": [
{
"kind": "text",
"frm": "Broker",
"about": "During the cooling-off period",
"lines": [
"ABC's IPO is coming up.",
"Send me your check now and I'll lock in 200 shares.",
"The price isn't final yet."
],
"bad": 1,
"right": "No sales before it's effective",
"wrong": [
"IPOs can't be mentioned",
"Customers can't pay for IPOs by check",
"200 shares is too few"
],
"why": "During cooling off, a firm can take indications of interest, but no money and no sales."
},
{
"kind": "email",
"frm": "Broker",
"about": "To a customer",
"lines": [
"ABC's IPO is effective today.",
"It must be safe, because the SEC approved it.",
"The final prospectus is attached."
],
"bad": 1,
"right": "The SEC doesn't approve securities",
"wrong": [
"A prospectus can't be sent by email",
"It's too early to sell",
"Only FINRA can say that"
],
"why": "The SEC never approves or guarantees a security. Saying so is a violation."
},
{
"kind": "email",
"frm": "Broker",
"about": "During the cooling-off period",
"lines": [
"Here's the red herring for ABC.",
"Let me know if you might be interested. It isn't a commitment.",
"The final price comes later."
],
"right": "Nothing, it follows the rules",
"wrong": [
"Red herrings are illegal",
"He took an order too soon",
"He guaranteed the price"
],
"why": "A red herring and a non-binding indication of interest are fine during cooling off."
}
],
"exempt-offerings": [
{
"kind": "ad",
"frm": "ABC Ventures",
"about": "Billboard for a 506(b) deal",
"lines": [
"Invest in the next big thing!",
"Our private 506(b) offering is open to everyone who sees this.",
"Call today."
],
"bad": 1,
"right": "506(b) deals can't be advertised",
"wrong": [
"Billboards are banned",
"Startups can't raise money from investors",
"It needs an ETF"
],
"why": "506(b) bans general advertising. 506(c) allows it, but every buyer must be verified as accredited."
},
{
"kind": "email",
"frm": "ABC Ventures",
"about": "506(c) deal",
"lines": [
"We advertise our 506(c) offering online.",
"Every buyer has to be accredited.",
"Please send proof so we can verify you."
],
"right": "Nothing, it follows the rules",
"wrong": [
"506(c) deals can't advertise",
"Proof can't be requested",
"Only 35 people may see it"
],
"why": "506(c) allows advertising because every buyer is a verified accredited investor."
}
],
"fund-discounts": [
{
"kind": "email",
"frm": "Broker",
"about": "To a fund customer",
"lines": [
"Thanks for your $49,000 purchase.",
"At $50,000 the sales charge drops, but I won't mention that.",
"Welcome to the fund!"
],
"bad": 1,
"right": "A breakpoint sale",
"wrong": [
"A wash sale",
"A tender offer",
"Selling away"
],
"why": "The customer has to be told when a little more money would lower the charge."
},
{
"kind": "email",
"frm": "Mia, broker",
"about": "To a fund customer",
"lines": [
"You're investing $46,000.",
"If you reach $50,000 within 13 months, you pay the lower charge now.",
"Would you like a letter of intent?"
],
"right": "Nothing, it follows the rules",
"wrong": [
"Discounts must be kept secret",
"Letters of intent are banned",
"13 months is too long"
],
"why": "Telling customers about breakpoints is exactly right."
}
],
"account-types": [
{
"kind": "text",
"frm": "Broker",
"about": "To a customer with no written discretion",
"lines": [
"Thanks for your call.",
"I decided to buy 300 XYZ for you this morning.",
"I think you'll like it."
],
"bad": 1,
"right": "Using discretion without permission",
"wrong": [
"Stocks can't be bought in the morning",
"300 shares is too many for one order",
"It's a stop order"
],
"why": "Choosing the stock and the amount takes written permission first."
},
{
"kind": "email",
"frm": "Broker",
"about": "To a buy-and-hold customer",
"lines": [
"You've made one trade in three years.",
"Let's move you to an account with a 1.5% yearly fee.",
"You'll never pay a commission again!"
],
"bad": 1,
"right": "Reverse churning",
"wrong": [
"Front running",
"Freeriding",
"Backing away"
],
"why": "A fee account for someone who rarely trades only collects the fee."
},
{
"kind": "text",
"frm": "Customer",
"about": "To a broker",
"lines": [
"Please buy 100 ABC for me today.",
"You pick the best time and price.",
"Thanks!"
],
"right": "Nothing, it follows the rules",
"wrong": [
"The broker needs written discretion",
"Customers can't text",
"ABC wasn't recommended"
],
"why": "Time and price isn't discretion, and it's good for that day."
}
],
"bid-ask": [
{
"kind": "email",
"frm": "Trade desk",
"about": "To a customer",
"lines": [
"We sold you 100 shares from our own supply.",
"You paid a markup, plus a commission on top.",
"Your confirmation is attached."
],
"bad": 1,
"right": "Charging both on the same trade",
"wrong": [
"Selling stock from its own supply",
"Sending a confirmation",
"Trading 100 shares"
],
"why": "A firm acts as a dealer (markup) or an agent (commission) on a trade, never both."
},
{
"kind": "email",
"frm": "Trade desk",
"about": "To a customer",
"lines": [
"We checked prices in several markets for you.",
"We bought your shares at the best one.",
"Your commission was $5."
],
"right": "Nothing, it follows the rules",
"wrong": [
"Commissions are banned",
"Only one market can be checked",
"It should be a markup"
],
"why": "That's best execution, with one fair charge."
}
],
"complaints-and-arbitration": [
{
"kind": "text",
"frm": "Broker",
"about": "To his manager",
"lines": [
"A customer emailed that I lied to her.",
"It's only an email, so it isn't a real complaint.",
"I deleted it."
],
"bad": 1,
"right": "Email counts as a written complaint",
"wrong": [
"Customers can't email",
"Only lawyers can complain",
"Managers can't get customer texts at work"
],
"why": "Any written statement counts, including email and text. It has to be reported and kept."
},
{
"kind": "email",
"frm": "The firm",
"about": "To a customer",
"lines": [
"We received your complaint about the bond trade.",
"If we can't agree, you can take it to FINRA arbitration.",
"The arbitrator's decision would be binding."
],
"right": "Nothing, it follows the rules",
"wrong": [
"Firms can't mention arbitration",
"Decisions are never binding",
"Customers must go to court first"
],
"why": "It's clear, and it's right: arbitration is binding, with very few ways to appeal."
}
],
"continuing-education": [
{
"kind": "text",
"frm": "Red, broker",
"about": "In January",
"lines": [
"I skipped my FINRA training, so I'm inactive.",
"I'm still selling to customers while I catch up.",
"Nobody will notice."
],
"bad": 1,
"right": "Working while inactive",
"wrong": [
"Training in January",
"Having customers",
"Being honest about it"
],
"why": "An inactive registration means no securities business until the training is finished."
},
{
"kind": "email",
"frm": "Zoe, broker",
"about": "To her manager",
"lines": [
"I finished the Regulatory Element in October.",
"I'm signed up for our firm's own training next week.",
"Anything else I need?"
],
"right": "Nothing, it follows the rules",
"wrong": [
"October is too late",
"She only needs one of them",
"She has to retake the SIE"
],
"why": "She's done before December 31, and she's doing the Firm Element too."
}
]
},
"play": {
"regulators": "sort",
"the-fed": "sort",
"business-cycle": "order",
"financial-statements": "math",
"four-markets": "sort",
"ipo": "order",
"underwriting": "sort",
"exempt-offerings": "sort",
"strong-dollar": "sort",
"dividend-dates": "sort",
"splits-buybacks": "math",
"rights-warrants-adrs": "sort",
"corporate-bonds": "order",
"bond-prices": "lab:b1,b2",
"bond-yields": "lab:b3,b6",
"yield-to-worst": "order",
"ratings-and-calls": "sort",
"treasuries": "sort",
"municipal-bonds": "math",
"mortgage-securities": "sort",
"mutual-funds": "order",
"fund-fees": "sort",
"etfs-and-friends": "sort",
"limited-partnerships": "sort",
"annuities": "sort",
"annuity-units": "sort",
"variable-life": "sort",
"options-basics": "sort",
"call-options": "lab:o1,o2",
"put-options": "lab:o4,o5",
"covered-calls-protective-puts": "lab:o6,o7",
"closing-options": "sort",
"straddles-and-spreads": "lab:o10,o12",
"investment-risks": "sort",
"name-that-risk": "sort",
"order-types": "desk",
"order-instructions": "sort",
"long-and-short": "order",
"settlement": "sort",
"margin": "lab:m1,m2",
"short-margin": "math",
"account-types": "mail",
"account-registrations": "sort",
"retirement-accounts": "sort",
"tax-perk-accounts": "sort",
"suitability": "mail",
"money-laundering": "mail",
"measuring-returns": "math",
"market-manipulation": "mail",
"insider-trading": "mail",
"records-and-privacy": "sort",
"prohibited-conduct": "mail",
"more-violations": "mail",
"registration": "order",
"communications": "mail",
"gifts-and-side-jobs": "mail",
"finra-discipline": "order"
}
};
