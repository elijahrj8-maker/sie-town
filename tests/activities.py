"""Optional mobile smoke test. With Playwright and Chromium, run python3 tests/activities.py."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread

from playwright.sync_api import sync_playwright

# Lesson ID, Try it taps (numbers set a slider), expected Apply answer.
CASES = [
    ("trading-halts", ["+1 min"] * 3, "Trading continues"),
    ("splits-buybacks", ["Cut in half"] * 2, "$40"),
    ("bond-prices", [350], "$930"),
    ("bond-yields", ["$50", "$800"], "Yield to maturity"),
    ("yield-to-worst", ["Call", "Maturity", "Maturity"], "3.2%"),
    ("ratings-and-calls", ["Add 10", "Add 10", "Add 5", "$44"], "$55"),
    ("treasury-auctions", ["Lower your bid", "Submit bid"], "4.10%"),
    ("yield-curve", [500], "150"),
    ("municipal-bonds", ["Send $20"] * 6 + ["Corporate"], "Muni"),
    ("mutual-funds", ["Subtract debt", "Divide by shares"], "$24.00"),
    ("fund-fees", ["+$10"] * 2, "$19.58"),
    ("etfs-and-friends", ["−10%", "+10%"], "108"),
    ("options-basics", [f"Count dollar {i}" for i in range(1, 5)] + ["Check my split", "Go to expiration"], "$3"),
    ("call-options", [42, "Pin my break-even"], "$100 loss"),
    ("put-options", ["Cash in", "Cash out", "Cash in"], "$300 loss"),
    ("covered-calls-protective-puts", ["+ $5"] * 2, "$400"),
    ("straddles-and-spreads", ["$40 call", "$50 call"], "$4"),
    ("diversification", ["To bonds"] * 2, "$200"),
    ("order-instructions", ["Buy 600", "Cancel 400", "Next customer", "Cancel 1,000",
                            "Next customer", "Wait 1 min", "Buy 1,000"], "Immediate-or-cancel (IOC)"),
    ("bid-ask", ["Ask", "Bid"], "$12"),
    ("long-and-short", ["Borrow", "Sell at", "$32", "Return the shares"], "Jax"),
    ("margin", ["$1,000", "$100", "$100", "Check my deposit"], "$1,000"),
    ("deferred-comp", ["Yr 3"], "$5,000"),
    ("investment-taxes", ["April 3"], "$10 short-term gain"),
]


class QuietHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        try:
            super().do_GET()
        except (BrokenPipeError, ConnectionResetError):
            pass  # Navigating to the next activity cancels in-flight video requests.

    def log_message(self, *args):
        pass


def reading(page):
    """Verify the Read step from its public link, including the original notes."""
    assert page.locator(".short").evaluate("""notes => {
        const id = SIE.param("id"), lesson = LESSONS[id], reading = READINGS[id];
        const prompt = notes.querySelector(".think"), recap = notes.querySelector(".read-recap");
        const progress = () => JSON.stringify([SIE.bests(), LEARN.load().a]);
        const before = progress();
        if (prompt.open || recap.open) return false;
        prompt.querySelector("summary").click();
        recap.querySelector("summary").click();
        const summary = [...recap.querySelectorAll("li")].map(item => item.textContent);
        return notes.querySelector("#short").textContent === reading.title
            && prompt.open && prompt.querySelector("p").innerText === reading.answer.replaceAll("**", "")
            && recap.open && JSON.stringify(summary) === JSON.stringify(lesson.summary)
            && notes.textContent.includes(lesson.transcript)
            && notes.querySelectorAll(".tries .tap-check").length === DEEPER[id].tries.length
            && notes.querySelectorAll(".fact-table").length === DEEPER[id].points.filter(p => p[2]).length
            && !!notes.querySelector("#example") === !!EXAMPLES[id]
            && notes.scrollWidth <= notes.clientWidth && document.body.scrollWidth <= innerWidth
            && before === progress();
    }""")


def exercise(page, lesson, taps, answer):
    activity = page.locator("#example-0")
    activity.wait_for()
    scores = "JSON.stringify([SIE.bests(), LEARN.load().a])"
    before = page.evaluate(scores)
    # Each original heading stays in reading order, including the one in Quick reference.
    assert page.locator(".deeper").evaluate("""section => {
        const expected = DEEPER[SIE.param("id")].points.map(p => p[0]);
        const headings = [...section.querySelectorAll("h3")].filter(h => !h.closest(".ex-panel"));
        return JSON.stringify(headings.map(h => h.textContent)) === JSON.stringify(expected);
    }""")
    initial = activity.inner_text()
    if lesson == "order-instructions":
        assert activity.locator(".st-ready svg").count() == 3
    for tap in taps:
        if lesson == "ratings-and-calls" and tap == "$44":
            assert "$1,100" in activity.inner_text() and "25 shares" in activity.inner_text()
            activity.get_by_role("button", name="$40", exact=True).tap()
            assert "$100 below" in activity.inner_text() and not activity.locator(".ex-advance").count()
        if lesson == "municipal-bonds" and tap == "Corporate":
            assert "$350" in initial and "$380" in activity.inner_text()
            activity.get_by_role("button", name="Municipal").tap()
            assert not activity.locator(".ex-advance").count()
        if lesson == "order-instructions" and tap == "Cancel 1,000":
            assert "Full order only" in activity.inner_text() and "Now only" in activity.inner_text()
            activity.get_by_role("button", name="Wait 1 min").tap()
            assert "No part can wait" in activity.inner_text()
        if isinstance(tap, int):
            activity.get_by_role("slider").fill(str(tap))
        else:
            activity.get_by_role("button", name=tap).tap()
    if lesson == "order-instructions":
        assert activity.locator(".st-bought svg").count() == 5
    if lesson == "options-basics":
        assert activity.locator(".st-tv b").inner_text() == "$0"
    if lesson == "diversification":
        assert activity.locator(".ex-advance").is_visible()
        activity.get_by_role("button", name="To stocks").tap()
        assert not activity.locator(".ex-advance").count()
        assert not page.locator(".ex-tab.ex-done").count()
        activity.get_by_role("button", name="To bonds").tap()

    activity.get_by_role("button", name="Test yourself").tap()
    check = page.locator("#example-1")
    check.get_by_role("button", name="Get a hint").tap()
    assert check.locator(".ex-help").is_visible() and check.locator(".ex-help").inner_text()
    assert not check.locator(".ex-answer-result").count()
    check.get_by_role("button", name="Hide hint").tap()
    check.get_by_role("button", name=answer, exact=True).tap()
    assert page.locator(".ex-tab.ex-done").count() == 2
    page.get_by_role("button", name="Explore the numbers").tap()
    assert page.locator("#example-2 .ex-experiment").is_visible()
    if lesson == "options-basics":
        assert "$3 time" in page.locator(".ex-legend").inner_text()
        page.get_by_role("button", name="Purchase", exact=True).tap()
        assert "$2 time" in page.locator(".ex-legend").inner_text()
    if lesson == "order-instructions":
        assert "800 bought · 200 canceled" in page.locator(".ex-orders").inner_text()
    # Reading in order continues forward. A shortcut returns to the skipped notes.
    page.locator(".ex-resume").tap()
    assert page.evaluate("""() => {
        const card = document.getElementById("example");
        const next = card.nextElementSibling || card.parentElement.nextElementSibling;
        return next.contains(document.activeElement);
    }""")
    shortcut = page.locator(".ex-intro a")
    if shortcut.count():
        shortcut.tap()
        assert page.locator("#example:focus").count() and page.locator("#example-2").is_visible()
        page.locator(".ex-read-on").tap()
        assert page.locator(".ex-intro + :focus").count()
    else:
        # The activity is already next, so a shortcut would skip nothing.
        assert page.locator(".short > .rd:first-child + .deeper > #example:first-child").count()
    page.locator(".ex-restart").tap()
    assert activity.is_visible() and activity.inner_text() == initial
    assert page.locator(".ex-tab.ex-done").count() == 0
    assert page.evaluate(scores) == before
    assert page.evaluate("document.body.scrollWidth <= innerWidth")


def quiz_review(page, missed_index):
    """The shuffled quiz should offer practice only for an actual topic match."""
    page.locator(".trail button").last.tap()
    for _ in range(5):
        pick = page.locator(".desk .ask").evaluate("""(ask, miss) => {
            const quiz = LESSONS[SIE.param("id")].quiz;
            const i = quiz.findIndex(q => q.q === ask.querySelector("h2").textContent);
            const correct = quiz[i].a[quiz[i].c];
            return [...ask.querySelectorAll(".pick .text")].findIndex(t =>
                (t.textContent === correct) === (i !== miss));
        }""", missed_index)
        assert pick >= 0
        page.locator(".desk .pick").nth(pick).tap()
        page.locator(".desk .ask .row button").tap()

    result = page.locator(".result h2").inner_text()
    assert ("5 of 5" if missed_index is None else "4 of 5") in result
    review = page.locator(".ex-review")
    if missed_index != 3:
        assert not review.count()
        return
    scores = "JSON.stringify([SIE.bests(), LEARN.load().a])"
    before = page.evaluate(scores)
    review.tap()
    assert page.locator("#example:focus").count()
    page.locator(".ex-tab").last.tap()
    page.get_by_role("button", name="Back to results").last.tap()
    assert page.locator(".result h2:focus").inner_text() == result
    assert page.evaluate(scores) == before


def main():
    handler = partial(QuietHandler, directory=str(Path(__file__).resolve().parents[1]))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=which("chromium"))
        try:
            page = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True,
                                    has_touch=True, reduced_motion="reduce")
            page.set_default_timeout(5000)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            base = f"http://127.0.0.1:{server.server_port}/lesson.html?id="
            page.goto(base + "regulators#read", wait_until="domcontentloaded")
            lessons = page.evaluate("LEARN.order()")
            for lesson in lessons:
                page.goto(base + lesson + "#read", wait_until="domcontentloaded")
                page.evaluate("document.fonts.ready")
                reading(page)
                assert not errors, (lesson, errors)
            print(f"Passed all {len(lessons)} readings.")
            for lesson, taps, answer in CASES:
                print(f"Checking {lesson}", flush=True)
                page.goto(base + lesson + "#example",
                          wait_until="domcontentloaded")
                exercise(page, lesson, taps, answer)
                assert not errors, errors
            assert sorted(page.evaluate("Object.keys(EXAMPLES)")) == sorted(row[0] for row in CASES)
            for missed_index in (3, 1, None):
                page.goto(base + "options-basics#example",
                          wait_until="domcontentloaded")
                quiz_review(page, missed_index)
                assert not errors, errors
            print(f"Passed all {len(CASES)} activities and quiz review checks.")
        finally:
            browser.close()
            server.shutdown()


if __name__ == "__main__":
    main()
