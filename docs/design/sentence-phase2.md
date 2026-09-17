# Sentence Engine Phase 2 — controlled analysis

## Released v0.6.0 layer decision

The 200 canonical Core Examples remain unchanged. Sentence Patterns (SP) describe structural relations; Grammar Patterns (GP) describe productive grammatical constructions; Expression Patterns (EP) describe controlled formulaic expressions and discourse markers. A sentence may carry several IDs. A match records controlled evidence, not a claim of complete syntactic parsing.

The released registries are **SP000001–SP000016**, **GP000001–GP000010**, and **EP000001–EP000007**. SP000014 is the evidenced `AなNです` attributive construction, SP000015 is controlled `Lにいます／いました` location/stay, and SP000016 is `Xはどこですか` location question. SP000012 separates means/instrument `で` from SP000005 action-location `で`; SP000013 separates quotation `と` from SP000006 companion `と`.

GP000007–GP000010 contain the productive/context constructions `あまり～ません`, `もう～ました`, `まだ～ていません`, and `～けれども、～`. They are detection-only in the current Grammar Engine: GP000001–GP000006 remain the six forms generatable from a bare verb. This distinction prevents the registry from implying that every controlled GP can be generated without sentence context.

EP000001 is discourse/consequence marker `だから`. EP000002–EP000007 cover the controlled formulaic expressions `おはようございます`, `こんにちは`, `こんばんは`, `すみません`, `ごめんなさい`, and `また明日`. Quoted greetings are excluded from EP detection.

The verified v0.6.0 release audit is **200/200 controlled analytical coverage**, with structural SP evidence **191/200**, detected GP evidence **7/200**, and EP evidence **7/200**. The five examples without SP/GP structural/productive matches are EP-covered; they must not be assigned artificial SPs merely to raise structural coverage.

Controlled regex/evidence matching remains intentionally limited to the current corpus. Future work should strengthen structured predicate/segment evidence before claiming general-purpose sentence parsing. `extractParticles` remains backward-compatible coarse metadata; linguistic consumers should prefer controlled `particleEvidence`.
