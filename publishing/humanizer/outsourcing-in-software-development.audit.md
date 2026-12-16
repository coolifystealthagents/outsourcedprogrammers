# Humanizer audit - outsourcing-in-software-development

Date: 2026-12-16

Input: `publishing/humanizer/outsourcing-in-software-development.before.md` (pre-edit article saved from commit da9659019bb486ebacbcb6c7ae854149e2ef3fb1, sha256 614f335e2efe55a4acf5c4fa7f4d1586f890340e8ad99229f78b6cda435daa1d).
Output: `publishing/humanizer/outsourcing-in-software-development.md` (final reviewed source, sha256 1c8c4391a62c016fa282cc6e198b2dd28065d3133e0ae43847d90a708acf9d3e, bound in the JSON report).

## Reviewer findings addressed

- Native rendered checks failed because the article body element used only the `article-content-v3` class while the shared rendered check looks for `.article-body`, `.article-content`, `.article-prose`, `.prose`, or a related body selector. Added `article-body` alongside `article-content-v3` in `app/blog/[slug]/page.tsx`. The existing ToC target ids on H2 headings, metadata, headings, table, role brief, and FAQ stay unchanged.
- Native rendered check `no_boilerplate` also failed because the sidebar ToC included a `Sources` entry. Removed the Sources item from the ToC headings array in `app/blog/[slug]/page.tsx` while keeping the factual Sources section in the article body.
- Read the full saved article end to end and ran humanize, audit, and final_fix on the prose. Updated `app/data.ts` so every body paragraph matches the revised Markdown source exactly.

## Tells marked and fixes applied

- Replaced the staged example opener "Here is a simple example. Imagine a small online store." with "Take one small online store as a simple example."
- Replaced "matching capacity to demand" and "work load" with plain wording: "matching how much work your team can handle to how much work comes in" and "workload".
- Removed inflated phrasing "the fastest path to a real fix" and "weeks of trial and error" in favor of "can lead to a real fix" and "can save you time and false starts."
- Replaced the "Here are a few questions" pointer with the direct instruction "Ask a few questions before you sign."
- Replaced jargon with the familiar phrase "confusing words."
- Rewrote a four-sentence paragraph in Best Practices as three sentences: "Write down what success looks like in plain words." keeps the original advice without an extra short fragment.
- Replaced the one-line closers "A quick message can solve a problem before it grows." and "A short note beats a long meeting." with concrete guidance: "Send a quick message when a problem starts. It can stop small issues before they grow." and "That takes less time than a long meeting."
- Combined two short measure paragraphs into one three-sentence paragraph while keeping delivery speed, bug counts, cost per feature, tracking, and the keep, adjust, or end decision.
- Checked every section for not-X-but-Y contrasts, one-line closers, staged openers, forced triads, decorative bold labels, sales language, em or en dashes, and chatbot leftovers. None remain.

## Fact and link preservation

- Kept the definition of outsourcing, the scalability and innovation points, the outsourcing models comparison table, partner questions, security and handoff guidance, the written plan, and the FAQ.
- Kept all source links unchanged: NIST Secure Software Development Framework, GitHub pull request reviews, IRS independent contractor definition, U.S. Copyright Office Circular 30, and the internal Next.js development services link.
- Kept the online store checkout example and its "illustrative example" label. Added no prices, statistics, offers, guarantees, quotes, or invented results.

## Metrics and whole-article review

- `humanizer_gate.review_errors` returned `[]` on the final Markdown file.
- Final plain-language metrics from `humanizer_gate`: 2094 prose words, 238 sentences, average sentence length 8.8 words, estimated Flesch-Kincaid grade 3.67, and zero sentences over 25 words.
- Read the complete revised article after the edits. Every body paragraph has two or three sentences except short single-purpose notes, and every heading is listed in order in the JSON report. No facts or link targets changed.
