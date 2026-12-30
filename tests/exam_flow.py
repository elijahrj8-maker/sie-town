"""Mobile check of stored picks, review links and separate mini exams."""

from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread

from playwright.sync_api import sync_playwright
from activities import QuietHandler


def exercise(page, base):
    def tap(name):
        page.get_by_role("button", name=name, exact=True).first.tap()

    page.goto(base + "exam.html")
    # Start with one known miss and one correct guess, with shuffled choices.
    page.evaluate("""() => {
        const x = EXAM.start({}, Math.random, Date.now());
        const bond = x.items.findIndex(it => EXAM.key(it) === "bond-yields:x0");
        const slot = bond >= 0 ? bond : x.items.findIndex(it => SECTIONS[1].lessons.includes(it[0]));
        x.items[slot] = x.items[0];
        x.items[0] = ["bond-yields", "x0", [1, 0, 2, 3]];
        x.picks.fill(0);
        x.picks[0] = null;
        x.guesses[1] = true;
        EXAM.pause(x, Date.now());
        localStorage.setItem("sie-exam-v1", JSON.stringify({ now: x }));
    }""")
    page.reload()
    tap("Resume")
    page.locator(".confidence input").check()
    page.locator("label.choice").nth(2).tap()
    tap("Mark for review")
    tap("Pause")
    page.reload()
    tap("Resume")
    assert page.locator(".confidence input").is_checked()
    assert page.locator("label.choice input").nth(2).is_checked()
    assert page.locator(".flagged").count() == 1
    tap("Finish the exam")
    tap("See my score")
    full = page.evaluate("SIE.exam()")
    assert full["past"][0]["right"] == 74
    assert full["past"][0]["guessedRight"] == 1
    tap("Guessed · 2")
    assert "7% is the coupon" in page.locator(".review-item").inner_text()
    for label in ["Read the rule", "Try the activity"]:
        page.get_by_text(label, exact=True).tap()
        page.locator(".exam-back").tap()
        page.wait_for_selector(".coaching")
        assert page.url.endswith("#results-1-1")
        assert page.locator(".review-nav select").input_value() == "0"
    tap("Try another question")
    page.locator(".followup .pick").filter(has_text="6.25%").tap()
    assert "Practice · Correct" in page.locator(".mini-recap").inner_text()
    for size in [10, 20]:
        tap("Take another exam")
        tap(f"{size} questions · {size * 14 // 10} minutes")
        for i in range(size):
            if i:
                tap("Next")
            page.locator("label.choice").first.tap()
        tap("Finish")
        tap("See my score")
        assert page.url.endswith("#mini")
        result = page.evaluate("SIE.exam()")
        assert len(result["lastMini"]["exam"]["items"]) == size
        assert all(result[k] == full[k] for k in ("last", "past", "seen"))
    for path in ["progress.html", "review.html", "exam.html", "exam.html#results-1-1", "numbers.html#quick"]:
        page.goto(base + path, wait_until="domcontentloaded")
        page.evaluate("document.fonts.ready")
        if "#results" in path:
            page.wait_for_selector(".review-tabs")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), path
    assert page.locator("#quick").evaluate("el => el.open")


if __name__ == "__main__":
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
            exercise(page, f"http://127.0.0.1:{server.server_port}/")
            assert not errors, errors
            print("Passed exam, review, follow-up, mini exams and mobile layout checks.")
        finally:
            browser.close()
            server.shutdown()
