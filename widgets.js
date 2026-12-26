// The games themselves, used on the games page and inside lessons. Their rules are in games.js and games2.js.
// Each one draws itself in "holder" and calls opts.end(result) when it's over. result = { right, of, missed: [words], text }
window.WIDGETS = (function () {
  "use strict";
  var el = SIE.el, svg = SIE.svg, button = SIE.button, many = SIE.many, G = GAMES, rnd = Math.random;

  function money(n) { return (n < 0 ? "-$" : "$") + Math.abs(Math.round(n)).toLocaleString("en-US"); }
  function price(n) { return "$" + (n % 1 ? n.toFixed(2) : n); }
  function save(key, right) { LEARN.change(function (st) { G.keep(st, key, right, Date.now()); }); }
  function won(game, id) { LEARN.change(function (st) { G.win(st, game, id); }); }
  function pose(node, cls, ms) { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); setTimeout(function () { node.classList.remove(cls); }, ms); }
  function quote(t) { return /^"/.test(t) ? t : "\u201c" + t + "\u201d"; }
  function numbers(holder, act) {                    // the keys 1, 2, 3 while a game is on screen
    addEventListener("keydown", function keys(e) {
      if (!holder.isConnected) return removeEventListener("keydown", keys);
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !/^[1-9]$/.test(e.key)) return;
      act(Number(e.key) - 1);
    });
  }
  function go(text, act) {                           // the button that moves on
    var b = button(text, act), row = el("div", { class: "row" }, b);
    row.show = function (to) { to.append(row); b.focus({ preventScroll: true }); if (b.getBoundingClientRect().bottom > innerHeight - 84) b.scrollIntoView({ block: "end", behavior: SIE.calm.matches ? "auto" : "smooth" }); };
    return row;
  }

  // ---------------------------------------------------------------- quick sort: tap a pile, press its number, or drag the card there
  function sort(holder, id, opts) {
    var set = ROUNDS.sort[id], g = G.sort.start(id, rnd), marks = [], seen = {}, busy = false, drag = null;
    var title = el("h2", { tabindex: "-1" }, set.q), trail = el("div"), card = el("div", { class: "sort-card" }), say = el("p", { class: "sort-say", role: "status" }, "Tap a pile, or drag the card onto it.");
    var piles = set.piles.map(function (t, i) { return el("button", { type: "button", class: "pile", on: { click: function () { put(i); } } }, [el("span", { class: "text" }, t), el("span", { class: "n" }, "0")]); }), filled = piles.map(function () { return 0; });
    var box = el("div", { class: "sorter" }, [opts.count ? el("p", { class: "count" }, opts.count) : null, title, trail, el("div", { class: "table" }, card), el("div", { class: "piles p" + piles.length }, piles), say]);
    holder.replaceChildren(box);
    numbers(box, function (i) { if (i < piles.length) put(i); });
    card.addEventListener("pointerdown", function (e) { if (busy) return; drag = { x: e.clientX, y: e.clientY }; card.setPointerCapture(e.pointerId); card.classList.add("held"); });
    card.addEventListener("pointermove", function (e) {
      if (!drag) return;
      card.style.transform = "translate(" + (e.clientX - drag.x) + "px," + (e.clientY - drag.y) + "px) rotate(" + Math.max(-8, Math.min(8, (e.clientX - drag.x) / 18)) + "deg)";
      var i = over(e);
      piles.forEach(function (p, k) { p.classList.toggle("near", k === i); });
    });
    ["pointerup", "pointercancel"].forEach(function (n) { card.addEventListener(n, function (e) {
      if (!drag) return;
      var i = n === "pointerup" ? over(e) : -1;
      drag = null;
      card.classList.remove("held");
      piles.forEach(function (p) { p.classList.remove("near"); });
      if (i >= 0) put(i); else card.style.transform = "";
    }); });
    next();
    if (opts.focus) { title.focus({ preventScroll: true }); SIE.toTop(holder); }

    function over(e) { return piles.findIndex(function (p) { var b = p.getBoundingClientRect(); return e.clientX > b.left - 8 && e.clientX < b.right + 8 && e.clientY > b.top - 30 && e.clientY < b.bottom + 8; }); }
    function next() {
      var c = G.sort.card(g);
      busy = false;
      card.style.transform = "";
      card.className = "sort-card";
      card.textContent = c.text;
      pose(card, "deal", 300);
      trail.replaceChildren(SIE.dots(g.of, marks.length < g.of ? marks.length : -1, marks));
    }
    function put(i) {
      if (busy) return;
      busy = true;
      var c = G.sort.card(g), res = G.sort.put(g, i), to = ROUNDS.sort[id].cards[c.n][1];
      save(c.key, res === "hit");
      if (!seen[c.n]) { seen[c.n] = 1; marks.push(res === "hit"); }
      if (opts.score) opts.score(g.score, res === "hit");
      SIE.sound(res === "hit" ? "coin" : "wrong");
      if (res === "hit") {
        var a = card.getBoundingClientRect(), b = piles[i].getBoundingClientRect(), was = card.style.transform || "none";
        filled[i] += 1;
        piles[i].querySelector(".n").textContent = filled[i];
        pose(piles[i], "yes", 420);
        say.textContent = g.run > 2 ? "Right! " + g.run + " in a row." : "Right!";
        if (!SIE.calm.matches && card.animate) card.animate([{ transform: was, opacity: 1 }, { transform: (was === "none" ? "" : was + " ") + "translate(" + ((b.left + b.right - a.left - a.right) / 2) + "px," + ((b.top + b.bottom - a.top - a.bottom) / 2) + "px) scale(.35)", opacity: 0 }], { duration: 230, easing: "ease-in", fill: "forwards" }).onfinish = function () { this.cancel(); };
        setTimeout(G.sort.over(g) ? end : next, 240);
      } else {
        card.style.transform = "";
        pose(card, "miss", 420);
        pose(piles[to], "here", 1300);
        say.textContent = quote(c.text) + " goes in " + quote(set.piles[to]) + ". It'll come back.";
        setTimeout(next, 750);
      }
    }
    function end() {
      if (!g.missed.length) won("sort", id);
      if (!box.isConnected) return;
      opts.end({ id: id, right: g.right, of: g.of, score: g.score, tip: set.tip, missed: g.missed.map(function (k) { var c = set.cards[Number(k.slice(k.lastIndexOf("s") + 1))]; return [c[0], set.piles[c[1]]]; }) });
    }
  }

  // ---------------------------------------------------------------- put it in order: tap the steps, first to last
  function order(holder, id, opts) {
    var set = ROUNDS.steps[id], g = G.steps.start(id, rnd), title = el("h2", { tabindex: "-1" }, set.q), say = el("p", { class: "sort-say", role: "status" }, "Tap what comes first, then what comes next.");
    var tiles = g.shown.map(function (n, i) { return el("button", { type: "button", class: "step-tile", on: { click: function () { tap(i); } } }, [el("span", { class: "n" }), el("span", { class: "text" }, set.steps[n])]); });
    var list = el("div", { class: "step-tiles" }, tiles), box = el("div", { class: "sorter" }, [opts.count ? el("p", { class: "count" }, opts.count) : null, title, list, say]);
    holder.replaceChildren(box);
    if (opts.focus) { title.focus({ preventScroll: true }); SIE.toTop(holder); }
    function tap(i) {
      if (tiles[i].classList.contains("set")) return;
      var res = G.steps.tap(g, i);
      SIE.sound(res === "hit" ? "coin" : "wrong");
      if (res !== "hit") { pose(tiles[i], "miss", 420); say.textContent = g.at ? "Not yet. What comes right after " + quote(set.steps[g.at - 1]) + "?" : "Something else happens first."; return; }
      tiles[i].classList.add("set");
      tiles[i].querySelector(".n").textContent = g.at;
      say.textContent = "Right, that's number " + g.at + ".";
      if (!G.steps.over(g)) return;
      g.shown.forEach(function (n, k) { tiles[k].style.order = n; });
      say.textContent = "That's the right order.";
      setTimeout(function () { if (box.isConnected) opts.end({ id: id, right: g.missed ? 0 : 1, of: 1, slips: g.missed, score: Math.max(0, 10 * (g.shown.length - g.missed)), tip: set.tip, missed: [], steps: set.steps }); }, 900);
    }
  }

  // ---------------------------------------------------------------- red flag inbox
  function mail(holder, keys, opts) {
    var n = 0, right = 0, missed = [], marks = [];
    show(opts.focus);
    function show(focus) {
      if (n === keys.length) return opts.end({ right: right, of: keys.length, missed: [], keys: missed });
      var key = keys[n], m = G.mail.message(key), over = false, title = el("h2", { tabindex: "-1" }, "Can this go out?"), after = el("div", { role: "status" }), trail = el("div", {}, SIE.dots(keys.length, n, marks));
      var ok = button([SIE.icon("check"), "Approve it"], function () { judge(null); }, "btn"), letter = SIE.letter(m, judge), hint = el("div", { class: "row judge" }, [ok, el("span", { class: "muted" }, "or tap the line that breaks a rule")]);
      var box = el("div", { class: "inbox" }, [el("p", { class: "count" }, "Message " + (n + 1) + " of " + keys.length), title, letter, hint, after]);
      holder.replaceChildren(trail, box);
      if (focus) { title.focus({ preventScroll: true }); SIE.toTop(holder); }
      function judge(line) {
        if (over) return;
        over = true;
        var lines = letter.querySelectorAll(".line"), found = G.mail.spot(key, line), fine = m.bad === undefined;
        lines.forEach(function (b) { b.disabled = true; });
        hint.remove();
        if (!fine) lines[m.bad].classList.add("flagged");
        if (line !== null && !found) lines[line].classList.add("mistake");
        if (found && !fine) {                        // now the rule it breaks
          SIE.sound("hit");
          title.textContent = "You found it";
          var ask = SIE.ask(Object.assign({}, LEARN.question(key, rnd), { q: "What's wrong with that line?" }), { heard: true, lesson: opts.lesson, done: function (good) { SIE.sound(good ? "right" : "wrong"); score(good); }, button: last, next: function () { n += 1; show(true); } });
          after.append(ask);
          ask.focusTitle();
          if (ask.getBoundingClientRect().bottom > innerHeight - 30) ask.scrollIntoView({ block: "end", behavior: SIE.calm.matches ? "auto" : "smooth" });
          return;
        }
        SIE.sound(found ? "right" : "wrong");
        title.textContent = found ? "Right, it can go out" : fine ? "This one was fine" : "This one breaks a rule";
        score(found);
        after.append(el("div", { class: "why " + (found ? "good" : "bad") }, [el("p", {}, [fine ? null : el("b", {}, m.right + ". "), m.why]), !found && opts.lesson !== false ? el("p", {}, el("a", { href: SIE.link(key.slice(0, key.lastIndexOf(":"))) }, "Watch: " + LESSONS[key.slice(0, key.lastIndexOf(":"))].title)) : null]));
        go(last(), function () { n += 1; show(true); }).show(box);
      }
      function last() { return n + 1 === keys.length ? opts.last || "See how you did" : "Next message"; }
      function score(good) { save(key, good); if (good) right += 1; else missed.push(key); marks[n] = good; trail.replaceChildren(SIE.dots(keys.length, -1, marks)); }
    }
  }

  // ---------------------------------------------------------------- order desk: fill in a ticket, then watch what the price does to it
  var SIDES = { buy: "Buy", sell: "Sell" }, TYPES = { market: "Market", limit: "Limit", stop: "Stop", "stop-limit": "Stop-limit" };
  function ticket(o) { return o.type === "market" ? "a market order to " + o.side : "a " + o.side + " " + o.type + " at " + price(o.price); }
  function desk(holder, ids, opts) {
    var n = 0, right = 0, marks = [], faces = LEARN.shuffle(["dad", "grandma", "milo", "nora", "remy", "zoe", "jax", "kai"], rnd);
    show(opts.focus);
    function show(focus) {
      if (n === ids.length) return opts.end({ right: right, of: ids.length, missed: [] });
      var c = G.desk.make(ids[n], rnd), o = { side: null, type: null, price: Math.round(c.start) }, sent = false, who = faces[n % faces.length];
      var title = el("h2", { tabindex: "-1" }, "\u201c" + c.says + "\u201d"), send = button("Send the order", place), after = el("div", { role: "status" }), at = el("b"), trail = el("div", {}, SIE.dots(ids.length, n, marks));
      function choice(name, list, set) {
        return el("div", { class: "choice-row", role: "group", "aria-label": name }, Object.keys(list).map(function (k) { var b = button(list[k], function () { o[set] = k; paint(); }, "opt"); b.dataset.k = k; b.dataset.set = set; return b; }));
      }
      function step(d) { var b = button(d < 0 ? "\u2212" : "+", function () { o.price = Math.max(c.lo, Math.min(c.hi, o.price + d)); paint(); }, "btn small plain round"); b.setAttribute("aria-label", d < 0 ? "A dollar less" : "A dollar more"); return b; }
      var stepper = el("div", { class: "stepper" }, [el("span", {}, "At what price?"), step(-1), at, step(1)]), form = el("div", { class: "ticket" }, [choice("Buy or sell", SIDES, "side"), choice("Kind of order", TYPES, "type"), stepper, send]);
      var plot = el("div", { class: "plot tape" }), box = el("div", { class: "order-desk" }, [el("div", { class: "talk" }, [el("p", { class: "count" }, "Customer " + (n + 1) + " of " + ids.length), el("div", { class: "says" }, [el("img", { src: "art/face-" + who + ".webp", alt: "", width: 56, height: 56 }), title]), form, after]), plot]);
      holder.replaceChildren(trail, box);
      var chart = tape(plot, c, function (p) { if (!sent && o.type && o.type !== "market") { o.price = p; paint(); } });
      paint();
      if (focus) { title.focus({ preventScroll: true }); SIE.toTop(holder); }

      function ready() { return o.side && o.type; }
      function paint() {
        form.querySelectorAll(".opt").forEach(function (b) { b.setAttribute("aria-pressed", String(o[b.dataset.set] === b.dataset.k)); });
        stepper.hidden = !o.type || o.type === "market";
        at.textContent = price(o.price);
        send.disabled = !ready();
        chart(0, stepper.hidden ? null : o, null);
      }
      function place() {
        if (sent || !ready()) return;
        sent = true;
        var mine = { side: o.side, type: o.type, price: o.type === "market" ? undefined : o.price }, good = G.desk.judge(c, mine), f = G.desk.fill(mine, c.path), t0 = performance.now(), MS = 2600, last = c.path.length - 1, rang = false;
        form.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
        send.textContent = "Sent";
        if (plot.getBoundingClientRect().top < 0) plot.scrollIntoView({ block: "start", behavior: SIE.calm.matches ? "auto" : "smooth" });       // phones: the chart is above the ticket
        if (SIE.calm.matches) return settle();
        (function tick(now) {
          if (!box.isConnected) return;
          var k = Math.min(1, Math.max(0, now - t0) / MS), i = k * last;
          if (f && f.at !== null && i >= f.at && !rang) { rang = true; SIE.sound("coin"); }
          chart(i, mine.price ? mine : null, f);
          if (k < 1) requestAnimationFrame(tick); else settle();
        })(t0);
        function settle() {
          chart(last, mine.price ? mine : null, f, good ? null : c.answer);
          if (good) { right += 1; won("desk", c.id); }
          marks[n] = good;
          SIE.sound(good ? "right" : "wrong");
          trail.replaceChildren(SIE.dots(ids.length, -1, marks));
          form.remove();
          after.append(el("div", { class: "why " + (good ? "good" : "bad") }, [el("p", {}, [el("b", {}, good ? "That's what they wanted. " : "Not what they asked for. "), G.desk.tell(mine, f)]),
            el("p", {}, good ? c.why : ["The right ticket was " + ticket(c.answer) + ". ", c.why])]));
          go(n + 1 === ids.length ? opts.last || "See how you did" : "Next customer", function () { n += 1; show(true); }).show(after);
        }
      }
    }
  }
  function tape(box, c, move) {                      // the live price, with the customer's order as a line you can drag
    var before = [c.start], s = svg("svg", { role: "img", "aria-label": c.name + " is at " + price(c.start) }), held = false, last = [0, null, null], W, H, L = 16, R = 70, T = 30, B = 20;
    for (var i = 0; i < 12; i++) before.unshift(before[0] + (rnd() - .5) * c.start * .022);
    before[0] = Math.max(c.lo, Math.min(c.hi, before[0]));
    box.append(s);
    var all = before.length - 1 + c.path.length;
    function X(k) { return L + (k + before.length - 1) / (all - 1) * (W - L - R); }
    function Y(p) { return H - B - (p - c.lo) / (c.hi - c.lo) * (H - T - B); }
    function drag(e) { var b = s.getBoundingClientRect(); move(Math.max(c.lo, Math.min(c.hi, Math.round(c.lo + (H - B - (e.clientY - b.top)) / (H - T - B) * (c.hi - c.lo))))); }
    s.addEventListener("pointerdown", function (e) { if (!last[1]) return; held = true; s.setPointerCapture(e.pointerId); drag(e); });
    s.addEventListener("pointermove", function (e) { if (held) drag(e); });
    ["pointerup", "pointercancel"].forEach(function (n) { s.addEventListener(n, function () { held = false; }); });
    addEventListener("resize", function () { if (box.isConnected) draw.apply(null, last); });
    function text(x, y, t, cls) { return svg("text", { x: x, y: y, class: cls || "" }, t); }
    function draw(i, o, f, want) {                     // want: the right order, drawn once a wrong one has played out
      last = [i, o, f, want];
      W = box.clientWidth || 480; H = W < 420 ? 220 : 300;
      s.setAttribute("viewBox", "0 0 " + W + " " + H);
      s.setAttribute("height", H);
      var kids = [], gap = [2, 5, 10, 20].filter(function (g) { return (c.hi - c.lo) / g <= 6; })[0] || 20, whole = Math.floor(i), here = whole + 1 < c.path.length ? c.path[whole] + (c.path[whole + 1] - c.path[whole]) * (i - whole) : c.path[whole], q;
      for (q = Math.ceil(c.lo / gap) * gap; q <= c.hi; q += gap) kids.push(svg("path", { d: "M" + L + " " + Y(q) + "H" + (W - R + 4), class: "grid-line" }), text(W - R + 10, Y(q) + 5, price(q)));
      kids.push(svg("path", { d: "M" + before.map(function (p, k) { return X(k - before.length + 1).toFixed(1) + " " + Y(p).toFixed(1); }).join("L"), class: "curve past" }));
      kids.push(text(L, 18, c.name, "strong"));
      if (i > 0) kids.push(svg("path", { d: "M" + c.path.slice(0, whole + 1).map(function (p, k) { return X(k).toFixed(1) + " " + Y(p).toFixed(1); }).concat(X(i).toFixed(1) + " " + Y(here).toFixed(1)).join("L"), class: "curve" }));
      if (o && o.price) {
        var high = o.price >= here, name = TYPES[o.type] + " " + price(o.price), crowd = f && f.at !== null && i >= f.at && X(f.at) < L + 160 && Math.abs(Y(f.price) - Y(o.price)) < 34;      // "Filled" needs that corner
        kids.push(svg("path", { d: "M" + L + " " + Y(o.price) + "H" + (W - R + 4), class: "order-line " + (o.side || "") }), text(crowd ? W - R : L + 4, Y(o.price) + (high ? -8 : 18), name, "order-name" + (crowd ? " end" : "")));
      }
      kids.push(svg("circle", { cx: X(i), cy: Y(here), r: 8, class: "dot" }));
      if (want) {
        var hit = G.desk.fill(want, c.path), top = want.price && want.price >= c.start;
        if (want.price) kids.push(svg("path", { d: "M" + L + " " + Y(want.price) + "H" + (W - R + 4), class: "order-line want" }), text(L + 4, Y(want.price) + (top ? -8 : 18), "They wanted: " + TYPES[want.type].toLowerCase() + " " + price(want.price), "order-name want"));
        if (hit && hit.at !== null) kids.push(svg("circle", { cx: X(hit.at), cy: Y(hit.price), r: 11, class: "filled" }));
      }
      if (!i) kids.push(text(X(0) + 14, Y(here) + 6, price(c.start), "value small"));
      if (f && f.at !== null && i >= f.at) {
        var fx = X(f.at), fy = Y(f.price), low = fy < T + 40;
        kids.push(svg("circle", { cx: fx, cy: fy, r: 11, class: "filled" + (want ? " off" : "") }), text(Math.max(L + 40, Math.min(W - R - 34, fx)), fy + (low ? 34 : -20), "Filled " + price(f.price), "value small mid"));
      }
      s.replaceChildren.apply(s, kids);
      s.classList.toggle("can", !!o);
    }
    return draw;
  }

  // ---------------------------------------------------------------- quick math. next(last kind) gives the next kind of problem, or null when it's over
  function math(holder, next, opts) {
    var n = 0, right = 0, run = 0, marks = [], last = null;
    show(opts.focus);
    function show(focus) {
      var id = next(last, n);
      if (!id) return opts.end({ right: right, of: n, missed: [], run: run });
      last = id;
      var p = G.math.make(id, rnd), kind = G.math.KINDS.filter(function (k) { return k.id === id; })[0], tries = 0, over = false, title = el("h2", { tabindex: "-1" }, p.q), after = el("div", { role: "status" });
      var input = el("input", { type: "text", inputmode: "decimal", id: "sum", autocomplete: "off", "aria-label": "Your answer" + (p.unit === "$" ? ", in dollars" : p.unit === "%" ? ", as a percent" : "") }), say = el("p", { class: "sum-say", role: "status" });
      var form = el("form", { class: "sum", novalidate: "", on: { submit: function (e) { e.preventDefault(); check(); } } }, [el("span", { class: "field" }, [p.unit === "$" ? el("b", {}, "$") : null, input, p.unit === "%" ? el("b", {}, "%") : null]), el("button", { type: "submit", class: "btn" }, "Check"), button("Show me how", function () { done(false, true); }, "quiet")]);
      var box = el("div", { class: "ask mathy" }, [el("p", { class: "count" }, (opts.of ? "Problem " + (n + 1) + " of " + opts.of + ": " : "") + kind.name), title, form, say, after]);
      holder.replaceChildren(opts.of ? el("div", {}, SIE.dots(opts.of, n, marks)) : "", box);
      if (focus) { SIE.toTop(holder); if (matchMedia("(pointer: fine)").matches) input.focus({ preventScroll: true }); else title.focus({ preventScroll: true }); }
      function check() {
        if (over) return;
        var r = G.math.check(p, input.value);
        if (r.empty) { say.textContent = "Type a number first."; input.focus(); return; }
        if (r.right) return done(!tries, false);
        tries += 1;
        if (tries > 1) return done(false, false);
        SIE.sound("wrong");
        pose(form, "miss", 420);
        say.textContent = (r.say || "Not quite.") + " Try once more.";
        input.select();
      }
      function done(first, gave) {
        over = true;
        var ok = G.math.check(p, input.value).right && !gave;
        LEARN.change(function (st) { G.math.done(st, id, first); });
        if (first) { right += 1; run += 1; } else run = 0;
        marks[n] = first;
        n += 1;
        if (!gave) SIE.sound(ok ? "right" : "wrong");
        form.remove();
        say.remove();
        after.append(el("div", { class: "why " + (ok ? "good" : gave ? "" : "bad") }, [el("p", {}, el("b", {}, (ok ? first ? "Right: " : "Got it: " : "The answer is ") + G.math.show(p, p.answer))), el("ol", { class: "worked" }, p.steps.map(function (t) { return el("li", {}, t); })),
          !ok && opts.lesson !== false ? el("p", {}, el("a", { href: SIE.link(kind.lesson) }, "Lesson: " + LESSONS[kind.lesson].title)) : null]));
        if (opts.score) opts.score(run, first, n);
        go(opts.of && n === opts.of ? opts.last || "See how you did" : "Next problem", function () { show(true); }).show(after);
      }
    }
  }

  // ---------------------------------------------------------------- chart puzzles
  var WHAT = { rate: "Market interest rate", years: "Years to maturity", coupon: "Coupon" };
  // opts: solved(yours) when it's done, then next = { text, act } or a node for the way on
  function puzzle(holder, v, opts) {
    var x = v.start, lo = v.slider[0], hi = v.slider[1], step = v.slider[2], seen = [x, x], solved = false, tries = 0, guess = null;
    function unit(x) { return v.lab === "bond" ? (v.vary === "years" ? many(x, "year") : x + "%") : "$" + x; }
    function words(x) {
      var y = G.lab.at(v, x);
      if (v.lab === "bond") return "The bond is worth " + money(y);
      if (v.lab === "option") return y === 0 ? "You break even" : y > 0 ? "You make " + money(y) : "You lose " + money(-y);
      return y.equity < 0 ? "You owe " + money(-y.equity) + " more than your stock is worth" : "Your equity is " + money(y.equity) + ", or " + Math.round(y.percent) + "%";
    }
    var plot = el("div", { class: "plot" }), read = el("p", { class: "readout" }), feed = el("div", { class: "feed", role: "status" }), h = el("h2", { tabindex: "-1" }, v.name), slide = v.lab === "bond" ? WHAT[v.vary] : "Stock price";
    var range = el("input", { type: "range", min: lo, max: hi, step: step, value: x, "aria-label": slide });
    var first = el("div", { class: "predict" }, [el("p", {}, [el("b", {}, "First, a guess: "), v.guess[0]]), el("div", { class: "row" }, v.guess[1].map(function (t, i) { return button(t, function () { guess = i; first.replaceChildren(el("p", {}, ["Your guess: ", el("b", {}, t), ". Now move the chart to find out."])); range.focus({ preventScroll: true }); }, "btn small plain"); }))]);
    function nudge(d, sign, name) { var b = button(sign, function () { set(x + d * step); check(); }, "btn small plain round"); b.setAttribute("aria-label", name); return b; }
    holder.replaceChildren(el("div", { class: "goal" }, [opts.count ? el("p", { class: "count" }, opts.count) : null, h, el("p", { class: "aim" }, v.goal), first, read, feed]),
      el("div", {}, [plot, el("div", { class: "slide" }, [el("span", {}, slide), el("div", {}, [nudge(-1, "\u2212", "A little less"), range, nudge(1, "+", "A little more")])])]));
    range.addEventListener("input", function () { set(Number(range.value)); });
    range.addEventListener("change", check);
    var chart = v.lab === "margin" ? bars(plot, v) : curve(plot, v, lo, hi, set, check);
    set(x);
    if (opts.focus) { h.focus({ preventScroll: true }); SIE.toTop(holder); }

    function set(to) {
      x = Math.max(lo, Math.min(hi, Math.round((to - lo) / step) * step + lo));
      if (x !== v.start && guess === null) first.hidden = true;                                // went ahead without guessing
      seen = [Math.min(seen[0], x), Math.max(seen[1], x)];
      var old = !solved && feed.querySelector("p");
      if (old) old.remove();                                    // "Not there yet" is about the last try, not this one
      range.value = x;
      range.setAttribute("aria-valuetext", unit(x) + ". " + words(x));
      read.textContent = words(x) + (v.lab === "bond" ? "" : " at $" + x) + ".";
      chart(x, solved ? [lo, hi] : seen, unit(x));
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
      if (yours) { won("lab", v.id); SIE.sound("win"); }
      first.remove();
      chart(x, [lo, hi], unit(x));
      var next = opts.solved(yours), b = next.nodeType ? next : button(next.text, next.act);
      var said = guess === null ? null : guess === v.guess[2] ? "Your guess was right too." : "Your guess was \u201c" + v.guess[1][guess] + "\u201d. The answer is \u201c" + v.guess[1][v.guess[2]] + "\u201d.";
      feed.replaceChildren(el("div", { class: "why " + (yours ? "good" : "") }, [el("p", {}, [el("b", {}, yours ? "You got it. " : "Here it is. "), v.why]), said ? el("p", {}, said) : null, opts.lesson === false ? null : el("p", {}, el("a", { href: SIE.link(v.lesson) }, "Lesson: " + LESSONS[v.lesson].title))]), el("div", { class: "row" }, b));
      b.focus({ preventScroll: true });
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

  // ---------------------------------------------------------------- the game inside a lesson, start to finish. end() moves on to the questions
  function lesson(holder, id, end) {
    var p = G.play(id), g = p.game, box = el("div", { class: "tight" + (g === "lab" ? " lab" : "") });
    var last = "Now the questions", opts = { focus: true, lesson: false, last: last, end: over };
    holder.replaceChildren(box);
    if (g === "sort") sort(box, id, opts);
    else if (g === "order") order(box, id, opts);
    else if (g === "mail") mail(box, G.mail.of(id, rnd), Object.assign(opts, { end: end }));
    else if (g === "desk") desk(box, ["buy-now", LEARN.shuffle(["dip", "profit"], rnd)[0], "guard", "floor"], Object.assign(opts, { end: end }));
    else if (g === "math") { var list = G.math.of(id, rnd); math(box, function (_, n) { return list[n]; }, Object.assign(opts, { of: list.length, end: end })); }
    else level(0);
    function level(i) {
      puzzle(box, p.levels[i], { focus: true, lesson: false, count: p.levels.length > 1 ? "Puzzle " + (i + 1) + " of " + p.levels.length : null, solved: function () { return i + 1 < p.levels.length ? { text: "Next puzzle", act: function () { level(i + 1); } } : { text: last, act: end }; } });
    }
    function over(r) {
      var title = el("h2", { tabindex: "-1" }, r.steps ? (r.slips ? "Done, with " + many(r.slips, "slip") : "Perfect order") : r.missed.length ? "Sorted. " + r.right + " of " + r.of + " right the first time" : "All " + r.of + " right the first time");
      box.replaceChildren(title, recap(r), el("div", { class: "row" }, [button(last, end), button("Play it again", function () { lesson(holder, id, end); }, "btn plain")]));
      title.focus({ preventScroll: true });
      SIE.toTop(holder);
    }
  }
  function recap(r) {                                // what to remember from a sorting or ordering round
    return el("div", {}, [r.steps ? el("ol", { class: "worked" }, r.steps.map(function (t) { return el("li", {}, t); })) : null, r.missed.length ? el("p", {}, r.missed.length === 1 ? "The one that got away:" : "The ones that got away:") : null, r.missed.length ? el("dl", { class: "terms-list pairs" }, r.missed.map(function (m) { return el("div", {}, [el("dt", {}, m[0]), el("dd", {}, m[1])]); })) : null, el("p", { class: "tip-line" }, [el("b", {}, "Remember: "), r.tip])]);
  }
  return { money: money, sort: sort, order: order, mail: mail, desk: desk, math: math, puzzle: puzzle, lesson: lesson, recap: recap, pose: pose };
})();
