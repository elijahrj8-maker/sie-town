// Shared by every page: saved scores, the menu, questions, characters, sounds and confetti.
window.SIE = (function () {
  "use strict";
  var KEY = "sie-progress-v1", PASS = LEARN.PASS, memory = {};
  var calm = matchMedia("(prefers-reduced-motion: reduce)");
  var LEVEL = { weak: "Needs work", shaky: "Getting there", strong: "Strong", "new": "Not started" };

  // ---------------------------------------------------------------- saved data
  function read(key) {
    try { var p = JSON.parse(localStorage.getItem(key)); return p && typeof p === "object" && !Array.isArray(p) ? p : {}; }
    catch (e) { return {}; }
  }
  function keep(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* only a nicety is lost */ } }
  function kept(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function bests() {
    var p = Object.assign({}, memory, read(KEY));
    Object.keys(p).forEach(function (id) { if (typeof p[id] !== "number") delete p[id]; });
    return p;
  }
  function saveBest(id, score) {
    var p = bests();
    if (!(p[id] >= score)) p[id] = score;
    memory = p;
    try { localStorage.setItem(KEY, JSON.stringify(p)); return true; } catch (e) { return false; }
  }
  function exam() { return LEARN.exams(read("sie-exam-v1")); }
  function state() {                                 // the newest learning data, with a finished practice exam counted in
    var st = LEARN.load(), x = exam();
    if (LEARN.count(st, x)) LEARN.change(function (s) { LEARN.count(s, x); });
    if (LEARN.settle(st, bests(), Date.now())) LEARN.change(function (s) { LEARN.settle(s, bests(), Date.now()); });      // the study plan's part for today
    return st;
  }

  // ---------------------------------------------------------------- building pages
  function fill(n, attrs, kids) {
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "on") Object.keys(attrs.on).forEach(function (e) { n.addEventListener(e, attrs.on[e]); });
      else if (attrs[k] !== null) n.setAttribute(k, attrs[k]);
    });
    [].concat(kids || []).forEach(function (c) { if (c) n.append(c); });
    return n;
  }
  function el(tag, attrs, kids) { return fill(document.createElement(tag), attrs, kids); }
  function svg(tag, attrs, kids) { return fill(document.createElementNS("http://www.w3.org/2000/svg", tag), attrs, kids); }
  function button(text, act, cls) { return el("button", { type: "button", class: cls || "btn", on: { click: act } }, text); }
  function many(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }
  function link(id) { return "lesson.html?id=" + id; }
  function param(name) { return new URLSearchParams(location.search).get(name); }

  var ICONS = {
    town: "M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1z",
    review: "M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5",
    games: "M7 8h10a4 4 0 0 1 4 4.5l-.6 3.6a2.4 2.4 0 0 1-4.2 1.1L15 15.5H9l-1.2 1.7a2.4 2.4 0 0 1-4.2-1.1L3 12.5A4 4 0 0 1 7 8zM8 10.5v3M6.5 12h3M15.5 11h.01M17.5 13h.01",
    exam: "M9 4h6v3H9zM9 5.5H6.5A1.5 1.5 0 0 0 5 7v12a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V7a1.5 1.5 0 0 0-1.5-1.5H15M9 13.5l2 2 4-4",
    progress: "M5 20v-7M12 20V5M19 20V10",
    check: "M5 12.5l4.5 4.5L19 7.5", cross: "M6 6l12 12M18 6 6 18", alert: "M12 6v7M12 17.5h.01",
    sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4",
    loud: "M4 10v4h3.5L12 18V6L7.5 10zM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10", quiet: "M4 10v4h3.5L12 18V6L7.5 10zM16 10l4 4M20 10l-4 4",
    search: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM20 20l-4.8-4.8", clock: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",
    star: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z", heart: "M12 20S4 15 4 9.3A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 8 1.9C20 15 12 20 12 20z",
    sort: "M4 5h7v6H4zM13 5h7v6h-7zM8.5 14h7v6h-7z", mail: "M4 6h16v12H4zM4 7l8 6.5L20 7", desk: "M4 19h16M5 15l4.5-5 3.5 3L19 6M19 6h-4M19 6v4", math: "M5 7h6M8 4v6M14 7h5M5.5 14.5l5 5M10.5 14.5l-5 5M14 15.5h5M14 18.5h5", cards: "M4 8h11v12H4zM8 8V4h12v12h-5", chat: "M4 5h16v11H11l-4 4v-4H4z", book: "M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5v13",
    play: "M8 5.5v13L18.5 12z", calendar: "M5 6.5h14V20H5zM5 11h14M9 4v4M15 4v4", numbers: "M9 4 7 20M17 4l-2 16M4.5 9h16M3.5 15h16", crown: "M4 18h16l1-10-5 4-4-7-4 7-5-4z"
  };
  function icon(name) {
    return svg("svg", { viewBox: "0 0 24 24", class: "icon" + (/star|heart|play|crown/.test(name) ? " solid" : ""), "aria-hidden": "true" }, svg("path", { d: ICONS[name] }));
  }
  function starRow(n, label) {
    return el("span", { class: "stars", role: "img", "aria-label": label || n + " of 3 stars" }, [0, 1, 2].map(function (i) { var s = icon("star"); if (i < n) s.classList.add("on"); return s; }));
  }
  function chip(level) { return el("span", { class: "chip " + level }, [level === "weak" ? icon("alert") : level === "strong" ? icon("check") : null, LEVEL[level]]); }
  function meter(share, label, cls) {                // a bar from 0 to 1 that grows into place
    var fill = el("i"), bar = el("span", { class: "meter " + (cls || ""), role: "img", "aria-label": label }, fill);
    fill.style.setProperty("--to", Math.max(0, Math.min(1, share)));
    return bar;
  }
  // The lessons to work on, with why, and two ways to fix it. list = [{ id, missed, of, level }], or a note in place of the counts
  function focusList(list) {
    return el("ul", { class: "focus-list" }, list.map(function (k) {
      return el("li", {}, [el("div", {}, [el("a", { class: "name", href: link(k.id) }, LESSONS[k.id].title), el("p", {}, [k.note || "You missed " + k.missed + " of " + k.of, k.level ? chip(k.level) : null])]),
        el("div", { class: "acts" }, [el("a", { class: "btn small plain", href: link(k.id), "aria-label": "Watch " + LESSONS[k.id].title }, "Watch"),
          el("a", { class: "btn small", href: "review.html?focus=" + k.id, "aria-label": "Practice " + LESSONS[k.id].title }, "Practice")])]);
    }));
  }

  function shell() {
    var top = document.querySelector("header.top"), here = document.body.dataset.page, st = state(), now = Date.now();
    var due = LEARN.due(st, now).length, days = LEARN.streak(st, now);
    var links = [["town", "index.html", "Town"], ["review", "review.html", "Review"], ["games", "games.html", "Games"], ["exam", "exam.html", "Exam"], ["progress", "progress.html", "Progress"]];
    top.replaceChildren(
      el("a", { class: "brand", href: "index.html" }, [el("img", { src: "art/icon.webp", alt: "", width: 34, height: 34 }), "SIE Town"]),
      el("nav", { "aria-label": "Main" }, links.map(function (x) {
        return el("a", { href: x[1], class: "tab", "aria-current": x[0] === here || (x[0] === "town" && /^(lesson|plan|how)$/.test(here)) || (x[0] === "review" && /^(numbers|cards)$/.test(here)) ? "page" : null },
          [icon(x[0]), el("span", {}, x[2]), x[0] === "review" && due ? el("b", { class: "badge", "aria-label": due + " due" }, due > 99 ? "99+" : String(due)) : null]);
      })),
      el("a", { class: "streak" + (st.days.indexOf(LEARN.day(now)) >= 0 ? " on" : ""), href: "progress.html", "aria-label": days ? many(days, "day") + " in a row" : "No study days yet" }, [icon("sun"), String(days)]));
    if (here !== "town" && !document.querySelector(".skyline")) document.body.append(el("div", { class: "skyline", "aria-hidden": "true" }));
    if (!LEARN.saved() && !document.querySelector(".blocked")) top.after(el("p", { class: "wrap note blocked" }, "Your browser is blocking saved data, so your progress will be lost when you leave."));
  }

  // A message from the red flag inbox. With tap(line), its lines are buttons.
  var MAIL = { email: ["Email", "mail"], text: ["Text message", "chat"], post: ["Post online", "chat"], ad: ["Ad", "loud"] };
  function letter(m, tap) {
    return el("div", { class: "letter " + m.kind }, [el("div", { class: "from" }, [icon(MAIL[m.kind][1]), el("p", {}, [el("b", {}, m.frm), el("small", {}, MAIL[m.kind][0] + ". " + m.about)])]),
      el("div", { class: "lines" }, m.lines.map(function (t, i) { return tap ? button(t, function () { tap(i); }, "line") : el("p", { class: "line" }, t); }))]);
  }

  // ---------------------------------------------------------------- one question with four choices
  // q comes from LEARN.question. opts: count ("3 of 8"), done(right, picked) right after the pick, next(right), button text for next, hide = don't show the answer
  function ask(q, opts) {
    var over = false, say = el("div", { class: "why", role: "status" });
    var title = el("h2", { tabindex: "-1" }, q.q);
    var picks = q.a.map(function (text, i) {
      return el("button", { type: "button", class: "pick", on: { click: function () { pick(i); } } }, [el("span", { class: "key", "aria-hidden": "true" }, "ABCD"[i]), el("span", { class: "text" }, text)]);
    });
    var says = q.says && !opts.heard ? el("div", { class: "says" }, [el("img", { src: "art/face-" + q.who + ".webp", alt: "", width: 56, height: 56 }), el("p", {}, "\u201c" + q.says + "\u201d")]) : null;       // a customer from the trading floor
    var box = el("div", { class: "ask" }, [opts.count ? el("p", { class: "count" }, opts.count) : null, says, q.mail && !opts.heard ? letter(q.mail) : null, title, el("div", { class: "picks" }, picks), say]);
    function pick(i) {
      if (over || picks[i].disabled) return;
      over = true;
      removeEventListener("keydown", keys);
      var right = i === q.c;
      picks.forEach(function (b, k) {
        b.disabled = true;
        if (opts.hide) { if (k === i) b.classList.add("mine"); return; }
        if (k === q.c) { b.classList.add("right"); b.append(icon("check"), el("span", { class: "unseen" }, "Correct answer")); }
        else if (k === i) { b.classList.add("wrong"); b.append(icon("cross"), el("span", { class: "unseen" }, "Your answer")); }
      });
      box.classList.add("over");
      if (!opts.hide) {
        say.classList.add(right ? "good" : "bad");
        say.append(el("p", {}, [el("b", {}, right ? "Correct. " : "Not quite. "), q.why]));
        if (opts.lesson !== false && !right) say.append(el("p", {}, el("a", { href: link(q.lesson) }, "Watch: " + LESSONS[q.lesson].title)));
      }
      var extra = opts.done && opts.done(right, i);
      if (extra) say.append(extra);
      if (opts.next) {
        var go = button(typeof opts.button === "function" ? opts.button(right) : opts.button || "Next", function () { opts.next(right); });
        box.append(el("div", { class: "row" }, go));
        go.focus({ preventScroll: true });
        if (go.getBoundingClientRect().bottom > innerHeight - 84) go.scrollIntoView({ block: "end", behavior: calm.matches ? "auto" : "smooth" });
      }
    }
    function keys(e) {
      if (!box.isConnected) return removeEventListener("keydown", keys);
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      var i = "abcd".indexOf(e.key.toLowerCase()) >= 0 && e.key.length === 1 ? "abcd".indexOf(e.key.toLowerCase()) : "1234".indexOf(e.key);
      if (i >= 0 && i < picks.length && e.key.length === 1) pick(i);
    }
    if (opts.keys !== false) addEventListener("keydown", keys);
    box.drop = function (list) { list.forEach(function (i) { picks[i].disabled = true; picks[i].classList.add("out"); }); };      // fifty-fifty
    box.focusTitle = function () { title.focus({ preventScroll: true }); };
    return box;
  }
  function dots(n, at, marks) {                      // where you are in a set of questions
    return el("div", { class: "dots", "aria-hidden": "true" }, Array.from({ length: n }, function (_, i) { return el("i", { class: (marks[i] === undefined ? "" : marks[i] ? "yes" : "no") + (i === at ? " at" : "") }); }));
  }

  function toTop(node) {                             // brings the start of something into view, only when it isn't already
    var y = node.getBoundingClientRect().top;
    if (y < 8 || y > innerHeight * .55) scrollTo({ top: y + scrollY - 20, behavior: calm.matches ? "auto" : "smooth" });
  }
  // Asks questions one at a time and saves every answer. opts: again (missed ones come back until they're right), say(q, right, picked) for an extra line,
  // end({ right, of, missed }) when it's over, last = text of the last button, lesson = false to leave out the link to the lesson
  function run(holder, keys, opts) {
    var marks = [], left = keys.map(function (_, i) { return i; }), missed = [];
    function show(focus) {
      if (!left.length) return opts.end({ right: keys.length - missed.length, of: keys.length, missed: missed });
      var i = left[0], again = marks[i] !== undefined, trail = el("div");
      var box = ask(LEARN.question(keys[i], Math.random), {
        count: again ? "Once more: " + many(left.length, "question") + " left to fix" : "Question " + (i + 1) + " of " + keys.length, lesson: opts.lesson,
        done: function (right, picked) {
          LEARN.change(function (st) { LEARN.answer(st, keys[i], right, Date.now()); });
          left.shift();
          if (!right && !again) missed.push(keys[i]);
          if (!right && opts.again) left.push(i);
          marks[i] = right;
          trail.replaceChildren(dots(keys.length, -1, marks));
          return opts.say ? opts.say(keys[i], right, picked) : null;
        },
        button: function () { return left.length ? "Next question" : opts.last || "See how you did"; },
        next: function () { show(true); }
      });
      trail.append(dots(keys.length, i, marks));
      holder.replaceChildren(trail, box);
      if (focus) { box.focusTitle(); toTop(holder); }
    }
    show(opts.focus);
  }
  // The lessons behind some missed questions, worst first, as links
  function rewatch(keys, most) {
    var n = {};
    keys.forEach(function (k) { var id = LEARN.question(k, Math.random).lesson; n[id] = (n[id] || 0) + 1; });
    var ids = Object.keys(n).sort(function (a, b) { return n[b] - n[a]; }).slice(0, most || 4);
    return ids.length ? el("div", {}, [el("p", {}, "Worth another watch:"), el("ul", { class: "links" }, ids.map(function (id) { return el("li", {}, el("a", { href: link(id) }, LESSONS[id].title)); }))]) : null;
  }
  // How it went: a character on one side, words and buttons on the other
  function result(who, act, title, kids) {
    var h = el("h2", { tabindex: "-1" }, title), box = el("div", { class: "result" }, [actor(who, act), el("div", {}, [h].concat(kids))]);
    box.show = function (holder) { holder.replaceChildren(box); h.focus({ preventScroll: true }); toTop(holder); return box; };
    return box;
  }
  function me() { var w = kept("sie-me"); return ["mia", "jax", "kai"].indexOf(w) < 0 ? "mia" : w; }
  function date(day, how) { return new Date(day * 86400000).toLocaleDateString(undefined, Object.assign({ timeZone: "UTC" }, how || { weekday: "long", month: "long", day: "numeric" })); }       // day = days since 1970, as saved in the plan
  var OFFICIAL = "https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam-sie-practice-test";
  function show404(root, title, text) {
    root.append(el("section", { class: "wrap page" }, [el("h1", {}, title), el("p", {}, text), el("a", { class: "btn", href: "index.html" }, "Back to town")]));
  }

  // ---------------------------------------------------------------- characters: 30 pictures on one sheet, 6 across and 5 down, 15 a second
  var LOOPS = /^(talk|evil|scream|joy|wave|run)$/, actors = [], clock = null;
  var seen = "IntersectionObserver" in window ? new IntersectionObserver(function (list) { list.forEach(function (e) { e.target.off = !e.isIntersecting; }); }) : null;
  function frameAt(t, act) {
    var i = Math.floor(t * 15);
    if (act === "run") return 6 + i % 20;
    if (LOOPS.test(act)) return i % 30;
    return i < 30 ? i : 29 - Math.abs((i - 30) % 24 - 12);         // hold the pose, breathing
  }
  function draw(n, f) { n.style.backgroundPosition = f % 6 * 20 + "% " + Math.floor(f / 6) * 25 + "%"; }
  function tick() {
    actors = actors.filter(function (n) { return n.isConnected || performance.now() - n.born < 4000; });
    if (!actors.length) { clearInterval(clock); clock = null; return; }
    if (document.hidden || calm.matches) return;
    actors.forEach(function (n) { if (!n.off) draw(n, frameAt((performance.now() - n.from) / 1000, n.act)); });
  }
  function actor(who, act, cls) {
    var n = el("div", { class: "actor " + (cls || ""), "aria-hidden": "true" }), turn = 0;
    n.play = function (what, then) {                 // keeps the old pose until the new sheet has loaded
      var im = new Image(), mine = ++turn;
      im.src = "art/" + n.who + "-" + what + ".webp";
      function go() {
        if (mine !== turn) return;
        n.act = what;
        n.from = performance.now();
        n.style.backgroundImage = "url(" + im.src + ")";
        draw(n, calm.matches ? (LOOPS.test(what) ? 8 : 24) : frameAt(0, what));
        if (then) then();
      }
      (im.decode ? im.decode() : Promise.resolve()).then(go, go);
      return n;
    };
    n.who = who;
    n.born = performance.now();
    actors.push(n);
    if (seen) seen.observe(n);
    if (!clock) clock = setInterval(tick, 66);
    return n.play(act);
  }

  // ---------------------------------------------------------------- sounds (games only) and confetti
  var ctx = null, loud = kept("sie-sound") !== "off";
  var TUNES = { right: [[660, 0], [990, .08]], wrong: [[233, 0], [185, .11]], coin: [[988, 0], [1319, .07]], hit: [[330, 0], [165, .05]], tick: [[880, 0]], win: [[523, 0], [659, .1], [784, .2], [1047, .3]], lose: [[392, 0], [330, .14], [262, .28]] };
  function sound(name) {
    if (!loud || !(window.AudioContext || window.webkitAudioContext)) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      TUNES[name].forEach(function (t) {
        var o = ctx.createOscillator(), g = ctx.createGain(), at = ctx.currentTime + t[1];
        o.type = "triangle";
        o.frequency.value = t[0];
        g.gain.setValueAtTime(name === "tick" ? .03 : .09, at);
        g.gain.exponentialRampToValueAtTime(.0001, at + .22);
        o.connect(g).connect(ctx.destination);
        o.start(at);
        o.stop(at + .24);
      });
    } catch (e) { /* no sound, no problem */ }
  }
  function soundButton() {
    var b = button("", function () { loud = !loud; keep("sie-sound", loud ? "on" : "off"); paint(); sound("right"); }, "btn small plain round");
    function paint() { b.replaceChildren(icon(loud ? "loud" : "quiet")); b.setAttribute("aria-label", loud ? "Turn sound off" : "Turn sound on"); }
    paint();
    return b;
  }
  function confetti() {
    if (calm.matches) return;
    var c = el("canvas", { class: "confetti", "aria-hidden": "true" }), g = c.getContext("2d"), t0 = performance.now();
    c.width = innerWidth;
    c.height = innerHeight;
    document.body.append(c);
    var bits = Array.from({ length: 90 }, function (_, i) {
      return { x: c.width * (.5 + (Math.random() - .5) * .3), y: c.height * .55, vx: (Math.random() - .5) * 900, vy: -500 - Math.random() * 700, s: 6 + Math.random() * 7, r: Math.random() * 6, c: ["#ffd34e", "#2f9e5f", "#ef7a66", "#4f8fd6", "#8b7fd6"][i % 5] };
    });
    (function step(now) {
      var t = Math.max(0, (now - t0) / 1000);
      g.clearRect(0, 0, c.width, c.height);
      g.globalAlpha = Math.max(0, Math.min(1, 2.2 - t));
      bits.forEach(function (b) {
        g.save();
        g.translate(b.x + b.vx * t * .7, b.y + b.vy * t + 800 * t * t);
        g.rotate(b.r + t * 5);
        g.fillStyle = b.c;
        g.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * .66);
        g.restore();
      });
      if (t < 2.2) requestAnimationFrame(step); else c.remove();
    })(t0);
  }

  // Leaving during a page animation makes some browsers log an error. Nothing is wrong, so keep it quiet.
  ["pageswap", "pagereveal"].forEach(function (n) { addEventListener(n, function (e) { var t = e.viewTransition; if (t) [t.ready, t.finished].forEach(function (p) { p.catch(function () {}); }); }); });
  shell();
  return { PASS: PASS, LEVEL: LEVEL, calm: calm, keep: keep, kept: kept, bests: bests, saveBest: saveBest, exam: exam, state: state, el: el, svg: svg, button: button, many: many, link: link, param: param,
    icon: icon, stars: starRow, chip: chip, meter: meter, focusList: focusList, shell: shell, letter: letter, ask: ask, run: run, rewatch: rewatch, result: result, date: date, OFFICIAL: OFFICIAL, toTop: toTop, me: me, lost: show404, dots: dots, actor: actor, sound: sound, soundButton: soundButton, confetti: confetti };
})();
