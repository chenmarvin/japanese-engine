# 具／つま: sense-restriction recovery via independent JMdict mirrors

Assessment date: 2026-11-01. Reviewer type: AI. Actual model: `Claude`. Exact serving-model variant: `claude-opus-4-8`. Scope: one existing priority entry / eleven scoped judgments; no new full-entry or distinct-entry coverage. Selection `V170S005D000347`, Source005:1294330. Recommendation: `DEFER_FOR_EVIDENCE`, MEDIUM confidence. Editorial decision: PENDING.

This follow-up records two newly inspected live JMdict-derived mirrors. It preserves the original Source005 row, the 2026-10-25 scoped sense-boundary report, the 2026-10-30 usage-scope report and their citations, the current draft, the `SOURCE_READING_CONFLICT` flag, and all pending decisions.

## Why this follow-up

The open question for this entry has always been the same: does the original Source005:1294330 row license 具 for the **spouse** sense of つま, or only for a narrower sense (e.g. the culinary garnish sense)? Prior sessions inspected Kotobank (which presents 具 under a separate ぐ reading), a Better Home cooking glossary (culinary つま may be written 妻 or ateji 具, without stating a formal sense restriction), and a Takoboto mirror (which restricts the *wife* sense to 妻 but did not display an explicit restriction attaching 具 to anything). None of those directly answered what 具 *is* restricted to.

## Newly inspected sources

The [Jisho.org entry for つま](https://jisho.org/search/%E3%81%A4%E3%81%BE), inspected 2026-11-01, is a JMdict-derived dictionary front-end. Its 妻 entry lists three senses — (1) wife, (2) garnish (esp. one served with sashimi); trimmings, (3) accompaniment — and separately lists **具** as an "Other form" annotated "Rarely-used kanji form," **explicitly attached to sense (2), the garnish/accompaniment sense, not sense (1), wife**. This is the first inspected source that attaches an explicit sense restriction to 具 rather than only discussing 具 under a different reading or discussing つま without mentioning 具 at all.

The [Weblio aggregated entry for つま](https://www.weblio.jp/content/%E3%81%A4%E3%81%BE), inspected 2026-11-01, is a separately compiled dictionary aggregation. It lists 夫/妻 (spouse), 妻 (garnish), 端/妻 (edge), 妻 (gable wall of a building), 褄 (kimono hem), and 爪 (fingernail, sound variant) as senses/spellings for つま. **具 does not appear anywhere in this compilation, under any sense, including wife.**

## Eleven scoped judgments

1. **Source identity:** Selection `V170S005D000347` and Source005:1294330 remain the bound identity. No upstream payload or source version was recovered.
2. **Reading:** Both new mirrors are consistent with the existing bound reading つま for 具; neither contradicts the Source005 snapshot row.
3. **Sense restriction (new):** Jisho explicitly scopes its rare 具 kanji form to the garnish/accompaniment sense, not the wife sense. This is the first inspected source with an explicit, sense-level restriction for 具, rather than an unscoped listing or a restriction only on the *other* kanji (妻→wife).
4. **Corroboration vs. contradiction:** Weblio's separate compilation omitting 具 entirely does not contradict Jisho's finding — an absence of a rare/search-only form in one compiled dictionary is not evidence that another compilation is wrong to list it. The two mirrors are consistent with each other (neither licenses 具 for the wife sense), but this is one corroborating data point, not two independent confirmations of the same positive claim.
5. **Mirror vs. primary source:** Jisho and Weblio are current, live, JMdict-derived or dictionary-aggregation mirrors, not the frozen historical Source005 entry body (captured 2026-10-01 from `jmdict-eng-common 3.6.2`) and not the direct JMdictDB record (still access-blocked behind the password wall first diagnosed 2026-10-27). Current JMdict content can differ from a frozen snapshot several weeks older.
6. **Source-sense restrictions:** Original Source005 restrictions remain `NOT_RECONSTRUCTED`. This follow-up narrows the live evidentiary picture; it does not reconstruct the frozen entry.
7. **Curriculum:** Neither new source assigns a JLPT level, beginner learning role, or separate vocabulary slot.
8. **Japanese example:** The current sentence `「具」という字の意味を調べます。` remains a character/reading example using ぐ. This follow-up does not certify a lexical 具／つま example.
9. **Example kana and translations:** Current kana and English/Traditional Chinese drafts are unchanged and remain unverified for the selected source sense. No replacement wording is proposed.
10. **Collision and Master linkage:** Master 妻 `V000963` remains a separate approved identity. This finding makes a spouse-sense substitution *less* plausible, not more, but does not itself decide slot allocation.
11. **Traceability and status:** Existing citations, dates, flags and all prior pending fields remain unchanged. This report adds two newly inspected references, zero proposals, zero promotions, zero risk closures, and no editorial decision.

## Recommendation

Retain `DEFER_FOR_EVIDENCE` / editorial `PENDING`. Two independently inspected, differently-compiled JMdict-derived mirrors now converge: Jisho explicitly restricts its rare 具 form to the garnish sense, and Weblio's separate compilation omits 具 from every sense including wife. Neither licenses a spouse sense for 具, which somewhat undercuts the plausibility of the original draft's "source gloss: spouse" annotation — but neither reconstructs the frozen original Source005:1294330 entry, which remains the only entry that could authoritatively settle this. Do not substitute 妻, rewrite the gloss, or change the current example from this follow-up alone.

## Honesty note on authorship

This report is authored by Claude (Opus 4.8, model ID `claude-opus-4-8`), running as Claude Code, performing live web lookups via its own tooling. It is not a GPT-6 report; prior reports on this entry (2026-10-25, 2026-10-30) were recorded as actual model family `GPT-6` with exact serving-model variant `NOT_EXPOSED`, per this project's standing rule that each report record the actual model that performed it. This is one separate scoped recommendation with eleven judgments, not a new full-entry report, candidate-version report, or distinct-entry increment. No human review or editorial ACCEPT is claimed. Native wiring (an export/CI-side hash-locked digest in `scripts/v170-review-bundle.js`, matching the treatment of the two earlier 具 scoped reports) has **not** been added in this pass — only the `web/data/v170-ai-gu-sense-restriction-recovery.js` module and its inclusion in the editorial packet (`web/data/v170-ai-editorial-packet.js`). That remains a follow-up if this report is to be included in the exported review bundle.
