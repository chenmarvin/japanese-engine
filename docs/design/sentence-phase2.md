# Sentence Engine Phase 2 — controlled analysis

## Scope and layer decision

The 200 canonical Core Examples remain unchanged. Sentence Patterns (SP) describe structural relations; Grammar Patterns (GP) are controlled predicate constructions; Expression Patterns (EP) record lexical expressions and discourse functions. An analyzed sentence may carry several IDs. A match means only that the stated evidence was observed, not that the whole sentence was parsed.

SP000014 identifies the evidenced `きれいなNです` attributive construction. SP000015 identifies controlled `家にいます／いました` location and stay, including `昨日は` and `だから、` contexts. These are deliberately narrow and do not assert support for every adjective, place or verb. SP000001–SP000013 retain their original IDs and meanings.

EP000001–EP000003 cover `あまり…ません`, `もう…ました`, `まだ…ていません`. EP000004–EP000005 record causal and contrastive connectors. EP000006–EP000011 record uttered greetings, apologies and `また明日`; EP000012 records `どこですか`. Quoted speech is excluded from EP greeting detection. EP labels are aligned in Japanese, Traditional Chinese and English. An EP detection is independent of explicit vocabulary and GP links.

The 200 Core Example audit asserts that each sentence has at least one SP, GP or EP match. Structural SP and controlled GP counts are reported separately; 200/200 analytical coverage does not imply full syntactic parsing. The controlled regex evidence is intentionally limited to the current corpus. Future work should replace narrow surface checks with structured predicate and segment evidence before claiming general sentence analysis. The existing coarse `extractParticles` list is not linguistic particle evidence.
