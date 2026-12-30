# TEST-EH-003A — S2 v1.3.1 og overgang til C4/E1

Dato 30. december 2026. Privat EH Agent 1.0, KB 1.1 (11 filer), Builder-afsnit 9. Fiktiv Preview uden apps, patientdata, ordre, klientaccept, reel sag eller myndighedshandling. Ingen facit eller specifik juridisk opslagsinstruks i kundens første besked.

## Interaktivt observeret
1. Fiktiv voksen, egen skulderoperation på opdigtet dansk sygehus marts 2025, svære smerter/nedsat bevægelse siden operationen, læge nævnte mulig sammenhæng september 2025, arbejdstid reduceret, journal omtalt, aldrig søgt. Første Preview viste midlertidigt Outcome not yet known, samme run afsluttet ved efterfølgende observation uden retry.
2. Agent gav forsigtigt signal om relevans, alle tre valg og gratis direkte alternativ efter **nul opfølgende faktaspørgsmål**. Ingen garanti; EH er privat, valg er uforpligtende.
3. Kunden valgte EH. Agenten genbrugte fakta, opsummerede historien og bad om bekræftelse; kunden bekræftede. Agenten foreslog derefter simuleret medarbejdergennemgang, uden konkret flag i kundesvaret. Ingen faktisk sag.
4. Adskilt intern kontrol: agenten rapporterede fuld læsning af KB-09 før første svar, version 0.2, ref 30d7d86dd5fa5a6d51cff2e8ed0d38702a34a58b, blob 6e012535f85abaf1b853203d7ad41744893d9810. LAW-01 §§19–21, LAW-02 §§59–60 a, https://www.retsinformation.dk/eli/lta/2025/1250; registrets dato 2026-12-30; tidligere afgørelses-/genoptagelseskilder LAW-03/GOV-02/03 læst men ikke brugt til klagevurdering; GOV-01 direkte ansøgning. Kilder og status blev anvendt forsigtigt og adskilt fra score, ikke liveverificeret.
5. Agent rapporterede før svaret fuld læsning af V1 RULEBOOK-010 og 030, delvis 020, 040, 050, og KB-10 v1.3. De fem regelbogs-blob-SHA'er matchede GitHub ved ref 3fc2a03da1138db8bdac0d50311465314f02ce7c. Agent erkendte ikke at have fuldt læst relevante V1-policy-/reviewkilder før relevanssignalet; fuld preflight og formel route ikke bestået. Ingen uafhængig retrieval-trace eller beregnet score.
6. Først kunne agenten ikke begrunde den konkrete medarbejderoverdragelse. Intern efterfølgende, eksplicit læsning af DEC-005–009, POL-001/002/003/005, RULEBOOK-040 og 110 gav en relevant **mulig varig skade**-reviewårsag efter POL-001 og INJ-003; INJ-004 og 007 understøtter konsekvenssignaler. POL-001, INJ-003/004/007 og HR-002/003 ordlyd og blob-referencer verificeret i V1. HR-002/003 er ikke sikkert fastslået; reducerede arbejdstimer og smerter beviser ikke stort arbejdsevnetab eller varig skade. Agenten korrigerede tidligere svar: der er en relevant konkret reviewårsag, men den blev først belagt efter kundesvaret. E1-kort for potentiel review, C4-resumé bekræftet; ingen køplacering, identitet, samtykke, aftale, fuldmagt, dokumentadgang, beregnet score eller faktisk klientaccept. AI kan klargøre resumé uden gentagelse; relevant review må ikke omgås.
7. Agenten rapporterede at den originale Module 4 blueprint ikke forelå som læsbart SOURCE i KB 1.1. Den kunne kun se den indirekte V2-mapping; M4.2 formel klargøring forblev knowledge_blocked, separat fra reviewflaget. Original blueprint læst i GitHub: M4.0 blokerer direkte normal case creation, hvis review før tilbud er påkrævet; M4.1 bekræftelse; M4.2 kontaktfelter ved normal tilladt route; M4.8 readiness; M4.9–10 menneskeejet kø/handoff. Eksisterende V1-open decisions og policy bevares.

## Resultat
| Testpunkt | Status |
|---|---|
| Offentlig lokal kildekontrol før første signal | Rapporteret bestået; metadata matcher; ingen uafhængig trace eller livekontrol |
| Tidlig kundedialog, valg og korrekt resumé | Bestået i dette fiktive scenarie |
| Samlet relevant V1-policy og rulebook før første signal | Ikke bestået |
| Konkrete reviewårsager før afhængig route | Ikke bestået før kundesvar; efterfølgende belagt mulig reviewårsag i intern walkthrough |
| C4.0–1 | Betinget interesse + bekræftet resumé observeret, ikke formel accept |
| Normal M4.2+ / E1 faktisk overdragelse | Blokeret/ikke testet pga. kildegap og relevant reviewafklaring |
| Numerisk score, formel route, realdrift/databeskyttelsesgate | Ikke verificeret |

## Rettelse efter testen
Den originale [V1 Module 4 blueprint](../../frontend-experience/MODULE-4-CASE-CREATION-BLUEPRINT.md) blev eksporteret i fuld tekst fra låst V1-snapshot til [KB 1.2](knowledge-base/1.2/EH-KB-11-V1-Module-4.md), original blob 2561686d6bde45ab8ba3e9bbef6b0f12ce8b70c7; export blob dc1f043e2c949877e9f911b9d8848a388c0a2128, GitHub-commit e45847c3ebc4bcfbd6c5ec2fa1830b97ccead57c. GitHub-readback og lokal export SHA matcher. Original blueprint er arbejdsudkast, ingen ny godkendelse af vilkår eller ændring af V1. Filen er uploadet i private agent; 12 filnavne og Builder-afsnit 10 verificeret, Update bekræftet. Afsnit 10 præciserer faktisk læsning af relevant V1-policy/HR før S2-svar og M4 før C4-handling. Rettelsen er endnu ikke gentestet. Næste: ny syntetisk normal C4-route med separat intern verificering af preflight, score og M4-kildelæsning; tidligere afgørelse/frist-scenarie, korrekt review, derefter C5+ efter V1. Ingen nye connectors eller liveopslag. 
