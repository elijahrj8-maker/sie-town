// The home page: today's plan, what to focus on, and the town map with every lesson as a stop on the road.
(function () {
  "use strict";
  var el = SIE.el, svg = SIE.svg, many = SIE.many, root = document.getElementById("town");
  var NS = ["exchange", "shops", "brokerage", "townhall"], PLACE = ["the Stock Exchange", "Market Street", "the Brokerage", "Town Hall"];
  var GAME = { match: ["Play Term match", "Pair terms with meanings before time runs out"], floor: ["Work a shift on the Trading floor", "Eight customers, one right answer each"],
    lab: ["Try the Chart lab", "Drag prices and rates, hit the target"], boss: ["Fight a boss", "Right answers hit, wrong ones cost a heart"],
    sort: ["Play Quick sort", "Three topics, every card to the right pile"], mail: ["Clear the Red flag inbox", "Eight messages. Which ones break a rule?"],
    desk: ["Take a turn at the Order desk", "Pick the order that does what the customer wants"], math: ["Do some Quick math", "New numbers every time, with help when you're stuck"] };
  var CAST = { mia: "Mia", jax: "Jax", kai: "Kai" };
  var now = Date.now(), st = SIE.state(), bests = SIE.bests(), order = LEARN.order(), exam = SIE.exam();
  var next = LEARN.next(bests), weak = LEARN.weak(st, bests, now), me = SIE.me();
  var started = Object.keys(bests).length || Object.keys(st.a).length || st.exam;

  // ---------------------------------------------------------------- the street and today's plan
  function step(s) {                                 // [where it goes, icon, title, small text]
    if (s.done) return finished(s);
    if (s.kind === "resume") {
      var x = exam.now, n = x.picks.filter(function (p) { return p !== null; }).length;
      return ["exam.html", "clock", x.mini ? "Finish your mini exam" : "Finish your practice exam", n + " of " + x.items.length + " answered"];
    }
    if (s.kind === "review") {
      var q = s.mix.keys.length, t = s.mix.totals;
      var mix = [t.missed && t.missed + " missed", t.guesses && t.guesses + " guessed", t.recall && t.recall + " to recall", t.apply && t.apply + " new"].filter(Boolean);
      return ["review.html#go", "review", "Today’s training · " + many(q, "question"), mix.join(" · ")];
    }
    if (s.kind === "lesson") return [SIE.link(s.id), "play", LESSONS[s.id].title, s.of > 1 ? "Lesson " + (s.have + 1) + " of " + s.of + " for today" : "Stop " + (order.indexOf(s.id) + 1) + ": a short video and 5 questions"];
    if (s.kind === "numbers") return ["numbers.html#go", "numbers", "Drill the numbers", "Ten limits, percentages and deadlines"];
    if (s.kind === "finra") return ["progress.html#ready", "exam", "Take FINRA's own practice test", "75 questions, free, on finra.org"];
    if (s.kind === "examday") return ["numbers.html#quick", "star", "It's exam day. Good luck!", "Bring your ID, arrive early, and answer every question"];
    if (s.kind === "exam") return ["exam.html", "exam", "Take a practice exam", "75 questions in 105 minutes"];
    if (s.kind === "weak") return ["review.html?focus=" + s.id, "alert", "Practice: " + LESSONS[s.id].title, "You missed " + s.missed + " of " + s.of];
    return ["games.html?play=" + s.game, "games", GAME[s.game][0], GAME[s.game][1]];
  }
  function finished(s) {                             // what you did today, and what comes after it
    var up = s.id ? "Done. Next up: " + LESSONS[s.id].title : "Done";
    if (s.kind === "review") return ["review.html", "check", "Daily review", s.n ? "Done. " + s.n + " more " + (s.n === 1 ? "is" : "are") + " due if you want to keep going" : "Done"];
    if (s.kind === "lesson") return [s.id ? SIE.link(s.id) : "review.html", "check", s.of > 1 ? "All " + s.of + " lessons for today" : "One new lesson", up];
    if (s.kind === "numbers") return ["numbers.html", "check", "Drill the numbers", up];
    if (s.kind === "finra") return ["progress.html#ready", "check", "Take FINRA's own practice test", up];
    if (s.kind === "weak") return ["review.html?focus=" + s.id, "check", "Practice a weak spot", up];
    return s.kind === "exam" ? ["exam.html", "check", "Take a practice exam", up] : ["games.html", "check", "Play a game", up];
  }
  function plan() {
    var steps = LEARN.today(st, bests, exam, now), first = steps.findIndex(function (s) { return !s.done; });
    return el("section", { class: "plan card", "aria-labelledby": "today" }, [
      el("h2", { id: "today" }, first < 0 ? "Today's plan is done" : "Today's plan"),
      el("ol", {}, steps.map(function (s, i) {
        var t = step(s);
        return el("li", {}, el("a", { href: t[0], class: "step" + (s.done ? " done" : "") + (i === first ? " first" : "") }, [
          el("span", { class: "mark" }, SIE.icon(t[1])), el("span", {}, [el("b", {}, t[2]), el("small", {}, t[3])])]));
      })), el("p", { class: "to-plan" }, [SIE.icon("calendar"), el("a", { href: "plan.html" }, countdown())]), el("p", { class: "to-plan" }, [SIE.icon(started ? "cards" : "play"), started ? el("a", { href: "cards.html" }, "Flip some definition cards") : el("a", { href: "how.html" }, "New here? See how it works in two minutes")])]);
  }
  function countdown() {                             // the link under today's plan
    var a = LEARN.agenda(st, bests, now), n = st.plan ? st.plan.end - LEARN.day(now) : 0;
    return !a ? "Make a day-by-day study plan" : a.over ? "Your exam day has passed. Update your plan" : a.today ? "See your study plan" : many(n, "day") + " until your exam. See the whole plan";
  }
  function hero() {
    var days = LEARN.streak(st, now), passed = order.filter(function (id) { return bests[id] >= SIE.PASS; }).length;
    var words = !started ? ["Learn the SIE one short video at a time", "Watch a short video, answer five questions, and move to the next stop. Come back tomorrow, and you'll be quizzed on what you missed."]
      : !next ? ["You made it across town", "Every lesson is passed. Now keep it fresh with reviews and practice exams."]
      : ["Welcome back to SIE Town", (days > 1 ? "That's " + days + " days in a row. " : "") + "You've passed " + passed + " of " + order.length + " stops."];
    var who = SIE.actor(me, me === "mia" ? "wave" : "joy", "greeter");
    return el("section", { class: "hero" }, [
      el("div", { class: "sky", "aria-hidden": "true" }, [1, 2, 1].map(function (n) { return el("img", { src: "art/cloud" + n + ".webp", alt: "" }); })),
      el("div", { class: "wrap" }, [el("div", { class: "hello" }, [el("h1", {}, words[0]), el("p", {}, words[1])]), plan()]),
      el("div", { class: "street", "aria-hidden": "true" }, [el("img", { class: "view", src: "art/street.webp", alt: "" }), el("img", { class: "taxi", src: "art/taxi.webp", alt: "" }), who])]);
  }
  function focus() {
    if (!weak.length) return null;
    return el("section", { class: "wrap focus card", "aria-labelledby": "focus" }, [
      el("div", { class: "head" }, [el("h2", { id: "focus" }, "Focus on these next"), el("a", { href: "progress.html" }, "See all your weak spots")]),
      SIE.focusList(weak.slice(0, 3)),
      weak.length > 1 ? el("a", { class: "btn plain", href: "review.html?focus=weak" }, "Practice them together") : null]);
  }

  // ---------------------------------------------------------------- finding a lesson
  function finder() {
    var input = el("input", { type: "search", id: "find", placeholder: "Try: options, dividend, margin", autocomplete: "off" });
    var hits = el("ul", { class: "hits" }), none = el("p", { class: "muted", role: "status" });
    var words = order.map(function (id) { var L = LESSONS[id]; return [L.title, L.idea].concat(L.terms.map(function (t) { return t[0]; })).join(" ").toLowerCase(); });
    input.addEventListener("input", function () {
      var want = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      var got = want.length ? order.filter(function (id, i) { return want.every(function (w) { return words[i].indexOf(w) >= 0; }); }) : [];
      got.sort(function (a, b) { function t(id) { return LESSONS[id].title.toLowerCase().indexOf(want[0]) < 0; } return t(a) - t(b); });
      hits.replaceChildren.apply(hits, got.slice(0, 6).map(function (id) {
        return el("li", {}, el("a", { href: SIE.link(id) }, [el("img", { src: LESSONS[id].poster, alt: "", width: 45, height: 80 }), el("span", {}, [el("b", {}, LESSONS[id].title), el("small", {}, LESSONS[id].idea)])]));
      }));
      none.textContent = !want.length ? "" : !got.length ? "No lesson matches that. Try a shorter word." : got.length > 6 ? "Showing 6 of " + got.length + ". Add a word to narrow it down." : "";
    });
    return el("div", { class: "find" }, [el("label", { for: "find" }, "Find a lesson"), el("span", { class: "field" }, [SIE.icon("search"), input]), none, hits]);
  }
  function walkers() {
    return el("fieldset", { class: "walkers" }, [el("legend", {}, "Walk as")].concat(Object.keys(CAST).map(function (w) {
      var pick = el("input", { type: "radio", name: "me", value: w, "aria-label": CAST[w] });
      pick.checked = w === me;
      pick.addEventListener("change", function () { me = w; SIE.keep("sie-me", w); if (you) { you.who = w; you.play("joy", function () { setTimeout(function () { you.play("talk"); }, 1900); }); } });
      return el("label", { title: CAST[w] }, [pick, el("img", { src: "art/face-" + w + ".webp", alt: "", width: 48, height: 48 })]);
    })));
  }

  // ---------------------------------------------------------------- the road. n stops in a space W wide; "at" is the stop where you are (needs room above it)
  function roadFor(n, W, at) {
    var pts = [], props = [], d, y, i, r, q = 30;
    if (W < 620) {                                   // phones: a road winding down, names beside it
      y = 62;
      for (i = 0; i < n; i++) { if (i === at) y += 78; pts.push({ x: Math.round(62 - 26 * Math.cos(i * Math.PI / 3)), y: y }); y += 88; }
      d = "M" + pts[0].x + " 18";
      pts.concat([{ x: W / 2, y: y + 60 }]).forEach(function (p, k, all) { var a = k ? all[k - 1] : { x: p.x, y: 18 }, m = (a.y + p.y) / 2; d += "C" + a.x + " " + m + " " + p.x + " " + m + " " + p.x + " " + p.y; });
      for (i = 3; i < n; i += 6) if (i !== at && i !== at + 1 && i !== at - 1) props.push({ x: 24, y: pts[i].y - 26, w: 34, k: "tree" + (i / 3 % 3 + 1 | 0) });
      return { phone: true, gap: 54, pts: pts, props: props, d: d, h: y + 10, gate: { x: W / 2, y: y } };
    }
    var cols = W < 780 ? 4 : W < 940 ? 5 : W < 1060 ? 6 : 7, pad = 48, cw = (W - 2 * pad) / cols, rows = Math.ceil(n / cols), ys = [];
    y = at >= 0 && at < cols ? 168 : 104;
    for (r = 0; r <= rows; r++) { if (r && at >= r * cols && at < (r + 1) * cols) y += 34; ys.push(r === rows ? y + 96 : y); y += 198; }
    for (i = 0; i < n; i++) { r = Math.floor(i / cols); var c = i % cols; pts.push({ x: pad + cw * ((r % 2 ? cols - 1 - c : c) + .5), y: ys[r], col: r % 2 ? cols - 1 - c : c, cols: cols }); }
    d = "M-900 " + ys[0];
    for (r = 0; r < rows; r++) {
      var out = r % 2 ? 22 : W - 22, s = r % 2 ? 1 : -1;
      d += "H" + (out + s * q) + "Q" + out + " " + ys[r] + " " + out + " " + (ys[r] + q) + "V" + (ys[r + 1] - q) + "Q" + out + " " + ys[r + 1] + " " + (out + s * q) + " " + ys[r + 1];
      var used = Math.min(cols, n - r * cols), KIND = ["tree1", "house1", "tree3", "house2", "tree2", "house3"];
      for (var g = 0; g < cols; g++) {               // trees and houses stand between the stops, or where a stop would be
        var col = r % 2 ? cols - 1 - g : g, empty = g >= used, gap = g + 1 < used;
        if (at === r * cols + g || at === r * cols + g + 1 || (!empty && (!gap || (r * 2 + g) % 3 !== 1))) continue;
        var kind = KIND[(r * 4 + g + n) % 6], house = kind[0] === "h";
        props.push({ x: pad + cw * (empty ? col + .5 : r % 2 ? col : col + 1), y: ys[r] - 19, w: house ? 82 : 46, k: kind });
      }
    }
    var right = rows % 2, gx = right ? W - 250 : 250;
    d += "H" + gx;
    if (W > 1100) [["tree2", 60, 46], ["house" + (n % 3 + 1), 145, 82], ["tree1", 232, 50], ["tree3", 292, 40]].forEach(function (o) { props.push({ x: right ? o[1] : W - o[1], y: ys[rows] + 34, w: o[2], k: o[0] }); });
    return { gap: cw / 2, pts: pts, props: props, d: d, h: ys[rows] + 40, gate: { x: gx, y: ys[rows], right: right } };
  }

  var parts = [], you = null, drawn = 0;
  function stop(id) {
    var L = LESSONS[id], i = order.indexOf(id), k = LEARN.know(st, bests, id, now), pass = bests[id] >= SIE.PASS, bad = weak.some(function (w) { return w.id === id && w.level === "weak"; });
    var stars = LEARN.stars(st, bests, id), fresh = L.new && k.level === "new";
    var state = pass ? "passed, " + many(stars, "star") : k.level === "new" ? "not started" : "started";
    return el("li", { class: "stop" + (pass ? " passed" : "") + (id === next ? " next" : "") }, el("a", { id: "stop-" + id, href: SIE.link(id), "aria-label": "Stop " + (i + 1) + ": " + L.title + ", " + state + (bad ? ", needs work" : "") + (fresh ? ", new" : "") }, [
      el("span", { class: "disc" }, [String(i + 1), bad ? el("i", { class: "flag bad" }, SIE.icon("alert")) : pass ? el("i", { class: "flag" }, SIE.icon("check")) : null]),
      el("span", { class: "label" }, [pass ? SIE.stars(stars) : null, el("span", { class: "name" }, [fresh ? el("span", { class: "new" }, "New") : null, L.title])]),
      el("span", { class: "peek", "aria-hidden": "true" }, [el("img", { src: L.poster, alt: "", loading: "lazy", width: 90, height: 160 }), el("span", {}, [el("b", {}, bad ? SIE.LEVEL.weak : pass ? "Best score: " + bests[id] + " of 5" : fresh ? "New lesson" : "Short video"), L.idea])])]));
  }
  function part(s, n) {
    var done = s.lessons.filter(function (id) { return bests[id] >= SIE.PASS; }).length, B = GAMES.boss.BOSSES[n], beaten = GAMES.wins(st, "boss").indexOf(String(n)) >= 0;
    var road = svg("svg", { class: "road", "aria-hidden": "true" }), list = el("ol", { class: "stops" }, s.lessons.map(stop)), decor = el("div", { class: "decor", "aria-hidden": "true" });
    var hill = el("div", { class: "gate" }, [el("div", { class: "landmark", "aria-hidden": "true" }, [el("img", { src: "art/" + NS[n] + ".webp", alt: "", loading: "lazy" }), SIE.actor(B.who, B.idle, "guard")]),
      el("div", { class: "card" }, [el("h3", {}, [SIE.icon("crown"), B.name]), el("p", {}, beaten ? "Beaten! Come back for a rematch any time." : "Guards " + PLACE[n] + ". Answer questions from this part to win."),
        el("a", { class: "btn" + (beaten ? " plain" : ""), href: "games.html?play=boss&part=" + n }, beaten ? "Rematch" : "Fight " + B.name)])]);
    var map = el("div", { class: "map" }, [road, decor, list, hill]);
    var box = el("section", { class: "wrap part", id: "part-" + n, "aria-labelledby": "sign-" + n }, [
      el("div", { class: "part-head" }, [el("div", { class: "sign" }, el("h2", { id: "sign-" + n }, s.name)),
        el("div", { class: "facts" }, [el("p", {}, s.share + ". You've passed " + done + " of " + s.lessons.length + " stops."), SIE.meter(done / s.lessons.length, done + " of " + s.lessons.length + " passed")])]), map]);
    parts.push({ box: box, map: map, road: road, decor: decor, list: list, hill: hill, ids: s.lessons });
    return box;
  }
  function px(n, x, y) { n.style.left = Math.round(x) + "px"; n.style.top = Math.round(y) + "px"; }
  function place() {
    var W = parts[0].map.clientWidth;
    if (!W || W === drawn) return;
    drawn = W;
    parts.forEach(function (p) {
      var at = p.ids.indexOf(next), R = roadFor(p.ids.length, W, at);
      p.at = R;
      p.map.classList.toggle("narrow", !!R.phone);
      p.road.replaceChildren(svg("path", { d: R.d, class: "kerb" }), svg("path", { d: R.d, class: "tar" }), svg("path", { d: R.d, class: "dash" }));
      p.road.setAttribute("width", W);
      p.road.setAttribute("height", R.h);
      p.map.style.height = R.phone ? "" : R.h + 60 + "px";
      p.list.style.height = R.phone ? R.h + "px" : "";
      Array.from(p.list.children).forEach(function (li, i) {
        px(li, R.pts[i].x, R.pts[i].y);
        li.style.width = R.phone ? W - R.pts[i].x + 30 + "px" : (W - 96) / R.pts[i].cols + "px";
        li.classList.toggle("edge-l", !R.phone && R.pts[i].col === 0);
        li.classList.toggle("edge-r", !R.phone && R.pts[i].col === R.pts[i].cols - 1);
      });
      p.decor.replaceChildren.apply(p.decor, R.props.map(function (o) { var im = el("img", { src: "art/" + o.k + ".webp", alt: "", loading: "lazy" }); im.style.width = o.w + "px"; px(im, o.x, o.y); return im; }));
      p.hill.classList.toggle("right", !!R.gate.right);
      if (R.phone) p.hill.removeAttribute("style"); else px(p.hill, 0, R.gate.y);
      if (at >= 0) stand(p, at);
    });
  }
  function stand(p, i) {
    if (!you) {
      you = SIE.actor(me, "talk", "you");
      you.append(el("span", {}, "You are here"));
      p.map.append(you);
    }
    var o = p.road.querySelector(".tar").getPointAtLength(spot(p, i));
    px(you, o.x, o.y);
  }
  function spot(p, i) {                              // how far down the road you stand: just before the stop
    var path = p.road.querySelector(".tar"), total = path.getTotalLength(), best = [1e9, 0], t = p.at.pts[i];
    for (var s = 0; s <= total; s += 4) { var o = path.getPointAtLength(s), far = Math.abs(o.x - t.x) + Math.abs(o.y - t.y); if (far < best[0]) best = [far, s]; }
    return Math.max(0, best[1] - p.at.gap);
  }
  // You've passed something since the last visit: walk down the road to the new stop, once it's in view.
  function walk() {
    var from = SIE.kept("sie-spot");
    if (next) SIE.keep("sie-spot", next);
    if (!you || !from || from === next || SIE.calm.matches) return;
    var p = parts.filter(function (x) { return x.ids.indexOf(next) >= 0; })[0], a = p.ids.indexOf(from), b = p.ids.indexOf(next);
    if (a < 0) a = b ? 0 : -1;
    if (a < 0 || a === b || !("IntersectionObserver" in window)) return;
    var path = p.road.querySelector(".tar"), s0 = spot(p, a), s1 = spot(p, b), ms = Math.max(900, Math.min(2600, Math.abs(s1 - s0) * 5));
    stand(p, a);
    you.classList.add("walking");
    var eye = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      eye.disconnect();
      you.play("run", function () {
        var t0 = performance.now(), last = path.getPointAtLength(s0).x;
        (function go(t) {
          var k = Math.min(1, Math.max(0, (t - t0) / ms)), o = path.getPointAtLength(s0 + (s1 - s0) * k);
          if (Math.abs(o.x - last) > .2) you.classList.toggle("turned", o.x > last);              // the runner faces left
          last = o.x;
          px(you, o.x, o.y);
          if (k < 1) return requestAnimationFrame(go);
          you.classList.remove("walking", "turned");
          stand(p, p.ids.indexOf(next));
          you.play("joy", function () { setTimeout(function () { you.play("talk"); }, 2000); });
        })(t0);
      });
    }, { threshold: .8 });
    eye.observe(you);
  }

  root.append(hero(), el("div", { class: "meadow" }, [focus(),
    el("div", { class: "wrap tools" }, [finder(), el("nav", { class: "jump", "aria-label": "Parts of the exam" }, SECTIONS.map(function (s, n) { return el("a", { href: "#part-" + n }, s.name); })), walkers()])]
    .concat(SECTIONS.map(part), el("footer", { class: "wrap" }, [el("p", {}, "Your progress is saved in this browser. You can move it to another one from the Progress page."),
      el("p", {}, el("a", { href: "how.html" }, "How to use SIE Town")), el("p", {}, "SIE Town is a study helper and isn't connected to FINRA. Rules change, so check finra.org before exam day.")]))));
  place();
  addEventListener("resize", place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  if (/^#(stop|part)-/.test(location.hash)) { var goal = document.getElementById(location.hash.slice(1)); if (goal) goal.scrollIntoView({ block: "center" }); }
  walk();
  addEventListener("pageshow", function (e) { if (e.persisted) location.reload(); });      // came back with the Back button: scores may have changed
})();
