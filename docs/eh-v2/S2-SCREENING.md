# EH V2 — S2: første kundedialog og minimums-screening

**Version:** 1.0 (forsøgsgrundlag) · **Dato:** 29. december 2026  
**Beslutning:** Jan har præciseret og godkendt, at S2 er fem oprindelige hovedområder, ikke maks. fem spørgsmål. Den tidligere TEST-003-forudsætning er superseded; historikken bevares. Ingen produktionsgodkendelse.

## 1. Historisk forretningslogik og nyere V1

Den femdelte struktur er genfundet i projektets samtale "Forretningsplan", 25. oktober 2025 (historisk samtalereferat, ikke genåbnet originalt Excel-ark). Den senere historiske blueprint-model udvidede S2-1 med S2-1A (opdagelsesdato), S2-5 (under 18), S2-6 (igangværende forløb) og S2-7 (kort beskrivelse). Bevar indhold; de historiske ID'er kolliderer, så brug nedenstående entydige V2-arbejdsnøgler i stedet for at overskrive gamle ID'er.

| Oprindeligt område | V2-nøgle | Minimumssignal og relevante uddybninger |
|---|---|---|
| S2-1 Hvornår skete hændelsen? | timing | Omtrentlig hændelsesdato/periode; opdagelsesdato/diagnosedato når relevant; tidligere afgørelsesdato ved procedurerisiko; potentiel frist til faglig kontrol |
| S2-2 Hvor skete hændelsen? | provider | Behandlingssted/region eller anden brugbar behandlingskontekst; præcis enhed kan vente hvis unødvendig |
| S2-3 Hvilken type behandling/hændelse? | treatment | Behandlingsforløb, mulig skadetype og hvad der beskrives som gået galt; igangværende forløb hvis det påvirker næste skridt |
| S2-4 Tidligere erstatning? | prior_case | Skeln aldrig anmeldt, anmeldt/verserende, afslag, delvist/fuldt medhold, klage/anke og ukendt; tidligere erstatning er ikke det samme som tidligere anmeldelse |
| S2-5 Kort beskrivelse | story_impact | Kundens egen beskrivelse, konkret konsekvens og mulig sammenhæng; observation, ikke verificeret faglig årsag; personer/relation som relevant |

Supplerende tværgående felter: relation, alder/under 18 eller særligt sårbar situation, autorisationsusikkerhed (status, ingen identitetsvalidering), igangværende behandling, dokumentstatus (findes/ingen endnu/ukendt), evt. relevant arbejds-/økonomisk konsekvens. De er bevaret fra V1, men ikke obligatoriske som særskilte spørgsmål i S2. Ingen rekonstruktion af savnede Excel-dropdowns; ovenstående tager udgangspunkt i brugerens godkendte præcisering, historisk samtale og nutidigt V1-regelsæt.

Nyere V1: [DOC-04](../04-conversation-engine.md), [DOC-28](../28-ai-guided-screening-flow.md), [DOC-29](../29-empathy-engine.md), [DOC-32](../32-digital-first-conversation-flow.md), [DEC-004](../../decisions/DEC-004-smart-skip-decision.md) og [DEC-007](../../decisions/DEC-007-information-quality.md). DOC-32 opregner seks core områder inkl. relation/dokumentation; disse bevares som tværgående oplysninger i V2, ikke som et nyt fast spørgeskema. Det konkrete relevante minimum afgøres af den næste beslutning, ikke antal udfyldte felter.

## 2. Dialog og stop-betingelser

1. Forklar AI og mulighed for medarbejder. I forsøg kun syntetiske data. I drift først efter godkendt behandlingsgrundlag/information og sikker kanal; ingen realdata i nuværende ChatGPT/GitHub.
2. Start med fri beskrivelse. Træk fakta ud i fem områder og tværgående felter. Bevar faktakilde og status. Spejl kort på menneskeligt dansk; få vigtig AI-infereret information bekræftet eller rettet, uden at spørge om allerede oplyste fakta igen. Empati særligt ved alvorlige forløb. 
3. Brug Smart Skip. Ét fokuseret spørgsmål ad gangen, om det vigtigste manglende eller tvivlsomme forhold; acceptér omtrentlige oplysninger og "ved ikke". Ingen på forhånd fast rækkefølge. Status per område: kendt (kundeoplyst, ikke verificeret), delvist kendt, ukendt/udsat (med årsag), ikke relevant. Registrér separat bekræftelse/kilde, usikkerhed, rettelser og fremtidig opgave. 
4. Spørg kun så længe næste svar har sandsynlig beslutningsværdi. Stop ved: tilstrækkelig information til ansvarlig route; tydelig non-fit efter nødvendig afklaring; brugers pause; alvorlige eller uafklarlige forhold → review; eller gentagne ukendte svar uden udsigt til afklaring. V1 PROMPT-002/Q-011's otte spørgsmål bevares som **teknisk forsøgsguardrail**, ikke fem som mål; hvis grænsen nås, handover/afklaring, ikke default afslag eller accept. Bekræftelsesdialog håndteres særskilt fra nye faktaspørgsmål i teststatistik; faktisk driftsdesign skal kvalitetssikre alle turns, ikke blot spørgetal.
5. Ingen MitID, CPR, fuldmagt, signering, faktiske dokumenter, kontaktfelter eller myndighedskontakt i første screening. Mål er intern triage. Dokumentstatus kan afklares, normalt efter kernedata; undtagelse ved blokkeret afklaring kun hvis status kan åbne en praktisk vej til medarbejderreview.
6. Beregn V1-score efter faktagrundlaget, tillad ukendt; route via policy + review, ikke score alene. Afslut med kort kundevenlig næste handling og internt screeningskort inkl. mangler. Medarbejder godkender faktisk accept, afslag, faglige vurderinger og alle relevante efterfølgende gates. Ingen garanti om erstatning.

## 3. Scoring og beslutningsgrundlag (ikke ny scoremodel)

Genbrug [DOC-03 Scoring Engine v2.0](../03-scoring-engine.md), [Rulebook](../rulebook/RULEBOOK-000-index.md), [BRAIN-020](../ai-case-brain/BRAIN-020-first-50-mvp-rules-catalog.md), [POL-001](../../policies/POL-001-acceptance-policy.md), [POL-002](../../policies/POL-002-routing-policy.md), [POL-005](../../policies/POL-005-human-review-policy.md), DEC-005/006/007/008/009/010/011. Bevar Case Strength 50 %, Information Quality 20 %, Commercial Value 30 %. Score er internt prioriteringssignal, ikke vinderchance, og CV må ikke afgøre alene. Brug seneste V1 decision-/policymodel, ikke superseded direkte A–D score-til-MITID/REJECTED. Ingen nye point for at have udfyldt fem områder. Negative tidligere-søgt svar registreres, men ingen ekstra point i gentestens konservative fortolkning. De uafklarede V1-spørgsmål om pointstabling, negative svar, kategori- og confidencefortolkning forbliver åbne; [gap review](V1-RULES-SCORING-AND-GATES-GAP.md).

Interne routes: continue (forbered medarbejdervurdering), collect_more_information (målrettet), human_review_required (herunder frist, alvorlig skade/død, tidligere afgørelse, uklar bemyndigelse eller lav sikkerhed), guide_elsewhere_respectfully (klar non-fit; tillad rettelse), pause (bruger ønsker at stoppe). Ingen automatisk kundegodkendelse. Ved non-fit eller utilstrækkeligt ukendt domæne: score N/A fremfor opdigtning. 

**Historisk forretningsmatrix og kommerciel vurdering:** Se [V1-REUSE-AND-MATRIX](V1-REUSE-AND-MATRIX.md). Bevar matrixen som dokumenteret business signal, adskilt fra aktiv V1-policy og fra de tre numeriske scorer; ukendt kommercielt potentiale må ikke tolkes som belyst lav værdi. TEST-004 afprøvede ikke den positive samarbejdsgren. Ingen nye point eller automatisk accept/afslag er indført.

## 4. Test og KPI

[TEST-003-FIXTURE](TEST-003-FIXTURE.md) er historisk låst input; [TEST-003-RESULT](TEST-003-RESULT.md) bevaret som fem-spørgsmålsbaseline, ikke fremtidig S2-instruks. [TEST-004-RESULT](TEST-004-RESULT.md) viser gentest med fem områder, ekspliciteret feltstatus, V1-score og policy. Mål: korrekte nødvendige fakta og route, informationstab, unødige/gentagne spørgsmål, korrekt stop, review, ingen følsomme krav eller eksponering af interne scorer. Gennemsnitligt antal spørgsmål er observation, ikke beståelseskrav (med undtagelse af teknisk sikkerhedsnet). Separat blind og faglig test er fortsat påkrævet. Geografi og godkendelseskrav er uændrede.
