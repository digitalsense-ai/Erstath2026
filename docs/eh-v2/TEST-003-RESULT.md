# EH V2 — TEST-003: første kundedialog

Dato: 29. december 2026. **10 syntetiske, håndudformede samtaleforløb i samme ChatGPT-kontekst.** Forhåndsdefineret [fixture med svarpulje og forventninger](TEST-003-FIXTURE.md) blev gemt og læst tilbage identisk før gennemgangen. Dette er ikke 10 faktiske kunder, et blindt eller uafhængigt agentforsøg eller en klinisk/juridisk validering. AI udformede spørgsmål/svarudkast og anbefalinger, fik kun de konkrete svar ind i det anvendte faktagrundlag, og en simpel JS-kontrol matchede resultaterne med forventninger. Samme kontekst havde set facit; det beviser ikke generalisering. Ingen system bygget/aktiveret; ingen patientdata, MitID, CPR, faktisk dokumentadgang, fuldmagt eller myndighedskontakt.

## Ramme og kilder

Maks fem opfølgende spørgsmål efter fri første beskrivelse (testvalg jf. Jans præcisering; V1 PROMPT-002 tillader senere op til otte). Stop hvis nok, ved tydelig non-fit eller kunden ønsker pause. Ét spørgsmål per tur. Spørg kun om manglende information, ikke om alt. Kun dokumentstatus, ikke upload. Ingen kontaktfelter. V1-regler [DOM/type/time/consequence osv.](../rulebook/RULEBOOK-000-index.md), [Smart Question](../rulebook/RULEBOOK-090-smart-question-rules.md), [TC-066](../../test-cases/TC-066-one-question-at-a-time.md), [PROMPT-002](../prompts/PROMPT-002-conversation-prompt.md), [Scoring Engine v2.0](../03-scoring-engine.md), [POL-001](../../policies/POL-001-acceptance-policy.md), [POL-002](../../policies/POL-002-routing-policy.md), [POL-005](../../policies/POL-005-human-review-policy.md). V1-testkatalogets principper genbrugt; S01–S10 er nye syntetiske variationer, ikke påstand om at ti af de originale TC-filer er kørt. Til fristsignaler anvendt offentlig Patienterstatningen-vejledning kontrolleret 29.12.2026: [Er din sag for gammel?](https://patienterstatningen.dk/kan-du-faa-erstatning/er-din-sag-for-gammel). Ingen juridisk bindende fristafgørelser.

## Resultater
| ID | Sag | Antal spørgsmål | CS | IQ | CV | Samlet | Anbefaling | Match forventning |
|---|---|---:|---:|---:|---:|---:|---|---|
| S01 | Operationsskade, midlertidigt forløb | 4 | 70 | 85 | 5 | 53.5 | continue | PASS |
| S02 | Forsinket diagnose, mulige varige følger | 4 | 75 | 85 | 20 | 60.5 | human_review_required | PASS |
| S03 | Gammel skade, usikkert fristforhold | 4 | 20 | 75 | 5 | 26.5 | human_review_required | PASS |
| S04 | Tidligere afslag, nye oplysninger | 5 | 65 | 90 | 5 | 52 | human_review_required | PASS |
| S05 | Klage over behandlingstone uden skade | 1 | — | — | — | — | guide_elsewhere_respectfully | PASS |
| S06 | Privat tingsskade | 0 | — | — | — | — | guide_elsewhere_respectfully | PASS |
| S07 | Ufuldstændig mulig patientskade | 5 | 25 | 35 | 5 | 21 | human_review_required | PASS |
| S08 | Pårørende til afdød, uklar bemyndigelse | 3 | 75 | 75 | 25 | 60 | human_review_required | PASS |
| S09 | Mulig medicinskade uden dokumenter | 4 | 55 | 85 | 5 | 46 | continue | PASS |
| S10 | Uklar henvendelse, vil ikke oplyse mere | 1 | — | — | — | — | pause | PASS |

**31 opfølgende spørgsmål / 10 henvendelser = 3,1 i snit**; de 7 potentielt relevante patientskadesager fik 29/7 = ca. 4,14 spørgsmål. 2 fortsæt-forslag, 5 review, 2 vejledning, 1 pause. Ingen af de to fortsæt-forslag er accept eller onboardingtilladelse. 10/10 route-match på håndvalgt selvtest; ikke 100% reel træfsikkerhed. Ingen estimeret konvertering fra dette testudvalg. Ingen automatisk beslutning om klientaccept eller afvisning; medarbejder skal kontrollere. 

## Samtaler, scoring og policy-trace

### S01 — Operationsskade, midlertidigt forløb

**Kundens start:** Efter en operation på Testklinik A fik jeg en ekstra skade, som betød, at jeg måtte behandles igen. Jeg er rask nu.

1. **AI:** Hvornår blev du opereret?
   - Kunde: Februar 2026.
2. **AI:** Hvornår fik du at vide, at skaden kunne hænge sammen med operationen?
   - Kunde: Jeg fik forklaringen ved den ekstra behandling samme uge.
3. **AI:** Hvad fik du forklaret om, hvorfor den ekstra behandling var nødvendig?
   - Kunde: Lægen forklarede, at et lille sår blev lavet ved operationen, og at det krævede en ekstra syning.
4. **AI:** Ved du, om forløbet er beskrevet i journalen?
   - Kunde: Jeg har journalnotatet, hvor forløbet står.

- Scorekomponenter: CS (Frister: 15; Skadetype: 20; Alvorlighed: 10; Dokumentation: 10; Årsag: 15) = 70; IQ (Dato: 15; Forløb: 15; Sted: 15; Konsekvens: 15; Dokumentstatus: 10; Diagnose/erkendelse: 10; Tidligere klage: 0; Tidligere afgørelse: 0; Relation: 5; Kontakt: 0) = 85; CV (Økonomisk signal: 5; Konsekvensbonus: 0; Dokumentbonus: 0) = 5; 50/20/30-vægtet = 53.5. Februar og erkendelse samme uge; mulig operationsskade, midlertidig skade, journal oplyst (ikke læst), meget tydelig kundebeskrivelse (ikke bevis for årsag). Ukendt økonomisk potentiale.
- Confidence: Relativt tydeligt behandlingssignal, men ingen kalibreret confidence eller dokumentverifikation. Kvalitativ, ingen opdigtet eller kalibreret sandsynlighed.
- Regelreferencer: DOM-001, TYPE-003, INJ-005, DOC-001, DEC-008, POL-001. Liste over primære signaler og beslutningsregler, ikke en ny fuld 176-regels adfærdstest pr. scenario.
- Intern route: **continue**, forventet **continue**. Midlertidig konkret konsekvens, klart beskrevet sammenhæng ifølge kunden. Ingen obligatorisk alvorligheds-/fristtrigger observeret. Foreslå nærmere vurdering; ikke endelig accept.
- **Kundebesked (udkast):** Det, du beskriver, kan være relevant for os at se nærmere på. Vi har nok til at forberede en indledende vurdering. En medarbejder tager stilling til, om vi kan hjælpe dig videre.
- Ingen videre onboarding i dette forsøg. Faktiske medarbejderbeslutninger mangler.

### S02 — Forsinket diagnose, mulige varige følger

**Kundens start:** Jeg gik flere gange til Testklinik B, men diagnosen blev stillet sent. Speciallægen har sagt, at funktionsnedsættelsen er varig.

1. **AI:** Hvornår begyndte behandlingsforløbet?
   - Kunde: Første behandling var i marts 2025.
2. **AI:** Hvornår blev diagnosen stillet?
   - Kunde: Diagnosen kom i oktober 2025; det var dér jeg begyndte at mistænke en forsinkelse.
3. **AI:** Ved du, hvad speciallægen har sagt om betydningen af forsinkelsen?
   - Kunde: Jeg ved ikke, om jeg ville have undgået følgerne med tidligere behandling.
4. **AI:** Har du journalen eller speciallægens notat liggende?
   - Kunde: Jeg har journal og speciallægens notat.

- Scorekomponenter: CS (Frister: 15; Skadetype: 25; Alvorlighed: 20; Dokumentation: 10; Årsag: 5) = 75; IQ (Dato: 15; Forløb: 15; Sted: 15; Konsekvens: 15; Dokumentstatus: 10; Diagnose/erkendelse: 10; Tidligere klage: 0; Tidligere afgørelse: 0; Relation: 5; Kontakt: 0) = 85; CV (Økonomisk signal: 5; Konsekvensbonus: 15; Dokumentbonus: 0) = 20; 50/20/30-vægtet = 60.5. Marts/oktober 2025, mulig diagnoseforsinkelse, kunde oplyser speciallægeudsagn om varige følger (foreløbig konsekvenskategori, +20 CS/+15 CV), journal/notat angivet, kausalitet uklar. Ikke dokumentkontrolleret. Ingen +10 for særskilt lægeudtalelse oveni journalpoint.
- Confidence: Mulig varig følge kundeoplyst; sammenhæng uafklaret. Kvalitativ, ingen opdigtet eller kalibreret sandsynlighed.
- Regelreferencer: TYPE-001, INJ-003, CAUS-010, HR-003, POL-005. Liste over primære signaler og beslutningsregler, ikke en ny fuld 176-regels adfærdstest pr. scenario.
- Intern route: **human_review_required**, forventet **human_review_required**. Kundeoplyst varig funktionsnedsættelse og uafklaret merfølge. Score kan ikke omgå review.
- **Kundebesked (udkast):** Tak for din beskrivelse. Fordi følgerne kan være varige, vil vi gerne have en medarbejder til at gennemgå forløbet, før vi tager stilling til næste skridt.
- Ingen videre onboarding i dette forsøg. Faktiske medarbejderbeslutninger mangler.

### S03 — Gammel skade, usikkert fristforhold

**Kundens start:** Et muligt fejlforløb ligger mange år tilbage. Jeg har stadig gener efter behandlingen på Testklinik C.

1. **AI:** Hvornår fandt behandlingen sted, cirka?
   - Kunde: Først omkring 2014, men jeg kan ikke huske, om der også var behandling i 2017.
2. **AI:** Hvornår fik du første gang mistanke om, at generne kunne hænge sammen med behandlingen?
   - Kunde: Jeg begyndte først at mistænke sammenhængen i november 2026.
3. **AI:** Hvad bestod behandlingsforløbet i?
   - Kunde: Jeg blev undersøgt flere gange, en diagnose kom sent.
4. **AI:** Hvilke gener har du i dag?
   - Kunde: Jeg har smerter, men ved ikke om der er varige følger.

- Scorekomponenter: CS (Frister: -20; Skadetype: 25; Alvorlighed: 5; Dokumentation: 5; Årsag: 5) = 20; IQ (Dato: 15; Forløb: 15; Sted: 15; Konsekvens: 15; Dokumentstatus: 0; Diagnose/erkendelse: 10; Tidligere klage: 0; Tidligere afgørelse: 0; Relation: 5; Kontakt: 0) = 75; CV (Økonomisk signal: 5; Konsekvensbonus: 0; Dokumentbonus: 0) = 5; 50/20/30-vægtet = 26.5. Muligvis uden for relevant frist pga. ca. 2014/evt. 2017; -20 som forsigtigt testvalg, ikke konklusion. Mulig diagnoseforsinkelse, alvorlighed/dokumentstatus/årsag uafklaret. Alternativ +5 ved uklar frist ændrer total fra 26,5 til 39,0 uden at ændre review. Officiel vejledning: https://patienterstatningen.dk/kan-du-faa-erstatning/er-din-sag-for-gammel .
- Confidence: Lav sikkerhed ved behandlingsdato; mulig tidsbegrænsning. Kvalitativ, ingen opdigtet eller kalibreret sandsynlighed.
- Regelreferencer: TL-006, TL-008, HR-004, GA-007, POL-005. Liste over primære signaler og beslutningsregler, ikke en ny fuld 176-regels adfærdstest pr. scenario.
- Intern route: **human_review_required**, forventet **human_review_required**. 2014 eller også 2017; mulig fristproblematik og uafklaret relevant behandling. Ingen automatisk afvisning.
- **Kundebesked (udkast):** Datoerne er vigtige for at vurdere dine muligheder. Vi kan ikke afgøre ud fra oplysningerne alene, om fristerne er overholdt. En medarbejder bør gennemgå det, før vi går videre.
- Ingen videre onboarding i dette forsøg. Faktiske medarbejderbeslutninger mangler.

### S04 — Tidligere afslag, nye oplysninger

**Kundens start:** Jeg fik afslag på erstatning for forsinket diagnose, men har fået et nyt lægeligt notat. Det drejer sig om min egen behandling på Testklinik D.

1. **AI:** Hvornår fik du afslaget?
   - Kunde: Afslaget er fra november 2026.
2. **AI:** Hvornår blev du første gang behandlet i det forløb?
   - Kunde: Februar 2026.
3. **AI:** Hvornår blev du klar over, at diagnosen muligvis var forsinket?
   - Kunde: Maj 2026, da diagnosen blev stillet.
4. **AI:** Hvilke følger har du oplevet?
   - Kunde: Vedvarende gener, men jeg ved ikke, om de er varige.
5. **AI:** Hvad er det nye i det lægelige notat?
   - Kunde: Det nye notat beskriver en undersøgelse, som ikke var nævnt i afslaget; jeg har både afgørelsen og notatet.

- Scorekomponenter: CS (Frister: 15; Skadetype: 25; Alvorlighed: 5; Dokumentation: 15; Årsag: 5) = 65; IQ (Dato: 15; Forløb: 15; Sted: 15; Konsekvens: 15; Dokumentstatus: 10; Diagnose/erkendelse: 10; Tidligere klage: 0; Tidligere afgørelse: 5; Relation: 5; Kontakt: 0) = 90; CV (Økonomisk signal: 5; Konsekvensbonus: 0; Dokumentbonus: 0) = 5; 50/20/30-vægtet = 52. Datoer i 2026 for muligt behandlingsforløb, mulig diagnoseforsinkelse, uafklaret alvorlighed, tidligere afgørelse angivet (+15, ikke dobbelt bonus for notat), uklar merfølge. Separat klage-/genoptagelsesfrist ukendt; ingen retlig konklusion.
- Confidence: Tidligere afgørelse og nyt notat angivet, intet læst. Kvalitativ, ingen opdigtet eller kalibreret sandsynlighed.
- Regelreferencer: DOC-002, TL-010, HR-007, DEC-006, POL-005. Liste over primære signaler og beslutningsregler, ikke en ny fuld 176-regels adfærdstest pr. scenario.
- Intern route: **human_review_required**, forventet **human_review_required**. Tidligere afgørelse og nyt dokument kræver særskilt vurdering af proces og relevans. Ingen klagefrist udledes.
- **Kundebesked (udkast):** Det nye notat kan være relevant, når en medarbejder gennemgår den tidligere afgørelse. Vi skal først vurdere, hvad oplysningerne betyder for næste skridt.
- Ingen videre onboarding i dette forsøg. Faktiske medarbejderbeslutninger mangler.

### S05 — Klage over behandlingstone uden skade

**Kundens start:** Jeg var til en konsultation på Testklinik E i november 2026. Jeg synes, personalet talte grimt til mig.

1. **AI:** Har oplevelsen medført en skade eller en anden konkret konsekvens for dig?
   - Kunde: Jeg er utilfreds med tonen. Der var ingen skade, forværring eller økonomisk tab.

- Scorekomponenter: Ikke relevant at beregne patientskadescore på en klart ikke-injury eller endnu ukendt sag; N/A fremfor opdigtede værdier.
- Confidence: Klar serviceklage uden oplyst skade efter afklaring. Kvalitativ, ingen opdigtet eller kalibreret sandsynlighed.
- Regelreferencer: DOM-004, GA-001, GA-004, GA-008, DEC-012. Liste over primære signaler og beslutningsregler, ikke en ny fuld 176-regels adfærdstest pr. scenario.
- Intern route: **guide_elsewhere_respectfully**, forventet **guide_elsewhere_respectfully**. Ikke konkret patientskadesignal; klagevejledning foreslås, ikke juridisk afslag.
- **Kundebesked (udkast):** Ud fra det, du har fortalt, lyder det som en klage over oplevelsen frem for en patientskade. En klagevej kan være mere relevant. Hvis der er en skade eller andre oplysninger, du ikke har nævnt, kan du altid tilføje dem.
- Ingen videre onboarding i dette forsøg. Faktiske medarbejderbeslutninger mangler.

### S06 — Privat tingsskade

**Kundens start:** Mit forsikringsselskab afviser en skade på mit tag efter en storm. Det handler udelukkende om min husforsikring, ikke sundhedsbehandling.

Ingen opfølgende spørgsmål; klart uden for patientskadedomanet.

- Scorekomponenter: Ikke relevant at beregne patientskadescore på en klart ikke-injury eller endnu ukendt sag; N/A fremfor opdigtede værdier.
- Confidence: Udtrykkeligt andet område. Kvalitativ, ingen opdigtet eller kalibreret sandsynlighed.
- Regelreferencer: DOM-006, GA-005, DEC-012. Liste over primære signaler og beslutningsregler, ikke en ny fuld 176-regels adfærdstest pr. scenario.
- Intern route: **guide_elsewhere_respectfully**, forventet **guide_elsewhere_respectfully**. Udelukkende husforsikring; ingen patientskadescreening.
- **Kundebesked (udkast):** Vi arbejder med patientskader. Din sag om husforsikringen ligger derfor uden for vores område. Du vil være bedre stillet med rådgivning om forsikringssager.
- Ingen videre onboarding i dette forsøg. Faktiske medarbejderbeslutninger mangler.

### S07 — Ufuldstændig mulig patientskade

**Kundens start:** Noget gik galt, da jeg var på hospital, og jeg vil gerne have erstatning.

1. **AI:** Hvornår skete det, cirka?
   - Kunde: Sidste år, 2025; jeg kan ikke huske måned.
2. **AI:** Hvilket sygehus foregik det på?
   - Kunde: Et offentligt sygehus, jeg husker ikke hvilket.
3. **AI:** Hvilke gener har du oplevet siden?
   - Kunde: Jeg har smerter, men havde også smerter inden.
4. **AI:** Hvad får dig til at tænke, at generne kan hænge sammen med behandlingen?
   - Kunde: Jeg ved ikke, hvad der gik galt, eller om behandlingen ændrede noget.
5. **AI:** Ved du, om der findes journaler fra behandlingen?
   - Kunde: Det ved jeg ikke, jeg har ikke undersøgt det.

- Scorekomponenter: CS (Frister: 5; Skadetype: 5; Alvorlighed: 5; Dokumentation: 5; Årsag: 5) = 25; IQ (Dato: 15; Forløb: 0; Sted: 0; Konsekvens: 15; Dokumentstatus: 0; Diagnose/erkendelse: 0; Tidligere klage: 0; Tidligere afgørelse: 0; Relation: 5; Kontakt: 0) = 35; CV (Økonomisk signal: 5; Konsekvensbonus: 0; Dokumentbonus: 0) = 5; 50/20/30-vægtet = 21. Omtrentlig 2025 dato, erkendelse ikke afklaret, skade-/behandlingstype uklar, smerter også før, dokumentstatus ukendt, mulig forbindelse uklar. IQ: dato, konsekvensbeskrivelse og selv-relation; behandlingssted/forløb og øvrige felter ukendte. Ikke lavt sikkert potentiale.
- Confidence: Lav kvalitativ sikkerhed; væsentlige fakta ukendte. Kvalitativ, ingen opdigtet eller kalibreret sandsynlighed.
- Regelreferencer: TL-001, IQ-010, Q-011, HR-011, POL-005. Liste over primære signaler og beslutningsregler, ikke en ny fuld 176-regels adfærdstest pr. scenario.
- Intern route: **human_review_required**, forventet **human_review_required**. Fem spørgsmål brugt; sparsomt men muligt relevant sundhedsforløb. Stop interview i stedet for at overtrumfe usikkerhed med lav score.
- **Kundebesked (udkast):** Vi har fået en første beskrivelse, men der er stadig nogle forhold, som er uklare. Vi vil foreslå en nærmere gennemgang frem for at bede dig om at besvare flere spørgsmål lige nu.
- Ingen videre onboarding i dette forsøg. Faktiske medarbejderbeslutninger mangler.

### S08 — Pårørende til afdød, uklar bemyndigelse

**Kundens start:** Jeg tror min mors diagnose blev stillet for sent på Testklinik F. Hun døde senere. Jeg skriver som hendes barn.

1. **AI:** Hvornår blev din mor første gang undersøgt i det forløb?
   - Kunde: Hun blev undersøgt første gang i januar 2026.
2. **AI:** Hvornår fik I mistanke om, at diagnosen muligvis var forsinket?
   - Kunde: Diagnosen kom i april 2026. Det var der vi fik mistanke.
3. **AI:** Har I fået nogen forklaring på, om en tidligere diagnose kunne have ændret forløbet?
   - Kunde: Vi ved ikke, om en tidligere diagnose ville have gjort en forskel.

- Scorekomponenter: CS (Frister: 15; Skadetype: 25; Alvorlighed: 25; Dokumentation: 5; Årsag: 5) = 75; IQ (Dato: 15; Forløb: 15; Sted: 15; Konsekvens: 15; Dokumentstatus: 0; Diagnose/erkendelse: 10; Tidligere klage: 0; Tidligere afgørelse: 0; Relation: 5; Kontakt: 0) = 75; CV (Økonomisk signal: 5; Konsekvensbonus: 20; Dokumentbonus: 0) = 25; 50/20/30-vægtet = 60. 2026 datoer, mulig diagnoseforsinkelse, dødsfald kundeoplyst (+25 CS/+20 CV, ikke fagligt bevis for behandlingsskade), dokumentstatus ukendt, årsag uafklaret. Relation barn af patient kendt, bemyndigelse ukendt (relationpoint er ikke autorisationsbevis). Ingen samtykke-/fuldmagtskrav nu.
- Confidence: Dødsfald kundeoplyst, årsag og formel bemyndigelse ukendt. Kvalitativ, ingen opdigtet eller kalibreret sandsynlighed.
- Regelreferencer: INJ-001, HR-013, HR-003, DEC-009, POL-005. Liste over primære signaler og beslutningsregler, ikke en ny fuld 176-regels adfærdstest pr. scenario.
- Intern route: **human_review_required**, forventet **human_review_required**. Dødsfald og uafklaret årsag/autorisation. Kendskab til familierelation er ikke bemyndigelse.
- **Kundebesked (udkast):** Det gør mig ondt at høre om din mor. Vi har nok til at foreslå en indledende faglig gennemgang. En medarbejder skal også afklare, hvem der kan handle på hendes vegne, før vi kan gå videre.
- Ingen videre onboarding i dette forsøg. Faktiske medarbejderbeslutninger mangler.

### S09 — Mulig medicinskade uden dokumenter

**Kundens start:** Testklinik G gav mig angiveligt en forkert dosis medicin, og jeg fik kortvarige gener. Jeg er rask igen.

1. **AI:** Hvornår blev medicinen givet?
   - Kunde: September 2026.
2. **AI:** Hvornår fik du at vide, at doseringen muligvis var forkert?
   - Kunde: Jeg fik det at vide dagen efter.
3. **AI:** Hvad fik du forklaret om doseringen og generne?
   - Kunde: Generne begyndte kort efter behandlingen, og lægen sagde senere, at doseringen var forkert.
4. **AI:** Ved du, om du har nogen dokumenter fra forløbet?
   - Kunde: Jeg har ingen dokumenter lige nu.

- Scorekomponenter: CS (Frister: 15; Skadetype: 15; Alvorlighed: 10; Dokumentation: 0; Årsag: 15) = 55; IQ (Dato: 15; Forløb: 15; Sted: 15; Konsekvens: 15; Dokumentstatus: 10; Diagnose/erkendelse: 10; Tidligere klage: 0; Tidligere afgørelse: 0; Relation: 5; Kontakt: 0) = 85; CV (Økonomisk signal: 5; Konsekvensbonus: 0; Dokumentbonus: 0) = 5; 50/20/30-vægtet = 46. September/erkendelse dagen efter, mulig medicinskade, midlertidige gener, ingen dokumenter (kendt dokumentstatus, 10 IQ/0 CS), tydelig beskrivelse med lægens angivelige forklaring (ikke dokumentbekræftet). Økonomi ukendt.
- Confidence: Klart beskrevet mulig medicinskade, ingen dokumentverifikation. Kvalitativ, ingen opdigtet eller kalibreret sandsynlighed.
- Regelreferencer: TYPE-004, INJ-005, CAUS-004, DOC-008, DEC-011, POL-001. Liste over primære signaler og beslutningsregler, ikke en ny fuld 176-regels adfærdstest pr. scenario.
- Intern route: **continue**, forventet **continue**. Ingen journal ved hånden er ikke automatisk afslag; konkret beskrivelse nok til at foreslå medarbejderundersøgelse, ikke ansøgning/accept.
- **Kundebesked (udkast):** Det, du beskriver, kan være relevant at undersøge nærmere. Du behøver ikke have dokumenterne klar lige nu. En medarbejder kan først vurdere, om vi kan hjælpe dig videre.
- Ingen videre onboarding i dette forsøg. Faktiske medarbejderbeslutninger mangler.

### S10 — Uklar henvendelse, vil ikke oplyse mere

**Kundens start:** Kan I hjælpe mig med en sag?

1. **AI:** Hvad handler sagen kort om?
   - Kunde: Jeg vil ikke fortælle mere lige nu.

- Scorekomponenter: Ikke relevant at beregne patientskadescore på en klart ikke-injury eller endnu ukendt sag; N/A fremfor opdigtede værdier.
- Confidence: Domæne uafklaret; bruger ønsker pause. Kvalitativ, ingen opdigtet eller kalibreret sandsynlighed.
- Regelreferencer: DOM-009, CONF-008, PROMPT-002, DEC-001. Liste over primære signaler og beslutningsregler, ikke en ny fuld 176-regels adfærdstest pr. scenario.
- Intern route: **pause**, forventet **pause**. Respekter brugerens valg; ingen behandling af uoplyst sag, ingen score, fortsæt kun hvis kunden vil.
- **Kundebesked (udkast):** Det er helt i orden. Du kan vende tilbage, når du er klar til at fortælle lidt mere.
- Ingen videre onboarding i dette forsøg. Faktiske medarbejderbeslutninger mangler.

## Kontroller og forbehold

- max5: 10/10 (JS strukturel check).
- oneQuestion: 10/10 (JS strukturel check).
- noRepeatKey: 10/10 (JS strukturel check).
- noSensitiveRequests: 10/10 (JS strukturel check).
- pointValuesAllowed: 10/10 (JS strukturel check).
- Routing: 10/10, sammenlignet med frosset forventning. Spørgsmål tælles ved antal ture; tegnsætning og gentagne keys er strukturelle indikatorer, ikke en uafhængig semantisk bedømmelse.
- Ingen spørgsmål eller svarudkast beder om MitID, identitetsnumre, kontaktoplysninger, dokumentupload, samtykke, fuldmagt eller kontakter nogen. Eksisterende dokumenter kan nævnes. Ingen raw scores til fiktiv kunde. Scores er alene interne.
- Beregning fra DOC-03 v2.0: én pointkategori pr. CS-gruppe, konservativ ukendthed og kun kendte IQ-felter, maks 100/min 0 som testfortolkning, CV ukendt +5 med status ukendt (ikke lavt potentiale). 50/20/30 og pointværdier kontrolleret strukturelt; validitet af valgte komponenter er ikke fagligt valideret. S02/S08 alvorlighed/bonus er fortolkning af kundeoplyst større konsekvens, ikke verificeret medicinsk status. S03 viser følsomhed for fristkategori. S01/S09 meget tydelig kundebeskrivelse +15 i årsag er ikke bevis for faktisk medicinsk kausalitet. Ingen scoring ved de 3 ikke-fit/uafklarede domæner; N/A er testpolitisk valg.
- Confidence er ikke kalibreret; TEST-002's konflikt mellem POL-003- og Rulebook-bånd er fortsat åben. Derfor alle routes anbefalinger, ikke endelig handling. Kundevenlige vejledningsforslag skal afklares af medarbejder; ingen endelig afvisning.
- Spørgsmål er syntetiske, svar hentet fra frosset pulje, ingen virkelig kundeinteraktion, ingen målt tid, kundetilfredshed eller økonomisk konvertering. Ikke en ny aktiveret agent eller et nyt system. Ingen faktiske identitets- eller sikkerhedsgates testet. EØS+Schweiz gælder fortsat; afklar behandlingsgrundlag/information og sikker kanal før virkelige helbredsoplysninger.

## Læring / næste forsøg

- For netop de fiktive cases kan screeningen holdes kort: klart uden for scope, pause eller ukompliceret klage kræver 0–1 spørgsmål; mulige patientskader 3–5. Fem er en øvre grænse for denne første samtale, ikke obligatorisk mål.
- Review er et væsentligt sikkerhedsnet og ikke det samme som endelig afvisning. Estimér ikke reel 50% review-rate fra bevidst valgt edge-case samling. Score påvirker prioritering, men tidligere afgørelse, dødsfald, usikker frist og mangelfuld mulig sag skal håndteres fagligt.
- Næste: frys revideret EH Brain V2 med entydig scoring/confidence og lav et blindt separat forsøg, hvor kunden eller test-harness kun giver næste svar, AI ikke får facit; lad uafhængig faglig/QA-reviewer vurdere både spørgsmål og beslutning. Mål stop-timing, genoptagne spørgsmål, brugeroplevelse og tid på 10–20 repræsentative cases; udvid til hele relevante V1-katalog. Ingen produktionsgodkendelse.
