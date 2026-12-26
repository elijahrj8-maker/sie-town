// The games page: the menu and the four games. Their rules are in games.js.
(function () {
  "use strict";
  var el = SIE.el, svg = SIE.svg, button = SIE.button, many = SIE.many, G = GAMES, rnd = Math.random, root = document.getElementById("games");

  function money(n) { return (n < 0 ? "-$" : "$") + Math.abs(Math.round(n)).toLocaleString("en-US"); }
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
  function pose(node, cls, ms) { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); setTimeout(function () { node.classList.remove(cls); }, ms); }
  function pop(scene, text, cls) { var n = el("b", { class: "float " + cls, "aria-hidden": "true" }, text); scene.append(n); setTimeout(function () { n.remove(); }, 1200); }

  // ---------------------------------------------------------------- the menu
  function menu() {
    var st = SIE.state(), solved = G.wins(st, "lab").length, beaten = G.wins(st, "boss").length, m = record(st, "match"), f = record(st, "floor");
    var cards = [
      ["match", "Term match", "Race the clock to pair terms with their meanings.", m ? "Record: " + many(m, "pair") : "One minute", [el("span", { class: "tile" }, "Dividend"), el("span", { class: "tile" }, "A share of the profits"), SIE.actor("mia", "joy")]],
      ["floor", "Trading floor", "Customers walk up with a goal or a problem. Pick what helps them.", f ? "Record: " + money(f) + " in tips" : "Eight customers", [SIE.actor("grandma", "talk")]],
      ["lab", "Chart lab", "Drag prices and interest rates, watch bonds and options react, and hit the target.", solved ? solved + " of " + G.lab.LEVELS.length + " solved" : G.lab.LEVELS.length + " puzzles", [sketch(), SIE.actor("kai", "talk")]],
      ["boss", "Boss battles", "Each part of the exam has a boss. Right answers hit, and wrong ones cost you a heart.", beaten ? beaten + " of 4 beaten" : "Four bosses", [SIE.actor("red", "evil"), SIE.actor("mayor", "cross")]]];
    function sketch() {
      return svg("svg", { viewBox: "0 0 240 130", "aria-hidden": "true" }, [svg("path", { d: "M10 20Q70 88 230 108", class: "curve" }), svg("path", { d: "M10 70H230", class: "par" }), svg("circle", { cx: 85, cy: 73, r: 10, class: "dot" })]);
    }
    root.append(el("div", { class: "wrap title" }, [el("h1", {}, "Games"), el("p", {}, "Every answer here counts toward what you know, and anything you miss joins your daily review.")]),
      el("div", { class: "wrap menu" }, cards.map(function (c) {
        return el("a", { class: "game-card", href: "games.html?play=" + c[0] }, [el("div", { class: "scene " + c[0], "aria-hidden": "true" }, c[4]), el("div", { class: "about" }, [el("h2", {}, c[1]), el("p", {}, c[2]), el("p", { class: "muted" }, c[3])])]);
      })));
  }

  // ---------------------------------------------------------------- term match
  function match() {
    var part = -1, desk = el("div", { class: "card match-desk" });
    frame("Term match", desk);
    lobby();
    function lobby() {
      var best = record(SIE.state(), "match");
      desk.replaceChildren(el("fieldset", { class: "pills" }, [el("legend", {}, "Which terms?")].concat([["All topics", -1]].concat(SECTIONS.map(function (s, i) { return [s.name, i]; })).map(function (x) {
        var input = el("input", { type: "radio", name: "part", value: x[1] });
        input.checked = x[1] === part;
        input.addEventListener("change", function () { part = x[1]; });
        return el("label", {}, [input, el("span", {}, x[0])]);
      }))), el("p", {}, "Tap a term, then its meaning. You have " + G.match.SECONDS + " seconds, and a wrong pair costs " + G.match.PENALTY + "." + (best ? " Your record is " + many(best, "pair") + "." : "")), el("div", { class: "row" }, button("Start the clock", start)));
    }
    function start() {
      var g = G.match.start(G.match.deck(SIE.state(), SIE.bests(), part, rnd), rnd), pick = { left: null, right: null }, done = [], locked = {};
      var time = el("span", { class: "time" }), bar = SIE.meter(1, "Time left", "plain"), score = el("span", {}), say = el("p", { class: "unseen", role: "status" });
      var tiles = { left: column("left"), right: column("right") };
      desk.replaceChildren(el("div", { class: "hud" }, [time, bar, score]), el("div", { class: "columns" }, [el("div", {}, tiles.left), el("div", {}, tiles.right)]), say);
      SIE.toTop(desk);
      paint();
      tiles.left[0].focus({ preventScroll: true });
      var clock = countdown(G.match.SECONDS * 1000, function (left) {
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
        if (res === "hit") done.push(k); else clock.take(G.match.PENALTY * 1000);
        SIE.sound(res === "hit" ? "coin" : "wrong");
        say.textContent = res === "hit" ? "Match" : "Not a match";
        score.textContent = many(g.score, "pair");
        setTimeout(function () {
          ids.forEach(function (x) { delete locked[x]; });
          [a, b].forEach(function (n) { n.classList.remove(res); });
          var held = [a, b].indexOf(document.activeElement) >= 0, first;
          paint();
          if (held && document.activeElement.disabled !== false) { first = tiles.left.filter(function (n) { return !n.disabled; })[0]; if (first) first.focus({ preventScroll: true }); }       // matched tiles can't hold the keyboard focus
        }, res === "hit" ? 220 : 380);
        if (G.match.over(g)) { clock.stop(); setTimeout(function () { end(true); }, 300); }
      }
      function end(all) {
        var best = record(SIE.state(), "match"), top = played(function (st) {
          done.forEach(function (k) { LEARN.answer(st, k, g.missed.indexOf(k) < 0, Date.now()); });
          g.missed.forEach(function (k) { if (done.indexOf(k) < 0) LEARN.answer(st, k, false, Date.now()); });
          return G.best(st, "match", g.score);
        });
        SIE.shell();
        SIE.sound(top ? "win" : "right");
        SIE.result(SIE.me(), g.score ? "joy" : "shock", all ? "You matched every single one" : g.score ? "You matched " + many(g.score, "pair") : "Time's up", [
          el("p", {}, top && best ? "That's a new record. The old one was " + best + "." : top ? "That's your first record. Come back and beat it." : "Your record is " + many(best, "pair") + "."),
          g.missed.length ? el("div", {}, [el("p", {}, "These tripped you up:"), el("dl", { class: "terms-list" }, g.missed.slice(0, 5).map(function (k) { var t = G.match.term(k); return el("div", {}, [el("dt", {}, t[0]), el("dd", {}, t[1])]); }))]) : null,
          el("div", { class: "row" }, [button("Play again", start), button("Change topics", lobby, "btn plain")])]).show(desk);
        if (top) SIE.confetti();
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
      desk.replaceChildren(el("h2", {}, "Ready for your shift?"), el("p", {}, "Eight customers are on their way, each with a goal or a problem. Pick what helps them. The faster you get it right, the bigger the tip." + (best ? " Your record is " + money(best) + "." : "")), el("div", { class: "row" }, button("Open the doors", start)));
    }
    function start() {
      var keys = G.floor.shift(SIE.state(), Date.now(), rnd), n = 0, cash = 0, right = 0, missed = [], total = el("span", { class: "cash" }), marks = [];
      serve();
      function serve() {
        if (n === keys.length) return end();
        var q = LEARN.question(keys[n], rnd), who = SIE.actor(q.who, "talk", "enter"), bubble = el("p", { class: "bubble" }, "\u201c" + q.says + "\u201d"), tip = el("span"), bar = SIE.meter(1, "Tip"), trail = el("div", {}, SIE.dots(keys.length, n, marks)), clock;
        [HAPPY[q.who] || "joy", UPSET[q.who] || "shock"].forEach(function (act) { new Image().src = "art/" + q.who + "-" + act + ".webp"; });
        total.textContent = money(cash);
        scene.replaceChildren(who, bubble, el("div", { class: "scene-hud" }, [el("span", { class: "tip" }, [tip, bar]), total]));
        clock = countdown(G.floor.RUSH, function (left) { tip.textContent = "Tip " + money(G.floor.tip(G.floor.RUSH - left)); bar.firstChild.style.width = 50 + 50 * left / G.floor.RUSH + "%"; });
        var box = SIE.ask(q, {
          heard: true, count: "Customer " + (n + 1) + " of " + keys.length,
          done: function (ok) {
            var t = G.floor.tip(G.floor.RUSH - clock.stop());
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
        var best = record(SIE.state(), "floor"), top = played(function (st) { return G.best(st, "floor", cash); }), stars = G.floor.stars(right);
        SIE.shell();
        SIE.sound(right >= 6 ? "win" : "right");
        scene.replaceChildren(SIE.actor("grandma", "joy"), SIE.actor("jax", "joy"), SIE.actor("zoe", "joy"));
        SIE.result(SIE.me(), right >= 4 ? "joy" : "shock", "You helped " + right + " of " + keys.length + " customers", [
          el("p", { class: "big" }, SIE.stars(stars)), el("p", {}, "You earned " + money(cash) + " in tips. " + (top && best ? "That's a new record!" : top ? "Come back and beat it." : "Your record is " + money(best) + ".")),
          SIE.rewatch(missed), el("div", { class: "row" }, [button("Work another shift", start), el("a", { class: "btn plain", href: "games.html" }, "All games")])]).show(desk);
        if (right === keys.length) SIE.confetti();
      }
    }
  }

  // ---------------------------------------------------------------- boss battles
  var PLACE = ["exchange", "shops", "brokerage", "townhall"];
  function boss() {
    var n = Number(SIE.param("part") || NaN), B = G.boss.BOSSES[n];
    if (!B) return choose();
    var scene = el("div", { class: "scene arena" }), desk = el("div", { class: "card desk" });
    frame(B.name, [scene, desk]);
    fight();
    function fight() {
      var f = G.boss.start(n, SIE.state(), SIE.bests(), rnd), you = SIE.actor(SIE.me(), "talk", "you-there"), foe = SIE.actor(B.who, B.idle, "foe"), rest = null, turns = 0;
      var bubble = el("p", { class: "bubble" }, B.hello), hp = SIE.meter(1, "", "weak"), hearts = el("span", { class: "hearts" });
      [B.hit, B.happy, B.down].forEach(function (a) { new Image().src = "art/" + B.who + "-" + a + ".webp"; });
      scene.replaceChildren(el("img", { class: "place", src: "art/" + PLACE[n] + ".webp", alt: "" }), you, foe, bubble, el("div", { class: "scene-hud" }, [hearts, el("span", { class: "hp" }, [el("b", {}, B.name), hp])]));
      paint();
      ask(false);
      function paint() {
        hp.firstChild.style.width = 100 * f.hp / G.boss.HP + "%";
        hp.setAttribute("aria-label", B.name + " has " + f.hp + " of " + G.boss.HP + " health left");
        hearts.setAttribute("role", "img");
        hearts.setAttribute("aria-label", "You have " + many(f.hearts, "heart"));
        hearts.replaceChildren.apply(hearts, [0, 1, 2].map(function (i) { var h = SIE.icon("heart"); if (i < f.hearts) h.classList.add("on"); return h; }));
      }
      function ask(focus) {
        var key = f.queue[0], box = SIE.ask(LEARN.question(key, rnd), {
          count: f.run >= 2 ? "On a roll: right answers do double damage" : "Question " + (G.boss.HEARTS - f.hearts + turns + 1),
          done: function (ok) {
            save(key, ok);
            turns += ok ? 1 : 0;
            var hit = G.boss.answer(f, ok), over = G.boss.state(f);
            clearTimeout(rest);
            if (ok) { foe.play(over === "win" ? B.down : B.hit); pose(foe, "hurt", 500); pop(scene, "-" + hit, "bad"); SIE.sound("hit"); you.play("joy"); }
            else { foe.play(B.happy); pose(scene, "jolt", 400); SIE.sound("wrong"); you.play("shock"); }
            bubble.textContent = over === "win" ? B.won : over === "lose" ? B.lost : ok ? OUCH[Math.floor(rnd() * OUCH.length)] : HA[Math.floor(rnd() * HA.length)];
            if (over === "on") rest = setTimeout(function () { foe.play(B.idle); you.play("talk"); }, 1900);
            paint();
          },
          button: function () { return G.boss.state(f) === "on" ? "Next question" : "See the result"; }, next: function () { if (G.boss.state(f) === "on") ask(true); else end(); } });
        desk.replaceChildren(box);
        if (focus) box.focusTitle();
        SIE.toTop(scene);
      }
      function end() {
        var win = f.hp <= 0, first = played(function (st) { return win && G.win(st, "boss", String(n)); }), after = G.boss.BOSSES[n + 1];
        SIE.shell();
        SIE.sound(win ? "win" : "lose");
        SIE.result(SIE.me(), win ? "joy" : "shock", win ? "You beat " + B.name + "!" : B.name + " wins this round", [
          el("p", {}, win ? (f.hearts === G.boss.HEARTS ? "You didn't lose a single heart." : "You had " + many(f.hearts, "heart") + " left.") + (first ? " That's " + G.wins(SIE.state(), "boss").length + " of 4 bosses down." : "") : (f.hp === G.boss.HP ? "You didn't land a hit this time." : "You got it down to " + f.hp + " of " + G.boss.HP + " health.") + " The ones you missed come up first next time."),
          SIE.rewatch(f.missed),
          el("div", { class: "row" }, win ? [after ? el("a", { class: "btn", href: "games.html?play=boss&part=" + (n + 1) }, "Next: " + after.name) : el("a", { class: "btn", href: "index.html" }, "Back to town"), button("Rematch", fight, "btn plain")] : [button("Try again", fight), el("a", { class: "btn plain", href: "index.html#part-" + n }, "Study this part first")])]).show(desk);
        if (win) SIE.confetti();
      }
    }
  }
  var OUCH = ["Ouch!", "Lucky guess.", "Hey, stop that!", "You studied, didn't you?", "That one hurt."], HA = ["Ha! Not even close.", "Is that your final answer?", "Too easy.", "You'll need more than that."];
  function choose() {
    var won = G.wins(SIE.state(), "boss");
    frame("Boss battles", [el("p", {}, "Take 10 health off a boss before you lose 3 hearts. Three right in a row does double damage."), el("div", { class: "bosses" }, G.boss.BOSSES.map(function (B, n) {
      var beaten = won.indexOf(String(n)) >= 0;
      return el("a", { class: "game-card", href: "games.html?play=boss&part=" + n }, [el("div", { class: "scene arena", "aria-hidden": "true" }, [el("img", { class: "place", src: "art/" + PLACE[n] + ".webp", alt: "" }), SIE.actor(B.who, B.idle, "foe")]),
        el("div", { class: "about" }, [el("h2", {}, B.name), el("p", {}, SECTIONS[n].name), beaten ? el("p", {}, el("span", { class: "chip strong" }, [SIE.icon("check"), "Beaten"])) : null])]);
    }))]);
    document.body.classList.remove("busy");
  }

  // ---------------------------------------------------------------- chart lab
  var LABS = { bond: "Bonds", option: "Options", margin: "Margin" }, WHAT = { rate: "Market interest rate", years: "Years to maturity", coupon: "Coupon" };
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
          var n = i - levels.findIndex(function (x) { return x.lab === k; }) + 1, ok = won.indexOf(v.id) >= 0, b = button(ok ? SIE.icon("check") : String(n), function () { open(i, true); }, "cell" + (ok ? " done" : ""));
          b.setAttribute("aria-label", LABS[k] + " puzzle " + n + ": " + v.name + (ok ? ", solved" : ""));
          if (i === now) b.setAttribute("aria-current", "true");
          return b;
        }))]);
      }));
    }
    function unit(v, x) { return v.lab === "bond" ? (v.vary === "years" ? many(x, "year") : x + "%") : "$" + x; }
    function words(v, x) {
      var y = G.lab.at(v, x);
      if (v.lab === "bond") return "The bond is worth " + money(y);
      if (v.lab === "option") return y === 0 ? "You break even" : y > 0 ? "You make " + money(y) : "You lose " + money(-y);
      return y.equity < 0 ? "You owe " + money(-y.equity) + " more than your stock is worth" : "Your equity is " + money(y.equity) + ", or " + Math.round(y.percent) + "%";
    }
    function open(i, focus) {
      now = i;
      menu();
      var v = levels[i], x = v.start, lo = v.slider[0], hi = v.slider[1], step = v.slider[2], seen = [x, x], solved = false, tries = 0, wide = 0;
      var plot = el("div", { class: "plot" }), read = el("p", { class: "readout" }), feed = el("div", { class: "feed", role: "status" }), h = el("h2", { tabindex: "-1" }, v.name);
      var range = el("input", { type: "range", min: lo, max: hi, step: step, value: x, "aria-label": v.lab === "bond" ? WHAT[v.vary] : "Stock price" });
      function nudge(d) { return function () { set(x + d * step); check(); }; }
      desk.replaceChildren(el("div", { class: "goal" }, [h, el("p", {}, v.goal), read, feed]), el("div", {}, [plot, el("div", { class: "slide" }, [el("span", {}, v.lab === "bond" ? WHAT[v.vary] : "Stock price"), el("div", {}, [minus(), range, plus()])])]));
      function minus() { var b = button("\u2212", nudge(-1), "btn small plain round"); b.setAttribute("aria-label", "A little less"); return b; }
      function plus() { var b = button("+", nudge(1), "btn small plain round"); b.setAttribute("aria-label", "A little more"); return b; }
      range.addEventListener("input", function () { set(Number(range.value)); });
      range.addEventListener("change", check);
      var chart = v.lab === "margin" ? bars(plot, v) : curve(plot, v, lo, hi, function (to) { set(to); }, check);
      set(x);
      if (focus) { h.focus({ preventScroll: true }); SIE.toTop(desk); }

      function set(to) {
        x = Math.max(lo, Math.min(hi, Math.round((to - lo) / step) * step + lo));
        seen = [Math.min(seen[0], x), Math.max(seen[1], x)];
        var old = !solved && feed.querySelector("p");
        if (old) old.remove();                                  // "Not there yet" is about the last try, not this one
        range.value = x;
        range.setAttribute("aria-valuetext", unit(v, x) + ". " + words(v, x));
        read.textContent = words(v, x) + (v.lab === "bond" ? "" : " at $" + x) + ".";
        chart(x, solved ? [lo, hi] : seen, unit(v, x));
      }
      function check() {
        if (solved || (x === v.start && !tries)) return;
        if (G.lab.won(v, x)) return win(true);
        tries += 1;
        feed.replaceChildren(el("p", {}, "Not there yet. Keep going."));
        if (tries >= 3) feed.append(button("Show me", function () { set(v.answer); win(false); }, "btn small plain"));
      }
      function win(yours) {
        solved = true;
        if (yours) { played(function (st) { G.win(st, "lab", v.id); }); won = G.wins(SIE.state(), "lab"); SIE.shell(); SIE.sound("win"); SIE.confetti(); menu(); }
        chart(x, [lo, hi], unit(v, x));
        var more = levels.findIndex(function (w, k) { return k > i && won.indexOf(w.id) < 0; });
        if (more < 0) more = levels.findIndex(function (w) { return won.indexOf(w.id) < 0 && w !== v; });
        var go = more < 0 ? el("a", { class: "btn", href: "games.html" }, "All games") : button("Next puzzle", function () { open(more, true); });
        feed.replaceChildren(el("div", { class: "why " + (yours ? "good" : "") }, [el("p", {}, [el("b", {}, yours ? "You got it. " : "Here it is. "), v.why]), more < 0 ? el("p", {}, "That's all " + levels.length + " puzzles solved!") : null, el("p", {}, el("a", { href: SIE.link(v.lesson) }, "Lesson: " + LESSONS[v.lesson].title))]), el("div", { class: "row" }, go));
        go.focus({ preventScroll: true });
      }
    }
    // A line that draws itself where you've been. Drag the point, or use the slider.
    function curve(box, v, lo, hi, move, drop) {
      var bond = v.lab === "bond", ys = [], step = v.slider[2];
      for (var a = lo; a <= hi + 1e-9; a += step) ys.push([a, G.lab.at(v, a)]);
      var min = Math.min.apply(null, ys.map(function (p) { return p[1]; })), max = Math.max.apply(null, ys.map(function (p) { return p[1]; })), tick = [100, 200, 500, 1000, 2000].filter(function (t) { return (max - min) / t <= 6; })[0] || 2000;
      var y0 = Math.floor(Math.min(min, bond ? 900 : 0) / tick) * tick, y1 = Math.ceil(Math.max(max, bond ? 1100 : tick) / tick) * tick, last = null, held = false;
      var s = svg("svg", { role: "img", "aria-label": bond ? "The bond's price as you move the slider" : "Your profit or loss at expiration as the stock moves" });
      box.append(s);
      s.addEventListener("pointerdown", function (e) { held = true; s.setPointerCapture(e.pointerId); drag(e); });
      s.addEventListener("pointermove", function (e) { if (held) drag(e); });
      ["pointerup", "pointercancel"].forEach(function (n) { s.addEventListener(n, function () { if (held) { held = false; drop(); } }); });
      addEventListener("resize", function () { if (last && box.isConnected) draw.apply(null, last); });
      var W, H, L = 62, R = 22, T = 26, B = 44;
      function X(q) { return L + (q - lo) / (hi - lo) * (W - L - R); }
      function Y(q) { return H - B - (q - y0) / (y1 - y0) * (H - T - B); }
      function drag(e) { var b = s.getBoundingClientRect(); move(lo + (e.clientX - b.left - L) / (W - L - R) * (hi - lo)); }
      function text(x, y, t, cls) { return svg("text", { x: x, y: y, class: cls || "" }, t); }
      function draw(x, seen, tag) {
        last = [x, seen, tag];
        W = box.clientWidth || 600; H = W < 480 ? 270 : 360;
        s.setAttribute("viewBox", "0 0 " + W + " " + H);
        s.setAttribute("height", H);
        var y = G.lab.at(v, x), kids = [], base = bond ? 1000 : 0, q;
        for (q = y0; q <= y1; q += tick) if (q !== base) kids.push(svg("path", { d: "M" + L + " " + Y(q) + "H" + (W - R), class: "grid-line" }), text(L - 8, Y(q) + 5, money(q), "end"));
        kids.push(svg("path", { d: "M" + L + " " + Y(base) + "H" + (W - R), class: "base-line" }), text(L - 8, Y(base) + 5, money(base), "end strong"));
        var gap = [1, 2, 5, 10, 20, 25, 50].filter(function (t) { return (hi - lo) / t <= (W < 480 ? 5 : 6); })[0] || 50;
        for (q = Math.ceil(lo / gap) * gap; q <= hi; q += gap) kids.push(text(X(q), H - B + 22, bond ? (v.vary === "years" ? q : q + "%") : "$" + q, "mid"));
        if (!bond) kids.push(text(L + 8, Y(0) - 9, "Profit"), text(L + 8, Y(0) + 21, "Loss")); else kids.push(text(W - R, Y(1000) - 8, "Par value", "end"));
        var part = ys.filter(function (p) { return p[0] >= seen[0] - 1e-9 && p[0] <= seen[1] + 1e-9; });
        if (part.length > 1) kids.push(svg("path", { d: "M" + part.map(function (p) { return X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); }).join("L"), class: "curve" }));
        kids.push(svg("path", { d: "M" + X(x) + " " + Y(y) + "V" + (H - B), class: "drop" }), svg("circle", { cx: X(x), cy: Y(y), r: 22, class: "halo" }), svg("circle", { cx: X(x), cy: Y(y), r: 10, class: "dot" }));
        var up = Y(y) > T + 34, side = X(x) > W - 90 ? "end" : X(x) < L + 60 ? "" : "mid";
        kids.push(text(X(x), Y(y) + (up ? -20 : 36), money(y), "value " + side));
        s.replaceChildren.apply(s, kids);
      }
      return draw;
    }
    // Margin: what the stock is worth, split into the loan and what's yours, and how close you are to a margin call.
    function bars(box, v) {
      var loan = el("div", { class: "seg loan" }), mine = el("div", { class: "seg mine" }), track = el("div", { class: "track" }, [loan, mine]), top = v.set.shares * v.slider[1], val = el("b"), pct = el("b"), fill = el("i"), gauge = el("div", { class: "gauge" }, [fill, el("span", { class: "line" })]);
      box.append(el("div", { class: "split" }, [el("p", {}, ["Your stock is worth ", val]), track, el("p", { class: "key" }, [el("span", { class: "k1" }, "The loan, " + money(v.set.debit)), el("span", { class: "k2" }, "Yours")]), el("p", {}, ["Your share of it ", pct]), gauge, el("p", { class: "muted under" }, "Margin call below 25%")]));
      return function (x) {
        var y = G.lab.at(v, x);
        val.textContent = money(y.value);
        loan.style.width = 100 * Math.min(y.value, v.set.debit) / top + "%";
        mine.style.width = 100 * Math.max(0, y.equity) / top + "%";
        mine.textContent = y.equity >= top * .09 ? money(y.equity) : "";
        pct.textContent = y.equity < 0 ? "Less than nothing" : Math.round(y.percent) + "%";
        fill.style.width = Math.max(0, y.percent) + "%";
        gauge.classList.toggle("call", y.call);
      };
    }
  }

  var pages = { match: match, floor: floor, lab: lab, boss: boss }, want = SIE.param("play");
  (Object.prototype.hasOwnProperty.call(pages, want || "") ? pages[want] : menu)();
})();
