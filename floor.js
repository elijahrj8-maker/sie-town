// Made by studio/build_site.py from studio/floor_questions.py. The right answer is listed first here; the game shuffles the choices.
window.FLOOR = {
 "regulators": [
  {
   "who": "dad",
   "says": "My brokerage firm just went out of business, and my $90,000 of stock was there!",
   "q": "Who helps get it back?",
   "a": [
    "SIPC",
    "FDIC",
    "The Federal Reserve",
    "The MSRB"
   ],
   "c": 0,
   "why": "SIPC covers customers of a failed brokerage firm, up to $500,000. FDIC covers bank deposits."
  }
 ],
 "securities-laws": [
  {
   "who": "kai",
   "says": "I'm selling brand-new shares of my company to the whole country. Which law comes first?",
   "q": "Which law do you point Kai to?",
   "a": [
    "Securities Act of 1933",
    "Exchange Act of 1934",
    "Investment Advisers Act of 1940",
    "Trust Indenture Act of 1939"
   ],
   "c": 0,
   "why": "The 1933 act covers new issues. They have to be registered and sold with a prospectus."
  }
 ],
 "the-fed": [
  {
   "who": "mayor",
   "says": "Prices are climbing way too fast! What should the Fed do about it?",
   "q": "What do you say?",
   "a": [
    "Sell Treasuries",
    "Buy Treasuries",
    "Cut the discount rate",
    "Lower reserve requirements"
   ],
   "c": 0,
   "why": "Selling Treasuries pulls cash out of banks, so rates rise and spending cools. The others add money."
  }
 ],
 "business-cycle": [
  {
   "who": "grandma",
   "says": "Everybody says a recession is coming. I still want stocks, just ones that hold up.",
   "q": "Which companies fit?",
   "a": [
    "Food and utility companies",
    "Carmakers and airlines",
    "Luxury goods companies",
    "Homebuilders and steelmakers"
   ],
   "c": 0,
   "why": "Those are defensive stocks. People buy food and electricity in good times and bad."
  }
 ],
 "money-and-inflation": [
  {
   "who": "grandma",
   "says": "My bonds pay the same $400 every month, but groceries cost more every year.",
   "q": "What's eating Grandma's money?",
   "a": [
    "Inflation",
    "Deflation",
    "Credit risk",
    "A strong dollar"
   ],
   "c": 0,
   "why": "A fixed payment buys less as prices rise. That's inflation, or purchasing power, risk."
  }
 ],
 "financial-statements": [
  {
   "who": "remy",
   "says": "I'm about to buy this stock. Did the company actually make money last year?",
   "q": "Which report shows it?",
   "a": [
    "The income statement",
    "The balance sheet",
    "The proxy statement",
    "The tombstone ad"
   ],
   "c": 0,
   "why": "The income statement covers sales, costs and profit over a period. The balance sheet is one day's snapshot."
  }
 ],
 "market-players": [
  {
   "who": "milo",
   "says": "I sold my stock weeks ago, but the company still thinks I own it!",
   "q": "Who keeps the list of owners?",
   "a": [
    "The transfer agent",
    "The market maker",
    "The underwriter",
    "The clearing firm"
   ],
   "c": 0,
   "why": "The transfer agent keeps the company's official record of who owns its shares."
  }
 ],
 "four-markets": [
  {
   "who": "teacher",
   "says": "If I buy 100 shares on the exchange today, does the company get my money?",
   "q": "What do you say?",
   "a": [
    "No, another investor does",
    "Yes, all of it",
    "Yes, minus the commission",
    "No, FINRA does"
   ],
   "c": 0,
   "why": "That's the secondary market. The company gets paid only when it first sells the shares."
  }
 ],
 "ipo": [
  {
   "who": "jax",
   "says": "This IPO is in its cooling-off period. Can I pay you now and lock in my shares?",
   "q": "What can you do for Jax?",
   "a": [
    "Take an indication of interest",
    "Take the money and hold it",
    "Sell him the shares today",
    "Promise him 100 shares"
   ],
   "c": 0,
   "why": "No sales and no money until the registration is effective. An indication of interest isn't binding on anyone."
  }
 ],
 "underwriting": [
  {
   "who": "mayor",
   "says": "My company needs $50 million no matter what. If shares don't sell, I don't want them back.",
   "q": "Which deal fits?",
   "a": [
    "Firm commitment",
    "Best efforts",
    "Best efforts, all or none",
    "Best efforts with a minimum"
   ],
   "c": 0,
   "why": "In a firm commitment, the underwriters buy the whole issue and take the risk of unsold shares."
  }
 ],
 "going-public-paperwork": [
  {
   "who": "mayor",
   "says": "We're already public. I'd like to register shares now and sell them bit by bit for two years.",
   "q": "What do you suggest?",
   "a": [
    "A shelf registration",
    "A tombstone ad",
    "A stabilizing bid",
    "A sale by the founders"
   ],
   "c": 0,
   "why": "Rule 415 lets a company register once and sell when the time is right, for up to three years."
  }
 ],
 "exempt-offerings": [
  {
   "who": "milo",
   "says": "My family's startup wants money from a few rich investors, without registering with the SEC.",
   "q": "What fits?",
   "a": [
    "A private placement",
    "An IPO",
    "A shelf registration",
    "A rights offering"
   ],
   "c": 0,
   "why": "Regulation D lets companies raise money privately, mostly from accredited investors."
  }
 ],
 "strong-dollar": [
  {
   "who": "tess",
   "says": "I'm flying to Japan next month! Should I hope for a strong dollar or a weak one?",
   "q": "What do you say?",
   "a": [
    "A strong dollar",
    "A weak dollar",
    "It makes no difference",
    "A bigger trade deficit"
   ],
   "c": 0,
   "why": "A strong dollar buys more yen, so hotels and sushi cost less."
  }
 ],
 "common-stock": [
  {
   "who": "kai",
   "says": "There are 3 board seats open, and I want to put all my votes on one person.",
   "q": "Which kind of voting is that?",
   "a": [
    "Cumulative voting",
    "Statutory voting",
    "Majority voting",
    "Proxy voting"
   ],
   "c": 0,
   "why": "Cumulative voting lets you stack every vote on one candidate, which helps small shareholders."
  }
 ],
 "preferred-stock": [
  {
   "who": "grandma",
   "says": "I want a steady dividend. And if they skip one, I want them to owe it to me.",
   "q": "What fits?",
   "a": [
    "Cumulative preferred stock",
    "Common stock",
    "Noncumulative preferred stock",
    "A growth stock fund"
   ],
   "c": 0,
   "why": "Skipped dividends on cumulative preferred pile up, and they must be paid before common shareholders get anything."
  },
  {
   "who": "nora",
   "says": "I like steady dividends. But if the company takes off, I want to swap into common stock.",
   "q": "What fits?",
   "a": [
    "Convertible preferred stock",
    "Callable preferred stock",
    "Cumulative preferred stock",
    "A subordinated debenture"
   ],
   "c": 0,
   "why": "Convertible preferred can be exchanged for a set number of common shares."
  }
 ],
 "dividend-dates": [
  {
   "who": "mia",
   "says": "The stock goes ex-dividend on Thursday, and I want that dividend!",
   "q": "What's the last day to buy it?",
   "a": [
    "Wednesday",
    "Thursday",
    "Friday",
    "The next Monday"
   ],
   "c": 0,
   "why": "You have to buy before the ex-date. Buy on Thursday, and the seller keeps the dividend."
  }
 ],
 "splits-buybacks": [
  {
   "who": "milo",
   "says": "My 100 shares turned into 200 overnight! Am I twice as rich?",
   "q": "What do you say?",
   "a": [
    "No, each share is worth half as much",
    "Yes, your money doubled",
    "Yes, but only until the record date",
    "No, you just lost half your money"
   ],
   "c": 0,
   "why": "A 2-for-1 split doubles the shares and halves the price. The total stays the same."
  }
 ],
 "rights-warrants-adrs": [
  {
   "who": "remy",
   "says": "I want a piece of a carmaker in Japan, but I'd like to pay and get my dividends in dollars.",
   "q": "What fits?",
   "a": [
    "An ADR",
    "A warrant",
    "A Eurodollar bond",
    "A currency option"
   ],
   "c": 0,
   "why": "An ADR trades here in dollars and stands for shares of a foreign company. Currency risk is still there."
  }
 ],
 "corporate-bonds": [
  {
   "who": "dad",
   "says": "I'll lend to a company, but I want something backing the loan, like its planes or buildings.",
   "q": "What fits?",
   "a": [
    "A secured bond",
    "A debenture",
    "Commercial paper",
    "A subordinated debenture"
   ],
   "c": 0,
   "why": "Secured bonds are backed by specific assets. Debentures are backed only by the company's promise."
  }
 ],
 "bond-prices": [
  {
   "who": "tess",
   "says": "I think interest rates are about to jump. Which of these should I stay away from?",
   "q": "Which would fall the most?",
   "a": [
    "A 30-year zero-coupon bond",
    "A 3-month T-bill",
    "A 5-year Treasury note",
    "A money market fund"
   ],
   "c": 0,
   "why": "Long maturities and low coupons swing the most when rates move. A 30-year zero has both."
  }
 ],
 "bond-yields": [
  {
   "who": "jax",
   "says": "I bought a $1,000 bond with a 5% coupon for just $900. Is my yield still 5%?",
   "q": "What do you say?",
   "a": [
    "No, it's higher than 5%",
    "Yes, it's exactly 5%",
    "No, it's lower than 5%",
    "No, discount bonds pay nothing"
   ],
   "c": 0,
   "why": "The bond still pays $50 a year, and $50 on $900 is more than 5%. Cheaper bond, higher yield."
  }
 ],
 "ratings-and-calls": [
  {
   "who": "nora",
   "says": "This bond is rated BB and pays 8%, when safe ones pay 5%.",
   "q": "Which risk is Nora being paid for?",
   "a": [
    "Credit risk",
    "Inflation risk",
    "Currency risk",
    "Political risk"
   ],
   "c": 0,
   "why": "BB is below investment grade, so the company is more likely to default. The extra 3% is the reward for that."
  }
 ],
 "treasuries": [
  {
   "who": "grandma",
   "says": "I need this money in three months, and I can't lose a penny of it.",
   "q": "What fits?",
   "a": [
    "A 13-week T-bill",
    "A 30-year Treasury bond",
    "A blue-chip stock",
    "A high-yield bond fund"
   ],
   "c": 0,
   "why": "T-bills are short and backed by the U.S. government. A 30-year bond is safe from default, but its price can swing."
  },
  {
   "who": "dad",
   "says": "I trust the government, but I'm scared prices will keep climbing for the next ten years.",
   "q": "What fits?",
   "a": [
    "TIPS",
    "STRIPS",
    "A 10-year Treasury note",
    "An agency bond"
   ],
   "c": 0,
   "why": "The principal on TIPS goes up with inflation, so the interest and the final payment do too."
  }
 ],
 "treasury-auctions": [
  {
   "who": "jax",
   "says": "I want new T-notes straight from the auction, and I'll take whatever yield wins.",
   "q": "Which bid is that?",
   "a": [
    "Noncompetitive",
    "Competitive",
    "Stabilizing",
    "Stop-limit"
   ],
   "c": 0,
   "why": "Noncompetitive bidders accept the auction's yield, and their orders are filled first."
  }
 ],
 "yield-curve": [
  {
   "who": "teacher",
   "says": "Two-year Treasuries are paying more than ten-year ones. What do you call that?",
   "q": "What do you say?",
   "a": [
    "An inverted yield curve",
    "A normal yield curve",
    "A flat yield curve",
    "A credit spread"
   ],
   "c": 0,
   "why": "Short-term rates above long-term rates turn the curve upside down. Many see it as a warning of a slowdown."
  }
 ],
 "municipal-bonds": [
  {
   "who": "mayor",
   "says": "I'm in the top tax bracket, and taxes eat up half my bond interest.",
   "q": "What fits?",
   "a": [
    "A municipal bond",
    "A corporate debenture",
    "A bank CD",
    "A high-yield bond"
   ],
   "c": 0,
   "why": "Muni interest is generally free of federal income tax, which helps high earners most."
  },
  {
   "who": "principal",
   "says": "My town wants a new school. Voters said yes, and taxes will pay the bonds back.",
   "q": "Which bond is that?",
   "a": [
    "A general obligation bond",
    "A revenue bond",
    "An industrial development bond",
    "A mortgage bond"
   ],
   "c": 0,
   "why": "General obligation bonds are backed by the power to tax, so voters usually have to approve them."
  }
 ],
 "more-munis": [
  {
   "who": "zoe",
   "says": "How do I know this town's bond is legal and the interest is really tax free?",
   "q": "What do you show Zoe?",
   "a": [
    "The legal opinion",
    "The credit rating",
    "The red herring",
    "The trade confirmation"
   ],
   "c": 0,
   "why": "The bond counsel writes the legal opinion. A rating covers the chance of default, not taxes."
  }
 ],
 "bond-fine-print": [
  {
   "who": "mia",
   "says": "I bought a bond for $1,000, and the bill says $1,015. What's the extra $15?",
   "q": "What do you say?",
   "a": [
    "Accrued interest for the seller",
    "A tax on new bonds",
    "A fee for the trustee",
    "The broker's yearly charge"
   ],
   "c": 0,
   "why": "The seller earned that interest since the last payment. Mia gets it back in the next one."
  }
 ],
 "money-market": [
  {
   "who": "mayor",
   "says": "My company has $5 million sitting around until next month's payroll. Where can we park it?",
   "q": "What fits?",
   "a": [
    "Commercial paper",
    "A 20-year corporate bond",
    "Preferred stock",
    "A variable annuity"
   ],
   "c": 0,
   "why": "Commercial paper is short-term company debt, 270 days or less. The others can lose value or lock the money up."
  }
 ],
 "mortgage-securities": [
  {
   "who": "remy",
   "says": "I own a mortgage bond, and interest rates just fell a lot. What should worry me?",
   "q": "Which risk is it?",
   "a": [
    "Prepayment risk",
    "Extension risk",
    "Currency risk",
    "Political risk"
   ],
   "c": 0,
   "why": "Homeowners refinance when rates fall, so Remy gets the money back early and has to reinvest it at lower rates."
  }
 ],
 "mutual-funds": [
  {
   "who": "milo",
   "says": "I've got $100, and I want to own lots of stocks picked by a pro.",
   "q": "What fits?",
   "a": [
    "A mutual fund",
    "One blue-chip stock",
    "A corporate bond",
    "A call option"
   ],
   "c": 0,
   "why": "A mutual fund pools money from many people and spreads it over many investments."
  }
 ],
 "fund-fees": [
  {
   "who": "dad",
   "says": "I'm putting $48,000 in this Class A fund now and $5,000 more in spring. The fee drops at $50,000.",
   "q": "What saves Dad money today?",
   "a": [
    "A letter of intent",
    "A limit order",
    "A stock power",
    "A stop-loss"
   ],
   "c": 0,
   "why": "It's a promise to reach the breakpoint within 13 months, so the lower sales charge applies right away."
  }
 ],
 "etfs-and-friends": [
  {
   "who": "jax",
   "says": "I want the whole S&P 500, but I want to trade it at 11 a.m., not wait for tonight's price.",
   "q": "What fits?",
   "a": [
    "An ETF",
    "An open-end index fund",
    "A variable annuity",
    "A money market fund"
   ],
   "c": 0,
   "why": "ETFs trade on an exchange all day. Open-end funds fill every order at the next NAV."
  }
 ],
 "reits-and-private-funds": [
  {
   "who": "nora",
   "says": "I'd love to earn rent without fixing toilets. And I might need to sell fast.",
   "q": "What fits?",
   "a": [
    "A publicly traded REIT",
    "A non-traded REIT",
    "A raw land partnership",
    "A private equity fund"
   ],
   "c": 0,
   "why": "Shares of a traded REIT sell in seconds. The others can tie up money for years."
  }
 ],
 "limited-partnerships": [
  {
   "who": "mayor",
   "says": "I want in on an apartment project, but if it fails, I can't lose more than I put in.",
   "q": "Which role fits?",
   "a": [
    "Limited partner",
    "General partner",
    "Sole owner",
    "Syndicate manager"
   ],
   "c": 0,
   "why": "Limited partners risk only what they invest. The general partner runs things and carries unlimited liability."
  }
 ],
 "oil-and-gas": [
  {
   "who": "mayor",
   "says": "Get me into oil, with as little guessing as possible.",
   "q": "Which program fits?",
   "a": [
    "An income program",
    "An exploratory program",
    "A developmental program",
    "A raw land program"
   ],
   "c": 0,
   "why": "Income programs buy wells that already pump. Exploratory drilling is the biggest gamble."
  }
 ],
 "annuities": [
  {
   "who": "grandma",
   "says": "I'm scared I'll outlive my savings. I want a check for as long as I live.",
   "q": "What fits?",
   "a": [
    "A lifetime annuity",
    "A zero-coupon bond",
    "A growth stock",
    "A 529 plan"
   ],
   "c": 0,
   "why": "Only an annuity can promise income for life, however long that turns out to be."
  }
 ],
 "annuity-units": [
  {
   "who": "grandma",
   "says": "My variable annuity's target is 4%. It made 3% last month. That's good, right?",
   "q": "What happens to the next check?",
   "a": [
    "It goes down",
    "It goes up",
    "It stays the same",
    "It gets skipped"
   ],
   "c": 0,
   "why": "The return has to beat the assumed interest rate. 3% is a gain, but it's less than 4%."
  }
 ],
 "529-and-able": [
  {
   "who": "tess",
   "says": "My baby was just born! I want to save for college without paying tax on the growth.",
   "q": "What fits?",
   "a": [
    "A 529 plan",
    "An ABLE account",
    "A margin account",
    "A traditional IRA"
   ],
   "c": 0,
   "why": "Money in a 529 grows tax free when it's used for education."
  },
  {
   "who": "zoe",
   "says": "My brother has a disability. I want to help him save without hurting his benefits.",
   "q": "What fits?",
   "a": [
    "An ABLE account",
    "A 529 plan",
    "A UTMA account",
    "A joint account"
   ],
   "c": 0,
   "why": "ABLE accounts let people with disabilities save, up to a limit, without losing most benefits."
  }
 ],
 "options-basics": [
  {
   "who": "milo",
   "says": "I found a call option, but it expires in an hour, and the stock is way below the strike.",
   "q": "What is it worth?",
   "a": [
    "Almost nothing",
    "The strike price",
    "Half the stock price",
    "At least $100"
   ],
   "c": 0,
   "why": "It has no intrinsic value and hardly any time value left."
  }
 ],
 "call-options": [
  {
   "who": "kai",
   "says": "This stock's about to fly! But $300 is the most I can afford to lose.",
   "q": "What fits?",
   "a": [
    "Buy a call",
    "Sell a naked call",
    "Sell a put",
    "Buy the stock on margin"
   ],
   "c": 0,
   "why": "A call buyer can't lose more than the premium. The other choices can lose far more than $300."
  }
 ],
 "put-options": [
  {
   "who": "remy",
   "says": "I think this stock will crash. I want to profit, and know my worst loss up front.",
   "q": "What fits?",
   "a": [
    "Buy a put",
    "Short the stock",
    "Sell a put",
    "Buy a call"
   ],
   "c": 0,
   "why": "A put gains as the stock falls, and the premium is the most you can lose. A short sale has no limit on losses."
  }
 ],
 "covered-calls-protective-puts": [
  {
   "who": "dad",
   "says": "I own 100 shares and don't expect much from them this year. Can they earn a little extra?",
   "q": "What fits?",
   "a": [
    "Sell a covered call",
    "Buy a protective put",
    "Buy a second call",
    "Sell the stock short"
   ],
   "c": 0,
   "why": "Dad keeps the premium. In exchange, the profit is capped if the stock jumps."
  },
  {
   "who": "grandma",
   "says": "I've got a big gain in this stock. I don't want to sell, I just want insurance.",
   "q": "What fits?",
   "a": [
    "Buy a protective put",
    "Sell a covered call",
    "Sell a put",
    "Buy a call"
   ],
   "c": 0,
   "why": "The put locks in a price to sell at, however far the stock falls. The premium is the cost of the insurance."
  }
 ],
 "closing-options": [
  {
   "who": "jax",
   "says": "I sold a call last week. The stock keeps climbing, and I want out!",
   "q": "What does Jax do?",
   "a": [
    "Buy the call back",
    "Exercise the call",
    "Sell another call",
    "Buy a put"
   ],
   "c": 0,
   "why": "A closing purchase ends the obligation. Only the buyer of an option can exercise it."
  }
 ],
 "investment-risks": [
  {
   "who": "tess",
   "says": "All my money is in one airline. What am I risking that I don't have to?",
   "q": "What do you say?",
   "a": [
    "Nonsystematic risk",
    "Systematic risk",
    "Inflation risk",
    "Interest rate risk"
   ],
   "c": 0,
   "why": "That's the risk of one company or industry, and owning different investments removes most of it."
  },
  {
   "who": "nora",
   "says": "My fund owns 500 stocks, and it still fell when the whole market dropped. Why?",
   "q": "What do you say?",
   "a": [
    "Systematic risk",
    "Nonsystematic risk",
    "Business risk",
    "Liquidity risk"
   ],
   "c": 0,
   "why": "Market risk hits everything at once. Diversification can't remove it."
  }
 ],
 "diversification": [
  {
   "who": "milo",
   "says": "I wanted half stocks and half bonds. Stocks went up so much that it's 70/30 now.",
   "q": "What do you suggest?",
   "a": [
    "Rebalancing",
    "Buying more stock",
    "Dollar cost averaging",
    "Short selling"
   ],
   "c": 0,
   "why": "Sell some of what grew and buy what lagged, and the mix is back to the plan."
  },
  {
   "who": "mia",
   "says": "I can save $200 a month, but I never know when to buy.",
   "q": "What do you suggest?",
   "a": [
    "Dollar cost averaging",
    "Buying on margin",
    "Waiting for the bottom",
    "Selling short"
   ],
   "c": 0,
   "why": "Investing the same amount on a schedule buys more shares when prices are low and fewer when they're high."
  }
 ],
 "order-types": [
  {
   "who": "jax",
   "says": "I own shares at $50. If the price falls to $45, get me out, whatever price you get.",
   "q": "Which order do you enter?",
   "a": [
    "Sell stop at $45",
    "Sell limit at $45",
    "Buy stop at $45",
    "Sell stop-limit at $45"
   ],
   "c": 0,
   "why": "Once the stock hits $45, a sell stop becomes a market order. A stop-limit might not fill at all."
  },
  {
   "who": "mia",
   "says": "It's trading at $62. I love this company, but I won't pay more than $60.",
   "q": "Which order do you enter?",
   "a": [
    "Buy limit at $60",
    "Market order",
    "Buy stop at $60",
    "Sell limit at $60"
   ],
   "c": 0,
   "why": "A buy limit fills at $60 or better, or not at all."
  },
  {
   "who": "nora",
   "says": "I just want it. Right now. A few cents don't matter to me.",
   "q": "Which order do you enter?",
   "a": [
    "Market order",
    "Buy limit",
    "Buy stop",
    "Market-on-close"
   ],
   "c": 0,
   "why": "A market order puts speed first and takes the best price available."
  },
  {
   "who": "kai",
   "says": "I'm short at $40. If it climbs to $44, close me out.",
   "q": "Which order do you enter?",
   "a": [
    "Buy stop at $44",
    "Sell stop at $44",
    "Buy limit at $44",
    "Sell limit at $44"
   ],
   "c": 0,
   "why": "Short sellers use a buy stop above the market to limit their loss."
  },
  {
   "who": "tess",
   "says": "I'm patient. Leave my limit order in until it fills, even if that takes two weeks.",
   "q": "How long should it last?",
   "a": [
    "Good-til-canceled",
    "Day order",
    "Fill-or-kill",
    "Immediate-or-cancel"
   ],
   "c": 0,
   "why": "A GTC order stays open. A day order would die at tonight's close."
  }
 ],
 "order-instructions": [
  {
   "who": "dad",
   "says": "I want 10,000 shares. All of them, this second, or forget it.",
   "q": "Which instruction do you add?",
   "a": [
    "Fill-or-kill",
    "All-or-none",
    "Immediate-or-cancel",
    "Not held"
   ],
   "c": 0,
   "why": "Fill-or-kill means the whole order right now or nothing."
  },
  {
   "who": "remy",
   "says": "Get me whatever shares you can right now, and cancel the rest.",
   "q": "Which instruction do you add?",
   "a": [
    "Immediate-or-cancel",
    "Fill-or-kill",
    "All-or-none",
    "Good-til-canceled"
   ],
   "c": 0,
   "why": "IOC takes a partial fill and cancels what's left."
  },
  {
   "who": "grandma",
   "says": "Buy me 100 shares of ABC today, dear. You pick the moment.",
   "q": "What kind of order is it?",
   "a": [
    "Not held",
    "Fill-or-kill",
    "All-or-none",
    "Market-on-close"
   ],
   "c": 0,
   "why": "Choosing only the time and price isn't full discretion, so written authority isn't needed."
  }
 ],
 "bid-ask": [
  {
   "who": "nora",
   "says": "The quote says $20.10 bid, $20.15 ask. I'm buying at the market.",
   "q": "What price does Nora pay?",
   "a": [
    "$20.15",
    "$20.10",
    "$20.05",
    "$20.25"
   ],
   "c": 0,
   "why": "Customers buy at the ask and sell at the bid. The nickel in between is the spread."
  }
 ],
 "long-and-short": [
  {
   "who": "remy",
   "says": "I sold 100 shares short at $30. What's the most I could lose?",
   "q": "What do you say?",
   "a": [
    "There's no limit",
    "$30 a share",
    "$3,000 in total",
    "Only the borrowing fee"
   ],
   "c": 0,
   "why": "The stock could climb forever, and Remy would have to buy it back at any price."
  }
 ],
 "settlement": [
  {
   "who": "tess",
   "says": "I sold my stock on Friday, and Monday isn't a holiday. When does it settle?",
   "q": "What do you say?",
   "a": [
    "Monday",
    "Friday",
    "Tuesday",
    "Wednesday"
   ],
   "c": 0,
   "why": "Stocks settle one business day after the trade. Weekends don't count."
  }
 ],
 "corporate-actions": [
  {
   "who": "grandma",
   "says": "A letter says somebody will pay $30 for my shares if I answer by Friday. Do I have to sell?",
   "q": "What do you say?",
   "a": [
    "No, it's her choice",
    "Yes, tender offers are mandatory",
    "Yes, if her broker agrees",
    "No, she isn't allowed to"
   ],
   "c": 0,
   "why": "A tender offer is voluntary. She can take the money by the deadline or keep her shares."
  }
 ],
 "margin": [
  {
   "who": "jax",
   "says": "I want to buy $10,000 of stock on margin. How much do I have to put in?",
   "q": "What does Regulation T ask for?",
   "a": [
    "$5,000",
    "$2,000",
    "$2,500",
    "$10,000"
   ],
   "c": 0,
   "why": "Reg T requires 50% of the purchase."
  },
  {
   "who": "kai",
   "says": "My margin account fell to 20% equity. Now what?",
   "q": "What happens next?",
   "a": [
    "A margin call",
    "A stock split",
    "A wash sale",
    "Nothing until it hits zero"
   ],
   "c": 0,
   "why": "FINRA's minimum is 25% equity. If Kai doesn't add money or stock, the firm can sell without asking."
  }
 ],
 "margin-paperwork": [
  {
   "who": "kai",
   "says": "Open me a margin account. But I don't want you lending my shares to anybody.",
   "q": "Which form can Kai skip?",
   "a": [
    "Loan consent",
    "Credit agreement",
    "Hypothecation agreement",
    "New account form"
   ],
   "c": 0,
   "why": "Loan consent is optional. The credit and hypothecation agreements are required."
  }
 ],
 "account-types": [
  {
   "who": "mayor",
   "says": "I'm too busy. You pick the stocks and trade whenever you like.",
   "q": "What do you need first?",
   "a": [
    "Written discretionary authority",
    "A verbal OK on a recorded line",
    "A bigger deposit",
    "A letter of intent"
   ],
   "c": 0,
   "why": "It takes the customer's written permission and a principal's approval before the first trade."
  }
 ],
 "adviser-or-broker": [
  {
   "who": "zoe",
   "says": "I run a hedge fund. I want one firm to hold my assets, lend me stock and clear my trades.",
   "q": "What does Zoe need?",
   "a": [
    "A prime broker",
    "A transfer agent",
    "A municipal advisor",
    "An introducing firm"
   ],
   "c": 0,
   "why": "Prime brokers do all of that for big, active clients."
  }
 ],
 "account-registrations": [
  {
   "who": "dad",
   "says": "My wife and I share this account. If one of us dies, the other should get all of it.",
   "q": "How should it be titled?",
   "a": [
    "JTWROS",
    "Tenants in common",
    "UTMA",
    "Custodial account"
   ],
   "c": 0,
   "why": "With rights of survivorship, the account passes straight to the survivor. Tenants in common goes to the estate."
  },
  {
   "who": "grandma",
   "says": "I want to buy stock for my 9-year-old grandson.",
   "q": "Which account fits?",
   "a": [
    "A custodial account",
    "A joint account with him",
    "His own cash account",
    "A traditional IRA"
   ],
   "c": 0,
   "why": "A minor can't open an account. In an UGMA or UTMA account, one adult manages the gift for one child."
  },
  {
   "who": "remy",
   "says": "I own this account alone. When I'm gone, it should go to my sister without a trip to court.",
   "q": "What do you suggest?",
   "a": [
    "Transfer on death",
    "Tenants in common",
    "A wrap account",
    "A power of attorney"
   ],
   "c": 0,
   "why": "TOD skips probate. A power of attorney ends when the owner dies."
  }
 ],
 "retirement-accounts": [
  {
   "who": "nora",
   "says": "I'm young, and my taxes are low. I'd rather pay now and never pay tax on it again.",
   "q": "What fits?",
   "a": [
    "A Roth IRA",
    "A traditional IRA",
    "A deferred compensation plan",
    "A fixed annuity"
   ],
   "c": 0,
   "why": "Roth money goes in after tax and comes out tax free if you follow the rules."
  },
  {
   "who": "dad",
   "says": "I'm changing jobs. How do I move my 401(k) without a tax bill?",
   "q": "What do you suggest?",
   "a": [
    "A direct rollover to an IRA",
    "Cash it out and reinvest later",
    "Move it to a 529 plan",
    "Put it in a joint account"
   ],
   "c": 0,
   "why": "In a direct rollover the money never touches Dad's hands, so there's no tax and nothing withheld."
  }
 ],
 "deferred-comp": [
  {
   "who": "mayor",
   "says": "I want a retirement plan for just my three top executives.",
   "q": "What fits?",
   "a": [
    "Nonqualified deferred pay",
    "A 401(k) with extra matching",
    "A SEP IRA",
    "An ERISA pension"
   ],
   "c": 0,
   "why": "Qualified plans have to be fair to all the workers. A nonqualified plan can be for a chosen few."
  }
 ],
 "know-your-customer": [
  {
   "who": "grandma",
   "says": "I need this money for surgery in six months. My nephew says to buy tech stocks.",
   "q": "What do you recommend?",
   "a": [
    "Something safe and easy to sell",
    "The tech stocks",
    "A 10-year annuity",
    "A private equity fund"
   ],
   "c": 0,
   "why": "Six months is a very short time horizon, so she can't wait out a drop or a lock-up."
  },
  {
   "who": "tess",
   "says": "Hi! I'd like to open an account today.",
   "q": "What has to happen?",
   "a": [
    "Verify who she is",
    "Buy a starter stock",
    "Call her employer",
    "Get FINRA's approval"
   ],
   "c": 0,
   "why": "The customer identification program (CIP) requires a name, birth date, address and ID number."
  }
 ],
 "measuring-returns": [
  {
   "who": "jax",
   "says": "I sold at a loss for the tax break, then bought the same stock back ten days later.",
   "q": "What's the problem?",
   "a": [
    "A wash sale",
    "A wash trade",
    "Freeriding",
    "Churning"
   ],
   "c": 0,
   "why": "Buying it back within 30 days means no loss on this year's taxes. A wash trade is something else: fake trading."
  },
  {
   "who": "remy",
   "says": "My fund made 5% this year, and prices went up 3%.",
   "q": "What was the real return?",
   "a": [
    "About 2%",
    "About 5%",
    "About 8%",
    "About 15%"
   ],
   "c": 0,
   "why": "Real return is what's left after inflation: 5% minus 3%."
  }
 ],
 "market-indexes": [
  {
   "who": "mia",
   "says": "I own lots of tiny companies. Which index should I compare myself with?",
   "q": "What do you say?",
   "a": [
    "The Russell 2000",
    "The Dow",
    "The S&P 500",
    "The Nasdaq Composite"
   ],
   "c": 0,
   "why": "It tracks small companies. The Dow and the S&P 500 are full of giants."
  }
 ],
 "money-laundering": [
  {
   "who": "red",
   "says": "I've got $30,000 in cash. I'll bring $9,500 at a time, so nobody has to fill out forms.",
   "q": "What do you do?",
   "a": [
    "Report it, and don't tell Red",
    "Take it, since it's under $10,000",
    "Warn Red that you'll report it",
    "Ask Red to use checks instead"
   ],
   "c": 0,
   "why": "That's structuring. The firm files a suspicious activity report, and tipping off the customer is illegal."
  }
 ],
 "insider-trading": [
  {
   "who": "red",
   "says": "My cousin works there. They're getting bought on Monday, and nobody knows. Get me 5,000 shares!",
   "q": "What do you do?",
   "a": [
    "Refuse and tell compliance",
    "Place the order quickly",
    "Buy a few for yourself too",
    "Wait until Monday morning"
   ],
   "c": 0,
   "why": "It's material, and it's nonpublic. Trading on it or passing it along is illegal."
  }
 ],
 "market-manipulation": [
  {
   "who": "red",
   "says": "Buy 10,000 shares in the last ten seconds. I want it to finish the day higher.",
   "q": "What is Red asking for?",
   "a": [
    "Marking the close",
    "A market-on-close order",
    "Front running",
    "Dollar cost averaging"
   ],
   "c": 0,
   "why": "Trading just to push the closing price is manipulation, and it's illegal."
  }
 ],
 "prohibited-conduct": [
  {
   "who": "mia",
   "says": "Another broker says he'll cover my losses if the trade goes bad. Nice, right?",
   "q": "What do you say?",
   "a": [
    "That's an illegal guarantee",
    "That's good service",
    "It's fine if it's in writing",
    "It's fine for small accounts"
   ],
   "c": 0,
   "why": "Brokers can't guarantee a customer against loss."
  }
 ],
 "more-violations": [
  {
   "who": "jax",
   "says": "I'm on a boat with no printer. Just sign the form for me!",
   "q": "What do you do?",
   "a": [
    "Wait for his signature",
    "Sign it, since he asked",
    "Have a coworker sign it",
    "Sign it and tell a principal"
   ],
   "c": 0,
   "why": "Signing for a customer is a violation even with permission."
  },
  {
   "who": "kai",
   "says": "I just got hired at a brokerage firm. Get me into tomorrow's hot IPO!",
   "q": "What do you say?",
   "a": [
    "No, insiders can't buy it",
    "Yes, up to 100 shares",
    "Yes, if the boss approves",
    "Yes, once it's oversubscribed"
   ],
   "c": 0,
   "why": "FINRA Rule 5130 keeps people in the business out of new stock issues, so the public gets them."
  }
 ],
 "records-and-privacy": [
  {
   "who": "nora",
   "says": "I don't want your firm sharing my information with other companies.",
   "q": "What can Nora do?",
   "a": [
    "Opt out",
    "File for arbitration",
    "Refuse the loan consent",
    "Ask the MSRB to block it"
   ],
   "c": 0,
   "why": "Regulation S-P makes firms explain what they share and let customers say no."
  }
 ],
 "registration": [
  {
   "who": "nora",
   "says": "A broker called me out of nowhere. How do I check for past trouble?",
   "q": "Where do you send Nora?",
   "a": [
    "BrokerCheck",
    "EDGAR",
    "EMMA",
    "The Federal Register"
   ],
   "c": 0,
   "why": "It's FINRA's free tool. EDGAR has company filings, and EMMA has municipal bonds."
  },
  {
   "who": "milo",
   "says": "I passed the SIE! Can I start selling stocks tomorrow?",
   "q": "What do you say?",
   "a": [
    "Not yet: you need a firm and another exam",
    "Yes, the SIE is all you need to sell stock",
    "Yes, but only to your friends and family",
    "Not yet: you have to wait a full year"
   ],
   "c": 0,
   "why": "A FINRA firm has to sponsor him, and he has to pass a qualification exam such as the Series 7."
  }
 ],
 "continuing-education": [
  {
   "who": "tess",
   "says": "I'm leaving the business for three years to raise my kids. Will my exams expire?",
   "q": "What lets Tess keep them?",
   "a": [
    "The MQP",
    "Form U5",
    "A leave of absence",
    "BrokerCheck"
   ],
   "c": 0,
   "why": "With the Maintaining Qualifications Program, yearly classes keep qualifications alive for up to five years."
  }
 ],
 "communications": [
  {
   "who": "jax",
   "says": "I'm posting a video for our firm. It says this fund always goes up!",
   "q": "What do you say?",
   "a": [
    "Don't, it's a false promise",
    "Go ahead, videos don't count",
    "Go ahead, but only at night",
    "Go ahead, if it's under a minute"
   ],
   "c": 0,
   "why": "Everything sent to the public has to be fair and balanced. Nothing always goes up."
  },
  {
   "who": "dad",
   "says": "Stop calling me about investments!",
   "q": "What do you do?",
   "a": [
    "Add him to the do-not-call list",
    "Call back in a month",
    "Call before 8 a.m. instead",
    "Have a coworker call instead"
   ],
   "c": 0,
   "why": "Each firm keeps its own do-not-call list and has to honor requests like Dad's."
  }
 ],
 "gifts-and-side-jobs": [
  {
   "who": "zoe",
   "says": "I pick the investments for my company's 401(k). Did you say you're sending me a gift?",
   "q": "What's the most it can be worth?",
   "a": [
    "$300 a year",
    "$100 a year",
    "$500 a year",
    "Any amount"
   ],
   "c": 0,
   "why": "Gifts tied to business are limited to $300 per person per year."
  },
  {
   "who": "kai",
   "says": "I'm a registered rep, and I'd like to sell insurance on weekends.",
   "q": "What has to happen first?",
   "a": [
    "Written notice to the firm",
    "Approval from the SEC",
    "Nothing, it's on weekends",
    "A second SIE exam"
   ],
   "c": 0,
   "why": "Outside work has to be reported to the firm in writing before it starts."
  }
 ],
 "complaints-and-arbitration": [
  {
   "who": "tess",
   "says": "I'm furious! You lost my money. I just sent you an email about it.",
   "q": "How does the firm treat it?",
   "a": [
    "As a written complaint",
    "As a casual message",
    "As a tax form",
    "As a SIPC claim"
   ],
   "c": 0,
   "why": "Emails and texts count. The firm has to record written complaints and act on them."
  },
  {
   "who": "remy",
   "says": "My broker and I can't agree. I want a final answer without going to court.",
   "q": "What fits?",
   "a": [
    "Arbitration",
    "Mediation",
    "A Form U5",
    "A power of attorney"
   ],
   "c": 0,
   "why": "Arbitration is final and binding. Mediation works only if both sides agree."
  }
 ],
 "finra-discipline": [
  {
   "who": "red",
   "says": "I lost my FINRA hearing! Who can I appeal to first?",
   "q": "What do you say?",
   "a": [
    "National Adjudicatory Council",
    "The SEC",
    "The Supreme Court",
    "Any federal bankruptcy court"
   ],
   "c": 0,
   "why": "The NAC comes first. After that, the SEC, and then a federal court."
  }
 ],
 "trading-halts": [
  {
   "who": "jax",
   "says": "The S&P 500 just fell 7% and it's only 11 in the morning! Is the market closed for good?",
   "q": "What do you tell Jax?",
   "a": [
    "Trading pauses for 15 minutes",
    "The market is closed for the day",
    "Only short sales are stopped",
    "Nothing happens until 20%"
   ],
   "c": 0,
   "why": "A 7% drop is Level 1. It pauses all trading for 15 minutes if it happens before 3:25 p.m."
  }
 ],
 "ipo-extras": [
  {
   "who": "mayor",
   "says": "Everyone wants our IPO of 2 million shares! Can the underwriters sell some extra?",
   "q": "How many extra, at most?",
   "a": [
    "300,000 shares",
    "100,000 shares",
    "500,000 shares",
    "2 million shares"
   ],
   "c": 0,
   "why": "That's the greenshoe. It lets them sell up to 15% more: 15% of 2 million is 300,000."
  }
 ],
 "yield-to-worst": [
  {
   "who": "grandma",
   "says": "This callable bond costs $1,100. What's the least I'd earn if they pay every cent?",
   "q": "Which number do you show her?",
   "a": [
    "Yield to worst",
    "Coupon rate",
    "Current yield",
    "Credit spread"
   ],
   "c": 0,
   "why": "It's the lowest of her possible yields. For a bond above par, that's usually the yield to call."
  }
 ],
 "taxable-munis": [
  {
   "who": "dad",
   "says": "Our town needs cash until property taxes come in this fall. What could it sell?",
   "q": "What fits best?",
   "a": [
    "Tax anticipation notes",
    "30-year revenue bonds",
    "Treasury bills",
    "Negotiable CDs"
   ],
   "c": 0,
   "why": "TANs are short-term loans that get paid back when the taxes arrive."
  }
 ],
 "reit-types": [
  {
   "who": "grandma",
   "says": "I want real estate, but I might need my money back any day.",
   "q": "Which REIT suits her?",
   "a": [
    "An exchange-listed REIT",
    "A private REIT",
    "A registered non-listed REIT",
    "A brand-new private REIT"
   ],
   "c": 0,
   "why": "Listed REITs trade all day like stocks. The others can be very hard to sell."
  }
 ],
 "fund-discounts": [
  {
   "who": "remy",
   "says": "I'm putting $48,000 into this fund. The sales charge drops at $50,000.",
   "q": "What must you tell Remy?",
   "a": [
    "$2,000 more gets a lower charge",
    "Nothing, it's Remy's choice",
    "Split it between two funds",
    "Wait until next year"
   ],
   "c": 0,
   "why": "Keeping quiet to earn a bigger commission is a breakpoint sale, which is a violation."
  }
 ],
 "variable-life": [
  {
   "who": "nora",
   "says": "I want life insurance that lasts forever, and I'd like to pick the investments.",
   "q": "Which policy fits?",
   "a": [
    "Variable life",
    "Term life",
    "Whole life",
    "A life-only annuity"
   ],
   "c": 0,
   "why": "The owner picks investments in a separate account. A minimum death benefit is guaranteed."
  }
 ],
 "straddles-and-spreads": [
  {
   "who": "jax",
   "says": "A court rules on this company tomorrow. The stock will jump or crash, but I can't tell which!",
   "q": "What could Jax buy?",
   "a": [
    "A straddle",
    "A covered call",
    "A bull spread",
    "A Treasury bill"
   ],
   "c": 0,
   "why": "A call and a put together can pay off if the price moves far either way."
  }
 ],
 "name-that-risk": [
  {
   "who": "kai",
   "says": "My limited partnership is doing fine, but nobody will buy my share.",
   "q": "Which risk is this?",
   "a": [
    "Liquidity risk",
    "Inflation risk",
    "Call risk",
    "Currency risk"
   ],
   "c": 0,
   "why": "It means you can't sell quickly at a fair price."
  }
 ],
 "short-margin": [
  {
   "who": "jax",
   "says": "I want to sell short $20,000 of stock. How much do I put up?",
   "q": "What's the deposit under Reg T?",
   "a": [
    "$10,000",
    "$2,000",
    "$5,000",
    "$6,000"
   ],
   "c": 0,
   "why": "Regulation T asks for 50% on short sales too. The 30% level comes later."
  }
 ],
 "business-accounts": [
  {
   "who": "mayor",
   "says": "I work for a company and want to open its trading account today.",
   "q": "What do you need first?",
   "a": [
    "A corporate resolution",
    "The mayor's own tax return",
    "A trust agreement",
    "Letters testamentary"
   ],
   "c": 0,
   "why": "It shows that the company allows the account and names who can trade in it."
  }
 ],
 "tax-perk-accounts": [
  {
   "who": "teacher",
   "says": "I teach at a public school and want to save for retirement through work.",
   "q": "Which plan is it, most likely?",
   "a": [
    "A 403(b)",
    "A SEP IRA",
    "A SIMPLE IRA",
    "A Keogh plan"
   ],
   "c": 0,
   "why": "Public schools and many nonprofits offer 403(b) plans."
  }
 ],
 "suitability": [
  {
   "who": "mayor",
   "says": "Our town pension fund got 60 trades this year. Each one was fine, but the fees are huge!",
   "q": "Which duty was broken?",
   "a": [
    "Quantitative suitability",
    "Reasonable-basis suitability",
    "Good delivery",
    "The quiet period"
   ],
   "c": 0,
   "why": "Each trade may look fine, but together they're too many for this customer. It's one of the three parts of suitability."
  }
 ],
 "investment-taxes": [
  {
   "who": "dad",
   "says": "I bought a stock ten months ago, and it doubled. Should I know anything before I sell?",
   "q": "What do you point out?",
   "a": [
    "The gain would be short-term",
    "The gain would be tax free",
    "He'd owe a 10% penalty",
    "He must wait 30 days"
   ],
   "c": 0,
   "why": "Held a year or less, it's taxed as ordinary income. After more than a year, the rate is usually lower."
  }
 ],
 "research-rules": [
  {
   "who": "remy",
   "says": "Your firm just ran this company's IPO. Can I read your analyst's opinion on it today?",
   "q": "What do you say?",
   "a": [
    "Not yet, it's the quiet period",
    "Yes, but only by phone",
    "Yes, for a fee",
    "Never, it's banned forever"
   ],
   "c": 0,
   "why": "Firms that worked on an IPO wait 10 days before publishing research on it."
  }
 ],
 "customer-money": [
  {
   "who": "milo",
   "says": "I paid in full for my shares. Can your firm use them to borrow money?",
   "q": "What do you tell Milo?",
   "a": [
    "No, they must be kept apart",
    "Yes, up to 140%",
    "Yes, if we pay him interest",
    "Yes, for up to 30 days"
   ],
   "c": 0,
   "why": "Fully paid securities have to be set aside. Only margin customers' shares can be pledged."
  }
 ],
 "permanent-record": [
  {
   "who": "tess",
   "says": "Before I hire this broker, can I check for past complaints?",
   "q": "Where do you send her?",
   "a": [
    "BrokerCheck",
    "EMMA",
    "EDGAR",
    "The Fed's website"
   ],
   "c": 0,
   "why": "It's free, and it shows a broker's jobs, exams, complaints and discipline."
  }
 ]
};
