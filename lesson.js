// One lesson: guess, watch the video, see if you were right, read the key points, play a quick game (some lessons), then answer five questions.
(function () {
  "use strict";
  var el = SIE.el, button = SIE.button, root = document.getElementById("lesson"), id = SIE.param("id"), order = LEARN.order(), at = order.indexOf(id), L = LESSONS[id];
  if (at < 0) return SIE.lost(root, "We couldn't find that lesson", "The link may be old. All " + order.length + " lessons are on the map.");
  var part = SECTIONS.findIndex(function (s) { return s.lessons.indexOf(id) >= 0; }), next = order[at + 1], guess = null;
  document.title = L.title + " | SIE Town";

  var game = GAMES.play(id), first0 = L.quiz[0];

  // ---------------------------------------------------------------- the five steps: guess, watch, read, play, check. None of them is locked
  var trail = el("ol", { class: "trail" }), STEPS = [["guess", "Guess", guessing], ["watch", "Watch", watch], ["read", "Read", read]].concat(game ? [["play", "Play", play]] : [], [["check", "Check", questions]]), been = {}, here = null;
  function allDone() { STEPS.forEach(function (x) { been[x[0]] = 1; }); }
  function step(name) {
    if (returnTo) setReturn(null);
    if (here && here !== name) been[here] = 1;
    here = name;
    trail.replaceChildren.apply(trail, STEPS.map(function (s) {
      var on = s[0] === here, done = been[s[0]] && !on, b = button([done ? SIE.icon("check") : null, s[1]].filter(Boolean), s[2], "way" + (done ? " done" : ""));
      if (on) b.setAttribute("aria-current", "step");
      if (done) b.append(el("span", { class: "unseen" }, ", done"));
      return el("li", {}, b);
    }));
  }

  // ---------------------------------------------------------------- the video. When it ends, you find out if your guess was right
  var video = el("video", { controls: "", playsinline: "", preload: "metadata", poster: L.poster, src: L.video, "aria-label": L.title, width: 540, height: 960 });
  var broken = el("p", { class: "note", hidden: "" }, "The video didn't load. You can read it instead, under \u201cRead the transcript\u201d.");
  var after = el("div", { class: "after", hidden: "" }), screen = el("div", { class: "screen" }, [video, after, broken]), desk = el("div", { class: "desk card" });
  var more = (window.DEEPER || {})[id] || { hook: "", bold: [], points: [], ask: "", tries: [] }, bold = more.bold.slice(), onward = game ? "Play: " + game.name : "Start the questions";
  function rich(text) {                              // the key facts in bold, each one the first time it comes up
    var out = [], from = null;
    bold.forEach(function (b) { var i = text.indexOf(b); if (i >= 0 && (!from || i < from.i)) from = { i: i, b: b }; });
    if (!from) return [text];
    bold.splice(bold.indexOf(from.b), 1);
    out.push(text.slice(0, from.i), el("b", {}, from.b));
    return out.concat(rich(text.slice(from.i + from.b.length)));
  }
  function peek(answer, label, hint) {               // say it first, then tap to check
    var b = button("", function () { set(b.getAttribute("aria-expanded") !== "true"); }, "tap-check");
    function set(on) { b.setAttribute("aria-expanded", String(on)); b.replaceChildren(on ? answer : label); if (on) b.removeAttribute("aria-label"); else b.setAttribute("aria-label", label + ": " + hint); }
    set(false);
    return b;
  }
  function table(t, name) {                          // the answers can be covered, to practise from memory
    var body = el("tbody"), covered = false, cover = button("", function () { covered = !covered; draw(); }, "quiet cover-up");
    function draw() {
      body.replaceChildren.apply(body, t.rows.map(function (r) {
        return el("tr", {}, r.map(function (c, i) { return i ? el("td", {}, covered && c ? peek(c, "Show", r[0] + (t.head[i] ? ", " + t.head[i] : "")) : c) : el("th", { scope: "row" }, c); }));
      }));
      cover.textContent = covered ? "Show all the answers" : "Cover the answers and test yourself";
    }
    draw();
    return el("div", { class: "fact-table" }, [cover, el("table", { "aria-label": name }, [t.head.length ? el("thead", {}, el("tr", {}, t.head.map(function (h) { return h ? el("th", { scope: "col" }, h) : el("td"); }))) : null, body]), t.note ? el("p", {}, rich(t.note)) : null]);
  }
  function hook() { return more.hook ? el("div", { class: "hook" }, [el("h3", {}, "Remember this"), el("p", {}, more.hook)]) : null; }
  var back = el("section", { class: "extra", hidden: "" });
  function lookBack() {                              // one question from an earlier lesson, so it doesn't fade
    if (back.firstChild) return;
    var key = LEARN.lookback(SIE.state(), SIE.bests(), id, Date.now(), Math.random), q = key && LEARN.question(key, Math.random);
    if (!q) return;
    back.append(el("h2", {}, "A quick look back"), el("p", { class: "muted" }, ["One question from ", el("a", { href: SIE.link(q.lesson) }, LESSONS[q.lesson].title), ", so it stays with you."]),
      SIE.ask(q, { keys: false, lesson: false, done: function (right) { LEARN.change(function (st) { LEARN.answer(st, key, right, Date.now()); }); SIE.shell(); } }));
    back.hidden = false;
  }
  function point(p) {
    return el("div", { class: p[0] === "Common trap" ? "trap" : null }, [
      el("h3", {}, p[0]), p[1] ? el("p", {}, rich(p[1])) : null, p[2] ? table(p[2], p[0]) : null
    ]);
  }
  // Keep each activity in the exact position of its worked example. A missing
  // script or renamed heading leaves the complete original reading in place.
  var reading = window.lessonReading && (window.READINGS || {})[id];
  var example = (window.EXAMPLES || {})[id];
  var original = example && more.points.find(function (p) { return p[0] === example.point; });
  var hasExample = !!(window.lessonExample && original && example.sceneView && example.bridge && example.topic && Array.isArray(example.review));
  var practice, skip, resume, returnTo = null;
  function visit(node) {
    node.focus({ preventScroll: true });
    scrollTo({ top: node.getBoundingClientRect().top + scrollY - 16, behavior: SIE.calm.matches ? "auto" : "smooth" });
  }
  // Jumping ahead from the summary mustn't skip the rest of the reading.
  // Students who arrived in order continue at the next topic instead.
  function setReturn(target, label) {
    returnTo = target;
    skip.textContent = label || "Read on ↓";
    resume.textContent = label || "Continue reading ↓";
    practice.classList.toggle("has-return", !!target);
  }
  function continueReading() {
    var target = returnTo;
    if (target) setReturn(null);
    else {
      var nextBlock = practice.nextElementSibling || practice.parentElement.nextElementSibling;
      target = nextBlock.querySelector("h2, h3, summary") || nextBlock;
    }
    target.tabIndex = -1;
    visit(target);
  }
  function activity(reference) {
    var card = window.lessonExample.render(example, reference);
    skip = button("Read on ↓", continueReading, "ex-read-on");
    resume = button("Continue reading ↓", continueReading, "ex-resume");
    card.prepend(el("div", { class: "ex-lead" }, [
      el("div", { class: "ex-lead-line" }, [SIE.icon("desk"), "Unscored practice", skip]),
      el("p", {}, example.bridge)
    ]));
    card.append(resume);
    return card;
  }
  function deeper(later) {
    if (!more.points.length) return null;
    var blocks = hasExample && more.points[0] === original ? [] : [el("h2", {}, "Go deeper")];
    if (!reading && !hasExample) blocks.push(el("p", { class: "muted" }, "Details and examples. The exam asks about this too."));
    more.points.forEach(function (p, i) {
      var block = point(p);
      block.id = "d" + i;
      if (hasExample && p === original) {
        practice = activity(block);
        blocks.push(practice, ...later);
      } else blocks.push(block);
    });
    return el("div", { class: "deeper" }, blocks);
  }

  function jumpToPractice() {
    return el("div", { class: "ex-intro" }, el("a", { href: "#example", on: { click: function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      setReturn(this.parentElement.nextElementSibling, "Back to notes ↑");
      visit(practice);
    } } }, [SIE.icon("desk"), el("b", {}, example.topic), el("span", {}, "Try it ↓")]));
  }
  // A wrong answer about another topic in this lesson shouldn't send the
  // student to an unrelated example. Keys are stable even in shuffled quizzes.
  function reviewPractice(missed) {
    if (!hasExample || !example.review.some(function (i) { return missed.includes(id + ":" + i); })) return null;
    return button([SIE.icon("desk"), "Practice · " + example.topic], function () {
      setReturn(desk.querySelector(".result h2"), "Back to results ↑");
      visit(practice);
    }, "ex-review");
  }
  function yourTurn() {
    if (!more.tries.length) return null;
    return el("section", { class: "extra" }, [
      el("h2", {}, "Your turn"), el("p", { class: "muted" }, "Say your answer first, then tap to check."),
      more.ask && more.ask !== "Your turn" ? el("p", { class: "asked" }, more.ask) : null,
      el("ol", { class: "tries" }, more.tries.map(function (t) {
        return el("li", {}, [el("span", {}, t[0]), peek(t[1], "Show the answer", t[0])]);
      }))
    ]);
  }
  function readingBlocks() {
    if (!reading) {
      return [el("h2", { id: "short", tabindex: "-1" }, "The short version"),
        el("p", { class: "idea" }, L.idea), hasExample ? jumpToPractice() : null
      ].concat(L.summary.map(function (p) { return el("p", {}, rich(p)); }), [hook(), deeper([])]);
    }
    var view = window.lessonReading;
    var sections = reading.sections.map(function (parts, i) {
      var node = view.section(parts, L.summary, rich);
      node.id = "s" + i;
      return node;
    });
    // Optional side topics can follow practice. Keep all notes if practice is unavailable.
    var later = hasExample && reading.beforePractice != null ? sections.splice(reading.beforePractice) : [];
    var blocks = [view.opening(reading)];
    if (hasExample && (sections.length || more.points[0] !== original)) blocks.push(jumpToPractice());
    return blocks.concat(sections, [deeper(later), hook(), view.recap(L)]);
  }
  var notes = el("section", { class: "card short", "aria-labelledby": "short" }, readingBlocks().concat([
    yourTurn(), back,
    el("details", {}, [el("summary", {}, "Read the transcript"), el("p", {}, L.transcript)]),
    el("div", { class: "row" }, [button(onward, game ? play : questions), game ? button("Skip to the questions", questions, "quiet") : null])
  ]));
  var side = el("div", { class: "side" }, [desk, notes, el("p", { class: "muted away" }, "Your notes are hidden until you finish.")]), stage = el("div", { class: "stage" }, [screen, side]);
  function mode(name) {                              // "early": guessing, "reading": the notes take over, "play": the game, "quiz": answering. The notes would give answers away, so they wait. On phones the guess comes before the video.
    root.className = name;
    if (name === "early") stage.prepend(side); else if (side.nextSibling) stage.append(side);
  }
  video.addEventListener("error", function () { broken.hidden = false; if (root.className === "early") watching(); });
  video.addEventListener("play", function () { after.hidden = true; if (root.className === "early") watching(); });
  video.addEventListener("ended", function () {
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    if (/play|quiz/.test(root.className)) return;
    after.replaceChildren(guess ? verdict(true) : el("p", {}, "That's the video"), button(hasExample ? "Read and practice" : "Next: read the key points", read), button("Watch again", watch, "btn plain"));
    after.hidden = false;
    if (guess && !guess.told) reveal();
    after.querySelector("button").focus({ preventScroll: true });
  });
  function watch() {
    after.hidden = true;
    watching();
    video.currentTime = 0;
    var p = video.play();
    if (p) p.catch(function () { /* the play button is right there */ });
    SIE.toTop(screen);
    video.focus({ preventScroll: true });
  }

  // ---------------------------------------------------------------- the desk beside the video
  function guessing() {                              // a guess before the video. It isn't scored, and trying first makes the answer stick
    if (guess) return reveal(true);
    var q = LEARN.question(id + ":0", Math.random), skip = el("div", { class: "row" }, button("Skip to the video", watch, "quiet"));
    video.pause();
    step("guess");
    mode("early");
    desk.replaceChildren(el("p", { class: "lead" }, "Take a guess before you watch. It doesn't count, and guessing first helps you remember."), SIE.ask(q, {
      hide: true,
      done: function (right, i) { guess = { said: q.a[i], right: right }; skip.remove(); return el("p", {}, "Locked in. When the video ends, you'll see if you were right."); },
      button: "Play the video", next: watch }), skip);
  }
  function watching() {
    step("watch");
    mode("");
    desk.replaceChildren.apply(desk, guess && !guess.told ? [el("h2", {}, "Listen for the answer"), el("p", { class: "asked" }, first0.q), el("p", {}, ["You guessed \u201c" + guess.said + "\u201d. When the video ends, you'll see if you were right. ", button("Show me now", function () { reveal(true); }, "quiet")])]
      : [el("h2", {}, "Watch the lesson"), el("p", {}, "Then read the key points. They have details and examples the video leaves out.")]);
  }
  function verdict(brief) {                          // were you right, what's the answer, and why
    return el("div", { class: "verdict " + (guess.right ? "good" : "bad") }, [el("p", { class: "big" }, [SIE.icon(guess.right ? "check" : "cross"), guess.right ? "You guessed right!" : "Not quite"]), brief && guess.right ? null : el("p", { class: "asked" }, first0.q),
      guess.right ? null : el("p", {}, "You guessed \u201c" + guess.said + "\u201d."), el("p", {}, ["The answer: ", el("b", {}, first0.a[first0.c]), "."]), brief ? null : el("p", {}, first0.why)]);
  }
  function reveal(move) {
    guess.told = true;
    mode("");
    desk.replaceChildren(verdict(), el("div", { class: "row" }, [button("Read the key points", read), move && here === "watch" ? null : button("Watch again", watch, "btn plain")]));
    if (move) { desk.querySelector("button").focus({ preventScroll: true }); SIE.toTop(desk); }
  }
  function read() {
    after.hidden = true;
    step("read");
    if (guess && !guess.told) reveal(); else if (!guess || desk.querySelector(".ask, .tight, .result")) ready();
    mode("reading");
    lookBack();
    notes.querySelector("h2").focus({ preventScroll: true });
    scrollTo({ top: notes.getBoundingClientRect().top + scrollY - 20, behavior: SIE.calm.matches ? "auto" : "smooth" });
  }
  function play() {
    video.pause();
    after.hidden = true;
    step("play");
    mode("play");
    WIDGETS.lesson(desk, id, questions);
    SIE.toTop(trail);
  }
  function ready() {
    var st = SIE.state(), best = SIE.bests()[id], k = LEARN.know(st, SIE.bests(), id, Date.now()), stars = LEARN.stars(st, SIE.bests(), id);
    mode("");
    var tried = typeof best === "number", low = k.missed && k.level !== "strong";
    desk.replaceChildren(el("h2", {}, "Check yourself"),
      el("p", {}, tried ? "Your best score is " + best + " of " + L.quiz.length + "." : "Five questions. Get " + SIE.PASS + " right to pass this stop."),
      el("p", { class: "status" }, [stars ? SIE.stars(stars) : null, tried || k.of ? SIE.chip(k.level) : null, low ? el("span", {}, "You missed " + k.missed + " of " + k.of + " on this topic. Get them right on another day to move up.") : null]),
      el("div", { class: "row" }, [button(tried ? "Try the questions again" : "Start the questions", questions), game ? button("Play: " + game.name, play, "btn plain") : null, low ? el("a", { class: "btn plain", href: "review.html?focus=" + id }, "Practice this topic") : null]));
  }
  function questions() {
    var keys = L.quiz.map(function (_, i) { return id + ":" + i; });
    video.pause();
    after.hidden = true;
    step("check");
    mode("quiz");
    if (guess) keys.push(keys.shift()); else LEARN.shuffle(keys, Math.random);                 // the one you guessed comes last
    SIE.run(desk, keys, { focus: true, lesson: false, end: done, say: function (key, right) {
      return key === id + ":0" && guess ? el("p", {}, "Before the video, you guessed \u201c" + guess.said + "\u201d.") : null;
    } });
    SIE.toTop(trail);
  }
  function done(r) {
    var was = SIE.bests()[id] >= SIE.PASS, pass = r.right >= SIE.PASS, saved = SIE.saveBest(id, r.right);
    guess = null;
    mode("");
    here = null;
    if (pass) allDone();
    step(null);
    LEARN.change(function (st) { LEARN.did(st, pass ? "lesson" : "try", Date.now()); });
    var stars = LEARN.stars(SIE.state(), SIE.bests(), id);
    SIE.shell();
    SIE.result(SIE.me(), pass ? "joy" : "shock", pass ? "You got " + r.right + " of " + r.of + ", so you passed" : "You got " + r.right + " of " + r.of, [
      stars ? el("p", { class: "big" }, SIE.stars(stars)) : null,
      el("p", {}, !pass ? "You need " + SIE.PASS + " to pass. Read the key points once more, then try again." + (r.missed.length > 1 ? " The ones you missed will also come up in your daily review." : "")
        : stars < 2 ? "That's one star. Answer these right again tomorrow for a second one, and in a week for the third." : stars < 3 ? "Still know it a week after you started, and the third star is yours." : "All three stars. You really know this one."),
      hook(), reviewPractice(r.missed),
      saved ? null : el("p", { class: "note" }, "Your browser is blocking saved data, so this score won't be kept."),
      el("div", { class: "row" }, pass ? [next ? el("a", { class: "btn", href: SIE.link(next) }, "Next: " + LESSONS[next].title) : el("a", { class: "btn", href: "exam.html" }, "Take a practice exam"), r.missed.length ? button("Try for a perfect score", questions, "btn plain") : el("a", { class: "btn plain", href: "index.html#stop-" + id }, "Back to the map")]
        : [button("Read the key points", read), button("Try the questions again", questions, "btn plain")])
    ]).show(desk);
    if (pass && !was) SIE.confetti();
  }

  // ---------------------------------------------------------------- key terms: say it, then flip the card
  function cards() {
    var all = L.terms.map(function (t) {
      var b = button("", function () { flip(b, b.getAttribute("aria-expanded") !== "true"); }, "flip");
      b.append(el("span", { class: "front" }, t[0]), el("span", { class: "back" }, [el("b", {}, t[0]), t[1]]));
      flip(b, false);
      return b;
    });
    function flip(b, on) {
      b.setAttribute("aria-expanded", String(on));
      b.querySelector(".back").setAttribute("aria-hidden", String(!on));
      toggle();
    }
    function toggle() { if (every) every.textContent = open() ? "Hide the meanings" : "Show all the meanings"; }
    function open() { return all.every(function (b) { return b.getAttribute("aria-expanded") === "true"; }); }
    var every = button("Show all the meanings", function () { var on = !open(); all.forEach(function (b) { flip(b, on); }); }, "btn plain small");
    return el("section", { class: "wrap terms", "aria-labelledby": "terms" }, [el("div", { class: "head" }, [el("div", {}, [el("h2", { id: "terms" }, "Key terms"), el("p", { class: "muted" }, ["Say what each one means, then flip the card to check. ", el("a", { href: "cards.html?lesson=" + id }, "Study these as cards")])]), every]), el("div", { class: "flips" }, all)]);
  }

  var prev = order[at - 1];
  root.append(
    el("div", { class: "wrap title" }, [el("p", { class: "muted" }, el("a", { href: "index.html#stop-" + id }, "Stop " + (at + 1) + " of " + order.length)), el("h1", {}, L.title), el("p", { class: "muted" }, "Part of " + SECTIONS[part].name)]),
    el("nav", { class: "wrap", "aria-label": "Steps in this lesson" }, trail),
    el("div", { class: "wrap" }, stage),
    cards(),
    el("nav", { class: "wrap ends", "aria-label": "Lessons" }, [prev ? el("a", { href: SIE.link(prev) }, [el("small", {}, "Previous stop"), LESSONS[prev].title]) : el("span"),
      next ? el("a", { href: SIE.link(next) }, [el("small", {}, "Next stop"), LESSONS[next].title]) : el("a", { href: "exam.html" }, [el("small", {}, "You've reached the end"), "Take a practice exam"])]));
  if (SIE.bests()[id] >= SIE.PASS) allDone();
  var hash = location.hash.slice(1);
  var target = hash === "read" ? notes.querySelector("#short") : hash === "example" && hasExample ? practice :
    /^[sd]\d+$/.test(hash) ? notes.querySelector("#" + hash) : null;
  if (target) {
    step("read");
    mode("reading");
    lookBack();
    target.tabIndex = -1;
    var question = SIE.param("exam");
    if (/^[1-9]\d?$/.test(question)) {
      var view = SIE.param("view") === "mini" ? "mini" : "results", filter = SIE.param("filter");
      var suffix = /^[012]$/.test(filter) ? "-" + filter : "";
      var backToExam = el("a", { href: "exam.html#" + view + "-" + question + suffix, class: "exam-back" },
        "← Back to exam review · Question " + question);
      target.before(backToExam);
      visit(backToExam);
    } else visit(target);
  } else if (typeof SIE.bests()[id] === "number" || L.quiz.some(function (_, i) { return SIE.state().a[id + ":" + i]; })) {      // been here before. A game question on the topic doesn't count
    ready();
    step(null);
  } else guessing();
})();
