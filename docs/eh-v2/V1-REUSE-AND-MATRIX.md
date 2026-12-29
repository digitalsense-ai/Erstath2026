# EH V2 — Bevar V1's samlede forretningslogik og beslutningsmatrix

**Dato:** 29. december 2026  
**Status:** Kildebaseret gennemgang og afgrænsning efter Jans præcisering: bevar V1 inkl. matrix; skift fra formularfelter til chat. Ikke ny vedtaget beslutningsregel, prispolitik eller produktionsgodkendelse.

## 1. Retning — genbrug før nyudvikling

EH V2 ændrer den tekniske arbejdsform, ikke virksomhedens allerede dokumenterede mandat, viden og faglige kriterier. Genbrug originalt blueprint og alle relevante datafelter (som struktureret, kildemarkeret intern tilstand), AI Case Brain, Rulebook, scores, decisions, policies, forretnings- og prioriteringsmatrix, testbibliotek/QA, sagsflow, onboarding, fuldmagt, MitID, dokumentstatus, kommunikation, arbejdskø, audit og sikkerhed. Bevar samtlige V1-filer uændrede, også forældede versioner; udpeg seneste gældende **forsøgsgrundlag** pr. beslutning, ikke samtidige konfliktende regler. Bevar historiske forretningskriterier, men aktiver ikke gamle automatiske afgørelser, der udtrykkeligt er afløst. ChatGPT skal bruge eksplicit versionsstyret viden og sagsstatus, ikke implicit samtalehukommelse. Ingen patientdata i GitHub eller aktuelt testmiljø, og EØS+Schweiz-gate gælder stadig.

Kunden fortæller historien én gang, AI udleder og opdaterer de interne felter, afklarer det vigtigste via naturlig samtale, spejler og bekræfter betydende infererede fakta, genbruger oplysninger og stopper ansvarligt. Samme princip for medarbejderchatten: find sag med autoriseret adgang, dokumenter handling, foreslå næste skridt, opdater struktureret sagsstatus i godkendt eksisterende system efter relevante godkendelser. Brug eksisterende sags-/dokumentløsninger; ingen ny specialbygget platform som mål. Ekstern autoritativ sagsmappe, ikke chat alene.

## 2. Versionshistorik: de forskellige matrixer skal ikke blandes

### Oprindelig S2-model

Hentet fra tidligere samtalereferater (Forretningsplan 25.10.2025; historisk genbeskrivelse 22.06.2026 ca. 19:45 UTC). De fem hovedområder er bevaret i [S2-SCREENING](S2-SCREENING.md). Den tidlige simple screeningsmatrix blev beskrevet med tidskategorier (+20, +10 og stopgren), behandlingssted (+10 i Danmark, manuel ved udenlandsk forløb), behandlingstype (operation/diagnose +15, andet +5), tidligere erstatning (nej +10, ja manuel) og bands 70–100 / 40–69 / 0–39. **Ufuldstændigt historisk referat**: de nævnte positive point summerer ikke selv til 100, og de fulde dropdowns, formler og Excel-version er ikke verificeret. Ingen rekonstruktion af manglende point. Historisk stopgren er ikke en retlig fristafgørelse eller en aktiv regel. Den nyere V1-regel kræver review ved usikkerhed. Originalt ark ikke fundet ved søgning i brugerens gemte filer; eftersøg kun hvis nødvendigt og brug originale celler/versionshistorik, hvis de leveres.

### Juni 2026: 3-score forretningsmatrix

Historiske samtalereferater fra 22.06.2026 (ca. 19:58–20:12 UTC) beskriver `Erstatningshjaelp_AI_Screening_v4.xlsx`, som ikke blev genfundet i Library. Der blev skelnet mellem fagligt potentiale, informationskvalitet og forretningsværdi. Følgende er genfundne *forslagskriterier* (ikke bevis for godkendt præcis Excel-formel):

| Historisk gren | Historisk forslag | EH V2 behandling |
|---|---|---|
| CS under 40 | Afvis/weak signal | Bevar svaghedssignal; lav confidence/mangler/alvor/fristrisiko/anden policy kan kræve afklaring/review. Aldrig automatisk endelig afvisning på score |
| CS 40–69 plus IQ under 70 | Indhent flere oplysninger | Målrettet afklaring hvis den kan ændre næste beslutning; se DEC-004/007/008 |
| CS 70+ med lav IQ og høj kommerciel værdi | Dokumentation | Forbered eventuelt dokumenttrin efter review og relevante gates. Kriterium ikke fuldt numerisk defineret i historisk referat |
| CS 70+ / IQ 70+ / CV under 50 | Overvej fast gebyr | Kun forretningssignal når værdien faktisk er vurderet, ikke når ukendt. Ingen pris eller tilbud uden godkendt model |
| CS 70+ / IQ 70+ / CV 50+ | Kandidat til MitID/fuldmagt/videre flow | Kandidat til medarbejderens samarbejdsvurdering når dokumenterede facts/confidence, review og policy tillader det. Identitet/samtykke/dokumentadgang særskilt gate |

Den senere historiske kategorimodel A–D findes faktisk i GitHub: [PROMPT-06](../../prompts/06-case-category-prompt.md) (A: CS≥85, IQ≥70, CV≥60; B: CS 70–84 eller stærk sag med mangler; C: CS 40–69 eller lav confidence; D: CS under 40 eller muligt fristproblem). Den definerer også en *foreslået* historisk priority score baseret på overall_score med justeringer for dødsfald (+10), varigt mén (+5), tidligere gunstig afgørelse (+10), kritisk dato mangler (-5), confidence under 0,50 (-10). **Denne A–D workflow-mapping og direkte MitID/REJECTED er udtrykkeligt afløst i nyere DOC-03/DOC-31.** Bevar den for sporbarhed og sammenligning, ikke som aktiv automatisk beslutning. Ingen stacking af de gamle priority-justeringer oven i DOC-03's Lead Score.

### Senere V1: point, regler, policy og QA

- [DOC-03 Scoring Engine v2.0](../03-scoring-engine.md) er forsøgets numeriske beregningsgrundlag: 50 % CS, 20 % IQ, 30 % CV, punktabeller og scorer 0–100. Den gamle [PROMPT-03](../../prompts/03-score-engine-prompt.md) har forskelle (fx separate fristpoint, IQ previous_claim kendt, rounding), må ikke kombineres ukritisk.
- [BRAIN-012](../ai-case-brain/BRAIN-012-commercial-value-rules.md) og [RULEBOOK-080](../rulebook/RULEBOOK-080-commercial-value-rules.md): økonomisk konsekvens, svære/varige følger, arbejdsevne, forsørgertab, dokumentation, forventet arbejdsindsats og usikkerhed. BRAIN-012's alternative vægtede CV-model er et *forslag*, ikke ekstra point oven på DOC-03. CV-009 siger ukendt ≠ lav værdi. Ved høj faglig relevans kan AI spørge om relevant virkning på liv/arbejde/økonomi uden selv at estimere erstatning. CV-010 holder intern værdi privat, CV-011 kræver review ved høj værdi med svag sammenhæng.
- [DOC-31 Acceptance and Routing v2.0](../31-acceptance-and-routing-architecture.md), [DEC-008](../../decisions/DEC-008-acceptance-policy.md), DEC-004/005/006/007/009/010/011/012/013 og [POL-001](../../policies/POL-001-acceptance-policy.md) / POL-002/003/004/005/006/007/008 governs responsible routing. Faglig sandsynlighed, tilstrækkelig information og forretningsmæssig prioritet er særskilte signaler; medarbejder godkender faktisk accept eller afslag og tilbud. Ingen erstatningsgaranti.
- [DOC-16 Project Review](../16-project-review.md) og [DOC-14 KPI-framework](../14-business-metrics-kpi-framework.md) viser fast pris, no-cure-no-pay og øvrige modeller som uafklarede forretnings-/juridiske valg. Ikke vedtagne priser, ingen selvstændige tilbud. 
- [RULEBOOK-000](../rulebook/RULEBOOK-000-index.md), [BRAIN-025 QA/Test Matrix](../ai-case-brain/BRAIN-025-qa-and-test-matrix.md) og [TC-000 testkatalog](../../test-cases/TC-000-test-case-catalog.md) bevares. Tidligere optælling: 176 regel-ID'er, 14 grupper, 50 MVP-aliaser (ikke additive). BRAIN-025 er testmatrix, ikke forretningsmatrix. Samtlige relevante regler skal evalueres med triggered/not triggered/unknown/N/A og kilde; ikke hævde fuld dækning uden den.
- [DOC-04](../04-conversation-engine.md), DOC-28/29/32, [DEC-004](../../decisions/DEC-004-smart-skip-decision.md) og UX Pack: Understanding Before Questioning, Never Ask Twice, Confirm Before Classify; plain-language kunden og struktureret intern handover. De vedlagte statusoversigter fra 13.07.2026 underbygger, at kundens og medarbejderens end-to-end-flow var gennemgået som prototype, ikke backend/AI i drift. "Vi" og medarbejder; tydeligt hvem har bolden/næste handling, kunden fortæller kun en gang; samtykke og fuldmagt i onboarding; transparente og sikre processer.

## 3. Kontrol af TEST-004 mod tidligere forretningsmatrix: konkret gap

Ingen ny samtalekørsel eller ny scoreberegning; programmatisk læst scoretabellen fra [TEST-004-RESULT](TEST-004-RESULT.md) og sammenholdt med den historiske 70/70/50-tærskel samt CS-bands. Alle scorede cases havde CV-basis +5 som ukendt potentiale; selv med bonusser er ingen CV≥50. Tabel viser CS-band **signal**, ikke endelig A–D-kategori (confidence og øvrige kriterier kan ændre kategori). Ingen ny pris- eller samarbejdsbeslutning.

| Sag | CS | IQ | CV | CS-band | 70/70/50 opfyldt? | TEST-004 route |
|---|---:|---:|---:|---|---|---|
| S01 Operationsskade, midlertidigt forløb | 70 | 85 | 5 | B-signal | Nej | continue |
| S02 Forsinket diagnose, mulige varige følger | 75 | 85 | 20 | B-signal | Nej | human_review_required |
| S03 Gammel skade, usikkert fristforhold | 20 | 75 | 5 | D-signal | Nej | human_review_required |
| S04 Tidligere afslag, nye oplysninger | 65 | 90 | 5 | C-signal | Nej | human_review_required |
| S07 Ufuldstændig mulig patientskade | 25 | 35 | 5 | D-signal | Nej | human_review_required |
| S08 Pårørende til afdød, uklar bemyndigelse | 75 | 75 | 25 | B-signal | Nej | human_review_required |
| S09 Mulig medicinskade uden dokumenter | 55 | 85 | 5 | C-signal | Nej | continue |

7/7 scorede cases havde ukendt økonomisk potentiale; 0/7 nåede 70/70/50 og 0 nåede CV≥50. S01/S02/S08 når CS≥70 og IQ≥70, men deres numeriske CV under 50 kan ikke stå alene som grundlag for fast gebyr: potentiale er ikke belyst, S02 og S08 kræver review uanset værdi. S03/S07 har D-signal, men fortsat review pga. usikkerhed. S09 CS=55/C-signal, tidligere `continue` betyder blot medarbejdervurdering af relevans, ikke et samarbejdstilbud. S05/S06/S10 havde ingen score. Konklusion: TEST-004's 10/10 route-match validerer **ikke** kommerciel acceptmatrix eller egnethed til samarbejdsmodel. De tidligere tests var selvtests med kendt facit; tal kan ikke fortolkes som træfsikkerhed.

## 4. Foreslået forsøg: virksomhedsbeslutning oven på S2 uden nyt system

1. Indlæs relevant V1-regelversion, sagskontekst og eksisterende strukturerede felter. Evaluer relevante regler og mangler; chat er blot input/kommunikation, ikke fri beslutning.
2. Ved hvert svar: udled/registrér kildestatus; beregn foreløbige scores med deterministisk regnestykke. Spørg kun om information, som kan ændre næste beslutning, herunder den kommercielle væsentlighed når relevant (ikke beløbsgæt).
3. Internt, hold tre ting adskilt: A) potentiel patientskade/faglig triage, B) om fakta er tilstrækkelige, C) forretningsmæssig egnethed og mulig samarbejdsform (ukendt indtil belyst). Gem historiske matrixsignaler i separat testfelt, sammen med aktuelle policy-overrides og medarbejderens konklusion. Brug ikke gammel scoregrænse som automatisk accept/afslag eller pris.
4. Afprøv alle brancher med udelukkende syntetiske cases og originale relevante TC-cases: stærk sag med godt belyst højt CV; stærk sag men dokumentmangel; stærk sag med faktisk lavt CV vs ukendt CV; moderat sag; alvorlig sag med uklart behandlingslink; tidligere positiv afgørelse; gamle/uklare tidsforhold; under 18; uklar repræsentation; ingen skade/uden for domæne. Først faste scorevektorer til matrix-/policy-tests, derefter blind kundedialog (caseoplysninger skjult indtil svar; facit ikke tilgængeligt for responder). Faglig reviewer vurderer både faktatilstand, scorer og anbefaling. Brug V1-tests, ikke blot nye konstruerede cases.
5. Uafklarede valg før aktivering: original Excel hvis den kan genfindes, præcis scorefortolkning (overlap, tidligere status, ukendte, afrunding), hvad der er "høj CV" i alle grene, hvordan medarbejder vurderer faktisk arbejdsindsats og samarbejdsform, godkendt prispolitik, juridisk/sikkerhedsmæssige krav og integrationer. Forslag, ikke truffet beslutning.

**Ingen ændring af V1, scorevægte, pris, MitID/samtykke/fuldmagt-gates, produktionsstatus eller geografikrav.** Dokumentet er et review af kendte kilder, ikke en påstand om at hele historikken, Excel-arkets indhold eller alle regler er verificeret og testet.

**Forsøgsopfølgning 29. december 2026:** [TEST-005-RESULT](TEST-005-RESULT.md) dokumenterer 14 faste matrix-/policyvektorer og otte originale V1 TC-filers første kundeturn, inklusive traceability-mangel (dublerede TC-numre). Ingen ny faglig regel eller uafhængig fuld dialogtest.
