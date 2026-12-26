// The games page: the menu and the eight games. The rules are in games.js and games2.js, and widgets.js draws the ones lessons use too.
(function () {
  "use strict";
  var el = SIE.el, svg = SIE.svg, button = SIE.button, many = SIE.many, G = GAMES, W = WIDGETS, money = W.money, pose = W.pose, rnd = Math.random, root = document.getElementById("games");

  function record(st, game) { var g = st.games[game]; return g && g.best > 0 ? g.best : 0; }
  function frame(name, kids) {                       // the top of every game; phones hide the menu to make room
    document.title = name + " | SIE Town";
    document.body.classList.add("busy");
    root.replaceChildren(el("div", { class: "wrap title game-top" }, [el("h1", {}, name), el("div", { class: "acts" }, [SIE.soundButton(), el("a", { class: "btn small plain", href: "games.html" }, "All games")])]), el("div", { class: "wrap game" }, kids));
  }
  function played(fn) { return LEARN.change(function (st) { LEARN.did(st, "game", Date.now()); return fn(st); }); }
  function save(key, right) { LEARN.change(function (st) { LEARN.answer(st, key, right, Date.now()); }); }
  function countdown(ms, tick, end) {                // only counts while the page is in view
    var left = ms, last = performance.now(), t = setInterval(function () {
      var now = performance.now();
      left = Math.max(0, left - Math.min(250, now - last));
      last = now;
      if (!left) clearInterval(t);
      tick(left);
      if (!left && end) end();
    }, 100);
    tick(left);
    return { take: function (x) { left = Math.max(0, left - x); }, stop: function () { clearInterval(t); return left; } };
  }
  function pop(scene, text, cls) { var n = el("b", { class: "float " + cls, "aria-hidden": "true" }, text); scene.append(n); setTimeout(function () { n.remove(); }, 1200); }

  function topics(part, legend, pick) {              // pills to choose a part of the exam
    return el("fieldset", { class: "pills" }, [el("legend", {}, legend)].concat([["All topics", -1]].concat(SECTIONS.map(function (x, i) { return [x.name, i]; })).map(function (x) {
      var input = el("input", { type: "radio", name: "part", value: x[1] });
      input.checked = x[1] === part;
      input.addEventListener("change", function () { pick(x[1]); });
      return el("label", {}, [input, el("span", {}, x[0])]);
    })));
  }
  function allGames() { return el("a", { class: "btn plain", href: "games.html" }, "All games"); }
  function better(top, was, words) { return top && was ? "That's a new record. The old one was " + words(was) + "." : top ? "That's your first record. Come back and beat it." : was ? "Your record is " + words(was) + "." : ""; }

  // ---------------------------------------------------------------- the menu
  var NAMES = { sort: "Quick sort", match: "Term match", mail: "Red flag inbox", lab: "Chart lab", desk: "Order desk", floor: "Trading floor", math: "Quick math", boss: "Boss battles" };
  function menu() {
    var st = SIE.state(), n = function (g) { return G.wins(st, g).length; }, m = record(st, "match"), inbox = record(st, "mail"), run = record(st, "math"), tips = G.earned(st, "floor"), sorted = n("sort"), all = LEARN.order().length;
    function drawing(kids) { return svg("svg", { viewBox: "0 0 240 130", "aria-hidden": "true" }, kids); }
    var paper = drawing([svg("rect", { x: 14, y: 14, width: 190, height: 104, rx: 12, class: "sheet-of" }), svg("path", { d: "M32 40H120M32 92H170", class: "ruled" }), svg("path", { d: "M32 66H186", class: "ruled bad" })]);
    var line = drawing([svg("path", { d: "M8 30L34 44 52 34 78 62 98 54 120 86 142 78 160 104", class: "curve" }), svg("path", { d: "M8 88H232", class: "par" }), svg("circle", { cx: 121, cy: 86, r: 10, class: "dot" })]);
    var bend = drawing([svg("path", { d: "M10 20Q70 88 230 108", class: "curve" }), svg("path", { d: "M10 70H230", class: "par" }), svg("circle", { cx: 85, cy: 73, r: 10, class: "dot" })]);
    var cards = [
      ["sort", "Send each card to the right pile. Good for things that sound alike.", sorted ? sorted + " of " + all + " topics sorted perfectly" : "Three topics a round", [el("span", { class: "tile" }, "T-bill"), el("span", { class: "tile" }, "T-note"), el("span", { class: "tile" }, "Matures in 5 years")]],
      ["match", "Pair terms with their meanings, with or without the clock.", m ? "Record: " + many(m, "pair") : "One minute", [el("span", { class: "tile" }, "Dividend"), el("span", { class: "tile" }, "A share of the profits"), SIE.actor("mia", "joy")]],
      ["mail", "Read the firm's messages before they go out, and catch the ones that break a rule.", inbox ? "Record: " + inbox + " of " + G.mail.SIZE : "Eight messages", [paper, SIE.actor("principal", "point")]],
      ["lab", "Drag prices and rates, watch bonds and options react, and hit the target.", n("lab") ? n("lab") + " of " + G.lab.LEVELS.length + " solved" : G.lab.LEVELS.length + " puzzles", [bend, SIE.actor("kai", "talk")]],
      ["desk", "Pick the order that does what the customer wants, then watch it play out.", n("desk") ? n("desk") + " of " + G.desk.WANTS.length + " kinds of customer helped" : "Six customers", [line, SIE.actor("jax", "talk")]],
      ["floor", "Customers walk up with a goal or a problem. Pick what helps them.", tips ? G.floor.title(tips).name + ", with " + money(tips) + " in tips" : "Eight customers", [SIE.actor("grandma", "talk")]],
      ["math", "Break-evens, yields and margin, with new numbers every time.", run ? "Record: " + run + " in a row" : G.math.KINDS.length + " kinds of problem", [el("b", { class: "sum-art" }, "50 + 3 = ?"), SIE.actor("teacher", "think")]],
      ["boss", "Each part of the exam has a boss. Right answers hit, and wrong ones cost you a heart.", n("boss") ? n("boss") + " of 5 beaten" : "Four bosses and a boss rush", [SIE.actor("red", "evil"), SIE.actor("mayor", "cross")]]];
    var tip = G.suggest(st, SIE.bests(), Date.now());
    root.append(el("div", { class: "wrap title" }, [el("h1", {}, "Games"), el("p", {}, "Anything you miss in a game joins your daily review."),
      tip ? el("p", { class: "pick-me" }, [SIE.icon("star"), el("span", {}, ["Best for you right now: ", el("a", { href: "games.html?play=" + tip.game }, NAMES[tip.game]), ". It works on \u201c" + LESSONS[tip.id].title + "\u201d, one of your weak spots."])]) : null]),
      el("div", { class: "wrap menu" }, cards.map(function (c) {
        return el("a", { class: "game-card", href: "games.html?play=" + c[0] }, [el("div", { class: "scene " + c[0], "aria-hidden": "true" }, c[3]), el("div", { class: "about" }, [el("h2", {}, NAMES[c[0]]), el("p", {}, c[1]), el("p", { class: "muted" }, c[2])])]);
      })),
      el("p", { class: "wrap also" }, ["Not in the mood for a game? Flip through the ", el("a", { href: "cards.html" }, "definition cards"), " or drill the ", el("a", { href: "numbers.html" }, "numbers to know"), "."]));
  }

  // ---------------------------------------------------------------- quick sort: three topics, then one to put in order
  function sort() {
    var part = -1, desk = el("div", { class: "card play-desk" });
    frame("Quick sort", desk);
    lobby();
    function lobby() {
      var best = record(SIE.state(), "sort");
      desk.replaceChildren(topics(part, "Which topics?", function (p) { part = p; }), el("p", {}, "You get three topics, then some steps to put in order. A streak is worth more points, and a card you miss comes back." + (best ? " Your record is " + best + " points." : "")), el("div", { class: "row" }, button("Start sorting", start)));
    }
    function start() {
      var st = SIE.state(), ids = G.sort.shift(st, SIE.bests(), part, rnd), steps = LEARN.shuffle((part < 0 ? LEARN.order() : SECTIONS[part].lessons).filter(function (id) { return ROUNDS.steps[id]; }), rnd)[0], n = 0, sum = 0, right = 0, of = 0, clean = 0, missed = [];
      var rounds = ids.length + (steps ? 1 : 0), score = el("span", { class: "points" }), box = el("div"), topic = el("span"), tips = [];
      desk.replaceChildren(el("div", { class: "hud" }, [topic, score]), box);
      play();
      function points(x) { score.textContent = sum + x + " points"; }
      function play() {
        var id = n < ids.length ? ids[n] : steps;
        topic.textContent = "Round " + (n + 1) + " of " + rounds + ": " + LESSONS[id].title;
        points(0);
        W[n < ids.length ? "sort" : "order"](box, id, { focus: true, score: points, end: function (r) {
          sum += r.score;
          if (n < ids.length) { right += r.right; of += r.of; if (!r.missed.length) clean += 1; missed = missed.concat(r.missed); if (r.missed.length) tips.push([id, r.tip]); }
          n += 1;
          if (n < rounds) between(r); else end();
        } });
      }
      function between(r) {
        points(0);
        var h = el("h2", { tabindex: "-1" }, r.missed.length ? r.right + " of " + r.of + " right the first time" : "All " + r.of + ", first try!");
        box.replaceChildren(h, W.recap(r), el("div", { class: "row" }, button(n === rounds - 1 ? "Last round" : "Next topic", play)));
        h.focus({ preventScroll: true });
        SIE.toTop(desk);
      }
      function end() {
        var best = record(SIE.state(), "sort"), top = played(function (x) { return G.best(x, "sort", sum); });
        SIE.shell();
        SIE.sound(top ? "win" : "right");
        SIE.result(SIE.me(), right >= of * .6 ? "joy" : "shock", sum + " points", [
          el("p", {}, "You sorted " + right + " of " + of + " cards right the first time. " + better(top, best, function (x) { return x + " points"; })),
          tips.length ? el("div", {}, [el("p", {}, "Worth remembering:"), el("ul", { class: "links tips" }, tips.map(function (t) { return el("li", {}, [t[1] + " ", el("a", { href: SIE.link(t[0]) }, "Lesson")]); }))]) : null,
          el("div", { class: "row" }, [button("Play again", start), button("Change topics", lobby, "btn plain")])]).show(desk);
        if (top || clean === ids.length) SIE.confetti();
      }
    }
  }

  // ---------------------------------------------------------------- red flag inbox
  function mail() {
    var scene = el("div", { class: "scene inbox-scene" }), desk = el("div", { class: "card play-desk" });
    frame(NAMES.mail, [scene, desk]);
    var best = record(SIE.state(), "mail");
    scene.replaceChildren(SIE.actor("principal", "talk", "left"), el("p", { class: "bubble" }, "Nothing leaves this firm until you've read it."));
    desk.replaceChildren(el("h2", {}, "You're the compliance desk"), el("p", {}, "Eight messages are waiting. Approve the ones that follow the rules. If one breaks a rule, tap the line that does it, then say which rule." + (best ? " Your record is " + best + " of " + G.mail.SIZE + "." : "")), el("div", { class: "row" }, button("Open the inbox", start)));
    function start() {
      scene.hidden = true;
      W.mail(desk, G.mail.shift(SIE.state(), SIE.bests(), rnd), { focus: true, end: function (r) {
        var was = record(SIE.state(), "mail"), top = played(function (st) { return G.best(st, "mail", r.right); });
        SIE.shell();
        SIE.sound(r.right >= 6 ? "win" : "right");
        SIE.result(r.right >= 6 ? "principal" : SIE.me(), r.right >= 6 ? "nod" : "shock", "You got " + r.right + " of " + r.of + " right", [el("p", {}, better(top, was, function (x) { return x + " of " + r.of; })), SIE.rewatch(r.keys), el("div", { class: "row" }, [button("Read eight more", start), allGames()])]).show(desk);
        if (r.right === r.of) SIE.confetti();
      } });
    }
  }

  // ---------------------------------------------------------------- order desk
  function orders() {
    var desk = el("div", { class: "card play-desk" }), done = G.wins(SIE.state(), "desk").length;
    frame(NAMES.desk, desk);
    desk.replaceChildren(el("h2", {}, "Six customers want something done"), el("p", {}, "Fill in a ticket for each one: buy or sell, the kind of order, and the price. Then watch the market to see what your order does." + (done ? " You've helped " + done + " of " + G.desk.WANTS.length + " kinds of customer so far." : "")),
      el("dl", { class: "terms-list pairs" }, [["Market", "Fills right away, at whatever the price is"], ["Limit", "Waits for your price or better"], ["Stop", "Goes off at your price, then fills at whatever the price is"], ["Stop-limit", "Goes off at your price, then holds out for it"]].map(function (x) { return el("div", {}, [el("dt", {}, x[0]), el("dd", {}, x[1])]); })), el("div", { class: "row" }, button("Take the first call", start)));
    function start() {
      W.desk(desk, G.desk.shift(SIE.state(), rnd), { focus: true, end: function (r) {
        played(function () {});
        var n = G.wins(SIE.state(), "desk").length;
        SIE.shell();
        SIE.sound(r.right >= 5 ? "win" : "right");
        SIE.result(SIE.me(), r.right >= 4 ? "joy" : "shock", "You got " + r.right + " of " + r.of + " orders right", [el("p", {}, n === G.desk.WANTS.length ? "You've now helped every kind of customer." : "That's " + n + " of " + G.desk.WANTS.length + " kinds of customer helped. New kinds come first next time."),
          r.right < r.of ? el("p", {}, el("a", { href: SIE.link("order-types") }, "Watch: " + LESSONS["order-types"].title)) : null, el("div", { class: "row" }, [button("Six more customers", start), allGames()])]).show(desk);
        if (r.right === r.of) SIE.confetti();
      } });
    }
  }

  // ---------------------------------------------------------------- quick math: keep going until you've had enough
  function math() {
    var part = -1, desk = el("div", { class: "card play-desk" });
    frame(NAMES.math, desk);
    lobby();
    function lobby() {
      var best = record(SIE.state(), "math");
      desk.replaceChildren(topics(part, "Which problems?", function (p) { part = p; }), el("p", {}, "Solve as many in a row as you can. You get two tries at each, and only first tries count toward your run. Paper is fine, and the exam gives you a calculator." + (best ? " Your record is " + best + " in a row." : "")), el("div", { class: "row" }, button("Give me a problem", start)));
    }
    function start() {
      var best = record(SIE.state(), "math"), long = 0, right = 0, asked = 0, row = el("span"), stop = button("Stop here", end, "btn small plain"), box = el("div");
      desk.replaceChildren(el("div", { class: "hud" }, [row, el("span", {}, best ? "Record: " + best : ""), stop]), box);
      row.textContent = "0 in a row";
      W.math(box, function (last) { return G.math.next(SIE.state(), SIE.bests(), part, last, rnd); }, { focus: true, end: end, score: function (run, first, n) {
        asked = n;
        if (first) right += 1;
        long = Math.max(long, run);
        row.textContent = run + " in a row";
        if (n === 1) played(function () {});
        if (run && run % 5 === 0) SIE.confetti();
        LEARN.change(function (st) { G.best(st, "math", run); });
      } });
      function end() {
        if (!asked) return lobby();
        SIE.shell();
        SIE.sound(long > best ? "win" : "right");
        SIE.result(SIE.me(), right >= asked / 2 ? "joy" : "shock", "You solved " + right + " of " + asked + " on the first try", [el("p", {}, "Your longest run was " + long + " in a row. " + (long > best ? "That's a new record!" : best ? "Your record is " + best + "." : "")), el("p", {}, "The kinds you missed come up first next time."), el("div", { class: "row" }, [button("Keep going", start), button("Change topics", lobby, "btn plain")])]).show(desk);
      }
    }
  }

  // ---------------------------------------------------------------- term match
  function match() {
    var part = -1, desk = el("div", { class: "card match-desk" });
    frame("Term match", desk);
    lobby();
    function lobby() {
      var best = record(SIE.state(), "match");
      desk.replaceChildren(topics(part, "Which terms?", function (p) { part = p; }), el("p", {}, "Tap a term, then its meaning. You have " + G.match.SECONDS + " seconds, a wrong pair costs " + G.match.PENALTY + ", and " + G.match.STREAK + " right in a row win back " + G.match.BACK + "." + (best ? " Your record is " + many(best, "pair") + "." : "")),
        el("div", { class: "row" }, [button("Start the clock", function () { start(false); }), button("Play without the clock", function () { start(true); }, "btn plain")]));
    }
    function start(slow) {
      var deck = G.match.deck(SIE.state(), SIE.bests(), part, rnd), g = G.match.start(slow ? G.match.calm(deck) : deck, rnd), pick = { left: null, right: null }, done = [], locked = {};
      var time = el("span", { class: "time" }), bar = SIE.meter(1, "Time left", "plain"), score = el("span", {}), say = el("p", { class: "unseen", role: "status" });
      var tiles = { left: column("left"), right: column("right") };
      desk.replaceChildren(el("div", { class: "hud" }, slow ? [el("span", {}, "No clock, take your time"), score] : [time, bar, score]), el("div", { class: "columns" }, [el("div", {}, tiles.left), el("div", {}, tiles.right)]), say);
      SIE.toTop(desk);
      paint();
      tiles.left[0].focus({ preventScroll: true });
      var clock = slow ? { take: function () {}, stop: function () {} } : countdown(G.match.SECONDS * 1000, function (left) {
        time.textContent = Math.ceil(left / 1000) + "s";
        time.classList.toggle("low", left <= 10000);
        bar.firstChild.style.width = left / G.match.SECONDS / 10 + "%";
      }, function () { end(false); });

      function column(side) { return Array.from({ length: G.match.ROWS }, function (_, i) { return button("", function () { tap(side, i); }, "tile " + side); }); }
      function paint() {
        ["left", "right"].forEach(function (side) {
          tiles[side].forEach(function (b, i) {
            var k = g[side][i], text = k ? G.match.term(k)[side === "left" ? 0 : 1] : "";
            if (b.key !== k) { b.key = k; b.textContent = text; b.className = "tile " + side + (k ? " fresh" : " gone"); b.disabled = !k; }
            b.setAttribute("aria-pressed", String(pick[side] === i));
          });
        });
        score.textContent = many(g.score, "pair");
      }
      function tap(side, i) {
        if (locked[side + i]) return;
        pick[side] = pick[side] === i ? null : i;
        if (pick.left === null || pick.right === null) return paint();
        var a = tiles.left[pick.left], b = tiles.right[pick.right], ids = ["left" + pick.left, "right" + pick.right], k = g.left[pick.left], res = G.match.pick(g, pick.left, pick.right, rnd);
        pick = { left: null, right: null };
        ids.forEach(function (x) { locked[x] = 1; });
        [a, b].forEach(function (n) { n.setAttribute("aria-pressed", "false"); n.classList.add(res); });
        var back = G.match.bonus(g);
        if (res === "hit") done.push(k); else clock.take(G.match.PENALTY * 1000);
        if (res === "hit" && back && !slow) { clock.take(-back * 1000); pop(desk, "+" + back + "s", "good mid"); }
        SIE.sound(res === "hit" ? "coin" : "wrong");
        say.textContent = res === "hit" ? "Match" : "Not a match";
        score.textContent = many(g.score, "pair") + (g.run > 2 ? ", " + g.run + " in a row" : "");
        setTimeout(function () {
          ids.forEach(function (x) { delete locked[x]; });
          [a, b].forEach(function (n) { n.classList.remove(res); });
          var held = [a, b].indexOf(document.activeElement) >= 0, first;
          paint();
          if (held && document.activeElement.disabled !== false) { first = tiles.left.filter(function (n) { return !n.disabled; })[0]; if (first) first.focus({ preventScroll: true }); }       // matched tiles can't hold the keyboard focus
        }, res === "hit" ? 220 : slow ? 600 : 380);
        if (G.match.over(g)) { clock.stop(); setTimeout(function () { end(true); }, 300); }
      }
      function end(all) {
        var best = record(SIE.state(), "match"), top = played(function (st) {
          done.forEach(function (k) { LEARN.answer(st, k, g.missed.indexOf(k) < 0, Date.now()); });
          g.missed.forEach(function (k) { if (done.indexOf(k) < 0) LEARN.answer(st, k, false, Date.now()); });
          return !slow && G.best(st, "match", g.score);
        });
        SIE.shell();
        SIE.sound(top ? "win" : "right");
        SIE.result(SIE.me(), g.score ? "joy" : "shock", all ? "You matched every single one" : g.score ? "You matched " + many(g.score, "pair") : "Time's up", [
          el("p", {}, slow ? (g.missed.length ? "You got " + (g.score - g.missed.length) + " of them on the first try." : "All on the first try. Ready for the clock?") : better(top, best, function (x) { return many(x, "pair"); })),
          g.missed.length ? el("div", {}, [el("p", {}, "These tripped you up:"), el("dl", { class: "terms-list" }, g.missed.slice(0, 5).map(function (k) { var t = G.match.term(k); return el("div", {}, [el("dt", {}, t[0]), el("dd", {}, t[1])]); }))]) : null,
          el("div", { class: "row" }, [button("Play again", function () { start(slow); }), button("Change topics", lobby, "btn plain")])]).show(desk);
        if (top || (slow && !g.missed.length)) SIE.confetti();
      }
    }
  }

  // ---------------------------------------------------------------- trading floor
  var HAPPY = { tess: "talk", principal: "nod", red: "scream" }, UPSET = { dad: "sad", grandma: "sad", remy: "sad", nora: "think", red: "evil", principal: "stop", mayor: "sad" };
  var THANKS = ["Perfect. Thank you!", "That's exactly what I needed.", "You really know your stuff.", "Great, I'll take it!"], HMM = ["Hmm, that doesn't fix it.", "Are you sure about that?", "That's not what I asked for."];
  function floor() {
    var scene = el("div", { class: "scene floor" }), desk = el("div", { class: "card desk" });
    frame("Trading floor", [scene, desk]);
    lobby();
    function lobby() {
      var best = record(SIE.state(), "floor");
      scene.replaceChildren(SIE.actor("jax", "talk"));
      desk.replaceChildren(el("h2", {}, "Ready for your shift?"), el("p", {}, "Eight customers are on their way, each with a goal or a problem. Pick what helps them. The faster you get it right, the bigger the tip, and a third happy customer in a row starts a bonus." + (best ? " Your record is " + money(best) + "." : "")), job(G.earned(SIE.state(), "floor")), el("div", { class: "row" }, button("Open the doors", start)));
    }
    function job(total) {                              // your title, and how far the next one is
      var t = G.floor.title(total);
      return el("div", { class: "job" }, [el("p", {}, ["You're a ", el("b", {}, t.name.toLowerCase()), t.next ? ". " + money(t.next.need - total) + " more in tips makes you " + (/^chair/i.test(t.next.name) ? "" : "a ") + t.next.name.toLowerCase() + "." : ". That's as high as it goes."]), t.next ? SIE.meter((total - t.from) / (t.next.need - t.from), money(total) + " in tips so far", "shaky") : null]);
    }
    function start() {
      var keys = G.floor.shift(SIE.state(), Date.now(), rnd), n = 0, cash = 0, right = 0, run = 0, missed = [], total = el("span", { class: "cash" }), marks = [];
      serve();
      function serve() {
        if (n === keys.length) return end();
        var q = LEARN.question(keys[n], rnd), who = SIE.actor(q.who, "talk", "enter"), bubble = el("p", { class: "bubble" }, "\u201c" + q.says + "\u201d"), tip = el("span"), bar = SIE.meter(1, "Tip"), trail = el("div", {}, SIE.dots(keys.length, n, marks)), clock;
        [HAPPY[q.who] || "joy", UPSET[q.who] || "shock"].forEach(function (act) { new Image().src = "art/" + q.who + "-" + act + ".webp"; });
        total.textContent = money(cash);
        scene.replaceChildren(who, bubble, el("div", { class: "scene-hud" }, [el("span", { class: "tip" }, [tip, bar]), total]));
        clock = countdown(G.floor.RUSH, function (left) { tip.textContent = (run >= 2 ? "Bonus tip " : "Tip ") + money(G.floor.tip(G.floor.RUSH - left, run + 1)); bar.firstChild.style.width = 50 + 50 * left / G.floor.RUSH + "%"; });
        var box = SIE.ask(q, {
          heard: true, count: "Customer " + (n + 1) + " of " + keys.length,
          done: function (ok) {
            run = ok ? run + 1 : 0;
            var t = G.floor.tip(G.floor.RUSH - clock.stop(), run);
            save(keys[n], ok);
            marks[n] = ok;
            if (ok) { cash += t; right += 1; pop(scene, "+" + money(t), "good"); SIE.sound("coin"); } else { missed.push(keys[n]); SIE.sound("wrong"); }
            tip.textContent = ok ? "Tip " + money(t) : "No tip";
            if (!ok) bar.firstChild.style.width = 0;
            total.textContent = money(cash);
            who.play(ok ? HAPPY[q.who] || "joy" : UPSET[q.who] || "shock");
            bubble.textContent = (ok ? THANKS : HMM)[Math.floor(rnd() * (ok ? THANKS : HMM).length)];
            n += 1;
            trail.replaceChildren(SIE.dots(keys.length, -1, marks));
          },
          button: function () { return n === keys.length ? "Close up shop" : "Next customer"; }, next: serve });
        desk.replaceChildren(trail, box);
        if (n) box.focusTitle();
        SIE.toTop(scene);
      }
      function end() {
        var best = record(SIE.state(), "floor"), was = G.floor.title(G.earned(SIE.state(), "floor")).name, top = played(function (st) { G.earn(st, "floor", cash); return G.best(st, "floor", cash); }), stars = G.floor.stars(right), sum = G.earned(SIE.state(), "floor"), now = G.floor.title(sum).name;
        SIE.shell();
        SIE.sound(right >= 6 ? "win" : "right");
        scene.replaceChildren(SIE.actor("grandma", "joy"), SIE.actor("jax", "joy"), SIE.actor("zoe", "joy"));
        SIE.result(SIE.me(), right >= 4 ? "joy" : "shock", "You helped " + right + " of " + keys.length + " customers", [
          el("p", { class: "big" }, SIE.stars(stars)), el("p", {}, "You earned " + money(cash) + " in tips. " + (top && best ? "That's a new record!" : top ? "Come back and beat it." : "Your record is " + money(best) + ".")),
          now !== was ? el("p", { class: "promoted" }, "You've been promoted!") : null, job(sum), SIE.rewatch(missed), el("div", { class: "row" }, [button("Work another shift", start), el("a", { class: "btn plain", href: "games.html" }, "All games")])]).show(desk);
        if (right === keys.length || now !== was) SIE.confetti();
      }
    }
  }

  // ---------------------------------------------------------------- boss battles
  var PLACE = ["exchange", "shops", "brokerage", "townhall"];
  function boss() {
    var rush = SIE.param("part") === "rush", n = rush ? 0 : Number(SIE.param("part") || NaN), B = G.boss.BOSSES[n], full = rush ? G.boss.RUSH_HP : G.boss.HP;
    if (!B) return choose();
    var scene = el("div", { class: "scene arena" }), desk = el("div", { class: "card desk" });
    frame(rush ? "Boss rush" : B.name, [scene, desk]);
    fight();
    function fight() {
      if (rush) { n = 0; B = G.boss.BOSSES[0]; }
      var f = rush ? G.boss.rush(SIE.state(), SIE.bests(), rnd) : G.boss.start(n, SIE.state(), SIE.bests(), rnd), you = SIE.actor(SIE.me(), "talk", "you-there"), foe = SIE.actor(B.who, B.idle, "foe"), rest = null, turns = 0;
      var bubble = el("p", { class: "bubble" }, B.hello), hp = SIE.meter(1, "", "weak"), hearts = el("span", { class: "hearts" }), place = el("img", { class: "place", src: "art/" + PLACE[n] + ".webp", alt: "" }), title = el("b", {}, B.name);
      ready();
      scene.replaceChildren(place, you, foe, bubble, el("div", { class: "scene-hud" }, [hearts, el("span", { class: "hp" }, [title, hp])]));
      paint();
      ask(false);
      function ready() { [B.hit, B.happy, B.down].forEach(function (a) { new Image().src = "art/" + B.who + "-" + a + ".webp"; }); }
      function enter() {                               // boss rush: the next one walks in
        G.boss.advance(f);
        n = f.section;
        B = G.boss.BOSSES[n];
        ready();
        foe.who = B.who;
        foe.play(B.idle);
        place.src = "art/" + PLACE[n] + ".webp";
        title.textContent = B.name;
        bubble.textContent = B.hello;
        paint();
        ask(true);
      }
      function paint() {
        hp.firstChild.style.width = 100 * f.hp / full + "%";
        hp.setAttribute("aria-label", B.name + " has " + f.hp + " of " + full + " health left");
        hearts.setAttribute("role", "img");
        hearts.setAttribute("aria-label", "You have " + many(f.hearts, "heart"));
        hearts.replaceChildren.apply(hearts, [0, 1, 2].map(function (i) { var h = SIE.icon("heart"); if (i < f.hearts) h.classList.add("on"); return h; }));
      }
      function ask(focus) {
        var key = f.queue[0], q = LEARN.question(key, rnd), help = null, box = SIE.ask(q, {
          count: f.run >= 2 ? "On a roll: right answers do double damage" : "Question " + (G.boss.HEARTS - f.hearts + turns + 1),
          done: function (ok) {
            if (help) help.remove();
            save(key, ok);
            turns += ok ? 1 : 0;
            var hit = G.boss.answer(f, ok), over = G.boss.state(f);
            clearTimeout(rest);
            if (ok) { foe.play(over === "win" || over === "next" ? B.down : B.hit); pose(foe, "hurt", 500); pop(scene, "-" + hit, "bad"); SIE.sound("hit"); you.play("joy"); }
            else { foe.play(B.happy); pose(scene, "jolt", 400); SIE.sound("wrong"); you.play("shock"); }
            bubble.textContent = over === "win" || over === "next" ? B.won : over === "lose" ? B.lost : ok ? OUCH[Math.floor(rnd() * OUCH.length)] : HA[Math.floor(rnd() * HA.length)];
            if (over === "on") rest = setTimeout(function () { foe.play(B.idle); you.play("talk"); }, 1900);
            paint();
          },
          button: function () { var now = G.boss.state(f); return now === "on" ? "Next question" : now === "next" ? "Next: " + G.boss.BOSSES[n + 1].name : "See the result"; },
          next: function () { var now = G.boss.state(f); if (now === "on") ask(true); else if (now === "next") enter(); else end(); } });
        if (!f.helped && q.a.length === 4) {
          help = el("div", { class: "row help" }, button("Take away two wrong answers", function () { box.drop(G.boss.half(f, q, rnd)); help.remove(); box.focusTitle(); }, "btn small plain"));
          help.append(el("span", { class: "muted" }, "You can do this once a fight."));
          box.append(help);
        }
        desk.replaceChildren(box);
        if (focus) box.focusTitle();
        SIE.toTop(scene);
      }
      function end() {
        var win = G.boss.state(f) === "win", first = played(function (st) { return win && G.win(st, "boss", rush ? "rush" : String(n)); }), after = G.boss.BOSSES[n + 1];
        SIE.shell();
        SIE.sound(win ? "win" : "lose");
        if (rush) {
          SIE.result(SIE.me(), win ? "joy" : "shock", win ? "You beat all four in a row!" : "You got past " + many(n, "boss").replace("bosss", "bosses"), [
            el("p", {}, win ? "You had " + many(f.hearts, "heart") + " left. That covers every part of the exam in one go." : B.name + " stopped you. The ones you missed come up first next time."), SIE.rewatch(f.missed),
            el("div", { class: "row" }, [button(win ? "Do it again" : "Try again", fight), el("a", { class: "btn plain", href: "games.html?play=boss" }, "All bosses")])]).show(desk);
          if (win) SIE.confetti();
          return;
        }
        SIE.result(SIE.me(), win ? "joy" : "shock", win ? "You beat " + B.name + "!" : B.name + " wins this round", [
          el("p", {}, win ? (f.hearts === G.boss.HEARTS ? "You didn't lose a single heart." : "You had " + many(f.hearts, "heart") + " left.") + (first ? " That's " + G.wins(SIE.state(), "boss").filter(function (x) { return x !== "rush"; }).length + " of 4 bosses down." : "") : (f.hp === G.boss.HP ? "You didn't land a hit this time." : "You got it down to " + f.hp + " of " + G.boss.HP + " health.") + " The ones you missed come up first next time."),
          SIE.rewatch(f.missed),
          el("div", { class: "row" }, win ? [after ? el("a", { class: "btn", href: "games.html?play=boss&part=" + (n + 1) }, "Next: " + after.name) : el("a", { class: "btn", href: "index.html" }, "Back to town"), button("Rematch", fight, "btn plain")] : [button("Try again", fight), el("a", { class: "btn plain", href: "index.html#part-" + n }, "Study this part first")])]).show(desk);
        if (win) SIE.confetti();
      }
    }
  }
  var OUCH = ["Ouch!", "Lucky guess.", "Hey, stop that!", "You studied, didn't you?", "That one hurt."], HA = ["Ha! Not even close.", "Is that your final answer?", "Too easy.", "You'll need more than that."];
  function choose() {
    var won = G.wins(SIE.state(), "boss");
    frame("Boss battles", [el("p", {}, "Take 10 health off a boss before you lose 3 hearts. Three right in a row does double damage, and once a fight you can take away two wrong answers."), el("div", { class: "bosses" }, G.boss.BOSSES.map(function (B, n) {
      var beaten = won.indexOf(String(n)) >= 0;
      return el("a", { class: "game-card", href: "games.html?play=boss&part=" + n }, [el("div", { class: "scene arena", "aria-hidden": "true" }, [el("img", { class: "place", src: "art/" + PLACE[n] + ".webp", alt: "" }), SIE.actor(B.who, B.idle, "foe")]),
        el("div", { class: "about" }, [el("h2", {}, B.name), el("p", {}, SECTIONS[n].name), beaten ? el("p", {}, el("span", { class: "chip strong" }, [SIE.icon("check"), "Beaten"])) : null])]);
    })), el("a", { class: "game-card rush", href: "games.html?play=boss&part=rush" }, [el("div", { class: "scene arena", "aria-hidden": "true" }, G.boss.BOSSES.map(function (B) { return SIE.actor(B.who, B.idle); })),
      el("div", { class: "about" }, [el("h2", {}, "Boss rush"), el("p", {}, "All four in a row, half the health each, and one set of hearts. A good warm-up for a practice exam."), won.indexOf("rush") >= 0 ? el("p", {}, el("span", { class: "chip strong" }, [SIE.icon("check"), "Beaten"])) : null])])]);
    document.body.classList.remove("busy");
  }

  // ---------------------------------------------------------------- chart lab
  var LABS = { bond: "Bonds", option: "Options", margin: "Margin" };
  function lab() {
    var levels = G.lab.LEVELS, won = G.wins(SIE.state(), "lab"), now = Math.max(0, levels.findIndex(function (v) { return won.indexOf(v.id) < 0; })), list = el("nav", { class: "levels", "aria-label": "Puzzles" }), desk = el("div", { class: "card lab" });
    var asked = levels.findIndex(function (v) { return v.id === SIE.param("level"); });
    if (asked >= 0) now = asked;
    frame("Chart lab", [list, desk]);
    open(now, false);
    function menu() {
      list.replaceChildren.apply(list, Object.keys(LABS).map(function (k) {
        return el("div", {}, [el("h2", {}, LABS[k]), el("div", { class: "grid" }, levels.map(function (v, i) {
          if (v.lab !== k) return null;
          var n = levels.slice(0, i + 1).filter(function (x) { return x.lab === k; }).length, ok = won.indexOf(v.id) >= 0, b = button(ok ? SIE.icon("check") : String(n), function () { open(i, true); }, "cell" + (ok ? " done" : ""));
          b.setAttribute("aria-label", LABS[k] + " puzzle " + n + ": " + v.name + (ok ? ", solved" : ""));
          if (i === now) b.setAttribute("aria-current", "true");
          return b;
        }))]);
      }));
    }
    function open(i, focus) {
      now = i;
      menu();
      W.puzzle(desk, levels[i], { focus: focus, solved: function (yours) {
        if (yours) { played(function () {}); won = G.wins(SIE.state(), "lab"); SIE.shell(); SIE.confetti(); menu(); }
        var more = levels.findIndex(function (w, k) { return k > i && won.indexOf(w.id) < 0; });
        if (more < 0) more = levels.findIndex(function (w, k) { return won.indexOf(w.id) < 0 && k !== i; });
        return more < 0 ? el("a", { class: "btn", href: "games.html" }, "All solved! Back to the games") : { text: "Next puzzle", act: function () { open(more, true); } };
      } });
    }
  }

  var pages = { sort: sort, match: match, mail: mail, lab: lab, desk: orders, floor: floor, math: math, boss: boss }, want = SIE.param("play");
  (Object.prototype.hasOwnProperty.call(pages, want || "") ? pages[want] : menu)();
})();
