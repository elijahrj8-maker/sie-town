// How to use the site: a two-minute video, then the same steps in writing.
(function () {
  "use strict";
  var el = SIE.el, root = document.getElementById("how"), first = LEARN.next(SIE.bests()) || LEARN.order()[0];
  var video = el("video", { controls: "", playsinline: "", preload: "metadata", poster: "media/how-it-works.jpg", src: "media/how-it-works.mp4", "aria-label": "How to use SIE Town", width: 540, height: 960 });
  var STEPS = [
    ["calendar", "Set your exam day", "The study plan splits the lessons, reviews and practice exams over the days you have. No date yet? Pick a pace.", "plan.html", "Make a study plan"],
    ["play", "Do your lessons in five steps", "Guess first, watch the video and see if you were right, read the key points, play the quick game if there is one, then answer five questions. The reading matters: the exam asks about things a one-minute video can't fit.", SIE.link(first), "Open a lesson"],
    ["review", "Clear your review every day", "The site brings back what you missed the same day, the next day, then further apart. Ten minutes is plenty.", "review.html", "See today's review"],
    ["cards", "Learn the words and the numbers", "Flip through the definition cards, and drill the numbers the exam likes to ask about.", "cards.html", "Flip some cards"],
    ["games", "Play when you're tired of reading", "Every game trains something the exam asks for. The Games page suggests one for your weakest topic.", "games.html", "See the games"],
    ["exam", "Take practice exams, then fix what they show", "Each one is 75 questions in 105 minutes, like the real thing. Afterward, practice the weak spots it lists before you take another.", "exam.html", "Take a practice exam"],
    ["progress", "Check if you're ready", "Aim for all five signs on the Progress page, including two practice exams at " + LEARN.GOAL + "% or more, and FINRA's own free practice test.", "progress.html#ready", "See the five signs"]];
  root.append(el("div", { class: "wrap title" }, [el("h1", {}, "How to use SIE Town"), el("p", {}, "Follow Mia from picking an exam day to being ready for it.")]),
    el("div", { class: "wrap stage" }, [el("div", { class: "screen" }, video), el("div", { class: "side" }, [el("ol", { class: "how-steps" }, STEPS.map(function (s) {
      return el("li", { class: "card" }, [el("span", { class: "mark" }, SIE.icon(s[0])), el("div", {}, [el("h2", {}, s[1]), el("p", {}, s[2]), el("a", { href: s[3] }, s[4])])]);
    })), el("p", { class: "muted" }, "SIE Town can't promise you'll pass, but these are the habits that give you the best chance. It isn't connected to FINRA, so check finra.org for the latest exam rules.")])]));
})();
