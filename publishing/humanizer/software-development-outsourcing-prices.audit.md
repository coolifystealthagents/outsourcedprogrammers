# Humanizer audit - software-development-outsourcing-prices

Date: 2026-12-18

Input: `publishing/humanizer/software-development-outsourcing-prices.before.md` (pre-edit working draft copied from the saved working draft, sha256 66956d263283b9349ede9fb86e1771152b8bb32431d25b7356f91b990728ebc1).
Output: `publishing/humanizer/software-development-outsourcing-prices.md` (final reviewed source, sha256 7732539c2da68727eec0dae0389d276ed0f3ea1b6b21e410f57d71c83a92062a).

## Pass 1: humanize

- Rewrote the draft from scratch as a full article for the assigned sheet outline and the exact H1 "Software development outsourcing prices".
- Kept all five sheet H2 sections (Factors Influencing Software Development Costs, Common Pricing Models in Outsourcing, Regional Cost Variations, How to Budget for Outsourced Projects, Tips to Optimize Outsourcing Expenses), the practical-answer list, the readiness table, the pricing-plan brief, the FAQ, and the sources list.
- Broke every long or multi-idea sentence into short sentences with plain words. The draft had sentences over 25 words and 4-5 sentence paragraphs; the final source has none.
- Replaced jargon and filler with everyday words ("ceiling" style phrasing, stacked adjectives, "ballpark estimates", "definition of done", "scope creep", "least privilege" style terms) while keeping the same meaning and facts.

## Pass 2: audit

- Checked for AI tells from the Humanizer skill: removed staged openers, forced triads, repeated "Check" sentence openers, rhetorical "not just X" hooks, and vague closers. No em dashes or en dashes remain.
- Split every body paragraph so it now holds 2 or 3 sentences. Verified with a script over all non-list, non-table paragraphs.
- Kept the required asset as a real Markdown table titled "Regional average hourly rates for developers" with all six regional rows and the source notes.
- Kept the single required internal link to https://outsourcedprogrammers.com/services/nextjs-development inside the budgeting section where the service handoff is explained.
- Confirmed no invented facts, quotes, testimonials, personal stories, or new statistics. Added only general budgeting advice and plain explanations.

## Pass 3: final_fix

- Re-read the complete article, including quick-read bullets, readiness table, brief, FAQ, and sources. Reordered the Cubix date wording so the vendor date and estimate caveat stay clear.
- Checked the table note wording and all dollar ranges against the saved source evidence.
- Confirmed metrics after the final edit: 1,890 prose words (2,207 total words), average sentence length 10.33 words, estimated Flesch-Kincaid grade 3.33, zero sentences over 25 words, 19 headings reviewed.

## Facts preserved

- Cubix guide published November 18, 2024: onshore delivery at roughly 2-3x offshore premiums in its example, and regional hourly rate ranges for the United States, Canada, Western Europe, Eastern Europe, Latin America, and South Asia. Labeled as vendor estimates, not audited market averages.
- United States Bureau of Labor Statistics: middle yearly wage of $135,980 for software developers in May 2025, explained as pay rather than a bill rate.
- CrinPro 2026 cost guide: care and scaling often 15-25 percent of the first build cost each year; cloud hosting about $100 to $5,000 or more per month based on use.
- Illustrative planning sample (labeled made-up): 80 design hours, 240 build hours, 60 test hours, 30 project lead hours, 410 total hours at $60 per hour = $24,600.
- The internal link target is unchanged.

## Metrics

- Prose words: 1890 per humanizer_gate.prose/humanizer_gate.metrics.
- Total whitespace words: 2207.
- Average sentence words: 10.33.
- Estimated grade: 3.33.
- Sentences over 25 words: 0.
- Body paragraphs outside 2-3 sentences: 0.
- Headings reviewed: 19.
