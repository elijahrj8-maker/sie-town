// The rules of the four games: term match, trading floor, chart lab and boss battles. No page code here. Tested by studio/test_games.js.
window.GAMES = (function () {
  "use strict";
  function lessonOf(key) { return key.slice(0, key.lastIndexOf(":")); }
  function lastWrong(st, key) { return !!st.a[key] && st.a[key][0].slice(-1) === "0"; }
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
    SECONDS: 60, PENALTY: 3, ROWS: 5, FRESH: 3,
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
      return { deck: deck.slice(match.ROWS), left: up.slice(), right: LEARN.shuffle(up.slice(), rnd), score: 0, missed: [] };
    },
    pick: function (g, l, r, rnd) {
      var k = g.left[l];
      if (!k || !g.right[r]) return null;
      if (g.right[r] !== k) { if (g.missed.indexOf(k) < 0) g.missed.push(k); return "miss"; }
      g.left[l] = g.right[r] = null;
      g.score += 1;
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
    tip: function (ms) { return 10 + Math.round(10 * Math.max(0, 1 - ms / floor.RUSH)); },
    stars: function (right) { return right >= 8 ? 3 : right >= 6 ? 2 : right >= 4 ? 1 : 0; }
  };

  // ---------------------------------------------------------------- boss battles: one for each exam section
  var boss = {
    HP: 10, HEARTS: 3,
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
    state: function (f) { return f.hp <= 0 ? "win" : f.hearts <= 0 ? "lose" : "on"; }
  };

  // ---------------------------------------------------------------- chart lab: real math behind the sliders
  function bond(coupon, rate, years) {                  // price of a $1,000 bond that pays twice a year
    var c = coupon * 5, r = rate / 200, n = years * 2, f = Math.pow(1 + r, -n);
    return (r ? c * (1 - f) / r : c * n) + 1000 * f;
  }
  function option(what, strike, premium, price, cost) { // profit or loss at expiration, for 100 shares
    var call = Math.max(0, price - strike), put = Math.max(0, strike - price);
    var each = { "buy call": call - premium, "sell call": premium - call, "buy put": put - premium, "sell put": premium - put,
      "covered call": price - cost + premium - call, "protective put": price - cost - premium + put }[what];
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
    return option(v.set.what, v.set.strike, v.set.premium, x, v.set.cost);
  }
  var RATE = [1, 10, .25], PRICE = [0, 100, 1];
  var LEVELS = [
    { id: "b1", lab: "bond", lesson: "bond-prices", vary: "rate", set: { coupon: 5, years: 10 }, slider: RATE, start: 5, answer: 7, name: "Rates go up",
      goal: "This bond pays 5%. Move the market rate until its price drops below $900.", ok: function (p) { return p < 900; }, why: "New bonds pay more now, so nobody will pay full price for this one. Rates up, prices down." },
    { id: "b2", lab: "bond", lesson: "bond-prices", vary: "rate", set: { coupon: 5, years: 10 }, slider: RATE, start: 5, answer: 3, name: "Sell at a premium",
      goal: "Same bond. Now get its price above $1,100.", ok: function (p) { return p > 1100; }, why: "When new bonds pay less than 5%, this one looks great, so it sells for more than $1,000." },
    { id: "b3", lab: "bond", lesson: "bond-yields", vary: "rate", set: { coupon: 6, years: 20 }, slider: RATE, start: 9, answer: 6, name: "Find par",
      goal: "This bond pays 6%. Find the market rate where it's worth exactly $1,000.", ok: function (p) { return Math.abs(p - 1000) < .5; }, why: "When the coupon matches the market rate, the bond trades at par, and its yield equals its coupon." },
    { id: "b4", lab: "bond", lesson: "bond-prices", vary: "years", set: { coupon: 5, rate: 7 }, slider: [1, 30, 1], start: 2, answer: 25, name: "The long wait",
      goal: "Rates jumped to 7%. Find a maturity where a 5% bond loses more than $200.", ok: function (p) { return p < 800; }, why: "The longer you're stuck with small payments, the more the price falls. Long bonds have the most interest rate risk." },
    { id: "b5", lab: "bond", lesson: "bond-prices", vary: "coupon", set: { rate: 7, years: 20 }, slider: [0, 10, .5], start: 7, answer: 0, name: "Rock bottom",
      goal: "Find the coupon that sinks this 20-year bond below $300.", ok: function (p) { return p < 300; }, why: "A zero-coupon bond pays nothing until the end, so it sells at a deep discount and swings the most when rates move." },
    { id: "o1", lab: "option", lesson: "call-options", set: { what: "buy call", strike: 50, premium: 3 }, slider: PRICE, start: 40, answer: 53, name: "Break even on a call",
      goal: "You paid $3 a share for a 50 call. Find the stock price where you break even.", ok: function (p) { return p === 0; }, why: "Call up: strike plus premium. 50 + 3 = 53." },
    { id: "o2", lab: "option", lesson: "call-options", set: { what: "buy call", strike: 50, premium: 3 }, slider: PRICE, start: 53, answer: 60, name: "Cash in",
      goal: "Same call. Move the stock until you've made exactly $700.", ok: function (p) { return p === 700; }, why: "At $60 the option is worth $10 a share. Take away the $3 you paid, and that's $7 times 100 shares." },
    { id: "o3", lab: "option", lesson: "call-options", set: { what: "sell call", strike: 50, premium: 3 }, slider: PRICE, start: 45, answer: 80, name: "The naked call",
      goal: "You sold a 50 call for $3, and you don't own the stock. Find a price where you lose more than $2,000.", ok: function (p) { return p < -2000; }, why: "The most you can make is $300, and there's no limit on the loss. That's why naked calls are the riskiest option trade." },
    { id: "o4", lab: "option", lesson: "put-options", set: { what: "buy put", strike: 50, premium: 4 }, slider: PRICE, start: 60, answer: 46, name: "Break even on a put",
      goal: "You paid $4 a share for a 50 put. Find the stock price where you break even.", ok: function (p) { return p === 0; }, why: "Put down: strike minus premium. 50 - 4 = 46." },
    { id: "o5", lab: "option", lesson: "put-options", set: { what: "buy put", strike: 50, premium: 4 }, slider: PRICE, start: 46, answer: 0, name: "The perfect crash",
      goal: "What's the most this put can ever make? Move the stock there.", ok: function (p) { return p === 4600; }, why: "A stock can't fall below zero, so the most is 50 - 4 = $46 a share, or $4,600." },
    { id: "o6", lab: "option", lesson: "covered-calls-protective-puts", set: { what: "covered call", strike: 55, premium: 2, cost: 50 }, slider: PRICE, start: 45, answer: 55, name: "Hit the ceiling",
      goal: "You own the stock at $50 and sold a 55 call for $2. Find the lowest price that earns the most you can make.", ok: function (p, x) { return x === 55; }, why: "Above $55 your shares get called away. $5 of growth plus the $2 premium is $700, and that's the cap." },
    { id: "o7", lab: "option", lesson: "covered-calls-protective-puts", set: { what: "protective put", strike: 45, premium: 2, cost: 50 }, slider: PRICE, start: 55, answer: 10, name: "Insurance pays off",
      goal: "You own the stock at $50 and bought a 45 put for $2. Crash the stock below $20 and watch your loss.", ok: function (p, x) { return x < 20; }, why: "The loss stops at $700, because the put lets you sell at $45 however low the stock goes." },
    { id: "m1", lab: "margin", lesson: "margin", set: { shares: 100, debit: 5000 }, slider: [20, 200, 1], start: 100, answer: 60, name: "Margin call!",
      goal: "You bought 100 shares at $100 and borrowed $5,000 of it. Drop the price until you get a margin call.", ok: function (p) { return p.call; }, why: "Under 25% equity, you have to add money or stock. If you don't, the firm can sell your shares without asking." },
    { id: "m2", lab: "margin", lesson: "margin", set: { shares: 100, debit: 5000 }, slider: [20, 200, 1], start: 100, answer: 50, name: "Wiped out",
      goal: "Find the price where all of your own money is gone.", ok: function (p) { return p.equity === 0; }, why: "The stock fell 50%, but you lost 100%. Borrowing doubled the damage." },
    { id: "m3", lab: "margin", lesson: "margin", set: { shares: 100, debit: 5000 }, slider: [20, 200, 1], start: 100, answer: 150, name: "Double up",
      goal: "Now double your $5,000. How far does the stock have to climb?", ok: function (p) { return p.equity >= 10000; }, why: "A 50% rise doubled your money. Borrowing works in both directions." }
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
      badge("lab", "Chart champ", "Solve all " + lab.LEVELS.length + " chart puzzles", lab.LEVELS.every(function (v) { return solved.indexOf(v.id) >= 0; }), { icon: "progress" }),
      badge("match", "Quick match", "Match 12 pairs in one minute", top("match") >= 12, { icon: "clock" }),
      badge("floor", "Big tipper", "Earn $120 in one shift", top("floor") >= 120, { who: "grandma" }),
      badge("exam", "Passing grade", "Pass a practice exam", exam && Array.isArray(exam.past) && exam.past.some(function (p) { return p && p.percent >= 70; }), { icon: "exam" })
    ]);
  }
  return { match: match, floor: floor, boss: boss, lab: lab, best: best, win: win, wins: wins, badges: badges };
})();
