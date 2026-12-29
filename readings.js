// Read lesson data is separate from the question bank and the saved study plan.
window.READINGS = {};
window.lessonReading = (function () {
  "use strict";
  var el = SIE.el;

  // Only **emphasis** is special. Everything else is literal text.
  function words(text) {
    return text.split("**").map(function (s, i) { return i % 2 ? el("b", {}, s) : s; });
  }
  function face(name) {
    return el("img", { src: "art/face-" + name + ".webp", width: 44, height: 44, alt: "" });
  }
  function coupon(r) {
    var label = el("figcaption", { class: "certificate-top" }, [
      face("zoe"), el("div", {}, ["Zoe’s bond", el("span", {}, "Fixed 5% coupon")]),
      el("strong", {}, ["$50", el("span", {}, "each year")])
    ]);
    return el("figure", { class: "certificate" }, [label].concat(r.rows.map(function (row) {
      return el("div", { class: "fraction" }, [
        el("div", {}, [el("b", {}, row[0]), el("em", {}, row[1])]), el("strong", {}, row[2])
      ]);
    })));
  }
  function premium() {
    return el("figure", { class: "split-bill" }, [
      el("figcaption", {}, ["$5 premium", el("span", {}, "per share")]),
      el("div", { class: "parts", "aria-hidden": "true" }, Array.from({ length: 5 }, function () { return el("i", {}, "$1"); })),
      el("div", { class: "legend" }, [
        el("div", {}, [el("b", {}, "$3 intrinsic value"), "$73 − $70"]),
        el("div", {}, [el("b", {}, "$2 time value"), "$5 − $3"])
      ])
    ]);
  }

  function compare(r) {
    var style = r.visual || (r.columns.length === 2 ? "definitions" : "sides");
    var headings = r.columns.map(function (name, i) {
      var th = el("th", { scope: "col" }, words(name));
      if (style === "positions" && i) {
        th.prepend(face(i === 1 ? "mia" : "jax"));
        th.append(el("span", {}, i === 1 ? "Long" : "Short"));
      }
      return th;
    });
    var rows = r.rows.map(function (row, j) {
      return el("tr", {}, row.map(function (text, i) {
        var cell = i ? el("td", {}, words(text)) : el("th", { scope: "row" }, words(text));
        if (style === "orders") {
          if (i) cell.className = text === "Yes" ? "yes" : "no";
          else cell.append(el("span", {}, ["FOK", "AON", "IOC"][j]));
        }
        return cell;
      }));
    });
    return el("table", { class: "compare " + style + (r.wideFirst ? " wide-first" : ""), "aria-labelledby": "short" }, [
      el("thead", {}, el("tr", {}, headings)), el("tbody", {}, rows)
    ]);
  }

  function opening(r) {
    return el("section", { class: "rd" }, [
      el("h2", { id: "short", tabindex: "-1" }, r.title),
      el("p", {}, words(r.lead)), r.visual === "coupon" ? coupon(r) : compare(r),
      r.insight ? el("p", { class: "insight" }, words(r.insight)) : null,
      el("details", { class: "think" }, [
        el("summary", {}, [el("small", {}, "Say it first")].concat(words(r.prompt))),
        el("p", {}, words(r.answer))
      ])
    ]);
  }
  function section(parts, summary, rich) {
    return el("section", { class: "rd" }, [el("h2", {}, parts[0])].concat(parts.slice(1).map(function (part) {
      if (typeof part === "number") return el("p", {}, rich(summary[part]));
      if (part.visual === "premium") return premium();
      return el("p", {}, words(part));
    })));
  }
  function recap(lesson) {
    return el("details", { class: "read-recap" }, [
      el("summary", {}, "Review all key points"),
      el("p", {}, el("b", {}, lesson.idea)),
      el("ul", {}, lesson.summary.map(function (text) { return el("li", {}, text); }))
    ]);
  }
  return { opening: opening, section: section, recap: recap };
})();
