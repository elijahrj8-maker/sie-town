# SIE Town

A free study site for the SIE exam: 92 short video lessons with deeper reading and quick games, a day-by-day study plan, daily review, definition cards, a numbers drill, eight games and timed practice exams.
New here? The "How to use SIE Town" page has a two-minute video that follows one student from picking an exam day to being ready for it.
Your progress stays in your own browser. There are no accounts, and the site collects nothing about you.

This is a personal study project. It isn't affiliated with or approved by FINRA or Roblox, and it isn't investment advice.
The practice questions are original, not real exam questions. Rules change, so check anything important at https://www.finra.org.

## Reading a lesson

All 92 lessons open the **Read** step with a question, a comparison or worked calculation, and an unscored **Say it first** prompt. Tap the prompt to see the reasoning. **Review all key points** collects the short summary in one place. The reference tables, **Your turn** questions, transcript, term cards and five-question quiz are still available. Add `#read` to a lesson URL to open the reading directly.

The four `readings-*.js` files supply lesson content for `readings.js`. Use `**bold**` for emphasis. Each number in `sections` inserts a paragraph from the lesson’s zero-based `summary` array under a question heading. Each index in `covered` marks a paragraph taught through the new examples or detailed notes. Keep every index in exactly one place and review the mapping if you reorder a summary. The full summary remains available in the recap. Set `beforePractice` to the number of sections a student needs before the activity. The rest will follow the activity. If omitted, all sections precede practice.

## Interactive examples

In 24 lessons, choose **Read → Try it** to practice a concept. You can split a pizza to model a stock split, run the counter at Stock Burger or balance a put seller’s books. **Apply** asks you to apply the same rule to a new situation. Choose **Get a hint** to see the approach while keeping the question open or **Show answer** for the worked solution. **Explore** lets you change the numbers or timing.

Practice is optional and unscored. Switch between the three steps in any order. Your work stays on the page until you restart the activity or leave. **Quick reference** opens the original worked example, including its answer covers.

If you jump ahead from the summary, **Back to notes** returns to the next paragraph. If you reach the example while reading, **Read on** goes to the next topic. **Check** is still the five-question quiz. When you miss a related question, the results offer a shortcut to practice and a way back to the same score.

To test locally, run `python3 -m http.server 3000` from this folder and open `/lesson.html?id=options-basics#example` or `/lesson.html?id=order-instructions#example` on that server. Run `node --test` to check reading coverage, activity data and calculations. With Python Playwright and Chromium installed, run `python3 tests/activities.py` to complete all 24 activities in a simulated phone browser.

`examples.js` renders the controls. The three `examples-*.js` files associate a lesson ID with a heading in `deeper.js`. The heading determines where practice appears in the reading. Set `topic` for the shortcut, `bridge` for a short introduction and `review` to the zero-based positions of related questions in that lesson’s `quiz` array. Check those positions when editing the quiz. Display order can vary. Each activity has a `sceneView` in its definition or a matching call to `registerScene` in `scenes-market.js` or `scenes-studio.js`. Removing an entry restores the original reading for that lesson. If you regenerate the site from the separate studio project, carry over the changes to the generated pages and reading content.

## Credits

- Characters use Roblox avatar items, which belong to Roblox and their creators.
- The videos were made with the open source town-story-engine (MIT license).
- Font: Fredoka, under the SIL Open Font License.
