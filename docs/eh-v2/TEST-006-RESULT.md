# EH V2 — TEST-006: interaktiv S2-dialog og pausepunkt

**Dato:** 29. december 2026  
**Status:** Afsluttet interaktivt rollespil i ChatGPT med bruger som fiktiv kunde, efter forudgående instruktion om udelukkende opdigtede oplysninger. Ikke uafhængig klinisk/juridisk validering. Brugerens svar var ikke kendt af assistenten før hvert svar; ingen på forhånd låst, uafhængig facitliste. Kun én case. Ingen realdrift, faktisk patientjournal, MitID, CPR, fuldmagt, dokumentadgang, kontaktfelter, samarbejdstilbud eller sagsoprettelse. 
**Dataminimering:** Den konkrete hospitalsangivelse og den fulde rå dialog gemmes ikke her. Kun generaliseret rollespilsfakta, scoringskomponenter og metodiske observationer. Ingen faktiske patientoplysninger må behandles i GitHub eller i nuværende miljø. Risiko-/EØS+Schweiz-gate uændret.

## 1. Testforløb

Startbeskrivelse i rollespillet: mulig fejl ved operation for omtrent to år siden med smerter siden. Bruger spiller kunde og svarer én besked ad gangen; ingen facit eller faste scores præsenteret under kundesamtalen. Ingen nye spørgsmål efter stop. 8 opfølgende beskeder (9 spørgsmålstegn, da ét svar havde både hovedspørgsmål og et alternativt præciserende spørgsmål om samme emne); ingen spørgsmålsgentagelse observeret. 

| Tur | Afklaret felt | Generaliseret svar |
|---:|---|---|
| 1 | Behandlingssted | Navngivet hospital |
| 2 | Behandlingstype | Knæoperation |
| 3 | Mistanke om fejl | En anden læge nævnte mulig operationsfejl |
| 4 | Erkendelsestid | Lægens udtalelse omtrent et halvt år tidligere |
| 5 | Konsekvens | Daglige smerter og gangbegrænsning, påvirket arbejde |
| 6 | Arbejdsmæssige konsekvenser | Oplyst nedsat arbejdstid fra fuld tid, med betydelig reduktion |
| 7 | Dokumentstatus | Kundens oplysning om at lægens vurdering står i journalen |
| 8 | Tidligere sag | Ikke tidligere søgt erstatning |

Alle fem S2-områder tilstrækkeligt konkretiseret til ansvarlig **medarbejdergennemgang**, ikke fuld sag/accept. Tidspunkter er omtrentlige; relation selv (kunde beskriver eget forløb). Journal ikke læst; lægens mulige fejlindikation er kundeoplyst, ikke bekræftelse af egentlig fejl/kausalitet. Usikkerhed: præcise datoer og behandlingsdetails, alternative årsager, lægens ordlyd/grundlag, varighed/prognose, konkret løntab/økonomisk potentiale, formel arbejdsevne og dokumentbevis. Ingen antagelse om fastslået varigt mén, formelt tab af erhvervsevne eller konkret erstatning. Ingen retlig fristafgørelse. 

## 2. Score efter eksisterende V1 (samme testfortolkning som TEST-004)

Kilder: [Scoring Engine DOC-03 v2.0](../03-scoring-engine.md), [S2-SCREENING](S2-SCREENING.md), [RULEBOOK-080](../rulebook/RULEBOOK-080-commercial-value-rules.md), [POL-001](../../policies/POL-001-acceptance-policy.md), [V1-REUSE-AND-MATRIX](V1-REUSE-AND-MATRIX.md). Kvalitativ confidence: tilstrækkelig oplysninger om mulig sag og konsekvens til ansvarligt review, men lavere faglig sikkerhed for årsag/økonomisk potentiale, ikke kalibreret sandsynlighed. Anvend eksisterende dokumenterede point med én kategori pr. CS-gruppe. Pointvalg er menneskeligt kontrollerbart, foreløbigt og ikke fagligt valideret.

| CS-komponent | Point | Grundlag |
|---|---:|---|
| Frister | 15 | Muligvis indenfor relevant frist (kundeoplyste relative datoer, ingen bindende fristafgørelse) |
| Skadetype | 20 | Mulig operationsrelateret skade |
| Alvorlighed | 20 | Oplyst begrænset arbejdsevne efter smerter, bruger har reduceret arbejdstid; signal under kategorien "tab af erhvervsevne nævnt", ikke som fagligt fastslået erhvervsevnetab |
| Dokumentation | 10 | Journal oplyst; faglig udtalelse ikke separat pointstabling |
| Årsagssammenhæng | 5 | Uklar; anden læge har ifølge kunden nævnt mulig operationsfejl, men faktisk sammenhæng er ikke belagt |
| **CS** | **70** | |

IQ komponenter: hændelsesdato/periode 15, behandlingstype 15, behandlingssted 15, konsekvens 15, dokumentstatus 10, erkendelsestidspunkt 10, tidligere klage 0, tidligere afgørelse 0, selv-relation 5, kontakt 0. **IQ 85.** Negativ tidligere-sag-status bevares, men tildeles ikke særskilt point i den eksisterende konservative forsøgsfortolkning.

CV: økonomisk potentiale ukendt +5; påvirket arbejdsevne/nedsat tid oplyst giver signal +15 under DOC-03-kategorien "tabt erhvervsevne nævnt"; ingen yderligere bonus for formelt varigt mén, tabt arbejdsfortjeneste eller tidligere medhold, da ikke belyst. **CV 20**. CV-004 (reduceret arbejdsevne), CV-006 (journal signal), CV-009 (ukendt må ikke antages lavt), CV-010 (internt). Reduktion i arbejdstid er konkret men er ikke i sig selv oplysning om konkret løntab, forventet erstatning eller rentabilitet. Det alternative valg +10 ved mere plausibel sammenhæng ville give CS75/Lead 60,5, samme review; CS20/CV15 arbejdsevne-kategorier er scorefortolkning af nedsatte timer, ikke fastslået formelt erhvervsevnetab. Ingen ny regel.

JS-kontrol af summer: CS = 70, IQ = 85, CV = 20; 50/20/30-vægtet **58**. Ingen score er en vinderchance.

## 3. Historisk forretningsmatrix og nyere routing

CS70 ≥70, IQ85 ≥70, CV20 <50 og økonomisk potentiale stadig ukendt. **70/70/50-samarbejdssignal ikke opfyldt.** Historisk CS B-signal; intet fast gebyr eller afvisningssignal ud fra ukendt CV; heller intet automatisk MitID. Internt interessant potentiel sag med konkret arbejdsvirkning, prioriteres til **human_review_required** pga. langvarig, funktions- og arbejdsmæssig konsekvens, mulig alvor/varige følger, usikker årsag, og ufuldstændig økonomisk afklaring. Se POL-001/005, DEC-006/007/008/005, Q-011 teknisk stop. Faglig medarbejder vurderer faktisk samarbejdsmulighed. 
Kundeudkast afsluttede med, at sagen ser relevant ud til nærmere gennemgang af en medarbejder. Interne points, forretningsværdi og beslutningsgrænser blev først vist efter eksplicit afslutning af rollespil.

## 4. Hvad vi lærte — pause som aftalt

- Uafhængigt af svarpuljen (bruger leverede svar ved hver tur) blev alle fem områder dækket; 8 opfølgende ture. Ingen kendt facitliste og én case, så ikke uafhængigt valideret korrekthed eller generalisering. 
- One-question-per-turn afvigelse: tur 3 indeholdt to spørgsmålstegn og et præciserende enten/eller; samme emne men ikke fuld formel compliance. Den første besked anerkendte forløbet, dog ikke separat bekræftelsesrunde af betydningsfulde AI-infererede fakta. Afsluttende spejling er givet uden endnu en ekstra bekræftelsestur; direkte oplyste fakta må ikke markeres dokument- eller medarbejderbekræftede.
- Smart Skip og prioritering observeret: omtrentligt hændelsestidspunkt genbrugt; afklarede behandlingssted, type, mistanke/erkendelse, arbejdsvirkning, dokumentstatus og tidligere sag. Kommerciel værdi stadig ikke fuldt scorebar under nuværende V1-kriterier uden yderligere vurdering, og formel prispolitik er ikke vedtaget. Ingen nye point eller gateændringer.
- TEST-003/004/005/006 bevaret. S2-udvikling **parkeres nu** efter Jans instruktion; ikke erklæret produktionsklar. Ingen ekstra screeningtest startes.

**Næste arbejdsemne ved senere anmodning:** Genbrug V1's eksisterende kunderejser og medarbejderrejser, frem for at genopfinde dem: [DOC-17 User Journey](../17-user-journey.md), [UX-001 User Journey Overview](../ux/UX-001-user-journey-overview.md), [FE-001](../../frontend-experience/FE-001-user-journey.md), [Module 4 Case Creation Blueprint](../../frontend-experience/MODULE-4-CASE-CREATION-BLUEPRINT.md) og [end-to-end prototype](../../public/frontend-experience/end-to-end-journey.html). Bevar senere policy-/identitetsgate-opdateringer fremfor gamle direkte score-til-MitID. Ingen gennemgang/ændring af kunderejser nu.
