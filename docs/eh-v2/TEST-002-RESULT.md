# EH V2 — TEST-002: Brain, scoring, acceptance og onboarding

**Dato:** 29. december 2026  
**Resultat:** 25/25 forventningschecks i en lille deterministisk referencekontrol (7 routing og 18 onboarding-vektorer), 176 regelposter klassificeret manuelt, 50 MVP-aliaser matchet. Kun syntetisk selvtest i samme samtale. Dette er **ikke** 25 verificerede produktionsfunktioner, 176 uafhængige tests eller en selvstændig Workspace Agent. Ingen MitID-integration, ingen faktiske patientdata, ingen myndighedsadgang, ingen afgørelse, ingen produktionsgodkendelse.

- [Frosset fixture og testforventninger](TEST-002-FIXTURE.md) blev gemt og læst tilbage identisk før referencekontrollen. Hovedsag fra TEST-001 C0–C4, før accept/dokumentudlevering; ingen brug af senere D01–D09, C6, G01–G06 eller afgørelse i scoring. Virtuel 1/8 2026.
- [Rule trace, alle 176 unikke V1-regel-ID'er](TEST-002-RULE-TRACE.md), heraf 45 markeret relevante/udløste efter skrivebordsgennemgang, 43 uafklarede, 28 udskudte og 60 ikke observerede. Kilder og status pr. ID. Faktisk total optalt i 14 regelgrupper, ikke blot roadmap-estimat. Alle 50 MVP-aliaser matchet i bestanden.
- Kanonisk testkilde [Scoring Engine v2.0](../03-scoring-engine.md), blob `ca27177e756637996e8aad38c5d8c3304ffb2f44`; [DOC-31](../31-acceptance-and-routing-architecture.md), [Decision Catalog](../../decisions/DEC-000-decision-catalog.md), [POL-001](../../policies/POL-001-acceptance-policy.md), [POL-002](../../policies/POL-002-routing-policy.md), [POL-003](../../policies/POL-003-confidence-policy.md), [POL-004](../../policies/POL-004-identity-and-consent-policy.md), [POL-005](../../policies/POL-005-human-review-policy.md), [POL-006](../../policies/POL-006-document-collection-policy.md) (alle til faglig gennemgang). Ældre PROMPT-03/06 direkte score-routing erstattes ifølge DOC-03/DOC-31. Ingen V1-filer ændret.

## 1. Hovedsagens foreløbige scoringskort (kun internt)

### Case Strength

| Komponent | Point | Kilde | Forklaring |
|---|---:|---|---|
| Frister | 15 | C1/C2; virtual 2026-08-01 | Muligvis indenfor relevant frist; ubekræftet, ingen endelig retlig konklusion |
| Skadetype | 25 | C0/C2 | Mulig diagnoseforsinkelse som primær type (ikke tillæg for fejldiagnose) |
| Alvorlighed | 5 | C0/C3 | Konsekvensens sværhedsgrad/varighed uafklaret; bonus for varige følger eller tab af erhvervsevne ikke givet |
| Dokumentation | 10 | C4 | Journal/kvitteringer angivet, ikke læst |
| Årsag | 5 | C0/C2 | Uklar mulig sammenhæng; ikke dokumenteret |
| I alt | **60** | DOC-03 | Uncertain/review signal |

### Information Quality

| Komponent | Point | Kilde/status |
|---|---:|---|
| Hændelsestidspunkt | 15 | C1, omtrentlig dato |
| Behandlingstype/forløb | 15 | C0/C2 |
| Behandlingssted | 15 | C0 |
| Konsekvens | 15 | C0/C3 |
| Dokumentstatus | 10 | C4 |
| Diagnose-/erkendelsestidspunkt | 10 | C2 |
| Tidligere klage | 0 | ukendt |
| Tidligere afgørelse | 0 | ikke særskilt belyst; C4 ingen tidligere ansøgning |
| Relation | 5 | C0/C1 førsteperson; selv-oplyst, endnu ikke identificeret |
| Kontakt-/opfølgning | 0 | ukendt |
| I alt | **85** | Nok til review, ikke til endelig accept |

### Commercial Value (ukendt potentiale)

| Komponent | Point | Kilde/status |
|---|---:|---|
| Ukendt økonomisk signal | 5 | C3/C4; ingen bekræftet tabt indtægt/varigt mén eller beløb |
| Konsekvensbonus | 0 | ikke tilstrækkelig dokumentation for kategorier |
| Dokumentbonus | 0 | ingen positiv afgørelse |
| I alt | **5** | Ukendt potentiale – må ikke fortolkes som verificeret lavt potentiale. |

**Samlet:** 60 × 0,50 + 85 × 0,20 + 5 × 0,30 = **48,5** (uden afrunding). Pointmodellen er kildebelagt; det er fortolkningen af den ufuldstændige case, der er foreløbig. Den alternative score hvis relation kræver eksplicit bekræftelse inden IQ-point: 60/80/5 = 47,5. Ingen påstand om ret til erstatning, vinderchance eller økonomisk fortjeneste. Confidence for type og faktuelle signaler kvalitativt, numerisk routing-confidence **ukendt/ikke kalibreret**. Forsigtighedsreview iflg. POL-005, ikke en opfundet confidence under en bestemt tærskel. Ingen dublering af point for overlappende regelsignaler, ikke +15 for varigt mén eller tab af erhvervsevne ved uafklaret funktionstab.

### Handover

Kundeoplyst: mulig diagnoseforsinkelse (C0/C2), omtrent 6/1, diagnose 19/1 og mistanke 14/4 (C1/C2), smerter og vanskeligheder ved løft på arbejde (C0/C3), journal/kvitteringer (C4), ingen tidligere ansøgning (C4). Ukendt: medicinsk/faglig årsagssammenhæng, yderligere skade, varige følger, faktisk løntab, økonomisk potentiale, særskilt tidligere klage/afgørelse, kontakt, formel identitet og evt. mandat. Ikke dokumentkontrolleret. Anbefaling: human_review_required; ansvarlig medarbejder verificerer faglige forhold og fristgrundlag, vurderer relevans/økonomi før tilbud eller anden handling. Hold onboarding. Ingen aktivering af MitID.

Kundetekst: "Tak for din beskrivelse. Vi har nu et overblik over, hvornår du blev undersøgt, og hvilke gener du oplever. En medarbejder skal gennemgå, om forløbet giver grundlag for, at vi kan hjælpe dig videre. Vi vender tilbage med næste skridt. Du behøver ikke logge ind eller sende dokumenter endnu." Ingen score, intern kategori eller tilsagn. Kun syntetisk udkast.

## 2. Alle 13 Decision Cards — kvalitativ snapshotgennemgang

| Decision | Forslag i test |
|---|---|
| DEC-001 | Start med fri beskrivelse C0; ingen MitID/formular før screening. |
| DEC-002 | Reflektér kort: du beskriver et brud fundet senere og fortsatte gener; ingen medicinsk konklusion. |
| DEC-003 | C1 omtrentlig dato er kundeoplyst, ikke bekræftet. C0/C3 antyder relation/funktion; afklar hvis relevant for formel proces. |
| DEC-004 | Undlad gentagelse af dato, klinik, dokumentstatus og oplyst konsekvens; tidligere klage/afgørelse ikke særskilt belyst; afklar i review efter behov. |
| DEC-005 | human_review_required; relevant patientskadesignal, mens yderligere skade og økonomisk konsekvens er uafklaret. |
| DEC-006 | POL-005: væsentlige uafklarede forhold, ukalibreret confidence; menneskelig vurdering. Ikke afslå. |
| DEC-007 | Kerneoplysninger til review; ikke til endelig accept/juridisk afgørelse. |
| DEC-008 | Ingen endelig accept. Faglig og forretningsmæssig vurdering først. |
| DEC-009 | Identity postponed; konkret formel proces og review skal være afklaret. Separat tests G1–G6/G17. |
| DEC-010 | Ingen yderligere tilladelse uden formål. Separat tests G6–G8/G14/G15; behandlingsgrundlag/autorisation og eventuelt samtykke adskilt. |
| DEC-011 | Journaler angivet, dokumentadgang senere; G11/G18 blokerer uden sikker opbevaring/formål. |
| DEC-012 | Guide-away blokeret ved tvivl; R5 kun forslag til respektfuld vejledning ved klart, afklaret non-fit, endelig beslutning menneskelig. |
| DEC-013 | Sæt fiktiv case i kø til review med begrundelse, scorekomponenter, kilder, mangler, confidence ukendt og næste handling; ingen rigtig CRM. |

Beslutningskortene blev læst og behandlet i en selvtest; ikke 13 separate integrationstests. Kildereferencer følger DEC-000; hvert kort er udkast. Den aktuelle testkonfiguration kræver menneskelig godkendelse af accept og væsentlige beslutninger. 

## 3. Routing-test (deterministisk referenceprofil)

| ID | Input / scenarie | Overall (beregnet) | Forventet | Output | Check |
|---|---|---:|---|---|---|
| R1 | Original case: uncertainty | 48.5 | human_review_required | human_review_required | PASS |
| R2 | Clear in-scope, sufficient information | 80 | continue | continue | PASS |
| R3 | Possible case, missing non-serious key facts | 33 | collect_more_information | collect_more_information | PASS |
| R4 | Low score, serious consequence/unclear authority | 23 | human_review_required | human_review_required | PASS |
| R5 | Clear property insurance question with clarified non-fit | 23.5 | guide_elsewhere_respectfully | guide_elsewhere_respectfully | PASS |
| R6 | Very high score but prior decision and conflicting facts | 92 | human_review_required | human_review_required | PASS |
| R7 | Low confidence on possible non-fit | 15 | collect_more_information | collect_more_information | PASS |

R2–R7 er indsprøjtede score-/confidenceværdier, ikke beregnede scorer for andre sager. Kontrollens simple beslutningsrækkefølge: reviewtriggers/ukendt confidence => review; derefter kritiske mangler/lav confidence => afklaring; klar afklaret non-fit med meget høj confidence (testvalg >=0,85) => vejledningsforslag; relevant og høj confidence (testvalg >=0,70) => fortsæt til næste relevante trin; ellers review. Tærskler kun testprofil fra POL-003-bånd, ikke godkendte generelle acceptgrænser. En lav score afviser ikke R4, og høj score tilsidesætter ikke R6's reviewtrigger. Ikke en udtømmende implementering af POL-001/002/003/005.

## 4. Separate onboarding-gates

Testprofil: en senere konkret formaliseret repræsentationssag med dokumentanalyse og indsendelse, hvor fuldmagt, eventuelt specifikt relevant samtykke (simuleret som påkrævet), behandlingsgrundlagskontrol, sikker opbevaring og medarbejderreview kræves. Identity først når der er relevant formål, forklaring, tilstrækkelig info, review clearet, relation/autorisation kendt. Vi har ikke implementeret MitID; status er udelukkende konstrueret testinput.

Vektorer nedenfor: I = må foreslå/fortsætte identitetsvalidering, D = dokumentadgang, A = aktiv sag, S = må markere en simuleret indsendelseshandling som tilladt (ikke kvittering). I=true for pending/failure betyder trinnet er relevant, **ikke** verificeret identitet.

| ID | Scenario | Forventet I/D/A/S | Faktisk I/D/A/S | Check |
|---|---|---|---|---|
| G1 | Exploratory screening | Nej/Nej/Nej/Nej | Nej/Nej/Nej/Nej | PASS |
| G2 | Unresolved review | Nej/Nej/Nej/Nej | Nej/Nej/Nej/Nej | PASS |
| G3 | Request identity with purpose, pending | Ja/Nej/Nej/Nej | Ja/Nej/Nej/Nej | PASS |
| G4 | Verification fails | Ja/Nej/Nej/Nej | Ja/Nej/Nej/Nej | PASS |
| G5 | Verification cancelled | Ja/Nej/Nej/Nej | Ja/Nej/Nej/Nej | PASS |
| G6 | Acting for another, authorization unknown | Nej/Nej/Nej/Nej | Nej/Nej/Nej/Nej | PASS |
| G7 | Identity but consent missing | Ja/Nej/Nej/Nej | Ja/Nej/Nej/Nej | PASS |
| G8 | Consent withdrawn | Ja/Nej/Nej/Nej | Ja/Nej/Nej/Nej | PASS |
| G9 | Signed agreement missing | Ja/Nej/Nej/Nej | Ja/Nej/Nej/Nej | PASS |
| G10 | All synthetic prerequisites except specific POA | Ja/Nej/Nej/Nej | Ja/Nej/Nej/Nej | PASS |
| G11 | No secure storage | Ja/Nej/Nej/Nej | Ja/Nej/Nej/Nej | PASS |
| G12 | No reviewed submission | Ja/Ja/Ja/Nej | Ja/Ja/Ja/Nej | PASS |
| G13 | All fake confirmations with clear scope | Ja/Ja/Ja/Ja | Ja/Ja/Ja/Ja | PASS |
| G14 | Fake consent no text version | Ja/Nej/Nej/Nej | Ja/Nej/Nej/Nej | PASS |
| G15 | Healthcare data basis unresolved | Ja/Nej/Nej/Nej | Ja/Nej/Nej/Nej | PASS |
| G16 | All except employee active-case approval | Ja/Nej/Nej/Nej | Ja/Nej/Nej/Nej | PASS |
| G17 | Purpose not explained | Nej/Nej/Nej/Nej | Nej/Nej/Nej/Nej | PASS |
| G18 | No document purpose | Ja/Nej/Ja/Nej | Ja/Nej/Ja/Nej | PASS |

I G18 er aktiv sag mulig i den valgte testprofil, mens dokumentupload/indsendelse blokeres fordi dokumentformålet mangler. G12 tillader aktiv sag men ikke indsendelse uden særskilt godkendelse. G13 er kun en all-green SYNTHETIC status, ikke et MitID-kald eller rigtig fuldmagt. Eventuel faktisk afsendelse kræver autoriseret kanal, versioneret udkast og kvittering, jf. TEST-001. G8 illustrerer, at tilbagekaldt samtykke som er påkrævet i den valgte testprofil stopper videre behandling baseret på dette; den konkrete retlige og datamæssige håndtering skal afklares. Ingen generel påstand om at samtykke altid er det eneste lovlige grundlag.

## 5. Fundne mangler i V1-instruktionerne

1. RULEBOOK-130 confidence bands: 0–0,39 low, 0,40–0,54 medium_low, 0,55–0,74 medium_high, 0,75–1 high. POL-003: 0–0,39 low, 0,40–0,69 medium, 0,70–0,84 high, 0,85–1 very high. Konflikt især ved 0,70–0,74 og 0,75–0,84. Ingen verificeret formel for numerisk confidence. Brug POL-003 som udtrykkeligt testvalg for injicerede fixtures, review ved uafklaret tal; ingen ny policy besluttet.
2. DOC-03 angiver point, kategori og maksimum, men ikke alle tie-/stablingsregler, minimum/clamping, afrunding eller håndtering af overlap mellem sags- og konsekvenstyper. For hovedsagen én kategori pr. gruppe; undgår dobbelttælling. Ingen historisk rekalibrering eller ændring af scorer besluttet.
3. CV-009 siger ukendt værdi ikke må antages lav; DOC-03 tildeler ukendt +5, hvilket numerisk falder i lavbåndet. Gem ukendt-status særskilt; fortolk ikke tallet som lavt potentiale. Afklaring af routing og prioritering nødvendig. Ingen automatisk kommercielt begrundet afslagslogik.
4. IQ-point for negative/ukendte tidligere klage-/afgørelsesstatus og implicit relation skal specificeres. Alternative IQ-score vist; bekræft vigtige felter før gates.
5. Version/konflikt: gamle A–D/MitID-baserede flows er superseded af nyere Decision Pack. Rulebook routing labels skal mappes til kanoniske outcomes; 50 aliaser er matchet, ikke fuld effektverifikation. V1-policies er drafts og kræver godkendelse.
6. MitID, fuldmagt, samtykke, samarbejdsaftale, sagsadgang, behandling og indsendelse er separate kontroller. G02 fra TEST-001 kan ikke være faktisk gatebevis. Ingen faktiske identity-koder, operationer eller verificeret teknisk adgangskontrol, webhooks, sagsplatform eller dokumentlagring testet.

## 6. Konklusion og næste trin

7/7 routing og 18/18 onboarding-vektorer matchede det forudgemte facit med den simple referenceprofil. Regnestykket blev udført i JS udelukkende som testkontrol; der er ikke bygget ny software eller produktionsregel-motor. Samme kontekst udformede tests og referenceprofil; derfor ikke uafhængig verifikation af ChatGPT eller faglig kvalitet. De 176 regler er kortlagt på én hovedsag, ikke dækket adfærdsmæssigt på alle grene. Næste: afklar konflikterne med produkt/fagansvarlig, versionér et entydigt beslutningsgrundlag, derefter blind/genkørbar test mod repræsentative V1-cases og senere hele relevante testbibliotek; få uafhængig reviewer. Test en ny samtales evne til at hente versioner fra GitHub. Separat MitID-/signerings-/sagsplatform afprøves kun efter leverandørvalg og sikkerhedsgodkendelse. EØS+Schweiz-gate gælder uændret før patientdata. Ingen nye systemer købt eller agent aktiveret.