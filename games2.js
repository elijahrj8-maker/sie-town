// The rules of the newer games: quick sort, put it in order, red flag inbox, order desk and quick math, and which one each lesson has.
// No page code here. Tested by studio/test_more.js. The cards and messages come from rounds.js.
(function () {
  "use strict";
  var G = window.GAMES, R = window.ROUNDS || { sort: {}, steps: {}, mail: {}, play: {} };
  function idOf(key) { return key.slice(0, key.lastIndexOf(":")); }
  var lastWrong = LEARN.wrong;
  function started(st, bests) { var on = {}; Object.keys(st.a).forEach(function (k) { on[idOf(k)] = 1; }); Object.keys(bests).forEach(function (id) { on[id] = 1; }); return on; }
  function byRank(list, rank, rnd) { return LEARN.shuffle(list.slice(), rnd).sort(function (a, b) { return rank(a) - rank(b); }); }
  function inPart(part) { return part < 0 ? LEARN.order() : SECTIONS[part].lessons; }
  function count(n) { return Array.from({ length: n }, function (_, i) { return i; }); }

  // Saves an answer, except a card you knew the first time you saw it. Those would only flood the daily review.
  G.keep = function (st, key, right, now) { if (!right || st.a[key]) LEARN.answer(st, key, right, now); };

  // ---------------------------------------------------------------- the game inside a lesson
  var NAMES = {
    sort: ["Quick sort", "Send each card to the right pile."], order: ["Put it in order", "Tap the steps in the right order."], mail: ["Red flag inbox", "Approve each message, or tap the line that breaks a rule."],
    desk: ["Order desk", "Pick the order that does what the customer wants."], math: ["Quick math", "Three quick problems, with help if you get stuck."], lab: ["Chart puzzle", "Drag the chart until you hit the target."]
  };
  G.play = function (id) {
    var p = Object.prototype.hasOwnProperty.call(R.play, id) && R.play[id].split(":");
    if (!p) return null;
    var out = { game: p[0], name: NAMES[p[0]][0], does: NAMES[p[0]][1] };
    if (p[1]) out.levels = p[1].split(",").map(function (x) { return G.lab.LEVELS.filter(function (v) { return v.id === x; })[0]; });
    return out;
  };

  G.suggest = function (st, bests, now) {             // the game that helps most with a weak topic
    var id = LEARN.weak(st, bests, now).map(function (w) { return w.id; }).filter(G.play)[0], p = id && G.play(id);
    return p ? { game: p.game === "order" ? "sort" : p.game, id: id } : null;
  };

  // ---------------------------------------------------------------- quick sort: one set of cards per lesson
  G.sort = {
    SETS: 3,
    start: function (id, rnd) {
      var n = R.sort[id].cards.length;
      return { id: id, left: LEARN.shuffle(count(n), rnd), of: n, right: 0, missed: [], run: 0, score: 0 };
    },
    card: function (g) { var n = g.left[0]; return { n: n, key: g.id + ":s" + n, text: R.sort[g.id].cards[n][0] }; },
    put: function (g, pile) {
      var c = G.sort.card(g);
      g.left.shift();
      if (R.sort[g.id].cards[c.n][1] !== pile) {
        if (g.missed.indexOf(c.key) < 0) g.missed.push(c.key);
        g.run = 0;
        g.left.splice(2, 0, c.n);                      // comes back after two others
        return "miss";
      }
      if (g.missed.indexOf(c.key) < 0) { g.run += 1; g.right += 1; g.score += 10 + 2 * Math.min(g.run - 1, 5); }
      return "hit";
    },
    over: function (g) { return !g.left.length; },
    shift: function (st, bests, part, rnd) {            // the topics for one game
      var on = started(st, bests), won = G.wins(st, "sort"), bad = {};
      Object.keys(st.a).forEach(function (k) { if (/:s\d+$/.test(k) && lastWrong(st, k)) bad[idOf(k)] = 1; });
      return byRank(inPart(part).filter(function (id) { return R.sort[id]; }), function (id) { return bad[id] ? 0 : (on[id] ? 1 : 2) + (won.indexOf(id) >= 0 ? 2.5 : 0); }, rnd).slice(0, G.sort.SETS);
    }
  };

  // ---------------------------------------------------------------- put it in order
  G.steps = {
    start: function (id, rnd) {
      var n = R.steps[id].steps.length, shown = LEARN.shuffle(count(n), rnd);
      if (shown.every(function (x, i) { return x === i; })) shown.push(shown.shift());
      return { id: id, shown: shown, at: 0, missed: 0 };
    },
    tap: function (g, i) {
      if (G.steps.over(g)) return null;
      if (g.shown[i] === g.at) { g.at += 1; return "hit"; }
      g.missed += 1;
      return "miss";
    },
    over: function (g) { return g.at >= g.shown.length; }
  };

  // ---------------------------------------------------------------- red flag inbox
  G.mail = {
    SIZE: 8,
    message: function (key) { return R.mail[idOf(key)][Number(key.slice(key.lastIndexOf("r") + 1))]; },
    of: function (id, rnd) { return LEARN.shuffle(R.mail[id].map(function (_, i) { return id + ":r" + i; }), rnd); },
    spot: function (key, line) { var m = G.mail.message(key); return line === null ? m.bad === undefined : m.bad === line; },
    shift: function (st, bests, rnd) {                  // missed ones first, and always a few that are fine, so "break a rule" is never a safe guess
      var on = started(st, bests), all = Object.keys(R.mail).reduce(function (list, id) { return list.concat(G.mail.of(id, rnd)); }, []);
      var list = byRank(all, function (k) { return lastWrong(st, k) ? 0 : on[idOf(k)] ? 1 : 2; }, rnd), fine = list.filter(function (k) { return G.mail.message(k).bad === undefined; }), bad = list.filter(function (k) { return fine.indexOf(k) < 0; });
      var n = 2 + Math.floor(rnd() * 3);
      return LEARN.shuffle(fine.slice(0, n).concat(bad.slice(0, G.mail.SIZE - n)), rnd);
    }
  };

  // ---------------------------------------------------------------- order desk
  function cents(x) { return Math.round(x * 100) / 100; }
  function cash(n) { var x = Math.abs(n), s = x % 1 ? x.toFixed(2) : String(x); return (n < 0 ? "-$" : "$") + s.replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function fill(o, path) {                              // what really happens to an order. hit = when a stop goes off
    var buy = o.side === "buy", i, hit = null;
    function good(p) { return buy ? p <= o.price : p >= o.price; }
    if (o.type === "market") return { at: 0, price: path[0] };
    for (i = 0; i < path.length; i++) {
      if (o.type === "limit") { if (good(path[i])) return { at: i, price: path[i] }; continue; }
      if (hit === null && (buy ? path[i] >= o.price : path[i] <= o.price)) hit = i;
      if (hit === null) continue;
      if (o.type === "stop" || good(path[i])) return { at: i, price: path[i], hit: hit };
    }
    return hit === null ? null : { at: null, price: null, hit: hit };
  }
  // way: where the price goes, as [part of today's price, ticks]. up: the customer's price is above today's. near = just short of that price.
  var WANTS = [
    { id: "buy-now", side: "buy", type: "market", fills: 1, says: "Buy me 100 shares of {X} right now. A few cents don't matter.", why: "Speed matters more than price, so it's a market order. It fills right away.", way: [[1.05, 14], [1.1, 14]] },
    { id: "sell-now", side: "sell", type: "market", fills: 1, says: "Bad news about {X} just came out. Sell all my shares this second!", why: "They need out now, so it's a market order. A limit order could be left behind as the price falls.", way: [[.93, 8], [.82, 20]] },
    { id: "dip", side: "buy", type: "limit", up: 0, fills: 1, says: "I like {X}, but not at this price. Buy it if it drops to {P} or less.", why: "They want {P} or better, so it's a buy limit below today's price.", way: [["near", 11], ["past", 4], [1.1, 14]] },
    { id: "profit", side: "sell", type: "limit", up: 1, fills: 1, says: "I own {X}. When it climbs to {P}, take my profit. I won't take less than that.", why: "They want {P} or better, so it's a sell limit above today's price.", way: [["near", 11], ["past", 4], [.94, 14]] },
    { id: "guard", side: "sell", type: "stop", up: 0, fills: 1, says: "I own {X}. If it falls to {P}, get me out at whatever price you can.", why: "A sell stop at {P} waits below the price. Once it goes off, it's a market order, so a sudden drop can mean a worse price.", way: [["near", 12], ["gap", 1], ["far", 14]] },
    { id: "breakout", side: "buy", type: "stop", up: 1, fills: 1, says: "If {X} breaks above {P}, I think it'll keep running. Buy it then, at any price.", why: "A buy stop at {P} waits above the price and turns into a market order when it's reached.", way: [["near", 11], ["past", 3], ["far", 14]] },
    { id: "short-guard", side: "buy", type: "stop", up: 1, fills: 1, says: "I sold {X} short. If it climbs to {P}, buy it back at any price and end the pain.", why: "Short sellers lose when the price rises. A buy stop at {P} gets them out.", way: [["near", 11], ["past", 3], ["far", 14]] },
    { id: "short-profit", side: "buy", type: "limit", up: 0, fills: 1, says: "I sold {X} short. If it drops to {P} or less, buy it back and lock in my gain.", why: "They're buying, and they want {P} or better, so it's a buy limit below today's price.", way: [["near", 11], ["past", 4], [1.02, 14]] },
    { id: "floor", side: "sell", type: "stop-limit", up: 0, fills: 0, says: "I own {X}. If it falls to {P}, sell, but I won't take a penny less than {P}.", why: "A stop-limit goes off at {P}, then only sells at {P} or better. Here the price jumped right past it, so they kept a falling stock. That's the risk.", way: [["near", 12], ["gap", 1], ["far", 14]] },
    { id: "chase", side: "buy", type: "stop-limit", up: 1, fills: 1, says: "If {X} climbs to {P}, buy it, but don't pay a penny more than {P}.", why: "A stop-limit goes off at {P}, then waits for {P} or better. This time the price came back, so it filled.", way: [["near", 11], ["gap", 1], ["back", 6], ["far", 12]] }
  ];
  var STOCKS = ["Sunny Cola", "Rocket Shoes", "Cloud Nine Air", "Pixel Toys", "Green Energy Co", "Burger Barn", "Happy Pets", "Blue Ocean Fish"];
  G.desk = {
    CUSTOMERS: 6, TYPES: ["market", "limit", "stop", "stop-limit"], WANTS: WANTS, fill: fill,
    make: function (id, rnd) {
      var w = WANTS.filter(function (x) { return x.id === id; })[0], s0 = 30 + Math.floor(rnd() * 61), sign = w.up ? 1 : -1, P = s0 + sign * Math.max(4, Math.round(s0 * (.09 + rnd() * .05))), name = STOCKS[Math.floor(rnd() * STOCKS.length)];
      var spots = { near: P - sign * s0 * .025, past: P + sign * s0 * .012, gap: P + sign * s0 * .055, back: P - sign * s0 * .015, far: P + sign * s0 * .1 }, path = [s0], from = s0;
      w.way.forEach(function (leg, n) {
        var to = typeof leg[0] === "string" ? spots[leg[0]] : s0 * leg[0], last = n === w.way.length - 1;
        for (var i = 1; i <= leg[1]; i++) path.push(cents(from + (to - from) * i / leg[1] + (i < leg[1] || last ? (rnd() - .5) * s0 * .009 : 0)));
        from = to;
      });
      function put(t) { return t.replace(/\{X\}/g, name).replace(/\{P\}/g, cash(P)); }
      return { id: id, name: name, start: s0, path: path, says: put(w.says), why: put(w.why), answer: { side: w.side, type: w.type, price: w.type === "market" ? undefined : P }, lo: Math.floor(s0 * .72), hi: Math.ceil(s0 * 1.28) };
    },
    judge: function (c, o) { var a = c.answer; return o.side === a.side && o.type === a.type && (a.type === "market" || o.price === a.price); },
    tell: function (o, f) {                             // what the order did, in words
      var it = "Your " + o.side + (o.type === "market" ? " order" : " " + o.type), at = f && f.at !== null ? cash(f.price) : "";
      if (o.type === "market") return it + " filled right away at " + at + ".";
      if (!f) return it + " never filled, because the price never got to " + cash(o.price) + ".";
      if (o.type === "limit") return it + (f.at ? " waited, then filled at " + at + "." : " filled at once at " + at + ", because the price was already good enough.");
      if (f.at === null) return it + " went off, but the price had already jumped past " + cash(o.price) + ". It never filled.";
      return it + (f.hit ? " went off at " + cash(o.price) + " and filled at " + at + "." : " went off at once and filled at " + at + ", because it was on the wrong side of the price.");
    },
    shift: function (st, rnd) {
      var won = G.wins(st, "desk");
      return byRank(WANTS.map(function (w) { return w.id; }), function (id) { return won.indexOf(id) >= 0 ? 1 : 0; }, rnd).slice(0, G.desk.CUSTOMERS);
    }
  };

  // ---------------------------------------------------------------- quick math. make(pick, int) gives { q, answer, unit, tol, steps, traps: [[wrong answer, what went wrong]], v: the numbers }
  function big(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function an(t) { return (/^\$?8/.test(t) ? "an " : "a ") + t; }
  function one(n) { return String(Math.round(n * 10) / 10); }
  var KINDS = [
    { id: "pe", lesson: "financial-statements", name: "P/E ratio", make: function (pick, int) {
      var eps = pick([2, 3, 4, 5]), pe = int(8, 30), price = eps * pe;
      return { q: "A stock sells for " + cash(price) + ". The company earns " + cash(eps) + " a share. What's its P/E ratio?", answer: pe, v: { price: price, eps: eps }, steps: ["P/E is the price divided by the earnings per share.", cash(price) + " / " + cash(eps) + " = " + pe], traps: [[eps / price, "That's upside down. Divide the price by the earnings."]] }; } },
    { id: "eps", lesson: "financial-statements", name: "Earnings per share", make: function (pick, int) {
      var sh = pick([1, 2, 4, 5]) * 1000000, e = int(2, 6), pref = pick([100000, 200000, 500000]), inc = sh * e + pref;
      return { q: "A company earned $" + big(inc) + " and paid $" + big(pref) + " in preferred dividends. It has " + big(sh) + " common shares. What's its EPS?", answer: e, unit: "$", v: { income: inc, preferred: pref, shares: sh }, steps: ["Preferred dividends come out first: $" + big(inc) + " - $" + big(pref) + " = $" + big(inc - pref), "Then divide by the common shares: $" + big(inc - pref) + " / " + big(sh) + " = " + cash(e)], traps: [[Math.round(inc / sh * 100) / 100, "Take out the preferred dividends first."]] }; } },
    { id: "breaker", lesson: "trading-halts", name: "Circuit breakers", make: function (pick, int) {
      var c = int(40, 75) * 100, l = pick([[1, 7], [2, 13], [3, 20]]), a = c * (100 - l[1]) / 100;
      return { q: "The S&P 500 closed at " + big(c) + " yesterday. At what level does the Level " + l[0] + " circuit breaker trip today?", answer: a, v: { close: c, drop: l[1] }, steps: ["Level " + l[0] + " is a " + l[1] + "% drop.", l[1] + "% of " + big(c) + " is " + big(c - a) + ".", big(c) + " - " + big(c - a) + " = " + big(a)], traps: [[c - a, "That's how far it falls. Take it away from yesterday's close."]] }; } },
    { id: "spread", lesson: "underwriting", name: "Underwriting spread", make: function (pick, int) {
      var pop = int(15, 45), s = pick([1, 1.5, 2, 2.5]), n = pick([1, 2, 5]);
      return { q: "New shares sell to the public at " + cash(pop) + ". The company gets " + cash(pop - s) + " a share. What's the total spread on " + n + " million shares?", answer: s * n * 1000000, unit: "$", v: { pop: pop, spread: s, millions: n }, steps: ["The spread per share is " + cash(pop) + " - " + cash(pop - s) + " = " + cash(s) + ".", cash(s) + " x " + n + ",000,000 = $" + big(s * n * 1000000)], traps: [[s, "That's the spread on one share. Now multiply by all the shares."], [s * n, "That's in millions. Type the whole number."]] }; } },
    { id: "outstanding", lesson: "common-stock", name: "Outstanding shares", make: function (pick, int) {
      var iss = int(5, 20) * 100000, t = int(1, 4) * 50000, auth = iss + int(2, 9) * 100000;
      return { q: "A company is authorized to sell " + big(auth) + " shares. It issued " + big(iss) + " and bought back " + big(t) + ". How many shares are outstanding?", answer: iss - t, v: { issued: iss, treasury: t }, steps: ["Outstanding shares are issued shares minus treasury stock.", big(iss) + " - " + big(t) + " = " + big(iss - t)], traps: [[auth - t, "Start from the shares it issued, not the ones it's allowed to sell."], [iss, "Don't forget the shares it bought back."]] }; } },
    { id: "cumulative", lesson: "preferred-stock", name: "Missed preferred dividends", make: function (pick, int) {
      var r = int(4, 9), m = int(1, 3), a = r * (m + 1);
      return { q: (r === 8 ? "An " : "A ") + r + "% cumulative preferred has a $100 par value. The company skipped " + (m === 1 ? "last year's dividend" : "the last " + m + " years of dividends") + ". How much must it pay each preferred share this year before common gets anything?", answer: a, unit: "$", v: { rate: r, missed: m }, steps: [r + "% of $100 is " + cash(r) + " a year.", m + " missed " + (m === 1 ? "year" : "years") + " plus this year makes " + (m + 1) + ".", (m + 1) + " x " + cash(r) + " = " + cash(a)], traps: [[r * m, "That's only the missed ones. This year's dividend counts too."], [r, "Cumulative means the missed ones have to be paid as well."]] }; } },
    { id: "dividend-yield", lesson: "dividend-dates", name: "Dividend yield", make: function (pick, int) {
      var y = int(2, 6), price = pick([20, 25, 40, 50, 80, 100]), q = cents(price * y / 400), d = cents(q * 4);
      if (Math.abs(d - price * y / 100) > .001) { price = 100; q = y / 4; d = y; }
      return { q: "A stock costs " + cash(price) + " and pays a " + cash(q) + " dividend every quarter. What's its dividend yield?", answer: y, unit: "%", v: { price: price, dividend: d }, steps: ["Four quarters: 4 x " + cash(q) + " = " + cash(d) + " a year.", cash(d) + " / " + cash(price) + " = " + y + "%"], traps: [[y / 4, "That's one quarter. Use the whole year's dividends."]] }; } },
    { id: "split-price", lesson: "splits-buybacks", name: "Price after a split", make: function (pick, int) {
      var s = pick([[2, 1], [3, 1], [4, 1], [3, 2], [5, 4]]), a = int(10, 40) * s[1], p = a / s[1] * s[0];
      return { q: "A stock trades at " + cash(p) + " and splits " + s[0] + "-for-" + s[1] + ". What's the new price?", answer: a, unit: "$", v: { price: p, a: s[0], b: s[1] }, steps: ["You get " + s[0] + " shares for every " + s[1] + ", so each one is worth less.", cash(p) + " x " + s[1] + " / " + s[0] + " = " + cash(a)], traps: [[p * s[0] / s[1], "A forward split makes the price go down, not up."]] }; } },
    { id: "split-shares", lesson: "splits-buybacks", name: "Shares after a reverse split", make: function (pick, int) {
      var n = pick([5, 10, 20]), a = int(2, 30) * 10, sh = a * n;
      return { q: "You own " + big(sh) + " shares. The company does a 1-for-" + n + " reverse split. How many shares do you have now?", answer: a, v: { shares: sh, n: n }, steps: ["Every " + n + " old shares become 1 new share.", big(sh) + " / " + n + " = " + a], traps: [[sh * n, "A reverse split leaves you with fewer shares, at a higher price."]] }; } },
    { id: "stock-dividend", lesson: "splits-buybacks", name: "Stock dividend", make: function (pick, int) {
      var sh = int(2, 12) * 100, r = pick([5, 10, 20]), a = sh * (100 + r) / 100;
      return { q: "You own " + big(sh) + " shares, and the company pays a " + r + "% stock dividend. How many shares do you have now?", answer: a, v: { shares: sh, rate: r }, steps: [r + "% of " + big(sh) + " is " + big(a - sh) + " new shares.", big(sh) + " + " + big(a - sh) + " = " + big(a)], traps: [[a - sh, "Those are the new ones. Add them to what you had."]] }; } },
    { id: "current-yield", lesson: "bond-yields", name: "Current yield", make: function (pick, int) {
      var c = int(3, 8), p = pick([800, 850, 900, 950, 1050, 1100, 1150, 1200]), a = c * 1000 / p;
      return { q: (c === 8 ? "An " : "A ") + c + "% bond with a $1,000 par value sells for $" + big(p) + ". What's its current yield? One decimal is enough.", answer: a, unit: "%", tol: .051, v: { coupon: c, price: p }, steps: ["It pays " + c + "% of $1,000, which is " + cash(c * 10) + " a year.", cash(c * 10) + " / $" + big(p) + " = " + one(a) + "%"], traps: [[c, "That's the coupon. Current yield divides the interest by today's price."]] }; } },
    { id: "accrued", lesson: "bond-fine-print", name: "Accrued interest", make: function (pick, int) {
      var c = pick([4, 6, 8, 9, 12]), d = int(2, 11) * 15, a = cents(c * 10 * d / 360);
      return { q: "A $1,000 corporate bond pays " + c + "%. It's been " + d + " days since the last payment, counted the bond way. How much interest has built up?", answer: a, unit: "$", tol: .011, v: { coupon: c, days: d }, steps: ["It pays " + cash(c * 10) + " a year.", "Corporate bonds use a 360-day year.", cash(c * 10) + " x " + d + " / 360 = " + cash(a)], traps: [[cents(c * 10 * d / 365), "Corporate bonds use 360 days, not 365."]] }; } },
    { id: "conversion", lesson: "ratings-and-calls", name: "Convertible bonds", make: function (pick, int) {
      var p = pick([20, 25, 40, 50]), n = 1000 / p, s = p + int(2, 12);
      return { q: "A $1,000 bond converts at " + cash(p) + " a share. The stock is now at " + cash(s) + ". What are the shares worth if you convert?", answer: n * s, unit: "$", v: { convert: p, stock: s }, steps: ["$1,000 / " + cash(p) + " = " + n + " shares.", n + " x " + cash(s) + " = $" + big(n * s)], traps: [[n, "That's the number of shares. Now multiply by the stock price."]] }; } },
    { id: "tax-equivalent", lesson: "municipal-bonds", name: "Tax-equivalent yield", make: function (pick, int) {
      var y = pick([3, 3.5, 4, 4.5, 5]), r = pick([24, 32, 35, 37]), a = y / (1 - r / 100);
      return { q: "A tax-free muni pays " + y + "%. You're in the " + r + "% tax bracket. What would a taxable bond have to pay to match it? One decimal is enough.", answer: a, unit: "%", tol: .051, v: { yield: y, rate: r }, steps: ["You'd keep " + (100 - r) + "% of a taxable bond's interest.", y + "% / 0." + (100 - r) + " = " + one(a) + "%"], traps: [[y * (1 - r / 100), "You multiplied. Going from tax free to taxable, you divide."]] }; } },
    { id: "after-tax", lesson: "municipal-bonds", name: "After-tax yield", make: function (pick, int) {
      var y = int(4, 9), r = pick([10, 20, 30, 40]), a = Math.round(y * (100 - r)) / 100;
      return { q: "A corporate bond pays " + y + "%. You're in a " + r + "% tax bracket. What do you keep after tax?", answer: a, unit: "%", tol: .051, v: { yield: y, rate: r }, steps: ["You keep " + (100 - r) + "% of the interest.", y + "% x 0." + (100 - r) + " = " + a + "%"], traps: [[y * r / 100, "That's what the tax takes. You keep the rest."], [y / (1 - r / 100), "You divided. Going from taxable to after tax, you multiply."]] }; } },
    { id: "nav", lesson: "mutual-funds", name: "Net asset value", make: function (pick, int) {
      var n = pick([1, 2, 4, 5]), nav = int(10, 40), l = pick([1, 2, 3, 5]), as = n * nav + l;
      return { q: "A fund owns $" + as + " million of investments and owes $" + l + " million. It has " + n + " million shares. What's its NAV per share?", answer: nav, unit: "$", v: { assets: as, debts: l, shares: n }, steps: ["$" + as + " million - $" + l + " million = $" + (as - l) + " million.", "$" + (as - l) + " million / " + n + " million shares = " + cash(nav)], traps: [[cents(as / n), "Take away what the fund owes first."]] }; } },
    { id: "sales-charge", lesson: "fund-fees", name: "Sales charge", make: function (pick, int) {
      var x = pick([[19, 20], [24, 25], [48, 50], [9.5, 10], [19.2, 20], [38, 40], [23.5, 25], [28.8, 30], [47, 50], [9.4, 10], [36.8, 40], [23, 25]]), a = 100 * (x[1] - x[0]) / x[1];
      a = Math.round(a * 10) / 10;
      return { q: "A fund's NAV is " + cash(x[0]) + ", and its public offering price is " + cash(x[1]) + ". What's the sales charge, as a percent?", answer: a, unit: "%", tol: .051, v: { nav: x[0], pop: x[1] }, steps: ["The charge is " + cash(x[1]) + " - " + cash(x[0]) + " = " + cash(cents(x[1] - x[0])) + ".", "Divide by the offering price: " + cash(cents(x[1] - x[0])) + " / " + cash(x[1]) + " = " + a + "%"], traps: [[Math.round(1000 * (x[1] - x[0]) / x[0]) / 10, "Divide by the offering price, not the NAV."]] }; } },
    { id: "breakpoint", lesson: "fund-discounts", name: "Breakpoints", make: function (pick, int) {
      var m = pick([50, 60, 75, 80, 90]) * 1000, r = pick([4.5, 4, 3.5]), a = m * r / 100;
      return { q: "A fund charges 5.75% on small purchases and " + r + "% from $50,000 up. What does " + an("$" + big(m)) + " investor pay in sales charges?", answer: a, unit: "$", v: { money: m, rate: r }, steps: ["$" + big(m) + " reaches the breakpoint, so the charge is " + r + "%.", r + "% of $" + big(m) + " = $" + big(a)], traps: [[cents(m * .0575), "They reached the breakpoint, so the lower charge covers all of it."]] }; } },
    { id: "time-value", lesson: "options-basics", name: "Time value", make: function (pick, int) {
      var k = int(6, 16) * 5, call = pick([true, false]), inn = int(1, 6), t = int(1, 4), s = call ? k + inn : k - inn;
      return { q: (String(k)[0] === "8" ? "An " : "A ") + k + " " + (call ? "call" : "put") + " costs " + cash(inn + t) + ", and the stock is at " + cash(s) + ". How much of the premium is time value?", answer: t, unit: "$", v: { strike: k, stock: s, premium: inn + t }, steps: ["It's in the money by " + cash(inn) + ". That's the intrinsic value.", cash(inn + t) + " - " + cash(inn) + " = " + cash(t)], traps: inn === t ? [] : [[inn, "That's the intrinsic value. The rest of the premium is time value."]] }; } },
    { id: "call-even", lesson: "call-options", name: "Call break-even", make: function (pick, int) {
      var k = int(4, 20) * 5, m = int(1, 9);
      return { q: "You buy " + an(k) + " call for " + cash(m) + " a share. At what stock price do you break even?", answer: k + m, unit: "$", v: { strike: k, premium: m }, steps: ["Call up: add the premium to the strike.", k + " + " + m + " = " + cash(k + m)], traps: [[k - m, "That's the way to do a put. For a call, add the premium."]] }; } },
    { id: "call-profit", lesson: "call-options", name: "Call profit", make: function (pick, int) {
      var k = int(4, 16) * 5, m = int(2, 6), up = m + int(1, 14), s = k + up;
      return { q: "You bought one " + k + " call for " + cash(m) + ". The stock is at " + cash(s) + " when it expires. What's your total profit?", answer: (up - m) * 100, unit: "$", v: { strike: k, premium: m, stock: s }, steps: ["The call is worth " + cash(s) + " - " + cash(k) + " = " + cash(up) + " a share.", "Take away the " + cash(m) + " you paid: " + cash(up - m) + ".", "One contract is 100 shares: $" + big((up - m) * 100)], traps: [[up * 100, "Don't forget what you paid for the call."], [up - m, "That's per share. One contract covers 100 shares."]] }; } },
    { id: "put-even", lesson: "put-options", name: "Put break-even", make: function (pick, int) {
      var k = int(4, 20) * 5, m = int(1, 9);
      return { q: "You buy " + an(k) + " put for " + cash(m) + " a share. At what stock price do you break even?", answer: k - m, unit: "$", v: { strike: k, premium: m }, steps: ["Put down: take the premium away from the strike.", k + " - " + m + " = " + cash(k - m)], traps: [[k + m, "That's the way to do a call. For a put, subtract the premium."]] }; } },
    { id: "put-max", lesson: "put-options", name: "The most a put can make", make: function (pick, int) {
      var k = int(4, 16) * 5, m = int(2, 9);
      return { q: "You buy one " + k + " put for " + cash(m) + " a share. What's the most you can make?", answer: (k - m) * 100, unit: "$", v: { strike: k, premium: m }, steps: ["The best case is the stock falling to zero.", "Then the put is worth " + cash(k) + " a share, minus the " + cash(m) + " you paid: " + cash(k - m) + ".", cash(k - m) + " x 100 shares = $" + big((k - m) * 100)], traps: [[k * 100, "Don't forget what you paid for the put."], [k - m, "That's per share. One contract covers 100 shares."]] }; } },
    { id: "covered-even", lesson: "covered-calls-protective-puts", name: "Covered call break-even", make: function (pick, int) {
      var c = int(20, 90), m = int(1, 6);
      return { q: "You own a stock you bought at " + cash(c) + ", and you sell a call on it for " + cash(m) + " a share. What's your break-even?", answer: c - m, unit: "$", v: { cost: c, premium: m }, steps: ["The premium is money in your pocket, so it lowers your cost.", cash(c) + " - " + cash(m) + " = " + cash(c - m)], traps: [[c + m, "You collected the premium, so it lowers the break-even."]] }; } },
    { id: "protective-even", lesson: "covered-calls-protective-puts", name: "Protective put break-even", make: function (pick, int) {
      var c = int(20, 90), m = int(1, 6);
      return { q: "You buy a stock at " + cash(c) + " and a protective put for " + cash(m) + " a share. What's your break-even?", answer: c + m, unit: "$", v: { cost: c, premium: m }, steps: ["You paid for the insurance too, so the stock has to earn it back.", cash(c) + " + " + cash(m) + " = " + cash(c + m)], traps: [[c - m, "You paid the premium, so it raises the break-even."]] }; } },
    { id: "straddle", lesson: "straddles-and-spreads", name: "Straddle break-evens", make: function (pick, int) {
      var k = int(6, 18) * 5, a = int(2, 5), b = int(2, 5), up = pick([true, false]), x = up ? k + a + b : k - a - b;
      return { q: "You buy " + an(k) + " call for " + cash(a) + " and " + an(k) + " put for " + cash(b) + ". What's the " + (up ? "higher" : "lower") + " of your two break-evens?", answer: x, unit: "$", v: { strike: k, call: a, put: b }, steps: ["You paid " + cash(a) + " + " + cash(b) + " = " + cash(a + b) + " in all.", k + (up ? " + " : " - ") + (a + b) + " = " + cash(x)], traps: [[up ? k - a - b : k + a + b, "That's the other break-even."], [up ? k + a : k - b, "Count both premiums, because you paid for both."]] }; } },
    { id: "round-trip", lesson: "bid-ask", name: "Cost of the spread", make: function (pick, int) {
      var b = int(20, 80), s = pick([.05, .1, .15, .2, .25, .4]), n = int(2, 10) * 100, a = Math.round(s * n);
      return { q: "A stock is quoted at " + cash(b) + " bid and " + cash(cents(b + s)) + " ask. You buy " + big(n) + " shares and sell them a second later. What do you lose, before any fees?", answer: a, unit: "$", v: { bid: b, spread: s, shares: n }, steps: ["You buy at the ask and sell at the bid, so you lose the spread: " + cash(s) + " a share.", cash(s) + " x " + big(n) + " = " + cash(a)], traps: [[s, "That's for one share. Multiply by all of them."]] }; } },
    { id: "margin-equity", lesson: "margin", name: "Margin equity", make: function (pick, int) {
      var n = int(1, 5) * 100, p = int(30, 90), l = Math.round(n * p * pick([.4, .5, .6]) / 100) * 100;
      return { q: "A margin account holds " + n + " shares at " + cash(p) + ", with a loan of $" + big(l) + ". What's the customer's equity?", answer: n * p - l, unit: "$", v: { shares: n, price: p, loan: l }, steps: ["The stock is worth " + n + " x " + cash(p) + " = $" + big(n * p) + ".", "$" + big(n * p) + " - $" + big(l) + " = $" + big(n * p - l)], traps: [[n * p, "That's the whole value. Take away the loan."]] }; } },
    { id: "margin-call", lesson: "margin", name: "Margin call level", make: function (pick, int) {
      var l = int(2, 20) * 1500, a = l / .75;
      return { q: "A customer owes $" + big(l) + " in a margin account. At what stock value is the 25% minimum reached?", answer: a, unit: "$", v: { loan: l }, steps: ["At the minimum, the loan is the other 75% of the stock's value.", "$" + big(l) + " / 0.75 = $" + big(a)], traps: [[l * 1.25, "Don't add 25% to the loan. Divide it by 0.75."], [l / .25, "The loan is 75% of the value, so divide by 0.75."]] }; } },
    { id: "short-equity", lesson: "short-margin", name: "Short account equity", make: function (pick, int) {
      var n = int(1, 4) * 100, p = int(4, 9) * 10, cr = n * p * 1.5, now = p + pick([-15, -10, -5, 5, 10]);
      return { q: "A customer sold " + n + " shares short at " + cash(p) + " and deposited 50%, so the credit balance is $" + big(cr) + ". The stock is now " + cash(now) + ". What's the equity?", answer: cr - n * now, unit: "$", v: { shares: n, credit: cr, price: now }, steps: ["Buying the stock back costs " + n + " x " + cash(now) + " = $" + big(n * now) + ".", "$" + big(cr) + " - $" + big(n * now) + " = $" + big(cr - n * now)], traps: [[cr - n * p, "That was the equity on day one. Use today's price."]] }; } },
    { id: "total-return", lesson: "measuring-returns", name: "Total return", make: function (pick, int) {
      var s = pick([20, 25, 40, 50, 100]), r = int(2, 7) * 4, inc = Math.max(1, Math.round(s * .02)), e = s + s * r / 100 - inc;
      return { q: "You bought a stock at " + cash(s) + ". A year later it's at " + cash(cents(e)) + ", and it paid " + cash(inc) + " in dividends. What's your total return?", answer: r, unit: "%", v: { start: s, end: cents(e), income: inc }, steps: ["The price moved " + cash(cents(e - s)) + ", and you got " + cash(inc) + " in dividends: " + cash(cents(e - s + inc)) + " in all.", cash(cents(e - s + inc)) + " / " + cash(s) + " = " + r + "%"], traps: [[Math.round(1000 * (e - s) / s) / 10, "Count the dividends too."]] }; } },
    { id: "real-return", lesson: "measuring-returns", name: "Real return", make: function (pick, int) {
      var r = int(4, 15), f = int(2, 6);
      return { q: "Your investment earned " + r + "% this year, and inflation was " + f + "%. About what was your real return?", answer: r - f, unit: "%", v: { earned: r, inflation: f }, steps: ["Real return is what's left after inflation.", r + "% - " + f + "% = " + (r - f) + "%"], traps: [[r + f, "Inflation takes away from your return, so subtract it."]] }; } },
    { id: "cost-basis", lesson: "investment-taxes", name: "Taxable gain", make: function (pick, int) {
      var p = int(20, 60), f = pick([5, 10]), s = p + int(4, 20), g = (s - p) * 100 - f;
      return { q: "You bought 100 shares at " + cash(p) + " and paid a " + cash(f) + " commission. You sold them all at " + cash(s) + " with no fee. What's your gain?", answer: g, unit: "$", v: { buy: p, fee: f, sell: s }, steps: ["Your cost basis is $" + big(p * 100) + " + " + cash(f) + " = $" + big(p * 100 + f) + ".", "You sold for $" + big(s * 100) + ". The gain is $" + big(s * 100) + " - $" + big(p * 100 + f) + " = " + cash(g)], traps: [[(s - p) * 100, "The commission is part of your cost."]] }; } }
  ];
  function known(id) { return KINDS.filter(function (k) { return k.id === id; })[0]; }
  function missed(st) { var g = st.games.math; return g && Array.isArray(g.miss) ? g.miss.filter(known) : []; }
  G.math = {
    KINDS: KINDS, ROUND: 3,
    make: function (id, rnd) {
      var p = known(id).make(function (list) { return list[Math.floor(rnd() * list.length)]; }, function (lo, hi) { return lo + Math.floor(rnd() * (hi - lo + 1)); });
      return Object.assign({ id: id, unit: "", tol: 0, traps: [] }, p);
    },
    show: function (p, n) { var x = p.tol && p.unit === "%" ? Math.round(n * 10) / 10 : cents(n); return p.unit === "$" ? cash(x) : big(x) + p.unit; },
    check: function (p, text) {
      var t = String(text).trim().replace(/\s*(dollars?|percent|shares?|a share)$/i, "").replace(/[$%]/g, "").replace(/,(?=\d{3})/g, ""), n = /^-?\d*\.?\d+$/.test(t) || /^-?\d+\.$/.test(t) ? Number(t) : NaN, trap;
      if (isNaN(n)) return { right: false, empty: true };
      if (Math.abs(n - p.answer) <= (p.tol || 0) + 1e-6) return { right: true, empty: false };
      trap = (p.traps || []).filter(function (x) { return Math.abs(n - x[0]) <= Math.max(p.tol || 0, .006); })[0];
      return { right: false, empty: false, say: trap ? trap[1] : null };
    },
    of: function (lesson, rnd) {                        // three problems for one lesson
      var all = LEARN.shuffle(KINDS.filter(function (k) { return k.lesson === lesson; }).map(function (k) { return k.id; }), rnd);
      return count(G.math.ROUND).map(function (i) { return all[i % all.length]; });
    },
    next: function (st, bests, part, last, rnd) {
      var on = started(st, bests), won = G.wins(st, "math"), bad = missed(st), ids = inPart(part);
      return byRank(KINDS.filter(function (k) { return ids.indexOf(k.lesson) >= 0 && k.id !== last; }).map(function (k) { return k.id; }), function (id) { return bad.indexOf(id) >= 0 ? 0 : (on[known(id).lesson] ? 1 : 2) + (won.indexOf(id) >= 0 ? 2.5 : 0); }, rnd)[0] || last;
    },
    done: function (st, id, right) {
      var bad = missed(st).filter(function (x) { return x !== id; });
      if (right) G.win(st, "math", id); else bad.push(id);
      if (!st.games.math || typeof st.games.math !== "object" || Array.isArray(st.games.math)) st.games.math = {};
      st.games.math.miss = bad;
    }
  };

  // ---------------------------------------------------------------- definition cards: fifteen at a time
  G.cards = {
    HAND: 15,
    start: function (deck) { var hand = deck.slice(0, G.cards.HAND); return { left: hand, of: hand.length, knew: 0, missed: [] }; },
    mark: function (h, knew) {
      var k = h.left.shift();
      if (!knew) { if (h.missed.indexOf(k) < 0) h.missed.push(k); h.left.splice(3, 0, k); } else if (h.missed.indexOf(k) < 0) h.knew += 1;
      return k;
    },
    over: function (h) { return !h.left.length; }
  };

  // ---------------------------------------------------------------- badges for the newer games
  var older = G.badges;
  G.badges = function (st, bests, exam) {
    function top(game) { var g = st.games[game]; return g && g.best > 0 ? g.best : 0; }
    function badge(id, name, how, got, pic) { return Object.assign({ id: id, name: name, how: how, got: !!got }, pic); }
    var knew = Object.keys(st.a).filter(function (k) { return /:t\d+$/.test(k) && !lastWrong(st, k); }).length;
    return older(st, bests, exam).concat([
      badge("rush", "Boss rush", "Beat all four bosses in a row", G.wins(st, "boss").indexOf("rush") >= 0, { icon: "crown" }),
      badge("sort", "Sharp sorter", "Sort 20 topics without a miss", G.wins(st, "sort").length >= 20, { icon: "sort" }),
      badge("mail", "Eagle eye", "Get a whole inbox right", top("mail") >= G.mail.SIZE, { icon: "mail" }),
      badge("desk", "Order pro", "Help all " + WANTS.length + " kinds of customer", G.wins(st, "desk").length >= WANTS.length, { icon: "desk" }),
      badge("math", "Quick thinker", "Solve 10 problems in a row", top("math") >= 10, { icon: "math" }),
      badge("words", "Word wizard", "Know 100 definitions", knew >= 100, { icon: "cards" })
    ]);
  };
})();
