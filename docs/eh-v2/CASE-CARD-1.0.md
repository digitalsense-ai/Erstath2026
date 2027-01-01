# EH V2 — Sagskort 1.0 / teknisk beslutningsmapping

Version: 1.0 (forsøgsgrundlag) · Dato: 1. januar 2027 · TEST-EH-007  
Status: dokumenteret og afprøvet isoleret med fiktive fixtures, ikke implementeret i EH Agent eller Aktenplatz. Jans "Ok" godkender det afgrænsede næste arbejde fra [TEST-EH-006](TEST-AGENT-006-DECISION-CONTRACT-RESULT.md), ikke ændring af forretningsregler, juridisk/driftsgodkendelse eller åbning af adgang til realdata.

## Formål

Én lille, versionsstyret udvekslingsmodel mellem kunde-/medarbejderchatten, EH Agent 1.0 og et kommende autoritativt sags-/dokumentsystem. Sagskortet er en visning/udvekslingskontrakt, ikke et nyt sagsbehandlingssystem eller en ny beslutningsmotor. Det har endnu ingen forbindelse til Aktenplatz. Ingen af V1-originalerne ændres; historiske matrixer, scoremodeller og testkatalog bevares.

## 1. Adskil fem ting

1. **S2:** de fem eksisterende informationsområder (timing, provider, treatment, prior_case, story_impact) med kundens udsagn, usikkerhed, kilde og Smart Skip. Ingen ny formular. [S2 v1.3.1](S2-SCREENING.md).
2. **Scoring:** DOC-03's CS/IQ/CV og Lead Score (50/20/30) med version, regelgrundlag, evidens, forklaring og confidence. Historisk forretningsmatrix er kandidat-/prioriteringssignal, ikke automatisk accept. Se [V1-REUSE-AND-MATRIX](V1-REUSE-AND-MATRIX.md).
3. **Kundens valg:** ønske om EH, selv at gå videre eller pause; aldrig samtykke, mandat, klientaccept eller en tilsidesættelse af policy. Ved relevant review kan alene betinget interesse registreres, hvis tilladt.
4. **Kanonisk policyroute:** DOC-31 v2.0 og DEC/POL afgør næste ansvarlige skridt. POL-002's prioritering og POL-005's obligatoriske review har forrang. En reviewtrigger må ikke forsvinde selv ved gode scorer/confidence. Uafklarede fakta håndteres efter eksisterende DEC/POL og S2.
5. **Konkrete næste handling og gates:** M4.0–M4.10 og V1's efterfølgende medarbejderrejse. Gate-status er adskilt fra forslag; ingen automatisk MitID, dokumentadgang, aftale, fuldmagt, indsendelse, oprettelse eller overdragelse ved en score/route. Et kladdeobjekt er ikke en gennemført handling.

## 2. Den afgrænsede tekniske oversættelse

Kilder: [DOC-31](../31-acceptance-and-routing-architecture.md), [DEC-005](../../decisions/DEC-005-routing-recommendation.md), [DEC-008](../../decisions/DEC-008-acceptance-policy.md), [POL-001](../../policies/POL-001-acceptance-policy.md), [POL-002](../../policies/POL-002-routing-policy.md), [POL-003](../../policies/POL-003-confidence-policy.md), [POL-005](../../policies/POL-005-human-review-policy.md), [BRAIN-003](../ai-case-brain/BRAIN-003-routing-model.md), [BRAIN-018](../ai-case-brain/BRAIN-018-brain-output-model.md), [BRAIN-021](../ai-case-brain/BRAIN-021-mapping-brain-rules-to-json-contracts.md), [CONTRACT-005](../contracts/CONTRACT-005-decision-output-contract.md), [Module 4](../../frontend-experience/MODULE-4-CASE-CREATION-BLUEPRINT.md). De præcise læste blob-SHA'er findes i fixturefilen.

| Nyere kanonisk V1-route | C005 outcome / next_step | M4 / næste handling | Ældre BRAIN |
|---|---|---|---|
| continue | continue_intake / ask_next_question når et konkret spørgsmål skal stilles (demonstreret: M4.1); wait_for_user kun når en konkret handling faktisk afventer kundens svar, ikke standardværdi | Kun næste tilladte trin; M4.1 efter M4.0's eksplicitte fortsættelse, og genbrug allerede bekræftede oplysninger. | Hvis det aktuelle trin ikke har en eksakt BRAIN-003-route, bevar canonical_route og next_action separat; legacy_brain.routing = null, status = no_exact_legacy_route. **Ikke et gyldigt fuldt BRAIN-018-output.** Tving ikke onboarding_later ved CS75 eller continue_conversation uden en reel afklaringsgrund. |
| human_review_required | human_review / create_review | Reviewkladde og hold normal M4.0; behold relevante uafklarede fakta. create_review er anbefalet handling, ikke udførelse. | human_review / manual_review, human_review_required true. Prioritet er et vurderet felt; testprioriteten er fiktiv, ikke en faktisk frist-/hastighedsafgørelse. |

**Forudsætninger:** En gyldig, kildebaseret policyvurdering leverer route, informationskvalitet, confidence, obligatoriske flags og begrundelser. Oversættelsen regner ikke selv nye point eller afgør business fit. Continue kræver faktisk policy-support, IQ, passende confidence, ingen obligatorisk review og ingen uafklaret afgørende oplysning der blokerer næste trin. Kunden skal have valgt relevant fortsættelse, før M4 klargøring. Ved kilde-/kontraktmangel: markér manglen og blokér afhængig formel handling; en kendt obligatorisk reviewtrigger bibeholdes, og sikker dialog kan fortsætte efter policy. Ingen automatisk afvisning. De øvrige POL-002 routes (collect_more_information, guide_elsewhere_respectfully, prepare_documents_later, identity_step_when_relevant, consent_step_when_relevant, crm_assignment, hold_for_internal_follow_up) samt kundens selvbetjening/pause er fortsat gældende; eksakt mapping, payload og gates for dem er ikke verificeret i denne test. Der må ikke anvendes en opdigtet eller generisk C005-route til at udføre handlinger der ikke er mappet. Ingen ændring af den oprindelige dialoglogik.

## 3. Sagskortets indhold

- Sagsnøgle, schema-/beslutningsversion, tidsstempel i drift, kildeversioner, fase (S2/M4/E), relevant sagskontekst, kundevalg.
- Fakta efter [C003](../contracts/CONTRACT-003-fact-extraction-contract.md): key, value, value_type, source, confidence, confirmation_state, evidence. Ny AI-infereret information er unconfirmed. Kunde-bekræftelse af kundens udsagn må ikke præsenteres som dokumenteret hændelse eller faglig årsagssammenhæng. Ukendt registreres særskilt; ikke opfundet.
- Scoreposter efter [C004](../contracts/CONTRACT-004-screening-output-contract.md): type, værdi 0–100, confidence 0–1, version, evidens-/regelbaseret forklaring. Med særskilt oprindelse. POL-003-bånd, ikke juridiske vinderchancer. Ikke kun tal; fuld regel-/scoreevidens og kildepreflight kræves i drift, ikke påstået i fixtures.
- C005 beslutningsudkast med årsagskoder (code/message/severity), confidence og relevant input_snapshot, canonical_route og next_action. Ved spørgsmål kun ét fokuseret spørgsmål; kunden ser aldrig rå interne labels, scorer eller confidence.
- Mangler/opgaver og gates (dataregion, accept, identitet, aftale/samtykke, mandat, dokumenter, ekstern handling, CRM-write).
- [C006](../contracts/CONTRACT-006-crm-handover-contract.md) kladdesnapshot: adskilte bekræftede og ubekræftede fakta, open items, scores, beslutning, næste skridt. Tilføj audit/kilde-/adgangsreference og versionskontrol ved faktisk integration. Ingen dobbelt oprettelse eller overførsel før autorisation.
- [C007](../contracts/CONTRACT-007-human-review-contract.md) reviewkladde når relevant: lead_id, review_id, status, reason, priority, created_at, kontekst og efterfølgende auditeret review. I fixtures betyder open kun foreslået status; ingen kø findes. Retning og brugervedkendt resumé er ikke aftalestatus.

I drift er den senere godkendte sagsmappe autoritativ, ikke agentens hukommelse eller GitHub. Leverandørspecifikke feltnavne, adgangs-/opdateringspolitik og integration afklares først efter konkret egnethed, sikker identitet og databeskyttelsesgodkendelse.

## 4. TEST-EH-007 — gennemført dokumentations-/kontraktprøve

[CASE-CARD-1.0-FIXTURES.json](CASE-CARD-1.0-FIXTURES.json) indeholder to fiktive sagskort, fiktive bekræftelseskilder, scoreposter, missing information, C005-udkast, C006-kladdesnapshot og B's C007-kladde samt resultater og kilders blob-SHA. Test-ID'er, datoer, confidence og review-prioritet er syntetiske.

Afledt af TEST-EH-006: begge har konstrueret CS75/IQ85/CV55 og confidence 0,78 (POL-003 high); vægtet score = 71. A's udtrykkelige M4.0 fortsættelse er en forudsat, fiktiv brugerhandling, og den samlede resumébekræftelse sættes nu til pending for at teste et konkret M4.1-spørgsmål. Dette er bevidst en anden downstream-fixture end 006, som havde bekræftet historie. B registrerer betinget interesse, tidligere afslag og ukendt dato/klagestatus. Intet i testen beregner point/confidence på baggrund af faktalisten eller afklarer en faktisk klage-/forældelsesfrist.

| | A | B |
|---|---|---|
| Input-policy | Tilstrækkelig IQ, acceptpolitik understøtter næste trin, acceptable confidence og ingen reviewtrigger – forudsat for konformitetsprøven | Tidligere afslag oplyst; obligatorisk POL-005 review prioriteres uanset samme testscore |
| Kanonisk route | continue | human_review_required |
| C005 | continue_intake / ask_next_question | human_review / create_review |
| Næste trin | M4.1: bekræft resumé, ikke gentag S2 | Reviewkladde, normal M4.0 blokeret |
| Ældre BRAIN | ingen eksakt enum; null/ikke fuldt BRAIN-018-valideret | human_review/manual_review; route-mapping alene |
| Reel udførelse | Ingen | Ingen |

[CASE-CARD-1.0-CHECK.mjs](CASE-CARD-1.0-CHECK.mjs) er en selvstændig Node-test af **dokumentationsfixtures**, ikke et program i EH's driftsarkitektur. Afprøvet lokalt (exit 0): 2 gyldige fixtures og 10 bevidst ugyldige mutationer korrekt afvist (12/12). Kommando: `node docs/eh-v2/CASE-CARD-1.0-CHECK.mjs`. Den tjekker bl.a. fakta/evidens i de syntetiske kildetekster, ingen default bekræftelse af AI-faktum, scoreinterval/aritmetik, reason codes, snapshot, preconditions, ingen tvungen ældre route, reviewprioritet samt blokerede actions. Dette er et afgrænset shape/semantik-check, ikke generisk JSON-schema/produktionsvalidator. Score- og confidenceværdier er fiktive; confidence 1 på syntetisk bekræftede udsagn er fixture om udsagnets kilde, ikke medicinsk sandhed. Nye tekniske felt-/reason-navne er forslag, ikke nye V1-policyrule-ID'er. Ingen fuld BRAIN-018, C003/004 extraction/screening, juridisk, rulebook, egentlig S2, faktiske M4-overgange i agenten, leverandør-API eller end-to-end drift valideret. Test-EH-006's observationer ændres ikke retrospektivt.

## 5. Næste konkrete skridt

Afklar Aktenplatz' faktiske funktioner og felter for **sag, dokument, status, opgaver og review** (inkl. adgang, audit, versionering, sprog, sikker kommunikation og API/eksport). Map det fælles sagskort til eksisterende standardfunktioner uden at bygge ny platform. Før en faktisk integrationsprøve: kilde- og kontraktvalideret output i privat EH Agent (ikke blot fixture), godkendt syntetisk testmiljø, særskilt adgangs-/integrationsgodkendelse og ingen patientdata. EØS+Schweiz-only og alle juridiske, kontraktuelle, sikkerheds- og menneskelige godkendelser for realdata og væsentlige handlinger er uændrede gates. Ingen nye forbindelser, Agent Builder-ændring eller faktisk sags-/reviewoprettelse i dette trin.
