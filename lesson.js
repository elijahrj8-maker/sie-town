// One lesson: guess first, watch the video, answer five questions, then the short version and key terms.
(function () {
  "use strict";
  var el = SIE.el, button = SIE.button, root = document.getElementById("lesson"), id = SIE.param("id"), order = LEARN.order(), at = order.indexOf(id), L = LESSONS[id];
  if (at < 0) return SIE.lost(root, "We couldn't find that lesson", "The link may be old. All 75 lessons are on the map.");
  var part = SECTIONS.findIndex(function (s) { return s.lessons.indexOf(id) >= 0; }), next = order[at + 1], guess = null;
  document.title = L.title + " | SIE Town";

  // ---------------------------------------------------------------- the video, with a push to the questions when it ends
  var video = el("video", { controls: "", playsinline: "", preload: "metadata", poster: L.poster, src: L.video, "aria-label": L.title, width: 540, height: 960 });
  var broken = el("p", { class: "note", hidden: "" }, "The video didn't load. You can read it instead, under \u201cRead the transcript\u201d.");
  var after = el("div", { class: "after", hidden: "" }, [el("p", {}, "Now see if it stuck"), button("Start the questions", questions), button("Watch again", watch, "btn plain")]);
  var screen = el("div", { class: "screen" }, [video, after, broken]), desk = el("div", { class: "desk card" });
  var notes = el("section", { class: "card short", "aria-labelledby": "short" }, [el("h2", { id: "short" }, "The short version"), el("p", { class: "idea" }, L.idea)].concat(L.summary.map(function (p) { return el("p", {}, p); }))
    .concat(el("details", {}, [el("summary", {}, "Read the transcript"), el("p", {}, L.transcript)])));
  var side = el("div", { class: "side" }, [desk, notes, el("p", { class: "muted away" }, "Your notes are hidden until you finish the questions.")]), stage = el("div", { class: "stage" }, [screen, side]);
  function mode(name) {                              // "early": guessing, "quiz": answering. The notes would give answers away, so they wait. On phones the guess comes before the video.
    root.className = name;
    if (name === "early") stage.prepend(side); else if (side.nextSibling) stage.append(side);
  }
  video.addEventListener("error", function () { broken.hidden = false; if (root.className === "early") ready(); });
  video.addEventListener("play", function () { after.hidden = true; if (root.className === "early") ready(); });
  video.addEventListener("ended", function () {
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    if (!desk.querySelector(".ask, .result")) { after.hidden = false; after.querySelector("button").focus({ preventScroll: true }); }
  });
  function watch() {
    after.hidden = true;
    if (root.className === "early") ready();
    video.currentTime = 0;
    var p = video.play();
    if (p) p.catch(function () { /* the play button is right there */ });
    SIE.toTop(screen);
    video.focus({ preventScroll: true });
  }

  // ---------------------------------------------------------------- the desk beside the video
  function first() {                                 // a guess before the video. It isn't scored, and trying first makes the answer stick.
    var q = LEARN.question(id + ":0", Math.random), skip = el("div", { class: "row" }, button("Skip to the video", watch, "quiet"));
    mode("early");
    desk.replaceChildren(el("p", { class: "lead" }, "Take a guess before you watch. It doesn't count, and guessing first helps you remember."), SIE.ask(q, {
      hide: true,
      done: function (right, i) { guess = q.a[i]; skip.remove(); return el("p", {}, "Locked in. Watch the video to find out if you're right."); },
      button: "Play the video", next: watch }), skip);
  }
  function ready() {
    var st = SIE.state(), best = SIE.bests()[id], k = LEARN.know(st, SIE.bests(), id, Date.now()), stars = LEARN.stars(st, SIE.bests(), id);
    mode("");
    var tried = typeof best === "number", low = k.missed && k.level !== "strong";
    desk.replaceChildren(el("h2", {}, "Check yourself"),
      el("p", {}, tried ? "Your best score is " + best + " of " + L.quiz.length + "." : "Five questions. Get " + SIE.PASS + " right to pass this stop."),
      el("p", { class: "status" }, [stars ? SIE.stars(stars) : null, tried || k.of ? SIE.chip(k.level) : null, low ? el("span", {}, "You missed " + k.missed + " of " + k.of + " on this topic. Get them right on another day to move up.") : null]),
      el("div", { class: "row" }, [button(tried ? "Try the questions again" : "Start the questions", questions), low ? el("a", { class: "btn plain", href: "review.html?focus=" + id }, "Practice this topic") : null]));
  }
  function questions() {
    var keys = L.quiz.map(function (_, i) { return id + ":" + i; });
    video.pause();
    after.hidden = true;
    mode("quiz");
    if (guess === null) LEARN.shuffle(keys, Math.random);
    SIE.run(desk, keys, { focus: true, lesson: false, end: done, say: function (key, right) {
      return key === id + ":0" && guess !== null ? el("p", {}, "Before the video, you guessed \u201c" + guess + "\u201d.") : null;
    } });
  }
  function done(r) {
    var was = SIE.bests()[id] >= SIE.PASS, pass = r.right >= SIE.PASS, saved = SIE.saveBest(id, r.right);
    guess = null;
    mode("");
    LEARN.change(function (st) { LEARN.did(st, pass ? "lesson" : "try", Date.now()); });
    var stars = LEARN.stars(SIE.state(), SIE.bests(), id);
    SIE.shell();
    SIE.result(SIE.me(), pass ? "joy" : "shock", pass ? "You got " + r.right + " of " + r.of + ", so you passed" : "You got " + r.right + " of " + r.of, [
      stars ? el("p", { class: "big" }, SIE.stars(stars)) : null,
      el("p", {}, !pass ? "You need " + SIE.PASS + " to pass. Watch it once more, then try again." + (r.missed.length > 1 ? " The ones you missed will also come up in your daily review." : "")
        : stars < 2 ? "That's one star. Answer these right again tomorrow for a second one, and in a week for the third." : stars < 3 ? "Still know it a week after you started, and the third star is yours." : "All three stars. You really know this one."),
      saved ? null : el("p", { class: "note" }, "Your browser is blocking saved data, so this score won't be kept."),
      el("div", { class: "row" }, pass ? [next ? el("a", { class: "btn", href: SIE.link(next) }, "Next: " + LESSONS[next].title) : el("a", { class: "btn", href: "exam.html" }, "Take a practice exam"), r.missed.length ? button("Try for a perfect score", questions, "btn plain") : el("a", { class: "btn plain", href: "index.html#stop-" + id }, "Back to the map")]
        : [button("Watch it again", watch), button("Try the questions again", questions, "btn plain")])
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
    return el("section", { class: "wrap terms", "aria-labelledby": "terms" }, [el("div", { class: "head" }, [el("div", {}, [el("h2", { id: "terms" }, "Key terms"), el("p", { class: "muted" }, "Say what each one means, then flip the card to check.")]), every]), el("div", { class: "flips" }, all)]);
  }

  var prev = order[at - 1];
  root.append(
    el("div", { class: "wrap title" }, [el("p", { class: "muted" }, el("a", { href: "index.html#stop-" + id }, "Stop " + (at + 1) + " of " + order.length)), el("h1", {}, L.title), el("p", { class: "muted" }, "Part of " + SECTIONS[part].name)]),
    el("div", { class: "wrap" }, stage),
    cards(),
    el("nav", { class: "wrap ends", "aria-label": "Lessons" }, [prev ? el("a", { href: SIE.link(prev) }, [el("small", {}, "Previous stop"), LESSONS[prev].title]) : el("span"),
      next ? el("a", { href: SIE.link(next) }, [el("small", {}, "Next stop"), LESSONS[next].title]) : el("a", { href: "exam.html" }, [el("small", {}, "You've reached the end"), "Take a practice exam"])]));
  if (typeof SIE.bests()[id] === "number" || LEARN.know(SIE.state(), {}, id, Date.now()).of) ready(); else first();
})();
