# SIE Town

A free study site for the SIE exam: 92 short video lessons with deeper reading and quick games, a day-by-day study plan, daily review, definition cards, a numbers drill, eight games and timed practice exams.
New here? The "How to use SIE Town" page has a two-minute video that follows one student from picking an exam day to being ready for it.
Your progress stays in your own browser. There are no accounts, and the site collects nothing about you.

This is a personal study project. It isn't affiliated with or approved by FINRA or Roblox, and it isn't investment advice.
The practice questions are original, not real exam questions. Rules change, so check anything important at https://www.finra.org.

## Interactive examples

On 24 lessons, choose **Read → Try it**. Make a prediction or choose **Show me how**, then change the numbers or timing. **Quick reference** opens the original worked example. This practice is optional and does not affect scores.

To test locally, run `python3 -m http.server 3000` from this folder and open `/lesson.html?id=options-basics#example` or `/lesson.html?id=order-instructions#example` on that server. Run `node --test tests/examples.test.js` to check the data and calculations.

`examples.js` renders the controls. The three `examples-*.js` files associate a lesson ID with a heading in `deeper.js`. Removing an entry restores the original reading for that lesson. If you regenerate the site from the separate studio project, carry over the changes to the generated pages and reading content.

## Credits

- Characters use Roblox avatar items, which belong to Roblox and their creators.
- The videos were made with the open source town-story-engine (MIT license).
- Font: Fredoka, under the SIL Open Font License.
