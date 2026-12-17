# Humanizer audit - hiring-dedicated-developers

Date: 2026-12-17

Input: `publishing/humanizer/hiring-dedicated-developers.before.md` (pre-edit article saved from commit 21341138a3e99fa5ae5a0178bb8f6e11a1224492, sha256 0a224343d4d9f54ea18d3e5def5842856676a12d7d21a81361cff54f825a4cf4).
Output: `publishing/humanizer/hiring-dedicated-developers.md` (final reviewed source, sha256 43b30c5fc2187dedb25ec9741b056850a865500837e9cb78979d889a72417951).

## Pass 1: humanize

- Rewrote the draft as a full article for the assigned sheet outline and metadata title "Hiring dedicated developers".
- Cut long sentences and multi-syllable filler so every sentence stays under 25 words and the estimated grade drops below grade 4.
- Kept the five sheet sections (What Are Dedicated Developers?, Advantages of Hiring Dedicated Developers, Step-by-Step Hiring Process, Evaluating Developer Skills and Fit, Managing Dedicated Developer Teams) and added the required sample interview questions asset.
- Kept the required internal link to the Next.js development service in the service handoff paragraph.

## Pass 2: audit

- Removed AI tells found in the draft: staged "Step" run-ons, repeated "Check" paragraph openers, "biggest win" framing, and stacked adjectives.
- Split every paragraph with four sentences into 2-3 sentence paragraphs. Verified every body paragraph now has 2 or 3 sentences.
- Replaced vague claims ("often twelve months or more", "commonly costs less") with plain, hedged wording and removed unsupported statistics.
- Labeled the example team shape as illustrative ("This team plan is just an example").
- Kept all facts: the one internal link target and the four first-party reference URLs are unchanged. No invented people, quotes, prices, results, or personal stories.

## Pass 3: final_fix

- Re-read the whole article. Moved the sample-questions closing note before the list so it matches the rendered order.
- Checked the FAQ heading and question order, role brief labels, and source notes for plain words.
- Confirmed metrics: average sentence length <= 12 words, no sentence over 25 words, estimated Flesch-Kincaid grade <= 3.9.

## Metrics

- Words: 1309 prose words.
- Average sentence words: 9.22.
- Estimated grade: 2.78.
- Sentences over 25 words: 0.
- Headings reviewed: 19.


## Revision pass, 2026-12-17

Reviewer feedback noted two render issues: the sample interview questions were only in the body and the rendered CTA banners showed unrelated Philippines staffing copy. I saved the pre-edit article as `publishing/humanizer/hiring-dedicated-developers.before.md` (sha256 0a224343d4d9f54ea18d3e5def5842856676a12d7d21a81361cff54f825a4cf4) and reread the whole article through the humanize, audit, and final_fix passes.

- Added one plain two-sentence download step under Sample Interview Questions for Developers: "Download the [sample interview questions for developers](/downloads/sample-interview-questions-for-developers.csv). Print one copy for each coder and write your notes beside each answer." The new file `public/downloads/sample-interview-questions-for-developers.csv` carries the same seven questions, a scoring column, and note fields.
- Kept all existing questions, scoring guidance, the illustrative team example, the internal Next.js service link, the four source links, FAQ items, role brief, metadata, and facts unchanged. No statistic, price, quote, or personal story was added.
- Replaced this article's three injected banner variants with role-planning, candidate-task, and first-task CTA copy through the article's own `banners` data. The rendered banners no longer mention Philippines-based teams or Philippines staffing.
- Confirmed the article's own brief heading ("Put the hiring plan in writing.") and FAQ heading ("FAQ: Common questions about hiring dedicated developers") render instead of the shared offshore fallback headings.
- Rechecked every section in order. No new Markdown heading was added, so the 19 reviewed sections stay unchanged.

Final metrics for this revision: 1309 prose words, 142 sentences, average sentence length 9.22 words, estimated Flesch-Kincaid grade 2.78, zero sentences over 25 words. `humanizer_gate.review_errors` returned `[]`.
