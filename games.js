// The rules of the four games: term match, trading floor, chart lab and boss battles. No page code here. Tested by studio/test_games.js.
window.GAMES = (function () {
  "use strict";
  function lessonOf(key) { return key.slice(0, key.lastIndexOf(":")); }
  var lastWrong = LEARN.wrong;
  function started(st, bests) {
    var on = {};
    Object.keys(st.a).forEach(function (k) { on[lessonOf(k)] = 1; });
    Object.keys(bests).forEach(function (id) { on[id] = 1; });
    return on;
  }
  function byRank(list, rank, rnd) { return LEARN.shuffle(list, rnd).sort(function (a, b) { return rank(a) - rank(b); }); }
  function kind(id, letter) { return LEARN.items(id).filter(function (k) { return k.indexOf(id + ":" + letter) === 0; }); }

  // ---------------------------------------------------------------- term match: pair five terms with their meanings before time runs out
  var match = {
    SECONDS: 60, PENALTY: 3, ROWS: 5, FRESH: 3, CALM: 15, STREAK: 5, BACK: 5,
    deck: function (st, bests, section, rnd) {          // section -1 means all of them
      var on = started(st, bests), names = {}, keys = [];
      (section < 0 ? LEARN.order() : SECTIONS[section].lessons).forEach(function (id) { keys = keys.concat(kind(id, "t")); });
      return byRank(keys, function (k) { return lastWrong(st, k) ? 0 : on[lessonOf(k)] ? 1 : 2; }, rnd).filter(function (k) {
        var name = match.term(k)[0].toLowerCase(), first = !names[name];
        names[name] = 1;
        return first;
      });
    },
    term: function (k) { return LESSONS[lessonOf(k)].terms[Number(k.slice(k.lastIndexOf("t") + 1))]; },
    start: function (deck, rnd) {
      var up = deck.slice(0, match.ROWS);
      return { deck: deck.slice(match.ROWS), left: up.slice(), right: LEARN.shuffle(up.slice(), rnd), score: 0, run: 0, missed: [] };
    },
    calm: function (deck) { return deck.slice(0, match.CALM); },                       // a set to play without the clock
    bonus: function (g) { return g.run && g.run % match.STREAK === 0 ? match.BACK : 0; },      // seconds you win back after five in a row
    pick: function (g, l, r, rnd) {
      var k = g.left[l];
      if (!k || !g.right[r]) return null;
      if (g.right[r] !== k) { if (g.missed.indexOf(k) < 0) g.missed.push(k); g.run = 0; return "miss"; }
      g.left[l] = g.right[r] = null;
      g.score += 1;
      g.run += 1;
      function gaps(side) { return side.map(function (_, i) { return i; }).filter(function (i) { return !side[i]; }); }
      if (gaps(g.left).length >= match.FRESH && g.deck.length) {        // several new pairs at once, so none is given away
        var add = g.deck.splice(0, match.FRESH), a = gaps(g.left), b = LEARN.shuffle(gaps(g.right), rnd);
        add.forEach(function (x, i) { g.left[a[i]] = x; g.right[b[i]] = x; });
      }
      return "hit";
    },
    over: function (g) { return !g.deck.length && g.left.every(function (k) { return !k; }); }
  };

  // ---------------------------------------------------------------- trading floor: eight customers, one right answer each
  var floor = {
    CUSTOMERS: 8, RUSH: 20000,
    shift: function (st, now, rnd) {
      var on = started(st, {}), used = {}, keys = LEARN.order().reduce(function (all, id) { return all.concat(kind(id, "f")); }, []);
      var got = byRank(keys, function (k) { return lastWrong(st, k) ? 0 : st.a[k] ? 3 : on[lessonOf(k)] ? 1 : 2; }, rnd).filter(function (k) {
        var fresh = !used[lessonOf(k)];
        used[lessonOf(k)] = 1;
        return fresh;
      }).slice(0, floor.CUSTOMERS);
      return LEARN.shuffle(got, rnd);
    },
    TITLES: [[0, "Trainee"], [150, "Junior broker"], [400, "Broker"], [800, "Senior broker"], [1500, "Floor manager"], [2500, "Partner"], [4000, "Chair of the board"]],
    tip: function (ms, run) { var t = 10 + Math.round(10 * Math.max(0, 1 - ms / floor.RUSH)); return run >= 3 ? Math.round(t * 1.5) : t; },       // run = happy customers in a row
    title: function (total) {                          // your job, from all the tips you've ever earned
      var i = floor.TITLES.length - 1;
      while (total < floor.TITLES[i][0]) i -= 1;
      var n = floor.TITLES[i + 1];
      return { name: floor.TITLES[i][1], from: floor.TITLES[i][0], next: n ? { name: n[1], need: n[0] } : null };
    },
    stars: function (right) { return right >= 8 ? 3 : right >= 6 ? 2 : right >= 4 ? 1 : 0; }
  };

  // ---------------------------------------------------------------- boss battles: one for each exam section
  var boss = {
    HP: 10, HEARTS: 3, RUSH_HP: 5,
    BOSSES: [                                           // poses: waiting, hit, when you miss, beaten
      { who: "mayor", name: "Baron Bubble", idle: "cross", hit: "shock", happy: "joy", down: "sad", hello: "My market only goes up! Prove you know better.", won: "Pop! There goes the bubble.", lost: "Up, up, up! Better luck next time." },
      { who: "red", name: "Red the Swindler", idle: "evil", hit: "scream", happy: "talk", down: "cross", hello: "Psst. Everything I sell is totally safe. Trust me.", won: "Fine! No sale today.", lost: "Thanks for the money, sucker!" },
      { who: "teacher", name: "Professor Margin", idle: "think", hit: "shock", happy: "joy", down: "nod", hello: "Orders, accounts, rules. I know them all. Do you?", won: "Well done. Class dismissed.", lost: "See me after class." },
      { who: "principal", name: "Principal Stone", idle: "cross", hit: "stop", happy: "point", down: "nod", hello: "Nobody passes my office without knowing the rules.", won: "You may go. Nicely done.", lost: "Detention. Read the rules again." }
    ],
    start: function (section, st, bests, rnd) {
      var ids = LEARN.shuffle(SECTIONS[section].lessons.filter(function (id) { return id !== "exam-day"; }), rnd), all = [], piles, i, any = true;
      piles = ids.map(function (id) {
        var keys = LEARN.items(id).map(function (k) { return [rnd() + (/:t\d+$/.test(k) ? .6 : 0), k]; }).sort(function (a, b) { return a[0] - b[0]; });      // fewer plain definitions
        return keys.map(function (x) { return x[1]; });
      });
      var missed = LEARN.shuffle([].concat.apply([], piles).filter(function (k) { return lastWrong(st, k); }), rnd).slice(0, 5);
      for (i = 0; any && all.length < 24; i++) {
        any = false;
        piles.forEach(function (p) { if (p[i]) { any = true; if (missed.indexOf(p[i]) < 0) all.push(p[i]); } });
      }
      return { section: section, hp: boss.HP, hearts: boss.HEARTS, run: 0, queue: missed.concat(all), missed: [] };
    },
    answer: function (f, right) {                       // how much damage that did
      var k = f.queue.shift(), hit;
      if (!right) {
        f.hearts -= 1;
        f.run = 0;
        f.queue.splice(3, 0, k);
        if (f.missed.indexOf(k) < 0) f.missed.push(k);
        return 0;
      }
      f.run += 1;
      hit = f.run >= 3 ? 2 : 1;
      f.hp = Math.max(0, f.hp - hit);
      return hit;
    },
    state: function (f) { return f.hp <= 0 ? (f.later && f.later.length ? "next" : "win") : f.hearts <= 0 ? "lose" : "on"; },
    rush: function (st, bests, rnd) {                   // all four bosses, half the health each, and one set of hearts
      var all = boss.BOSSES.map(function (_, i) { return boss.start(i, st, bests, rnd); }), f = all[0];
      f.hp = boss.RUSH_HP;
      f.later = all.slice(1).map(function (x) { return x.queue; });
      return f;
    },
    advance: function (f) { f.section += 1; f.hp = boss.RUSH_HP; f.queue = f.later.shift(); },
    half: function (f, q, rnd) {                        // fifty-fifty: two wrong choices to take away, once a fight
      if (f.helped) return null;
      f.helped = true;
      return LEARN.shuffle(q.a.map(function (_, i) { return i; }).filter(function (i) { return i !== q.c; }), rnd).slice(0, 2);
    }
  };

  // ---------------------------------------------------------------- chart lab: real math behind the sliders
  function bond(coupon, rate, years) {                  // price of a $1,000 bond that pays twice a year
    var c = coupon * 5, r = rate / 200, n = years * 2, f = Math.pow(1 + r, -n);
    return (r ? c * (1 - f) / r : c * n) + 1000 * f;
  }
  function option(what, strike, premium, price, cost, high) {       // profit or loss at expiration, for 100 shares. high = the strike you sold in a spread
    var call = Math.max(0, price - strike), put = Math.max(0, strike - price);
    var each = { "buy call": call - premium, "sell call": premium - call, "buy put": put - premium, "sell put": premium - put,
      "covered call": price - cost + premium - call, "protective put": price - cost - premium + put,
      "long straddle": call + put - premium, "short straddle": premium - call - put, "call spread": call - Math.max(0, price - high) - premium }[what];
    return Math.round(each * 100);
  }
  function margin(shares, price, debit) {
    var value = shares * price, equity = value - debit, percent = value ? 100 * equity / value : 0;
    return { value: value, equity: equity, percent: percent, call: percent < 25 };
  }
  // v = the slider's value. set = what stays the same. The slider is [lowest, highest, step].
  function at(v, x) {
    if (v.lab === "bond") { var s = Object.assign({}, v.set); s[v.vary] = x; return bond(s.coupon, s.rate, s.years); }
    if (v.lab === "margin") return margin(v.set.shares, x, v.set.debit);
    return option(v.set.what, v.set.strike, v.set.premium, x, v.set.cost, v.set.high);
  }
  var RATE = [1, 10, .25], PRICE = [0, 100, 1];
  var LEVELS = [
    { id: "b1", lab: "bond", lesson: "bond-prices", vary: "rate", set: { coupon: 5, years: 10 }, slider: RATE, start: 5, answer: 7, name: "Rates go up",
      guess: ["If new bonds start paying 7%, what happens to this one's price?", ["It goes up", "It goes down"], 1],
      goal: "This bond pays 5%. Move the market rate until its price drops below $900.", ok: function (p) { return p < 900; }, why: "New bonds pay more now, so nobody will pay full price for this one. Rates up, prices down." },
    { id: "b2", lab: "bond", lesson: "bond-prices", vary: "rate", set: { coupon: 5, years: 10 }, slider: RATE, start: 5, answer: 3, name: "Sell at a premium",
      guess: ["To push the price above $1,000, which way should rates go?", ["Up", "Down"], 1],
      goal: "Same bond. Now get its price above $1,100.", ok: function (p) { return p > 1100; }, why: "When new bonds pay less than 5%, this one looks great, so it sells for more than $1,000." },
    { id: "b3", lab: "bond", lesson: "bond-yields", vary: "rate", set: { coupon: 6, years: 20 }, slider: RATE, start: 9, answer: 6, name: "Find par",
      guess: ["When is it worth exactly $1,000?", ["When the market pays more than 6%", "When the market pays 6%", "When the market pays less than 6%"], 1],
      goal: "This bond pays 6%. Find the market rate where it's worth exactly $1,000.", ok: function (p) { return Math.abs(p - 1000) < .5; }, why: "When the coupon matches the market rate, the bond trades at par, and its yield equals its coupon." },
    { id: "b4", lab: "bond", lesson: "bond-prices", vary: "years", set: { coupon: 5, rate: 7 }, slider: [1, 30, 1], start: 2, answer: 25, name: "The long wait",
      guess: ["Which bond loses more when rates jump?", ["A 2-year bond", "A 25-year bond"], 1],
      goal: "Rates jumped to 7%. Find a maturity where a 5% bond loses more than $200.", ok: function (p) { return p < 800; }, why: "The longer you're stuck with small payments, the more the price falls. Long bonds have the most interest rate risk." },
    { id: "b5", lab: "bond", lesson: "bond-prices", vary: "coupon", set: { rate: 7, years: 20 }, slider: [0, 10, .5], start: 7, answer: 0, name: "Rock bottom",
      guess: ["Which bond sinks the most?", ["One with a high coupon", "One with no coupon"], 1],
      goal: "Find the coupon that sinks this 20-year bond below $300.", ok: function (p) { return p < 300; }, why: "A zero-coupon bond pays nothing until the end, so it sells at a deep discount and swings the most when rates move." },
    { id: "b6", lab: "bond", lesson: "bond-yields", vary: "rate", set: { coupon: 5, years: 10 }, slider: RATE, start: 5, answer: 6, name: "What does it really pay?",
      guess: ["The bond sells below par. Is its yield above or below its 5% coupon?", ["Above", "Below"], 0],
      goal: "This 5% bond has 10 years left and sells for about $926. Move the rate until the price matches. That's its yield to maturity.", ok: function (p, x) { return Math.abs(p - 925.6) < 1; }, why: "You pay $926 and get $1,000 back, so you earn more than the 5% coupon. Below par, the yield is above the coupon." },
    { id: "b7", lab: "bond", lesson: "bond-prices", vary: "years", set: { coupon: 5, rate: 7 }, slider: [1, 30, 1], start: 20, answer: 2, name: "Short and calm",
      guess: ["Which bond barely moves when rates jump?", ["A short one", "A long one"], 0],
      goal: "Rates jumped to 7% again. Find a 5% bond that loses less than $50.", ok: function (p, x) { return p > 950; }, why: "You get your $1,000 back soon, so a couple of low payments hardly matter. Short bonds are the calm ones." },
    { id: "b8", lab: "bond", lesson: "bond-prices", vary: "coupon", set: { rate: 7, years: 10 }, slider: [0, 10, .5], start: 4, answer: 7, name: "Set the coupon",
      guess: ["A new bond sells at par when its coupon is:", ["Below the market rate", "The same as the market rate", "Above the market rate"], 1],
      goal: "New bonds like yours pay 7%. Which coupon lets you sell your new bond for exactly $1,000?", ok: function (p, x) { return Math.abs(p - 1000) < .5; }, why: "Issuers set the coupon close to the market rate, so new bonds start out at about par." },
    { id: "o1", lab: "option", lesson: "call-options", set: { what: "buy call", strike: 50, premium: 3 }, slider: PRICE, start: 40, answer: 53, name: "Break even on a call",
      guess: ["Where do you break even?", ["Above the strike", "At the strike", "Below the strike"], 0],
      goal: "You paid $3 a share for a 50 call. Find the stock price where you break even.", ok: function (p) { return p === 0; }, why: "Call up: strike plus premium. 50 + 3 = 53." },
    { id: "o2", lab: "option", lesson: "call-options", set: { what: "buy call", strike: 50, premium: 3 }, slider: PRICE, start: 53, answer: 60, name: "Cash in",
      guess: ["What happens to your profit as the stock climbs?", ["It stops at $300", "It keeps growing"], 1],
      goal: "Same call. Move the stock until you've made exactly $700.", ok: function (p) { return p === 700; }, why: "At $60 the option is worth $10 a share. Take away the $3 you paid, and that's $7 times 100 shares." },
    { id: "o3", lab: "option", lesson: "call-options", set: { what: "sell call", strike: 50, premium: 3 }, slider: PRICE, start: 45, answer: 80, name: "The naked call",
      guess: ["What's the most you could lose?", ["$300", "$5,000", "There's no limit"], 2],
      goal: "You sold a 50 call for $3, and you don't own the stock. Find a price where you lose more than $2,000.", ok: function (p) { return p < -2000; }, why: "The most you can make is $300, and there's no limit on the loss. That's why naked calls are the riskiest option trade." },
    { id: "o4", lab: "option", lesson: "put-options", set: { what: "buy put", strike: 50, premium: 4 }, slider: PRICE, start: 60, answer: 46, name: "Break even on a put",
      guess: ["Where do you break even?", ["Above the strike", "Below the strike"], 1],
      goal: "You paid $4 a share for a 50 put. Find the stock price where you break even.", ok: function (p) { return p === 0; }, why: "Put down: strike minus premium. 50 - 4 = 46." },
    { id: "o5", lab: "option", lesson: "put-options", set: { what: "buy put", strike: 50, premium: 4 }, slider: PRICE, start: 46, answer: 0, name: "The perfect crash",
      guess: ["What's the best thing that could happen to you?", ["The stock doubles", "The stock goes to zero"], 1],
      goal: "What's the most this put can ever make? Move the stock there.", ok: function (p) { return p === 4600; }, why: "A stock can't fall below zero, so the most is 50 - 4 = $46 a share, or $4,600." },
    { id: "o6", lab: "option", lesson: "covered-calls-protective-puts", set: { what: "covered call", strike: 55, premium: 2, cost: 50 }, slider: PRICE, start: 45, answer: 55, name: "Hit the ceiling",
      guess: ["If the stock soars to $100, what do you earn?", ["More and more", "The same as at $55"], 1],
      goal: "You own the stock at $50 and sold a 55 call for $2. Find the lowest price that earns the most you can make.", ok: function (p, x) { return x === 55; }, why: "Above $55 your shares get called away. $5 of growth plus the $2 premium is $700, and that's the cap." },
    { id: "o7", lab: "option", lesson: "covered-calls-protective-puts", set: { what: "protective put", strike: 45, premium: 2, cost: 50 }, slider: PRICE, start: 55, answer: 10, name: "Insurance pays off",
      guess: ["How much can you lose if the stock goes to zero?", ["All of it", "A fixed amount"], 1],
      goal: "You own the stock at $50 and bought a 45 put for $2. Crash the stock below $20 and watch your loss.", ok: function (p, x) { return x < 20; }, why: "The loss stops at $700, because the put lets you sell at $45 however low the stock goes." },
    { id: "o8", lab: "option", lesson: "put-options", set: { what: "sell put", strike: 50, premium: 4 }, slider: PRICE, start: 70, answer: 50, name: "The seller's side",
      guess: ["You sold a put. What do you hope the stock does?", ["Stays at $50 or higher", "Falls hard"], 0],
      goal: "You sold a 50 put for $4. Find the lowest stock price where you still keep the whole $400.", ok: function (p, x) { return x === 50; }, why: "At $50 or more, nobody uses the put, and you keep the premium. That's the most a seller can make." },
    { id: "o9", lab: "option", lesson: "put-options", set: { what: "sell put", strike: 50, premium: 4 }, slider: PRICE, start: 50, answer: 0, name: "The seller's nightmare",
      guess: ["When does a put seller lose the most?", ["The stock goes to zero", "The stock doubles"], 0],
      goal: "Same put. What's the most you can lose? Move the stock there.", ok: function (p, x) { return p === -4600; }, why: "You'd have to buy worthless stock at $50. You keep the $4, so the loss is $46 a share." },
    { id: "o10", lab: "option", lesson: "straddles-and-spreads", set: { what: "long straddle", strike: 50, premium: 5 }, slider: PRICE, start: 50, answer: 55, name: "A bet on drama",
      guess: ["You own a call and a put at the same strike. What do you need?", ["A big move, up or down", "A quiet stock"], 0],
      goal: "You bought a 50 call and a 50 put for $5 in all. Find a price where you break even.", ok: function (p, x) { return p === 0; }, why: "Add the $5 for one side and subtract it for the other: $55 and $45. In between, you lose." },
    { id: "o11", lab: "option", lesson: "straddles-and-spreads", set: { what: "short straddle", strike: 50, premium: 5 }, slider: PRICE, start: 70, answer: 50, name: "A bet on boredom",
      guess: ["You sold a call and a put. What do you need now?", ["A big move", "A quiet stock"], 1],
      goal: "You sold both for $5 in all. Find the one price where you keep every dollar.", ok: function (p, x) { return p === 500; }, why: "Only at $50 are both options worthless. A big move either way hurts, and there's no limit if the stock soars." },
    { id: "o12", lab: "option", lesson: "straddles-and-spreads", set: { what: "call spread", strike: 50, premium: 3, high: 60 }, slider: PRICE, start: 45, answer: 60, name: "Capped on purpose",
      guess: ["You bought the 50 call and sold the 60 call. What happens above $60?", ["Your profit stops growing", "Your profit takes off"], 0],
      goal: "The two calls cost you $3 in all. Find the lowest price that earns the most you can make.", ok: function (p, x) { return x === 60; }, why: "The strikes are $10 apart, and you paid $3, so the most is $7 a share. The 60 call you sold takes everything above that." },
    { id: "o13", lab: "option", lesson: "covered-calls-protective-puts", set: { what: "covered call", strike: 55, premium: 2, cost: 50 }, slider: PRICE, start: 60, answer: 48, name: "A little cushion",
      guess: ["You collected $2 for the call. What does that do to your break-even?", ["Lowers it", "Raises it"], 0],
      goal: "You own the stock at $50 and sold a 55 call for $2. How far can it fall before you lose money?", ok: function (p, x) { return p === 0; }, why: "50 - 2 = 48. The premium pays for the first $2 of the fall." },
    { id: "m1", lab: "margin", lesson: "margin", set: { shares: 100, debit: 5000 }, slider: [20, 200, 1], start: 100, answer: 60, name: "Margin call!",
      guess: ["If the stock falls 40%, your own money falls by:", ["40%", "More than 40%"], 1],
      goal: "You bought 100 shares at $100 and borrowed $5,000 of it. Drop the price until you get a margin call.", ok: function (p) { return p.call; }, why: "Under 25% equity, you have to add money or stock. If you don't, the firm can sell your shares without asking." },
    { id: "m2", lab: "margin", lesson: "margin", set: { shares: 100, debit: 5000 }, slider: [20, 200, 1], start: 100, answer: 50, name: "Wiped out",
      guess: ["You put in half the money. How far must the stock fall to wipe you out?", ["All the way to zero", "By half"], 1],
      goal: "Find the price where all of your own money is gone.", ok: function (p) { return p.equity === 0; }, why: "The stock fell 50%, but you lost 100%. Borrowing doubled the damage." },
    { id: "m3", lab: "margin", lesson: "margin", set: { shares: 100, debit: 5000 }, slider: [20, 200, 1], start: 100, answer: 150, name: "Double up",
      guess: ["How far must the stock rise to double your money?", ["50%", "100%"], 0],
      goal: "Now double your $5,000. How far does the stock have to climb?", ok: function (p) { return p.equity >= 10000; }, why: "A 50% rise doubled your money. Borrowing works in both directions." },
    { id: "m4", lab: "margin", lesson: "margin", set: { shares: 200, debit: 6000 }, slider: [20, 100, 1], start: 60, answer: 40, name: "On the edge",
      guess: ["As the stock falls, what happens to the loan?", ["It shrinks too", "It stays the same"], 1],
      goal: "You own 200 shares and owe $6,000. Find the lowest price with no margin call.", ok: function (p, x) { return x === 40; }, why: "$6,000 / 0.75 = $8,000 of stock, and that's $40 a share. One dollar lower, and the phone rings." }
  ];
  var lab = { bond: bond, option: option, margin: margin, at: at, LEVELS: LEVELS, won: function (v, x) { return v.ok(at(v, x), x); } };

  // ---------------------------------------------------------------- best scores and wins, kept with the other learning data
  function record(st, game) {
    var g = st.games[game];
    return st.games[game] = g && typeof g === "object" && !Array.isArray(g) ? g : {};
  }
  function best(st, game, score) {                      // true for a new record
    var g = record(st, game), old = g.best > 0 ? g.best : 0;
    g.best = Math.max(old, score);
    g.plays = (g.plays > 0 ? g.plays : 0) + 1;
    return score > old;
  }
  function earned(st, game) { var g = st.games[game]; return g && g.total > 0 ? g.total : g && g.best > 0 ? g.best : 0; }     // all the tips so far
  function earn(st, game, n) { var t = earned(st, game) + n; return record(st, game).total = t; }
  function wins(st, game) { var g = st.games[game]; return g && Array.isArray(g.won) ? g.won.slice() : []; }
  function win(st, game, id) {                          // true the first time
    var list = wins(st, game), first = list.indexOf(id) < 0;
    if (first) record(st, game).won = list.concat(id);
    return first;
  }

  // ---------------------------------------------------------------- badges: worked out from what's already saved, so none can get lost
  function longest(days) {                              // study days in a row, forgiving one missed day, like the streak
    var most = 0, run = 0, d = days.slice().sort(function (a, b) { return a - b; });
    d.forEach(function (x, i) { run = i && x - d[i - 1] <= 2 ? run + 1 : 1; most = Math.max(most, run); });
    return most;
  }
  function badges(st, bests, exam) {
    var ids = LEARN.order(), passed = ids.filter(function (id) { return bests[id] >= LEARN.PASS; }).length, half = Math.ceil(ids.length / 2), beaten = wins(st, "boss"), solved = wins(st, "lab");
    function top(game) { var g = st.games[game]; return g && g.best > 0 ? g.best : 0; }
    function badge(id, name, how, got, pic) { return Object.assign({ id: id, name: name, how: how, got: !!got }, pic); }
    return [
      badge("first", "First stop", "Pass your first lesson", passed, { icon: "town" }),
      badge("half", "Halfway there", "Pass " + half + " lessons", passed >= half, { icon: "star" }),
      badge("town", "Whole town", "Pass all " + ids.length + " lessons", passed === ids.length, { icon: "crown" }),
      badge("week", "Strong week", "Study 7 days in a row", longest(st.days) >= 7, { icon: "sun" })
    ].concat(boss.BOSSES.map(function (b, i) { return badge("boss" + i, b.name, "Win the battle for " + SECTIONS[i].name.toLowerCase(), beaten.indexOf(String(i)) >= 0, { who: b.who }); }), [
      badge("lab", "Chart champ", "Solve 15 chart puzzles", solved.length >= 15, { icon: "progress" }),
      badge("match", "Quick match", "Match 12 pairs in one minute", top("match") >= 12, { icon: "clock" }),
      badge("floor", "Big tipper", "Earn $120 in one shift", top("floor") >= 120, { who: "grandma" }),
      badge("exam", "Passing grade", "Pass a practice exam", exam && Array.isArray(exam.past) && exam.past.some(function (p) { return p && p.percent >= 70; }), { icon: "exam" })
    ]);
  }
  return { match: match, floor: floor, boss: boss, lab: lab, earn: earn, earned: earned, best: best, win: win, wins: wins, badges: badges };
})();
