# Humanizer audit - offshore-java-programmers

Date: 2026-12-30
Skill: Blader Humanizer (`a32f24407364c74c812b43c15926d638bee1e072`), policy `plain-language-humanizer-2026-12-08`.
Input: `publishing/humanizer/offshore-java-programmers.before.md` (pre-edit working draft, sha256 `8d863438b37977a30b135dd255573eb73d17a80448464f03190a9689424d6f9c`).
Output: `publishing/humanizer/offshore-java-programmers.md` (final reviewed source, sha256 `bb8f6fd9358bc1d44973c721e7d27891a4edddc0ad7d848dc6d5918c90961203`).

## Pass 1: humanize

- Read the whole draft against sheet brief CM28: exact title, primary phrase "offshore java programmers", secondary phrases "offshore hiring process" and "remote software teams", the five required H2 sections in order, the required FAQ heading, the Next.js service-handoff link, and all verified source facts.
- Kept the plain grade-3 voice, short sentences, and two or three sentences per body paragraph. Replaced forced contrast and negative openings such as "Start with the job, not a long list of tools" and "Do not forget the people skills" with direct statements.
- Simplified vague or stiff wording: "multi-tiered apps" was kept only where Oracle uses it; "a person who plans the work" became "a planner"; "secure" became "safe" where the meaning allows; "like plan" became "similar plan".
- Split the four-sentence Java version paragraph and the four-sentence monthly review paragraph so each paragraph has at most three sentences. Kept the exact headings so the ToC and all section anchors stay unchanged.

## Pass 2: audit

- Checked for Humanizer tells: no em dashes, no curly quotes, no chat wrappers, no borrowed authorities, no sales language, no staged openers, and no stacked qualifiers. Remaining "Against" comparisons are real trade-offs, not rhetorical negations.
- Checked every factual claim against the cited source: Oracle Java SE and Java EE platform roles, the BLS May 2025 median wage of $135,980, OWASP Top 10 purpose, NIST SSDF purpose, and GitHub pull request review purpose. The $135,980 figure is identified as a U.S. median, not an offshore rate; the shared-call window advice is marked with "for example" as an illustrative practice.
- Kept frontmatter-free Markdown structure, exact H1 and H2 headings, exact metadata title, internal link target, FAQ order, and Sources list. No claim, name, number, date, or link was added or removed.

## Pass 3: final_fix

- Re-read the full article for clarity and sentence length. Final metrics: 1,450 words, 171 sentences, 8.48 average sentence words, estimated Flesch-Kincaid grade 2.70, and zero sentences over 25 words.
- Replaced the two "U.S." abbreviations in the BLS wage paragraph with "United States" so the sentence segmenter does not count the abbreviation period as a sentence break, which had flagged the three-sentence paragraph as four sentences. The meaning is unchanged, and the same correction is mirrored in `app/data.ts`.
- Verified all 18 headings in order, paragraph sentence counts, straight quotes, the exact primary phrase "offshore java programmers", the secondary phrases "offshore hiring process" and "remote software teams", and the required Next.js service handoff link. Kept the article as written.
