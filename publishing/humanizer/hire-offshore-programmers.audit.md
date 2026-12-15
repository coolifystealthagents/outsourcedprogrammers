# Humanizer audit — hire-offshore-programmers

Input: `publishing/humanizer/hire-offshore-programmers.before.md` (draft with longer legal and recruitment wording).
Output: `publishing/humanizer/hire-offshore-programmers.md` (final reviewed source, hash bound in the JSON report).

Pass 1 (humanize): split the long legal sentences into one-idea sentences and kept every source link and claim.
Pass 2 (audit): checked every section for short 2-3 sentence paragraphs, plain words, and no claim that the draft cannot support. Replaced long terms such as "independent contractor" in prose with "contractor" where the IRS link still names the source, and replaced "confidentiality" with "privacy" in the privacy clause.
Pass 3 (final_fix): fixed the heading order to match the rendered article (Quick read panel becomes "The practical answer", FAQ asset heading and six FAQ questions use H3 headings), and kept the required FAQ asset, internal Next.js service link, IRS, Copyright Office, NIST and GitHub sources.

Facts preserved: no prices, statistics, guarantees or invented results were added. The two-day test ticket is explicitly labelled a sample plan. All five source URLs remain unchanged. Reviewed sections match the final Markdown headings in order.
