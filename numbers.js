// Made by studio/build_site.py from studio/number_cards.py. The right answer is listed first here; the drill shuffles the choices.
window.NUMBER_GROUPS = ["Trading and settling", "Margin", "Raising money", "Bonds and other debt", "Funds and REITs", "Retirement, college and taxes", "Protecting customers and stopping crime", "Working in the business"];
window.NUMBERS = {
 "settlement": [
  {
   "q": "How soon do stock and bond trades settle?",
   "a": [
    "One business day (T+1)",
    "Two business days (T+2)",
    "Three business days (T+3)",
    "Five business days (T+5)"
   ],
   "c": 0,
   "why": "The buyer pays and the seller delivers on that day.",
   "g": 0,
   "p": 0
  },
  {
   "q": "When does a cash settlement trade settle?",
   "a": [
    "The same day",
    "The next business day",
    "In two business days",
    "Within a week"
   ],
   "c": 0,
   "why": "It's for customers who need the money today.",
   "g": 0,
   "p": 1
  },
  {
   "q": "How long is an account frozen for freeriding?",
   "a": [
    "90 days",
    "10 days",
    "30 days",
    "One year"
   ],
   "c": 0,
   "why": "During that time, the customer has to pay in full before buying.",
   "g": 0,
   "p": 2
  }
 ],
 "trading-halts": [
  {
   "q": "How far must the S&P 500 fall for the first market-wide halt?",
   "a": [
    "7%",
    "5%",
    "10%",
    "15%"
   ],
   "c": 0,
   "why": "Level 1 pauses trading for 15 minutes.",
   "g": 0,
   "p": 3
  },
  {
   "q": "How far must the S&P 500 fall for the second market-wide halt?",
   "a": [
    "13%",
    "10%",
    "15%",
    "17%"
   ],
   "c": 0,
   "why": "Level 2 pauses trading for another 15 minutes.",
   "g": 0,
   "p": 4
  },
  {
   "q": "How far must the S&P 500 fall to close the market for the day?",
   "a": [
    "20%",
    "13%",
    "25%",
    "30%"
   ],
   "c": 0,
   "why": "That's Level 3.",
   "g": 0,
   "p": 5
  },
  {
   "q": "How long do the first two market-wide halts last?",
   "a": [
    "15 minutes",
    "5 minutes",
    "30 minutes",
    "One hour"
   ],
   "c": 0,
   "why": "They only happen before 3:25 p.m.",
   "g": 0,
   "p": 6
  }
 ],
 "long-and-short": [
  {
   "q": "How far must a stock fall in a day before short sales are limited?",
   "a": [
    "10%",
    "5%",
    "15%",
    "20%"
   ],
   "c": 0,
   "why": "After that, short sales must be priced above the best bid.",
   "g": 0,
   "p": 7
  }
 ],
 "four-markets": [
  {
   "q": "How soon must a firm report most corporate bond trades to TRACE?",
   "a": [
    "Within 15 minutes",
    "Within 1 minute",
    "By the end of the day",
    "By the next business day"
   ],
   "c": 0,
   "why": "The rule says as soon as practicable, with 15 minutes as the limit.",
   "g": 0,
   "p": 8
  }
 ],
 "bid-ask": [
  {
   "q": "What markup does FINRA use as a guideline for fair prices?",
   "a": [
    "5%",
    "3%",
    "8.5%",
    "10%"
   ],
   "c": 0,
   "why": "It's a guideline and not a limit. Less can be unfair, and more can be fair.",
   "g": 0,
   "p": 9
  }
 ],
 "options-basics": [
  {
   "q": "How many shares does one stock option cover?",
   "a": [
    "100",
    "1",
    "10",
    "1,000"
   ],
   "c": 0,
   "why": "So a premium of 3 costs $300.",
   "g": 0,
   "p": 10
  }
 ],
 "corporate-actions": [
  {
   "q": "How long must most tender offers stay open?",
   "a": [
    "20 business days",
    "5 business days",
    "10 calendar days",
    "90 calendar days"
   ],
   "c": 0,
   "why": "Shareholders need time to decide.",
   "g": 0,
   "p": 11
  }
 ],
 "margin": [
  {
   "q": "How much of a stock purchase must a margin customer pay for at the start?",
   "a": [
    "50%",
    "25%",
    "30%",
    "75%"
   ],
   "c": 0,
   "why": "It's the Federal Reserve's Regulation T.",
   "g": 1,
   "p": 12
  },
  {
   "q": "What's the least equity a customer must keep in a long margin account?",
   "a": [
    "25%",
    "15%",
    "30%",
    "50%"
   ],
   "c": 0,
   "why": "This is FINRA's minimum. Many firms ask for more.",
   "g": 1,
   "p": 13
  },
  {
   "q": "What's the smallest deposit that opens a margin account?",
   "a": [
    "$2,000",
    "$500",
    "$1,000",
    "$5,000"
   ],
   "c": 0,
   "why": "If the whole purchase costs less than that, the customer pays the full price.",
   "g": 1,
   "p": 15
  }
 ],
 "short-margin": [
  {
   "q": "What's the least equity a customer must keep on a short sale of a $40 stock?",
   "a": [
    "30%",
    "25%",
    "40%",
    "50%"
   ],
   "c": 0,
   "why": "Short sales are riskier, so it's higher than the 25% for long stock.",
   "g": 1,
   "p": 14
  },
  {
   "q": "How much stock can $1 of SMA buy?",
   "a": [
    "$2",
    "$1",
    "$3",
    "$4"
   ],
   "c": 0,
   "why": "With a 50% requirement, each dollar buys two dollars of stock.",
   "g": 1,
   "p": 17
  }
 ],
 "margin-paperwork": [
  {
   "q": "How much margin stock can a firm pledge for a customer's loan?",
   "a": [
    "Up to 140% of the loan",
    "Up to 50% of the loan",
    "Up to 100% of the loan",
    "Up to 200% of the loan"
   ],
   "c": 0,
   "why": "Anything above that has to be kept apart, like fully paid stock.",
   "g": 1,
   "p": 16
  }
 ],
 "ipo": [
  {
   "q": "How long is the cooling-off period?",
   "a": [
    "At least 20 days",
    "At least 10 days",
    "At least 30 days",
    "At least 90 days"
   ],
   "c": 0,
   "why": "The SEC reviews the registration, and nobody can sell yet.",
   "g": 2,
   "p": 18
  }
 ],
 "going-public-paperwork": [
  {
   "q": "How long does a shelf registration last?",
   "a": [
    "Three years",
    "One year",
    "Five years",
    "Ten years"
   ],
   "c": 0,
   "why": "The company can sell the securities a little at a time.",
   "g": 2,
   "p": 19
  }
 ],
 "ipo-extras": [
  {
   "q": "How many extra shares can underwriters sell with a greenshoe?",
   "a": [
    "Up to 15%",
    "Up to 5%",
    "Up to 25%",
    "Up to 50%"
   ],
   "c": 0,
   "why": "It's also called the overallotment option.",
   "g": 2,
   "p": 20
  }
 ],
 "market-players": [
  {
   "q": "How much must one person earn a year to be an accredited investor?",
   "a": [
    "Over $200,000",
    "Over $100,000",
    "Over $500,000",
    "Over $1 million"
   ],
   "c": 0,
   "why": "With a spouse or partner, it's over $300,000 together.",
   "g": 2,
   "p": 21
  },
  {
   "q": "What net worth makes someone an accredited investor?",
   "a": [
    "Over $1 million",
    "Over $250,000",
    "Over $500,000",
    "Over $5 million"
   ],
   "c": 0,
   "why": "The value of their main home doesn't count.",
   "g": 2,
   "p": 22
  }
 ],
 "exempt-offerings": [
  {
   "q": "How many investors who aren't accredited can join a Rule 506(b) offering?",
   "a": [
    "Up to 35",
    "None",
    "Up to 100",
    "Up to 500"
   ],
   "c": 0,
   "why": "There's no limit on accredited investors.",
   "g": 2,
   "p": 23
  },
  {
   "q": "How long must restricted stock in a reporting company be held before a Rule 144 sale?",
   "a": [
    "Six months",
    "30 days",
    "One year",
    "Two years"
   ],
   "c": 0,
   "why": "Rule 144 is how restricted stock reaches the public.",
   "g": 2,
   "p": 24
  }
 ],
 "research-rules": [
  {
   "q": "How long do an IPO's underwriters wait before publishing research on it?",
   "a": [
    "10 days",
    "3 days",
    "25 days",
    "90 days"
   ],
   "c": 0,
   "why": "After a later offering, the wait is 3 days.",
   "g": 2,
   "p": 25
  }
 ],
 "corporate-bonds": [
  {
   "q": "What's the usual face value of one corporate bond?",
   "a": [
    "$1,000",
    "$100",
    "$500",
    "$10,000"
   ],
   "c": 0,
   "why": "It's also called par.",
   "g": 3,
   "p": 26
  }
 ],
 "bond-yields": [
  {
   "q": "How many basis points are in 1%?",
   "a": [
    "100",
    "1",
    "10",
    "1,000"
   ],
   "c": 0,
   "why": "So 50 basis points is half a percent.",
   "g": 3,
   "p": 27
  }
 ],
 "bond-fine-print": [
  {
   "q": "How many days are in a year when corporate bond interest is counted?",
   "a": [
    "360",
    "250",
    "365",
    "366"
   ],
   "c": 0,
   "why": "Each month counts as 30 days.",
   "g": 3,
   "p": 28
  }
 ],
 "ratings-and-calls": [
  {
   "q": "What's the lowest investment-grade rating from S&P?",
   "a": [
    "BBB-",
    "A-",
    "BB+",
    "B-"
   ],
   "c": 0,
   "why": "Moody's calls the same level Baa3.",
   "g": 3,
   "p": 29
  }
 ],
 "treasuries": [
  {
   "q": "What's the longest a Treasury bill can last?",
   "a": [
    "One year",
    "90 days",
    "Two years",
    "Ten years"
   ],
   "c": 0,
   "why": "Bills pay no interest. Investors buy them at a discount.",
   "g": 3,
   "p": 30
  },
  {
   "q": "How long do Treasury notes last?",
   "a": [
    "2 to 10 years",
    "Up to 1 year",
    "10 to 15 years",
    "20 to 30 years"
   ],
   "c": 0,
   "why": "Treasury bonds last 20 or 30 years.",
   "g": 3,
   "p": 31
  }
 ],
 "treasury-auctions": [
  {
   "q": "How much of a Treasury auction can one bidder win?",
   "a": [
    "Up to 35%",
    "Up to 10%",
    "Up to 50%",
    "Up to 75%"
   ],
   "c": 0,
   "why": "The cap keeps one buyer from cornering the market.",
   "g": 3,
   "p": 32
  }
 ],
 "money-market": [
  {
   "q": "What's the longest that exempt commercial paper can last?",
   "a": [
    "270 days",
    "90 days",
    "180 days",
    "365 days"
   ],
   "c": 0,
   "why": "Longer than that, it would have to be registered with the SEC.",
   "g": 3,
   "p": 33
  },
  {
   "q": "What's the smallest face value of a negotiable CD?",
   "a": [
    "$100,000",
    "$1,000",
    "$10,000",
    "$1 million"
   ],
   "c": 0,
   "why": "That's why they're called jumbo CDs.",
   "g": 3,
   "p": 34
  }
 ],
 "fund-fees": [
  {
   "q": "What's the highest sales charge a mutual fund can have?",
   "a": [
    "8.5%",
    "5%",
    "7%",
    "10%"
   ],
   "c": 0,
   "why": "It's a share of the offering price, not of the NAV.",
   "g": 4,
   "p": 35
  },
  {
   "q": "How high can the 12b-1 fee be on a fund that calls itself no-load?",
   "a": [
    "0.25%",
    "0.75%",
    "1%",
    "8.5%"
   ],
   "c": 0,
   "why": "Above that, it can't use the name no-load.",
   "g": 4,
   "p": 36
  }
 ],
 "fund-discounts": [
  {
   "q": "How long does an investor have to finish a letter of intent?",
   "a": [
    "13 months",
    "90 days",
    "6 months",
    "2 years"
   ],
   "c": 0,
   "why": "It gives the breakpoint discount from the first purchase.",
   "g": 4,
   "p": 37
  }
 ],
 "mutual-funds": [
  {
   "q": "How soon must a mutual fund pay for redeemed shares?",
   "a": [
    "Within 7 days",
    "Within 1 day",
    "Within 30 days",
    "Within 60 days"
   ],
   "c": 0,
   "why": "The price is the next NAV figured after the order.",
   "g": 4,
   "p": 38
  }
 ],
 "reits-and-private-funds": [
  {
   "q": "How much of its taxable income must a REIT pay out?",
   "a": [
    "At least 90%",
    "At least 50%",
    "At least 75%",
    "All of it"
   ],
   "c": 0,
   "why": "In return, the REIT doesn't pay corporate tax on what it pays out.",
   "g": 4,
   "p": 39
  }
 ],
 "retirement-accounts": [
  {
   "q": "At what age can someone take IRA money without the early penalty?",
   "a": [
    "59 1/2",
    "55",
    "62",
    "65"
   ],
   "c": 0,
   "why": "Before that, there's usually a 10% penalty as well as the tax.",
   "g": 5,
   "p": 40
  },
  {
   "q": "How big is the penalty for taking retirement money out early?",
   "a": [
    "10%",
    "5%",
    "20%",
    "25%"
   ],
   "c": 0,
   "why": "It comes on top of the income tax.",
   "g": 5,
   "p": 41
  },
  {
   "q": "At what age do required distributions from a traditional IRA begin?",
   "a": [
    "73",
    "59 1/2",
    "65",
    "70"
   ],
   "c": 0,
   "why": "A Roth IRA has none while its owner is alive.",
   "g": 5,
   "p": 42
  },
  {
   "q": "How long does someone have to finish a rollover they got as a check?",
   "a": [
    "60 days",
    "30 days",
    "90 days",
    "One year"
   ],
   "c": 0,
   "why": "After that, it counts as a withdrawal.",
   "g": 5,
   "p": 43
  }
 ],
 "tax-perk-accounts": [
  {
   "q": "How much can go into Coverdell accounts for one child each year?",
   "a": [
    "$2,000",
    "$1,000",
    "$5,000",
    "$10,000"
   ],
   "c": 0,
   "why": "That's the total from everyone, not from each person.",
   "g": 5,
   "p": 44
  }
 ],
 "measuring-returns": [
  {
   "q": "How long must an investment be held for a long-term gain?",
   "a": [
    "More than one year",
    "At least six months",
    "Exactly one year",
    "More than two years"
   ],
   "c": 0,
   "why": "Long-term gains are usually taxed at a lower rate.",
   "g": 5,
   "p": 45
  },
  {
   "q": "How much net capital loss can someone deduct from other income each year?",
   "a": [
    "$3,000",
    "$1,000",
    "$5,000",
    "$10,000"
   ],
   "c": 0,
   "why": "The rest carries over to later years.",
   "g": 5,
   "p": 46
  },
  {
   "q": "How soon before or after a sale does buying it back make a wash sale?",
   "a": [
    "30 days",
    "10 days",
    "60 days",
    "90 days"
   ],
   "c": 0,
   "why": "The loss can't be used now. It's added to the cost of the new shares.",
   "g": 5,
   "p": 47
  }
 ],
 "customer-money": [
  {
   "q": "How much does SIPC cover for each customer?",
   "a": [
    "$500,000",
    "$100,000",
    "$250,000",
    "$1 million"
   ],
   "c": 0,
   "why": "It covers missing cash and securities when a firm fails, not losses in the market.",
   "g": 6,
   "p": 48
  },
  {
   "q": "How much of SIPC's coverage can be for cash?",
   "a": [
    "$250,000",
    "$100,000",
    "$400,000",
    "$500,000"
   ],
   "c": 0,
   "why": "It's part of the $500,000, not extra.",
   "g": 6,
   "p": 49
  }
 ],
 "money-laundering": [
  {
   "q": "How much cash means a firm must file a CTR?",
   "a": [
    "More than $10,000",
    "More than $3,000",
    "More than $5,000",
    "Exactly $10,000"
   ],
   "c": 0,
   "why": "Several deposits in one day are added together.",
   "g": 6,
   "p": 50
  },
  {
   "q": "At what amount must a firm report suspicious activity?",
   "a": [
    "$5,000 or more",
    "$1,000 or more",
    "$10,000 or more",
    "$25,000 or more"
   ],
   "c": 0,
   "why": "The report is a SAR, and the customer must never be told.",
   "g": 6,
   "p": 51
  }
 ],
 "insider-trading": [
  {
   "q": "How big can the civil penalty for insider trading be?",
   "a": [
    "3 times the profit or avoided loss",
    "The profit or avoided loss",
    "2 times the profit or avoided loss",
    "10 times the profit or avoided loss"
   ],
   "c": 0,
   "why": "Prison time is possible too, in a criminal case.",
   "g": 6,
   "p": 52
  }
 ],
 "records-and-privacy": [
  {
   "q": "How often must a customer with no trades get a statement?",
   "a": [
    "Every quarter",
    "Every week",
    "Every month",
    "Every year"
   ],
   "c": 0,
   "why": "Most firms send them more often when there's activity.",
   "g": 6,
   "p": 53
  },
  {
   "q": "How long must a firm keep written complaints?",
   "a": [
    "4 years",
    "1 year",
    "2 years",
    "10 years"
   ],
   "c": 0,
   "why": "Customer account records are kept for 6 years.",
   "g": 6,
   "p": 55
  }
 ],
 "know-your-customer": [
  {
   "q": "How often must firms ask customers to check their account information?",
   "a": [
    "Every 36 months",
    "Every 6 months",
    "Every 12 months",
    "Every 60 months"
   ],
   "c": 0,
   "why": "Old information leads to bad advice.",
   "g": 6,
   "p": 54
  }
 ],
 "more-violations": [
  {
   "q": "How long can a firm hold a customer's mail without a special reason?",
   "a": [
    "Up to 3 months",
    "Up to 1 week",
    "Up to 1 month",
    "Up to 1 year"
   ],
   "c": 0,
   "why": "Longer holds need a reason such as safety.",
   "g": 6,
   "p": 56
  }
 ],
 "registration": [
  {
   "q": "How long is a passing SIE score good for?",
   "a": [
    "4 years",
    "1 year",
    "2 years",
    "10 years"
   ],
   "c": 0,
   "why": "You need to pass a job exam, such as the Series 7, before it runs out.",
   "g": 7,
   "p": 57
  },
  {
   "q": "How soon must a firm file Form U5 after someone leaves?",
   "a": [
    "Within 30 days",
    "Within 10 days",
    "Within 60 days",
    "Within 90 days"
   ],
   "c": 0,
   "why": "The person gets a copy too.",
   "g": 7,
   "p": 58
  },
  {
   "q": "How long does a felony conviction disqualify someone?",
   "a": [
    "10 years",
    "2 years",
    "5 years",
    "20 years"
   ],
   "c": 0,
   "why": "Some misdemeanors that involve money do too.",
   "g": 7,
   "p": 59
  },
  {
   "q": "How long can someone be out of the business before their registration lapses?",
   "a": [
    "2 years",
    "6 months",
    "1 year",
    "5 years"
   ],
   "c": 0,
   "why": "After that, they have to pass the exams again.",
   "g": 7,
   "p": 60
  }
 ],
 "permanent-record": [
  {
   "q": "How long does someone stay on BrokerCheck after leaving the business?",
   "a": [
    "10 years",
    "1 year",
    "2 years",
    "5 years"
   ],
   "c": 0,
   "why": "People with serious problems can stay on it for good.",
   "g": 7,
   "p": 61
  }
 ],
 "continuing-education": [
  {
   "q": "When is the Regulatory Element due each year?",
   "a": [
    "December 31",
    "January 31",
    "June 30",
    "The person's birthday"
   ],
   "c": 0,
   "why": "Missing it makes a registration inactive.",
   "g": 7,
   "p": 62
  },
  {
   "q": "How long can someone stay in the Maintaining Qualifications Program?",
   "a": [
    "5 years",
    "2 years",
    "3 years",
    "10 years"
   ],
   "c": 0,
   "why": "It lets people come back without taking their exams again.",
   "g": 7,
   "p": 63
  }
 ],
 "gifts-and-side-jobs": [
  {
   "q": "What's the yearly limit on business gifts to one person?",
   "a": [
    "$300",
    "$50",
    "$100",
    "$500"
   ],
   "c": 0,
   "why": "It was $100 until 2026.",
   "g": 7,
   "p": 64
  },
  {
   "q": "How much can a municipal finance professional give an official they can vote for?",
   "a": [
    "$250 an election",
    "$100 an election",
    "$500 an election",
    "$1,000 an election"
   ],
   "c": 0,
   "why": "More than that means a two-year ban on business with that issuer.",
   "g": 7,
   "p": 65
  }
 ],
 "communications": [
  {
   "q": "When can a rep make cold calls?",
   "a": [
    "8 a.m. to 9 p.m.",
    "7 a.m. to 8 p.m.",
    "9 a.m. to 5 p.m.",
    "9 a.m. to 9 p.m."
   ],
   "c": 0,
   "why": "It's the time where the person being called lives.",
   "g": 7,
   "p": 66
  },
  {
   "q": "How many retail investors make a message a retail communication?",
   "a": [
    "More than 25 in 30 days",
    "More than 10 in 30 days",
    "More than 25 in a year",
    "More than 100 in 30 days"
   ],
   "c": 0,
   "why": "To 25 or fewer, it's correspondence.",
   "g": 7,
   "p": 67
  }
 ],
 "complaints-and-arbitration": [
  {
   "q": "How long after an event can someone file for FINRA arbitration?",
   "a": [
    "6 years",
    "1 year",
    "2 years",
    "10 years"
   ],
   "c": 0,
   "why": "After that, the claim is too old.",
   "g": 7,
   "p": 68
  },
  {
   "q": "How soon must a firm pay an arbitration award?",
   "a": [
    "Within 30 days",
    "Within 10 days",
    "Within 60 days",
    "Within 6 months"
   ],
   "c": 0,
   "why": "Awards are final and binding.",
   "g": 7,
   "p": 69
  }
 ],
 "finra-discipline": [
  {
   "q": "How long does someone have to answer a FINRA complaint?",
   "a": [
    "25 days",
    "5 days",
    "10 days",
    "60 days"
   ],
   "c": 0,
   "why": "They have the same 25 days to appeal a decision.",
   "g": 7,
   "p": 70
  }
 ]
};
