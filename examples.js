// In-reading practice. An example can be removed by dropping its entry.
// Nothing here writes to the quiz, review queue or browser storage.
window.EXAMPLES = {};
window.lessonExample = (function () {
  "use strict";
  var el = SIE.el, button = SIE.button, icon = SIE.icon, svg = SIE.svg;

  // Align the changed controls above the phone navigation without moving a slider
  // during a drag. Use the same placement for keyboard and touch.
  function bringIntoView(node) {
    node.scrollIntoView({ block: "start", behavior: SIE.calm.matches ? "auto" : "smooth" });
  }
  function box(cls, children) { return el("div", { class: "ex-" + cls }, children); }
  function say(text, kind) { return el("p", { class: "ex-" + (kind || "note") }, text); }

  // Keep the selected control focused while only its result changes.
  function choices(label, names, initial, change) {
    var buttons = names.map(function (name, i) {
      return button(name, function () { select(i); change(i); }, "ex-choice");
    });
    function select(at) {
      buttons.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === at)); });
    }
    select(initial);
    return el("div", { class: "ex-choices", role: "group", "aria-label": label }, buttons);
  }

  function slider(label, range, initial, change) {
    var value = el("b"), track = el("input", { type: "range", min: range.min, max: range.max, step: range.step, value: initial, "aria-label": label });
    function adjust(direction) {
      var b = button(direction > 0 ? "+" : "−", function () {
        if (direction > 0) track.stepUp(); else track.stepDown();
        update(); change(track.valueAsNumber);
      }, "ex-step");
      b.setAttribute("aria-label", (direction > 0 ? "Increase " : "Decrease ") + label);
      return b;
    }
    var down = adjust(-1), up = adjust(1);
    function update() {
      var n = track.valueAsNumber;
      value.textContent = range.format(n);
      track.setAttribute("aria-valuetext", value.textContent);
      down.disabled = n <= range.min;
      up.disabled = n >= range.max;
    }
    track.addEventListener("input", function () { update(); change(track.valueAsNumber); });
    update();
    return box("range", [box("control", [el("span", {}, label), value]), box("track", [down, track, up])]);
  }

  function split(shares) {
    var total = shares[0][1] + shares[1][1];
    var pct = Math.round(100 * shares[0][1] / total);
    var fill = el("span");
    fill.style.width = pct + "%";
    return box("split", [el("div", { "aria-hidden": "true" }, fill),
      box("control", [el("span", {}, shares[0][0] + " " + pct + "%"), el("span", {}, shares[1][0] + " " + (100 - pct) + "%")])]);
  }

  // A payoff line sampled at the actual selectable prices. Always include zero.
  function plot(range, price, profit, caption) {
    var samples = [];
    for (var n = range.min; n <= range.max; n += range.step) samples.push(profit(n));
    var hi = Math.max(0, Math.max.apply(null, samples)), lo = Math.min(0, Math.min.apply(null, samples));
    function x(p) { return 20 + 280 * (p - range.min) / (range.max - range.min); }
    function y(v) { return 10 + 78 * (hi - v) / (hi - lo); }
    function label(p) { return svg("text", { x: x(p), y: 108, "text-anchor": "middle" }, range.format(p)); }
    var points = samples.map(function (v, i) { return x(range.min + i * range.step) + "," + y(v); });
    var zero = range.min + samples.indexOf(0) * range.step;
    var result = profit(price), amount = (result < 0 ? "−$" : "$") + Math.abs(result);
    var graph = svg("svg", { class: "ex-graph", viewBox: "0 0 320 112", role: "img",
      "aria-label": "Net result against closing price. Break-even at " + range.format(zero) + "." }, [
      svg("path", { d: "M20 " + y(0) + "h280", stroke: "#7893aa", "stroke-dasharray": "4 4" }),
      svg("polyline", { points: points.join(" "), fill: "none", stroke: "#236baa", "stroke-linejoin": "round", "stroke-width": 3 }),
      svg("path", { d: "M" + x(price) + " " + y(profit(price)) + "V93", stroke: "#41678c", "stroke-dasharray": "3 3" }),
      svg("circle", { cx: x(price), cy: y(profit(price)), r: 6, fill: profit(price) < 0 ? "#bc422e" : "#15815c", stroke: "white", "stroke-width": 2 }),
      label(range.min), label(zero), label(range.max)
    ]);
    return box("chart", [box("control", [el("span", {}, caption || "Net per share"), el("strong", {}, amount)]), graph]);
  }

  function results(rows) {
    return box("results", rows.map(function (r) {
      return box("line", [el("span", {}, r[0]), el("b", {}, String(r[1]))]);
    }));
  }

  function experiment(ex) {
    var output = el("div", { class: "ex-output", "aria-live": "polite", "aria-atomic": "true" });
    function change(n) {
      var result = ex.show(n);
      output.replaceChildren();
      if (ex.profit) output.append(plot(ex.range, n, ex.profit, ex.caption));
      if (result.shares) output.append(split(result.shares));
      output.append(results(result.rows), say(result.note));
    }
    var control = ex.range ? slider(ex.control, ex.range, ex.start, change) :
      box("control-set", [el("b", {}, ex.control), choices(ex.control, ex.choices, ex.start, change)]);
    change(ex.start);
    return box("experiment", [control, output]);
  }

  function prediction(ex, reveal) {
    var status = el("p", { class: "ex-retry", role: "status" });
    var answerButtons = ex.answers.map(function (answer, i) {
      return button([el("span", { "aria-hidden": "true" }, "ABCD"[i]), answer], function () {
        if (i === ex.correct) return reveal(true);
        answerButtons.forEach(function (b, k) { b.classList.toggle("ex-wrong", i === k); });
        status.textContent = ex.feedback[i];
        if (status.getBoundingClientRect().bottom > innerHeight - 92) status.scrollIntoView({ block: "nearest" });
      }, "ex-answer");
    });
    var compact = ex.answers.every(function (a) { return a.length <= 6; });
    return box("predict", [el("h4", {}, ex.question),
      el("div", { class: "ex-answers" + (compact ? " ex-compact" : ""), role: "group", "aria-label": ex.question }, answerButtons),
      status, button("Show me how", function () { reveal(false); }, "quiet ex-skip")]);
  }

  // A follow-up stays inside the example and doesn't gate the next lesson step.
  function followUp(ex) {
    var area = box("follow"), toggle = button(ex.label, function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      area.hidden = !open;
      if (open) {
        area.replaceChildren(prediction(ex, function (correct) {
          var message = say([el("b", {}, correct ? "Correct. " : ex.answers[ex.correct] + ". "), ex.feedback[ex.correct]], "success");
          area.replaceChildren(message);
          message.tabIndex = -1;
          message.focus();
        }));
        area.scrollIntoView({ block: "nearest" });
      }
    }, "btn small ex-next");
    toggle.setAttribute("aria-expanded", "false");
    area.hidden = true;
    return box("follow-up", [toggle, area]);
  }

  function render(ex, reference) {
    var head = el("h3", { id: "example-title", tabindex: "-1" }, ex.title);
    var banner = box("banner", [box("eyebrow", [icon(ex.icon || "desk"), ex.badge || "Try it"]), head]);
    var stage = box("stage");
    var area = el("section", { class: "example " + (ex.theme || ""), "data-actor": ex.actor || "jax", id: "example", tabindex: "-1", "aria-labelledby": "example-title" },
      [banner, box("body", [say(ex.scene, "scene"), stage])]);
    function predict() {
      area.classList.remove("ex-solved");
      stage.replaceChildren(prediction(ex, reveal));
    }
    function reveal(correct) {
      area.classList.toggle("ex-solved", correct);
      var message = say([el("b", {}, correct ? "Correct. " : ex.answers[ex.correct] + ". "), ex.feedback[ex.correct]], correct ? "success" : "note");
      message.tabIndex = -1;
      stage.replaceChildren(message, ex.build ? ex.build() : experiment(ex));
      if (ex.follow) stage.append(followUp(ex.follow));
      stage.append(button([icon("review"), "Start over"], function () { predict(); head.focus({ preventScroll: true }); bringIntoView(area); }, "quiet ex-reset"));
      message.focus({ preventScroll: true });
      bringIntoView(area.getBoundingClientRect().height > innerHeight - 105 ? message : area);
    }
    predict();
    if (reference) area.append(el("details", { class: "ex-reference" }, [
      el("summary", {}, "Quick reference"), reference
    ]));
    return area;
  }
  return { render: render, box: box, say: say, choices: choices, experiment: experiment, bringIntoView: bringIntoView };
})();
