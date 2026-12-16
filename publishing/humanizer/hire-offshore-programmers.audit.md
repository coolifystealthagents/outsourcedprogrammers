# Humanizer audit — hire-offshore-programmers

Input: `publishing/humanizer/hire-offshore-programmers.before.md` (the complete pre-edit article from commit dd39a2c).
Output: `publishing/humanizer/hire-offshore-programmers.md` (final reviewed source, hash bound in the JSON report).

Pass 1 (humanize): read the whole article from the H1 through Sources and rewrote the dense code-ownership paragraph at a natural idea boundary. The first paragraph now covers the clause and the Copyright Office work-made-for-hire rule in three sentences. The second paragraph carries the contractor warning and the Circular 30 action in two sentences. Every other paragraph already used short, direct sentences and plain words, so the prose stayed unchanged. No em dashes, forced triads, staged openers, inflated claims, sales language, or chatbot wrappers were present.

Pass 2 (audit): checked every section against the Humanizer tells and the plain-language rule. Each body paragraph is now 2-3 sentences, contractions appear where natural, and one idea stays in each sentence. Verified the rewrite keeps every factual claim and link target: the U.S. Copyright Office Circular 30 statement, work-made-for-hire coverage for employee work and some signed ordered works, the contractor warning, and the written copyright assignment advice.

Pass 3 (final_fix): re-read the rendered source order and confirmed every heading still matches the article record in `app/data.ts` (Quick read panel heading, readiness check, five sheet outline sections, role brief, FAQ asset heading and six FAQ questions, Sources). Mirrored the two paragraphs into `app/data.ts`. Checked metrics with `humanizer_gate.metrics`: 1116 words, 130 sentences, average sentence length 8.58 words, estimated grade 3.53, 0 sentences over 25 words.

Facts preserved: no prices, statistics, guarantees, or invented results were added or removed. The two-day test ticket is still labelled as a sample plan. IRS independent-contractor status, Form W-8BEN, Copyright Office Circular 30 work-made-for-hire and copyright assignment, NIST SSDF, GitHub pull request review, and the Next.js service handoff all remain with their original targets.
