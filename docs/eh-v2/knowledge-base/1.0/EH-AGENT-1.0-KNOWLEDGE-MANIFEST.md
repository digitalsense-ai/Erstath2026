# EH Knowledge Base 1.0 — lokalt vidensmanifest til privat EH Agent 1.0

**Dato:** 30. december 2026  
**Repository:** digitalsense-ai/Erstath2026  
**Kildesnapshot:** 3fc2a03da1138db8bdac0d50311465314f02ce7c  
**Status:** Versionslåst kurateret eksport til syntetisk test. Ingen live GitHub-adgang, ingen patientdata tilsigtet, ingen produktionsgodkendelse.

## Læsevejledning og afgrænsning

Denne lokale indeksfil erstatter ikke det fulde 618-fil vidensmanifest i GitHub. Den kortlægger de faktisk eksporterede faglige runtime-kilder, som er tilgængelige i vedhæftede videnspakker. Læs fuld relevant kildetekst i pakkerne, ikke blot indeks. Kontroller source path, original blob SHA, snapshot og linjeinterval. En eventuel afkortet kildeside er tydeligt mærket. Agenten skal ikke forsøge at tilgå GitHub: den har ingen GitHub-connector. Manglende vedhæftet kilde => knowledge_blocked, ingen opfundne point eller rules. Hvis agentens søgning kun finder manifestet uden kildeindhold, rapportér manglende læseadgang.

Kildeprioritet: agentens faste forsøgsramme og godkendte V2-præciseringer > nyere V1 DOC-03, DOC-31, DEC/POL > BRAIN/Rulebook/domain/prompt/kontrakter > andre V1 design- og historiske referencer. Kritiske konflikter blokeres og logges. Gamle direkte score-til-MITID/REJECTED, A–D-stabling, Laravel-implementering og ikke-godkendte priser er ikke aktive. Ændr ikke V1-score eller kunderejse. Officielle links/kildedatoer er ikke selvstændig aktuel juridisk verifikation.

Eksporten er hentet fra det låste snapshot; alle 164 udvalgte kildefilers returnerede blob-SHA matchede manifest. 160 kilder inkluderet, heraf 158 komplette og 2 markerede uddrag. 4 QA/scenarie-filer bevidst udeladt. Originale TC- og TEST-facit, prototypernes HTML, kode, deployment og tidligere historiske dokumenter forbliver i GitHub; ikke kundekontekst. Testansvarlig vælger uafhængigt fiktive testscenarier og skjuler facit. Der er foretaget heuristisk kontrol for CPR, e-mail, telefon, hemmeligheder, navnefelter og indikationer på virkelig patientdata; ingen konkrete identificerende oplysninger fundet af disse mønstre. Dette er ikke juridisk eller fuldstændig sikkerhedsvalidering. Pas altid på persondata; ingen faktiske patientoplysninger må behandles.

## Pakker

| Fil | Antal kilder |
|---|---:|
| EH-KB-01-V2-styring.md | 11 |
| EH-KB-02-Rulebook.md | 19 |
| EH-KB-03-Case-Brain.md | 24 |
| EH-KB-04-Decisions-Policies.md | 23 |
| EH-KB-05-Domaene-Scoring-Data.md | 16 |
| EH-KB-06-Kunde-Medarbejderrejser.md | 36 |
| EH-KB-07-Prompts-Kontrakter.md | 23 |
| EH-KB-08-Governance-Drift.md | 8 |

## Faktisk eksporterede kilder

| Pakke | Kildesti | Original blob-SHA | Omfang |
|---|---|---|---|
| EH-KB-01-V2-styring.md | `docs/eh-v2/AI-EMPLOYEE-TEST-INSTRUCTIONS.md` | `b00d295528081cab74f79492fea788fe35cb272b` | Hel fil |
| EH-KB-01-V2-styring.md | `docs/eh-v2/AKTENPLATZ-FIT-ASSESSMENT.md` | `8f223ab731c9bb63de6990cb353ce94df26bc9b3` | Hel fil |
| EH-KB-01-V2-styring.md | `docs/eh-v2/CHAT-FIRST-ARCHITECTURE.md` | `4d131c56aee972a34483dd4b9f91c1d168e86a95` | Hel fil |
| EH-KB-01-V2-styring.md | `docs/eh-v2/CHATGPT-OPERATING-MODEL.md` | `ec04fc47f35e575c4f5384ed53559217afd9715a` | Hel fil |
| EH-KB-01-V2-styring.md | `docs/eh-v2/OPENAI-EU-ASSESSMENT.md` | `9e71f4ecd5cdc944d96b63edd119475448379082` | Hel fil |
| EH-KB-01-V2-styring.md | `docs/eh-v2/README.md` | `5365e02b9780fc84920ffd7cd116dad9e19e3121` | Hel fil |
| EH-KB-01-V2-styring.md | `docs/eh-v2/S2-SCREENING.md` | `9c4488610ac9eb2d74cec2ed2e00d91fab44ecd0` | Hel fil |
| EH-KB-01-V2-styring.md | `docs/eh-v2/V1-CUSTOMER-JOURNEY.md` | `54c190297c5e887d197e17c2f5e28e95ae6680ae` | Hel fil |
| EH-KB-01-V2-styring.md | `docs/eh-v2/V1-END-TO-END-SYSTEM-MAPPING.md` | `131816b10846d929e178bab51a2b8d7d3c14eb96` | Hel fil |
| EH-KB-01-V2-styring.md | `docs/eh-v2/V1-REUSE-AND-MATRIX.md` | `1809441e5156eccb8eb4ef679fe98d79effd6616` | 1–40, 57–68 |
| EH-KB-01-V2-styring.md | `docs/eh-v2/V1-RULES-SCORING-AND-GATES-GAP.md` | `e3fbe29e9a3d95650cf27405df5ecd2aa01e72f6` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-000-decision-catalog.md` | `c09e4d6f519df424ee22ab582d8e9b962f0b3df3` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-001-start-conversation.md` | `4fae29fafced2538e83810562ada70c6c043f65a` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-002-empathy-reflection.md` | `498712866442b186b23e26aca92c3ce185a344f0` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-003-confirm-understanding.md` | `cab54b247975e5cc574caf95ba4fd52c66c4b2d6` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-004-smart-skip-decision.md` | `19ff919f10c19e026ad26b7d947938eab304dda4` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-005-routing-recommendation.md` | `8d8de8516b8b0decafc7de587850069656d99551` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-006-human-review.md` | `df0eabb0f9f6709496bf7ac9d3c48b13d4e1bac3` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-007-information-quality.md` | `5354bcda9ed09284cc3f62314285ea3a9361a05a` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-008-acceptance-policy.md` | `7221b130be790285a6f33f1617b3a2be4c89e73d` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-009-identity-gate.md` | `9d2d1740298efc0d16e4da3e08455b6b928712b7` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-010-consent-gate.md` | `4cfcff7db0d0f9e045ed8f20a2771546003b23c8` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-011-document-readiness.md` | `05d80e5a2d132c48f887a52a4c487b4d0a38a47d` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-012-guide-elsewhere.md` | `5e442d726ca2a8102f428cf1679b776b68a9d711` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `decisions/DEC-013-crm-assignment.md` | `b1c003232625e9a0eb4cdaa881ecb071e9158084` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/01-database-blueprint.md` | `d7883621fb02cc1a399a26f7a075702149b14c7a` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/02-ai-engine.md` | `642062865bc9c45044278dd45588fd5367f8bcde` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/03-scoring-engine.md` | `ca27177e756637996e8aad38c5d8c3304ffb2f44` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/04-conversation-engine.md` | `70665428be1fe43fe5bce8e82f4d8e42f87f47c2` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/05-crm-workflow.md` | `ec859d5c005095bba1e7667f065eaf1245b9d5ed` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/06-domain-model.md` | `4cfbc8bb7be268e94a4594d9f5eaec90109dca51` | Hel fil |
| EH-KB-08-Governance-Drift.md | `docs/09-security-gdpr.md` | `6ce5ccb11b83b4357ca8d6c002de38c681a0879a` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/12-data-dictionary.md` | `31ed69ca9904df93cd87983888e88e0b4ada031b` | Hel fil |
| EH-KB-08-Governance-Drift.md | `docs/14-business-metrics-kpi-framework.md` | `ed4bd8eb5e0b9f70c5fed04385f77181c17f7249` | Hel fil |
| EH-KB-08-Governance-Drift.md | `docs/15-case-intelligence-roadmap.md` | `7ebb951b59329dce632613fd9d0dffd1685c3555` | Hel fil |
| EH-KB-08-Governance-Drift.md | `docs/16-project-review.md` | `3658f5dd410c2f7ce8ca657063ae933ce5665d61` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/17-user-journey.md` | `b3ac10749e075870b0fe8a7fd8ec4bc27769ab77` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/20-data-dictionary-v2.md` | `401e9c23e00c41a148a25d47d6fc074bb2d6b84f` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/28-ai-guided-screening-flow.md` | `6bd89b774267ec9123dc0212f25fd414f75363e7` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/29-empathy-engine.md` | `03484267f4d6008567aba1590a886aff27df5d45` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/30-ux-design-principles.md` | `6d16c28c168883c1c970c0c95a7c1c2985b2d465` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/31-acceptance-and-routing-architecture.md` | `5dad7cb6b8f579bcc44a8ed287e810fed1548506` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/32-digital-first-conversation-flow.md` | `14fab9ad23179e791bd4032c45b15e15c588d814` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-000-ai-case-brain-index.md` | `ad15c60bc632c43de44f3d20e0ba8eff411611f4` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-001-ai-case-brain-overview.md` | `ae58ffe0f859102afcdad0cec1b393b6b8221aa5` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-002-decision-principles-and-guardrails.md` | `e2a6fb29ddbfd5d4cfe288512dfe3408db5af96b` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-003-routing-model.md` | `0a660edf92b3461515160c58ea6ff66a82f3c2af` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-004-rule-library-structure.md` | `483fed42f90065c3685e435896c7c5751bd1ecdd` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-005-domain-classification-rules.md` | `2f7c2bd4f5513fb981cb5caf01a6911ee32bab43` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-006-case-type-classification-rules.md` | `da66be8cd10b2f5ce72e31169617c8892b9f2c07` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-007-time-limit-rules.md` | `f33c4ebc031a6fa5e0696ba84baab61ad0d4bbc3` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-008-injury-and-consequence-rules.md` | `666087b53f8b2f3334de041918be752c20ccc4d5` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-009-causation-signal-rules.md` | `511ce741a4bc1ff18c144c7371918d34e7582d02` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-010-evidence-and-document-rules.md` | `4ebefca1582e614fdc75c1d99d9135ad8869421d` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-011-information-quality-rules.md` | `7d649140bad5003e2680f47efdcf4f4ecdd049cf` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-012-commercial-value-rules.md` | `e2df4bba97ba25dea9e77a198196acb613451483` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-013-smart-question-rules.md` | `8995bcda497c73ff5d13f924e227527d34d9b68d` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-014-human-review-escalation-rules.md` | `d7cb5b9d52eee813249415df6fb797b70a30e457` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-015-guide-away-rules.md` | `1d3cd7a3ccf9f49a3c7d870c07974f9fa2721f29` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-016-confidence-model-rules.md` | `780550b6e1fb61c4dcdf837cc54a25082ec11317` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-017-audit-and-explanation-rules.md` | `5daf333cce092ac8de359c44bb70b4002ac5e4fb` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-018-brain-output-model.md` | `9148ffa3ad7c81077bd13eeb6f4301829645d5ab` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-019-rule-evaluation-order.md` | `9f1fe2d71649be781a1af93502447cc07bf0465c` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-020-first-50-mvp-rules-catalog.md` | `57972cb1587617844800d3ec3d3392f7829b49a0` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-021-mapping-brain-rules-to-json-contracts.md` | `7b5f10433745a323927ac890b00d9d2f4a6345c6` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-022-mapping-brain-rules-to-laravel-services.md` | `7e73b24ec207909d683563bf47e5260ad65f3d3c` | Hel fil |
| EH-KB-03-Case-Brain.md | `docs/ai-case-brain/BRAIN-023-implementation-checklist.md` | `33ef09696eda91a384012efe2b59ea8a8bc6ffd4` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/contracts/API-CONTRACT-001-endpoint-map.md` | `96032aba378ef79a662c2c99ddddfa64bfbc9428` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/contracts/API-CONTRACT-002-conversation-api.md` | `f41cff5cbf157c9f3c63f5a2768504d87fdd9bfd` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/contracts/API-CONTRACT-003-screening-and-decision-api.md` | `dc9832784cc055aca81a85e19888f311578038e2` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/contracts/API-CONTRACT-004-crm-and-review-api.md` | `91e4d2e171a804e4abc0e6cb1b08d88cdc069959` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/contracts/CONTRACT-001-json-contracts-overview.md` | `e891d20b7eb8b8086cb4e66b0759293f9da3698e` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/contracts/CONTRACT-002-conversation-message-contract.md` | `7f1179364789673b20f6bb05586d898157cd3f8e` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/contracts/CONTRACT-003-fact-extraction-contract.md` | `e0c2e3a4782281a02008b779ea8b1b4589b56416` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/contracts/CONTRACT-004-screening-output-contract.md` | `2791ccf8c062fdd3b6264137d9576ed9be7f6278` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/contracts/CONTRACT-005-decision-output-contract.md` | `34f6b846c43ba3282957aaf85b65c9079f20e734` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/contracts/CONTRACT-006-crm-handover-contract.md` | `179b684faf53f323d7f708ded23565b65478fcce` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/contracts/CONTRACT-007-human-review-contract.md` | `33c2ad967091304572fb73b2bab86b6360036e22` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/domain/DOMAIN-000-index.md` | `5e028569f86c9c9fb53d990374e4f31d56d25f83` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/domain/DOMAIN-001-patient-compensation-overview.md` | `c29e0bf11f4153224b3dd99c205afcd4c5ec6a1c` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/domain/DOMAIN-002-domain-language-and-boundaries.md` | `a7d7f2fb06f4277f438c80c94d3feb612a20bfae` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/domain/DOMAIN-003-common-case-patterns.md` | `593623058190a2a595037b1895b1143d6b158608` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/domain/DOMAIN-004-treatment-types.md` | `2d56cc693af979cfbbef57ec11003b5e378c153b` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/domain/DOMAIN-005-injury-types.md` | `ae351f95963d734052d130921e5053aca9815e43` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/domain/DOMAIN-006-consequence-classification.md` | `25d157f41a0b8d25dccaf7223766798b79be5261` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/domain/DOMAIN-007-time-limit-reference.md` | `77f4788e7fdcb195b425f61f6fe5eb624aa02fc3` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/domain/DOMAIN-008-document-types.md` | `87b27568399a0707fb4c906db0833e1b1be577ab` | Hel fil |
| EH-KB-05-Domaene-Scoring-Data.md | `docs/domain/DOMAIN-010-glossary.md` | `2c62c20e32d8f4154908245405383649e7a2a365` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/experience/DOC-020-experience-architecture.md` | `0f6286ab7e8240e9d070fc8ae72dae4ab13bf47a` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/experience/DOC-021-digital-first-conversation-flow.md` | `f06ada67470887da4213e46d4170394cb453a1e5` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/experience/DOC-022-conversation-patterns.md` | `55e8fc1d464db7e51c27b76f0ffeb3f4d5f6bc0e` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/experience/DOC-023-tone-of-voice-guide.md` | `e971da27fa283d857d46cfc2f1db1a8f3e319ea1` | Hel fil |
| EH-KB-08-Governance-Drift.md | `docs/foundation/DOC-000-product-constitution.md` | `1920827cecd9c1b511982528c3fcfbf91394e34b` | Hel fil |
| EH-KB-08-Governance-Drift.md | `docs/foundation/DOC-001-architecture-overview.md` | `baacc2ee0996fb0647f4679e1c3ab5cea530c07a` | Hel fil |
| EH-KB-08-Governance-Drift.md | `docs/foundation/DOC-002-repository-constitution.md` | `58ef3cdb5d7dc76821922f88b8cd0af76661f30a` | Hel fil |
| EH-KB-08-Governance-Drift.md | `docs/foundation/DOC-003-architecture-index.md` | `e2cd8919e2081451119b42c13bc7672a7c844c8e` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/prompts/PROMPT-001-ai-prompt-pack-overview.md` | `ba77d268d26ddb0e81ede2f01a5d48b03a3c5791` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/prompts/PROMPT-002-conversation-assistant-prompt.md` | `d9ce49982cdeec51f137b5bc227ec6f11c894600` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/prompts/PROMPT-002-conversation-next-question-prompt.md` | `b22e032eb5fb51d651643b5c84a13f534d127197` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/prompts/PROMPT-002-conversation-prompt.md` | `1e84804c564e882d8ca9c6d669528006ec45d1b7` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/prompts/PROMPT-003-fact-extraction-prompt.md` | `191cb917abc7242cb2b13a1656d2b2ac9ba5855d` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/prompts/PROMPT-004-screening-prompt.md` | `97b39b83856ffcfe5391a0d17fe3056dde3cc5a1` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/prompts/PROMPT-005-decision-support-prompt.md` | `3b13f4bfa6030c91a71e31aeba06ee8b29004ea4` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/prompts/PROMPT-006-crm-handover-summary-prompt.md` | `f82cbb3e83fc4af893f2646ebe9e2ec8df32cb5e` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/prompts/PROMPT-006-summary-and-handover-prompt.md` | `6d5735ea243951b09d100eb1e4b4f478ba06e428` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/prompts/PROMPT-007-human-review-context-prompt.md` | `df33460aa5b62af048e34620578b956ff033e9f7` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/prompts/PROMPT-007-human-review-support-prompt.md` | `afe57b6b8abe882e3d02f4539cf90761c7d681a3` | Hel fil |
| EH-KB-07-Prompts-Kontrakter.md | `docs/prompts/PROMPT-007-review-support-prompt.md` | `932fb3707144828668f9e9aed6ce5f6f66d4d1f7` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-000-index.md` | `492900708c420c8b8466a04bf1824c469a83bc85` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-001-rulebook-principles.md` | `5568e164ae08e43812ea86572396b6040f272310` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-002-rule-id-and-versioning-standard.md` | `230d0c7ea9b719097b0ec715306e7620815ef477` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-003-rule-authoring-template.md` | `47b5f13e35116c4660ff549525f5f3acf7354c39` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-010-domain-rules.md` | `be75ad7f3647b0ab18aeae837bd1313c5320b5fa` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-020-case-type-rules.md` | `8b47867c4bf97abe9f9d0a87c1fbd416d1afaca8` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-030-time-limit-rules.md` | `fbd583b63989d92450b9561de58016226926c5d1` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-040-injury-and-consequence-rules.md` | `a51039da895ddec510e64bab53b921473a3723b2` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-050-causation-rules.md` | `7bc2164e3a9e1824257896911eed20d99781b650` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-060-evidence-and-document-rules.md` | `930150a75b3fd785dc98ad053c54de2001dffd3f` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-070-information-quality-rules.md` | `10c5edf36aa00ecb974a0ae8f2abb52e51a2d94e` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-080-commercial-value-rules.md` | `3153df07995e5fb043fc5e545de551703915c78b` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-090-smart-question-rules.md` | `5035816201a975dbf86d0faa312e4bc440abd399` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-100-routing-rules.md` | `31630515710dc5b33cb9533ee96861e08acc1d7c` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-110-human-review-rules.md` | `1b0a037b4d0e729db7a250587ddf20946434b3c5` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-120-guide-away-rules.md` | `ab4f37b69cb5f4385f43b37e06539d3716ca39db` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-130-confidence-rules.md` | `bba5e69bba80726bbbc293f393c5158b606e4bca` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-140-audit-and-explanation-rules.md` | `065841a15b30d57a8e90a7b09803fd46b05fdfbf` | Hel fil |
| EH-KB-02-Rulebook.md | `docs/rulebook/RULEBOOK-150-rule-to-code-mapping.md` | `5857ca23e564c370566b06d03cb412ec88a08550` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-000-ux-index.md` | `287aa11dfb73df9a4e607682e5d33ed311f86471` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-001-user-journey-overview.md` | `b3c7d7b5c75b59a46720ef30141095f1df683abb` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-002-conversation-flow.md` | `3522034e683cb85013b7fef8ad567621822fec32` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-003-screen-by-screen-specification.md` | `c4943b27c792f490cfb6ffe34b4febaec4f93a30` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-004-component-library.md` | `2575a10e2d40b3abe528d1ed1c27e10835f149d8` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-005-design-system.md` | `9808326c1ed0c9bb25cc24a9ff940be42c30e4a6` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-006-mobile-first-guidelines.md` | `702fcca6a4162748b535376cf2338d8cf5858ea4` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-007-loading-empty-error-states.md` | `7f2e0a8de6a51d340d0fab417f7d90292ba63441` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-008-accessibility-guidelines.md` | `a56283bddb24f3ef63dbe2fd4ec8f6e8187c00d2` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-009-microcopy-and-tone-of-voice.md` | `d8945901683892cfe26dae822658c634cec06eb2` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-010-caseworker-crm-ux.md` | `7309ebdee92a3ce66cd7d37ddc7e7edd4fd33d68` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-011-human-review-workspace.md` | `48733a8529815ddb2b80c818393ad90047b987fb` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-012-notification-and-status-patterns.md` | `ececdb057edfee37b02cf5ae3b83d37493dd31f3` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-013-prototype-flow.md` | `c4c46933dd7554965437c47578b27a5bc20da0f6` | 1–46, 143–287 |
| EH-KB-06-Kunde-Medarbejderrejser.md | `docs/ux/UX-015-handoff-to-frontend.md` | `4b217853505caaffdb19e7c5c3b53c7f56a39d18` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `patterns/PAT-001-speak-human-store-structured.md` | `0e60b5e7c8cf59f834e6219acf7549a951f8f33e` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `patterns/PAT-002-understanding-before-questioning.md` | `9e7351eabfdbfdf1b98638eca01f9bdcb1a9635c` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `patterns/PAT-003-confirm-before-classify.md` | `6ce320609f00aa247cc12bfadbda6cf08d246e89` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `patterns/PAT-004-never-ask-twice.md` | `1c6b96e5bd5361c4eb1ed30432bc17d3a9e582c1` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `patterns/PAT-005-explain-why.md` | `096693c64bf0ad37c7ed3173f738abbf938a4a8e` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `patterns/PAT-006-smart-skip.md` | `e136172d60c8444419f1a2c9d3c6782e2d3f1db0` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `patterns/PAT-007-one-thought-per-screen.md` | `43ca15580dfc8028f3497c492fc37fea5a5580b5` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `patterns/PAT-008-respectful-guide-away.md` | `042123c79c98ad729db8be5fbf49007b0a10e4de` | Hel fil |
| EH-KB-06-Kunde-Medarbejderrejser.md | `patterns/PAT-009-human-review-bridge.md` | `7d629892ff6482da685b0f9fd46ea056ef1af808` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `policies/POL-000-policy-catalog.md` | `4bce51fb9648b2fc4f9e1a81283cdab4fe525e1f` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `policies/POL-001-acceptance-policy.md` | `9d86283f4e8ea6693fe2035d46b57384c167ae22` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `policies/POL-002-routing-policy.md` | `e470e0d3efb22442b1fc8be6d3376a27b763467b` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `policies/POL-003-confidence-policy.md` | `3d32c8380d688d3f4396adbd2347852e020fba42` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `policies/POL-004-identity-and-consent-policy.md` | `594c59bca1eb50ddab68cfc88da1b87c6f60650e` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `policies/POL-005-human-review-policy.md` | `6a4265718a725694755bd2fdc443f367fdf40ac6` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `policies/POL-006-document-collection-policy.md` | `281d399e249e5762bdadecc83e8a9e9319bea0f4` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `policies/POL-007-communication-policy.md` | `dab3f8190044ec049e08241fd648e30bd50a790e` | Hel fil |
| EH-KB-04-Decisions-Policies.md | `policies/POL-008-ai-usage-policy.md` | `f062b9194fbff345d425688fce61d574ac8696d0` | Hel fil |

## Eksplicit udeladt fra runtime (ikke slettet)

- `docs/ai-case-brain/BRAIN-024-fake-ai-brain-scenarios.md`: QA-scenarier og forventede outputs; holdes separat
- `docs/ai-case-brain/BRAIN-025-qa-and-test-matrix.md`: QA-facit og testmatrix; holdes separat
- `docs/domain/DOMAIN-009-case-examples.md`: Fiktive cases med forventede signaler og spørgsmål; holdes separat
- `docs/ux/UX-014-usability-test-checklist.md`: QA/testscenarier; holdes separat
- `docs/eh-v2/V1-REUSE-AND-MATRIX.md`: linjer 41–56 (case-for-case testresultater) udeladt; historiske matrixregler og anbefalinger er bevaret.
- `docs/ux/UX-013-prototype-flow.md`: linjer 47–142 (forklarede prototype-scenarier) udeladt; skærme, designprincipper og acceptkriterier er bevaret.
- Ingen ændring af originaler. Fuld original katalog: https://github.com/digitalsense-ai/Erstath2026/blob/main/docs/eh-v2/EH-AGENT-1.0-KNOWLEDGE-MANIFEST.md.

## Første kontroltest T00 (uden patientdata)

Kontrollér vedhæftet kildetekst for DOC-03, S2 v1.2, BRAIN-019, RULEBOOK-000 plus 14 fulde regelgruppefiler (010..140), DEC-000 og POL-000 samt V1-CUSTOMER-JOURNEY og V1-END-TO-END-SYSTEM-MAPPING. Angiv nøjagtig path, ref, læst/ikke læst og konkret kildesignal. Uden faktisk læst fuld relevant kilde må agenten ikke vurdere sagen. Oplistning alene er ikke bevis. Testansvarlig verificerer svar mod originalerne. Ingen simuleret eller faktisk sag i T00. Ingen tools eller ekstern handling.

## Vedligeholdelse

GitHub er autoritativt. Eksportpakker er skrivebeskyttet viden for agenten, ikke et sagssystem og ikke automatisk synkroniseret. Ved ny godkendt baseline: regenerér pakker fra ny pin, sammenlign kilder, kontrollér persondata/testfacit, upload versioneret sæt, kør T00 og regression. Bevar tidligere baseline i repo. Ingen automatisk selvopdatering.
