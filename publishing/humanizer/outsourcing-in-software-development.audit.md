# Humanizer audit - outsourcing-in-software-development

Date: 2026-12-16

Input: `publishing/humanizer/outsourcing-in-software-development.before.md` (pre-edit article from commit 652c024dce2a2fa319bc8a5b6d7195f339b07809, sha256 1c8c4391a62c016fa282cc6e198b2dd28065d3133e0ae43847d90a708acf9d3e).
Output: `publishing/humanizer/outsourcing-in-software-development.md` (final reviewed source, sha256 94928b309b640b544b8b011d4a606c9ec6ee001e80c26c0f4281abfdce48d1b6, bound in the JSON report).

## Reviewer finding addressed

- Independent review found the body about 1,900 words, below the sheet's 2,050-word minimum, even though the comparison table and the required Next.js services link were present. Added plain-language paragraphs inside the existing five outline sections only. The main body paragraphs now total 2,288 words, and the full reviewed Markdown is 2,550 prose words by `humanizer_gate` (2,950 raw whitespace words including headings, table, lists, and sources). No new headings, sections, links, prices, statistics, offers, or claims were added.
- Synced `app/data.ts` so every paragraphs array in the `outsourcing-in-software-development` blog detail matches the revised Markdown source exactly. The comparison table, readiness rows, takeaways, role brief, FAQs, sources, metadata, and thumbnail path stay unchanged.

## Humanizer passes (humanize, audit, final_fix)

- Read the whole current article and added short two- or three-sentence paragraphs with one idea per sentence, familiar words, and direct verbs.
- Overview: explained which tasks fit an outside team, gave a one-question fit test, asked the reader to review weekly work, and named review and release ownership in the handoff.
- Key Benefits: connected scalability and innovation gains to planning, freeing staff for important work, and growing or shrinking the outside team while keeping staff stable.
- Common Outsourcing Models: added practical checks for fixed-price scope and tests, weekly hours and finished work on time-and-materials deals, and one named main contact.
- Choosing the Right Outsourcing Partner: added a first-month plan check, a daily contact with real authority, code/file location and repository control, and contract terms for late tasks or a worker leaving.
- Best Practices: added a short written task note, blameless problem talks with a follow-up date, and a monthly check on what to stop doing.
- Checked new and surrounding prose for not-X-but-Y contrasts, one-line closers, staged openers, forced triads, dashes, inflated claims, sales language, decorative bold, and chatbot residue. No em or en dashes were added.

## Fact and link preservation

- Kept every existing fact, sentence, and claim in place while adding general, plain-language guidance. Added no numbers, dates, study findings, quotes, guarantees, or invented results.
- Kept all five inline link targets unchanged: NIST Secure Software Development Framework, Next.js development services, IRS independent contractor definition, U.S. Copyright Office Circular 30, and GitHub pull request reviews.
- Kept the required comparison table, the illustrative online-store example and its label, the readiness checks, the role brief, the FAQ answers, and the Sources section unchanged.

## Metrics and whole-article review

- `humanizer_gate.metrics` on the final Markdown: 2,550 words, 289 sentences, average sentence length 8.82 words, estimated Flesch-Kincaid grade 3.45, and zero sentences over 25 words.
- `humanizer_gate.review_errors` returned `[]` after updating this report and the final hash.
- Read all headings and body paragraphs after the edits. Every new paragraph has two or three sentences, and no existing link or factual claim was dropped or changed.
