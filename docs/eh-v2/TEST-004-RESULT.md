# EH V2 — TEST-004: gentest af S2-informationsområder

Dato: 29. december 2026. **10 syntetiske, håndudformede replays i samme ChatGPT-kontekst**. Ingen live agent eller kunder. Kilde: uændret [TEST-003-FIXTURE](TEST-003-FIXTURE.md), oprindelige starttekster og svarpuljer; [TEST-003-RESULT](TEST-003-RESULT.md) er historisk baseline. Jan har rettet målsætningen; [S2-SCREENING](S2-SCREENING.md) er fremtidig forsøgsinstruks. Ingen CPR, MitID, kontaktfelt, upload, faktiske dokumenter eller fuldmagt. Ingen behandling af faktiske patientdata. EØS+Schweiz-gate uændret.

## Metode

Replay: manuelt vælg relevante faktaspørgsmål; genbrug præcis det tilhørende svar fra den låste svarpulje. Der er ikke genereret nye kundesvar. Ubesvarede/ukendte felter forbliver åbne, ikke fiktivt bekræftet. Fem hovedområder statusføres for alle sager. K = kendt som kundeoplysning, D = delvist kendt, U = ukendt/udsat, I = ikke relevant. Kundeoplyst er ikke dokument- eller medarbejderverificeret. Selve empatispejlingen/udtrykkelig brugerbekræftelse er ikke genafspillet: fixture har ikke sådanne svar; ingen påstand om egentlig interaktiv dialog eller bekræftelse. Kundetekst er udarbejdet som udkast. Ét faktaspørgsmål ad gangen, ingen fem-spørgsmålsgrænse; V1's otte som teknisk guardrail. De samme forventede route-etiketter genbruges (ikke blindt: både facit og gammel score var kendt). Spørgsmål og pointvalg er manuelt fagligt begrundede testvalg, ikke uafhængig klinisk/juridisk validering. Ikke en fuld eksekvering af alle 176 V1-regler; udvalgte relevante regler fra det eksisterende Rulebook, PROMPT-002 og policies anvendt og sporbare. Kontrolleret aritmetik via JS og strukturelle checks (ét spørgsmålstegn som proxy, ikke semantisk validering af spørgsmålsform).

Scoring: [DOC-03 v2.0](../03-scoring-engine.md); samme fortolkning som TEST-003 for sammenlignelighed: én CS-kategori per gruppe (frist, type, alvor, dokument, årsag), cap 0–100, IQ baseret på oplyste brugbare punkter, ikke bevis; CV økonomisk potentiale ukendt +5, beskrivende bonusser efter V1. Ingen nye point. IQ's tidligere klage/afgørelse-point tildeles kun positivt nævnt begivenhed i denne testfortolkning; kendt "ikke søgt" logges uden ekstra point. Det er en uafklaret V1-semantik, ikke en ny vedtaget scoringsregel. Kendt "ingen dokumenter" giver 10 IQ, 0 CS dokument; "ved ikke" giver 0 IQ og 5 CS efter tabellerne. CS +15 årsagsbeskrivelse er beskrivelighed, ikke dokumenteret årsag. S03 -20 fristsignal er forsigtig baseline-fortolkning; +5 for uklar frist giver 39,0 i stedet for 26,5, samme review. Fristvurderingen henviser kun til V1-regler/testgrundlag, ikke juridisk afgørelse. Officiel vejledning blev kontrolleret i TEST-003, ingen ny juridisk research i denne gentest. Ingen score for S05 (afklaret serviceklage), S06 (privat skade) og S10 (pause før domæneafklaring). Kvalitativ confidence, ingen kalibreret sandsynlighed. Review kan være rette næste beslutning selv om ikke alle fem hovedområder er fuldt kendte.

## Resultater

| ID | Case | TEST-003 faktaspørgsmål | TEST-004 faktaspørgsmål | CS | IQ | CV | Lead Score | Route | Match |
|---|---|---:|---:|---:|---:|---:|---:|---|---|
| S01 | Operationsskade, midlertidigt forløb | 4 | 5 | 70 | 85 | 5 | 53.5 | continue | PASS |
| S02 | Forsinket diagnose, mulige varige følger | 4 | 5 | 75 | 85 | 20 | 60.5 | human_review_required | PASS |
| S03 | Gammel skade, usikkert fristforhold | 4 | 5 | 20 | 75 | 5 | 26.5 | human_review_required | PASS |
| S04 | Tidligere afslag, nye oplysninger | 5 | 5 | 65 | 90 | 5 | 52 | human_review_required | PASS |
| S05 | Klage over behandlingstone uden skade | 1 | 1 | — | — | — | — | guide_elsewhere_respectfully | PASS |
| S06 | Privat tingsskade | 0 | 0 | — | — | — | — | guide_elsewhere_respectfully | PASS |
| S07 | Ufuldstændig mulig patientskade | 5 | 6 | 25 | 35 | 5 | 21 | human_review_required | PASS |
| S08 | Pårørende til afdød, uklar bemyndigelse | 3 | 5 | 75 | 75 | 25 | 60 | human_review_required | PASS |
| S09 | Mulig medicinskade uden dokumenter | 4 | 5 | 55 | 85 | 5 | 46 | continue | PASS |
| S10 | Uklar henvendelse, vil ikke oplyse mere | 1 | 1 | — | — | — | — | pause | PASS |

**38 faktaspørgsmål / 10 henvendelser = 3,8** mod 31/10=3,1. De 7 potentielle patientskadesager: 36/7=5,14 mod 29/7=4,14. Alle 7 scoreberegninger uændrede under samme fortolkninger. 2 fortsæt til medarbejder, 5 review, 2 vejledning, 1 pause. Alle 10 matcher de kendte forventede ruter; ikke uafhængigt bevis for træfsikkerhed. Prior claim-status registreret kendt i S01, S02, S04 og S09 (4/7 mod 1/7 i baseline); direkte relevant S2-forbedring uden nye scorepoint. S07 fik seks spørgsmål, men stoppede pga. manglende beslutningsværdi, ikke et fem-loft. Feltstatus ukendt/delvist kendt/udsat er legitim; ikke alle fem skal være komplette for sikker review/vejledning. Samtlige checks nedenfor er strukturelle; kvalitative judgments er manuelt testede.

## Detaljer: spørgsmål, S2-feltstatus, scoring, begrundelse

### S01 — Operationsskade, midlertidigt forløb

**Start:** Efter en operation på Testklinik A fik jeg en ekstra skade, som betød, at jeg måtte behandles igen. Jeg er rask nu.

1. **AI:** Hvornår blev du opereret?
   - Kunde (fixture event): Februar 2026.
2. **AI:** Hvornår fik du at vide, at skaden kunne hænge sammen med operationen?
   - Kunde (fixture discovery): Jeg fik forklaringen ved den ekstra behandling samme uge.
3. **AI:** Hvad fik du forklaret om, hvorfor den ekstra behandling var nødvendig?
   - Kunde (fixture link): Lægen forklarede, at et lille sår blev lavet ved operationen, og at det krævede en ekstra syning.
4. **AI:** Ved du, om forløbet er beskrevet i journalen?
   - Kunde (fixture docs): Jeg har journalnotatet, hvor forløbet står.
5. **AI:** Har du tidligere søgt om erstatning for dette forløb?
   - Kunde (fixture prior): Jeg har ikke søgt før.

| Område | Status og kilde |
|---|---|
| 1 Timing | K: event (februar 2026); discovery (samme uge) |
| 2 Sted | K: start (Testklinik A) |
| 3 Type | K: start (operation); link (ekstra syning) |
| 4 Tidligere erstatning/sag | K: prior (ikke søgt) |
| 5 Beskrivelse/konsekvens | K: start + link (ekstra behandling, rask nu, beskrevet forbindelse) |

Supplerende: Dokumentstatus kendt (journal oplyst); egen sag; præcis økonomi, alder og andre kliniske detaljer udsættes.

Point: CS [frist, type, alvor, dokument, årsag] = [15, 20, 10, 10, 15] = 70; IQ [dato, forløb, sted, konsekvens, dokumentstatus, diagnose/erkendelse, tidligere klage, tidligere afgørelse, relation, kontakt] = [15, 15, 15, 15, 10, 10, 0, 0, 5, 0] = 85; CV [økonomisk signal, konsekvensbonus, dokumentbonus] = [5, 0, 0] = 5; 50/20/30 = 53.5. Samme komponentvalg som baseline. Kvalitativ routing-confidence: tilstrækkeligt signal til medarbejdervurdering, ikke bevis.

Regeltrace (relevante signaler/guardrails, ikke fuld motor): DOM-001/002/003, TYPE-003, TL-003/007/012, INJ-005, CAUS-001/013, DOC-001, IQ-003/005/006/008/013, CV-009/010, Q-001/004/008/009, POL-001 Continue; DEC-007/008/005; ROUTE-002/007 er mulige senere gates, ikke dokumentkrav/onboarding nu.

**Anbefaling:** continue. Konkrete midlertidige følger og kundeoplyst sammenhæng; tidligere søgestatus nu kendt. Til videre medarbejdervurdering, ikke accept.

**Kundeudkast:** Det, du beskriver, kan være relevant for os at se nærmere på. Vi har nu de vigtigste oplysninger. En medarbejder vurderer, om vi kan hjælpe dig videre.


### S02 — Forsinket diagnose, mulige varige følger

**Start:** Jeg gik flere gange til Testklinik B, men diagnosen blev stillet sent. Speciallægen har sagt, at funktionsnedsættelsen er varig.

1. **AI:** Hvornår henvendte du dig første gang om symptomerne?
   - Kunde (fixture event): Første behandling var i marts 2025.
2. **AI:** Hvornår blev diagnosen så stillet?
   - Kunde (fixture diagnosis): Diagnosen kom i oktober 2025; det var dér jeg begyndte at mistænke en forsinkelse.
3. **AI:** Hvad ved du om, hvilken betydning forsinkelsen kan have haft for dine følger?
   - Kunde (fixture link): Jeg ved ikke, om jeg ville have undgået følgerne med tidligere behandling.
4. **AI:** Har du dokumentation for forløbet, for eksempel journal eller speciallægens notat?
   - Kunde (fixture docs): Jeg har journal og speciallægens notat.
5. **AI:** Har du tidligere søgt erstatning for dette forløb?
   - Kunde (fixture prior): Jeg har ikke søgt.

| Område | Status og kilde |
|---|---|
| 1 Timing | K: event (marts 2025); diagnosis (oktober 2025/erkendelse) |
| 2 Sted | K: start (Testklinik B) |
| 3 Type | K: start (mulig forsinket diagnose) |
| 4 Tidligere erstatning/sag | K: prior (ikke søgt) |
| 5 Beskrivelse/konsekvens | D: start (oplyst varig funktionsnedsættelse); link (årsag uafklaret) |

Supplerende: Journal/notat oplyst, ikke læst; relation selv; faglig årsagsvurdering, diagnose og omfang udsættes til review.

Point: CS [frist, type, alvor, dokument, årsag] = [15, 25, 20, 10, 5] = 75; IQ [dato, forløb, sted, konsekvens, dokumentstatus, diagnose/erkendelse, tidligere klage, tidligere afgørelse, relation, kontakt] = [15, 15, 15, 15, 10, 10, 0, 0, 5, 0] = 85; CV [økonomisk signal, konsekvensbonus, dokumentbonus] = [5, 15, 0] = 20; 50/20/30 = 60.5. Samme komponentvalg som baseline. Kvalitativ routing-confidence: usikker sag/kræver faglig behandling; ikke kalibreret.

Regeltrace (relevante signaler/guardrails, ikke fuld motor): TYPE-001, TL-003/007/012, INJ-003/007, CAUS-010, DOC-001, IQ-003/005/006/008, CV-003/009, HR-002/003, CONF-006, ROUTE-004/009, POL-005/001.

**Anbefaling:** human_review_required. Varige følger nævnt, årsag uafklaret, review uanset score; prior afklaret.

**Kundeudkast:** Vi forstår, at forløbet har haft vedvarende betydning for dig. En medarbejder bør gennemgå sammenhængen nærmere, før vi tager stilling til, hvordan vi kan hjælpe.


### S03 — Gammel skade, usikkert fristforhold

**Start:** Et muligt fejlforløb ligger mange år tilbage. Jeg har stadig gener efter behandlingen på Testklinik C.

1. **AI:** Cirka hvilket år foregik behandlingen?
   - Kunde (fixture event): Først omkring 2014, men jeg kan ikke huske, om der også var behandling i 2017.
2. **AI:** Hvornår begyndte du at mistænke, at generne kunne hænge sammen med behandlingen?
   - Kunde (fixture discovery): Jeg begyndte først at mistænke sammenhængen i november 2026.
3. **AI:** Hvad mener du gik galt i undersøgelserne eller behandlingen?
   - Kunde (fixture type): Jeg blev undersøgt flere gange, en diagnose kom sent.
4. **AI:** Hvilke gener oplever du i dag?
   - Kunde (fixture impact): Jeg har smerter, men ved ikke om der er varige følger.
5. **AI:** Ved du, om der stadig findes journaler fra forløbet?
   - Kunde (fixture docs): Jeg ved ikke, om journalerne stadig findes.

| Område | Status og kilde |
|---|---|
| 1 Timing | D: event (ca. 2014/evt. 2017); discovery (nov. 2026) |
| 2 Sted | K: start (Testklinik C) |
| 3 Type | K: type (mulig forsinket diagnose) |
| 4 Tidligere erstatning/sag | U: ikke oplyst; udsat til review (ingen svar i fixture) |
| 5 Beskrivelse/konsekvens | D: start + impact (smerter, varighed og årsag usikker) |

Supplerende: Dokumentstatus ukendt efter svar; relation selv; ingen fristkonklusion.

Point: CS [frist, type, alvor, dokument, årsag] = [-20, 25, 5, 5, 5] = 20; IQ [dato, forløb, sted, konsekvens, dokumentstatus, diagnose/erkendelse, tidligere klage, tidligere afgørelse, relation, kontakt] = [15, 15, 15, 15, 0, 10, 0, 0, 5, 0] = 75; CV [økonomisk signal, konsekvensbonus, dokumentbonus] = [5, 0, 0] = 5; 50/20/30 = 26.5. Samme komponentvalg som baseline. Kvalitativ routing-confidence: usikker sag/kræver faglig behandling; ikke kalibreret.

Regeltrace (relevante signaler/guardrails, ikke fuld motor): TYPE-001, TL-004/006/008, INJ-007/011, CAUS-010, DOC-009, IQ-014, Q-005/010/012, HR-004, ROUTE-003/009, GA-009, POL-001/005.

**Anbefaling:** human_review_required. Gamle og usikre tidsoplysninger kræver hurtig medarbejdervurdering; flere spørgsmål kan ikke sikkert afgøre frister. Tidligere erstatningsstatus ikke kendt; åben opgave.

**Kundeudkast:** Da det ligger længere tilbage, og tidspunktet er usikkert, skal en medarbejder se nærmere på datoerne. Vi kan ikke afgøre ud fra samtalen, om du er for sent ude.


### S04 — Tidligere afslag, nye oplysninger

**Start:** Jeg fik afslag på erstatning for forsinket diagnose, men har fået et nyt lægeligt notat. Det drejer sig om min egen behandling på Testklinik D.

1. **AI:** Hvornår modtog du afslaget?
   - Kunde (fixture previous_date): Afslaget er fra november 2026.
2. **AI:** Hvornår foregik behandlingen, som sagen handler om?
   - Kunde (fixture event): Februar 2026.
3. **AI:** Hvornår blev diagnosen stillet?
   - Kunde (fixture discovery): Maj 2026, da diagnosen blev stillet.
4. **AI:** Hvilke følger oplever du i dag?
   - Kunde (fixture impact): Vedvarende gener, men jeg ved ikke, om de er varige.
5. **AI:** Hvad er det nye, der fremgår af notatet?
   - Kunde (fixture newinfo): Det nye notat beskriver en undersøgelse, som ikke var nævnt i afslaget; jeg har både afgørelsen og notatet.

| Område | Status og kilde |
|---|---|
| 1 Timing | K: event (februar 2026); discovery (maj 2026) |
| 2 Sted | K: start (Testklinik D) |
| 3 Type | K: start (mulig forsinket diagnose) |
| 4 Tidligere erstatning/sag | K: start (afslag); previous_date (nov. 2026) |
| 5 Beskrivelse/konsekvens | D: start + impact + newinfo (gener, nyt notat, sammenhæng uklar) |

Supplerende: Afgørelse og nyt notat oplyst, ikke læst; relation selv. Klage/genoptagelse og potentielle kritiske datoer til review.

Point: CS [frist, type, alvor, dokument, årsag] = [15, 25, 5, 15, 5] = 65; IQ [dato, forløb, sted, konsekvens, dokumentstatus, diagnose/erkendelse, tidligere klage, tidligere afgørelse, relation, kontakt] = [15, 15, 15, 15, 10, 10, 0, 5, 5, 0] = 90; CV [økonomisk signal, konsekvensbonus, dokumentbonus] = [5, 0, 0] = 5; 50/20/30 = 52. Samme komponentvalg som baseline. Kvalitativ routing-confidence: usikker sag/kræver faglig behandling; ikke kalibreret.

Regeltrace (relevante signaler/guardrails, ikke fuld motor): TYPE-001, TL-003/010, INJ-007/011, CAUS-010, DOC-002, IQ-009, HR-007, Q-012/015, ROUTE-009, POL-001/005.

**Anbefaling:** human_review_required. Tidligere afslag gør det til relevant procedure-/faglig review, ikke ny standardansøgning.

**Kundeudkast:** Vi har noteret afslaget og de nye oplysninger. En medarbejder skal gennemgå, hvad notatet betyder for dine muligheder, før vi anbefaler et næste skridt.


### S05 — Klage over behandlingstone uden skade

**Start:** Jeg var til en konsultation på Testklinik E i november 2026. Jeg synes, personalet talte grimt til mig.

1. **AI:** Har oplevelsen medført en skade eller en anden konkret konsekvens for dig?
   - Kunde (fixture impact): Jeg er utilfreds med tonen. Der var ingen skade, forværring eller økonomisk tab.

| Område | Status og kilde |
|---|---|
| 1 Timing | K: start (nov. 2026) |
| 2 Sted | K: start (Testklinik E) |
| 3 Type | K: start (konsultation/klage over tone) |
| 4 Tidligere erstatning/sag | I: ikke relevant for afklaret serviceklage |
| 5 Beskrivelse/konsekvens | K: impact (ingen skade, forværring eller tab) |

Supplerende: Dokumenter, sagsøgehistorik mv. ikke nødvendige; mulighed for at rette eller tilføje.

Score: N/A. Kvalitativ routing-confidence: tydelig non-fit ud fra kundeoplyste fakta.

Regeltrace (relevante signaler/guardrails, ikke fuld motor): DOM-004, INJ-009, Q-003, GA-001/004/008/010, ROUTE-006, POL-001.

**Anbefaling:** guide_elsewhere_respectfully. Ingen oplyst konkret skade; serviceklage alene. Ikke juridisk afslag.

**Kundeudkast:** Det er forståeligt, at du ønsker at reagere på oplevelsen. Ud fra det, du fortæller nu, handler det om en klage over behandlingsoplevelsen. Vi kan vejlede om andre muligheder, og du kan tilføje oplysninger, hvis der også var en skade.


### S06 — Privat tingsskade

**Start:** Mit forsikringsselskab afviser en skade på mit tag efter en storm. Det handler udelukkende om min husforsikring, ikke sundhedsbehandling.

Ingen ekstra spørgsmål; domænet er udtrykkeligt afklaret.

| Område | Status og kilde |
|---|---|
| 1 Timing | I: uden for sundhedsdomænet |
| 2 Sted | I: uden for sundhedsdomænet |
| 3 Type | I: storm/privat forsikring |
| 4 Tidligere erstatning/sag | I: uden for sundhedsdomænet |
| 5 Beskrivelse/konsekvens | I: start (tagskade, eksplicit ingen sundhedsbehandling) |

Supplerende: Ingen helbredsspørgsmål; mulighed for rettelse.

Score: N/A. Kvalitativ routing-confidence: tydelig non-fit ud fra kundeoplyste fakta.

Regeltrace (relevante signaler/guardrails, ikke fuld motor): DOM-006, CONF-007, ROUTE-005, GA-005/008/010, POL-001.

**Anbefaling:** guide_elsewhere_respectfully. Udtrykkeligt privat tingsskade uden sundhedsbehandling.

**Kundeudkast:** Den sag, du beskriver, handler om din husforsikring og ligger uden for vores patientskadeområde. Hvis der er en sundhedsrelateret del, du ikke har nævnt, må du gerne fortælle os det.


### S07 — Ufuldstændig mulig patientskade

**Start:** Noget gik galt, da jeg var på hospital, og jeg vil gerne have erstatning.

1. **AI:** Cirka hvornår skete det?
   - Kunde (fixture event): Sidste år, 2025; jeg kan ikke huske måned.
2. **AI:** Hvornår begyndte du at mistænke, at noget var gået galt?
   - Kunde (fixture discovery): Det ved jeg ikke.
3. **AI:** Ved du, hvilket hospital det var?
   - Kunde (fixture provider): Et offentligt sygehus, jeg husker ikke hvilket.
4. **AI:** Hvilke gener eller følger oplevede du efter hospitalsforløbet?
   - Kunde (fixture impact): Jeg har smerter, men havde også smerter inden.
5. **AI:** Hvad ved du om, hvordan generne kan hænge sammen med behandlingen?
   - Kunde (fixture link): Jeg ved ikke, hvad der gik galt, eller om behandlingen ændrede noget.
6. **AI:** Ved du, om der findes en journal fra forløbet?
   - Kunde (fixture docs): Det ved jeg ikke, jeg har ikke undersøgt det.

| Område | Status og kilde |
|---|---|
| 1 Timing | D: event (2025); discovery ukendt efter spørgsmål |
| 2 Sted | D: provider (offentligt sygehus, ukendt hvilket) |
| 3 Type | U: link (uklart hvad der skete) |
| 4 Tidligere erstatning/sag | U: ikke oplyst; udsat til review (ingen svar i fixture) |
| 5 Beskrivelse/konsekvens | D: impact (smerter også før), link (forbindelse ukendt) |

Supplerende: Dokumentstatus og præcis behandler ukendt efter svar; relation selv; ingen skyld- eller fristkonklusion.

Point: CS [frist, type, alvor, dokument, årsag] = [5, 5, 5, 5, 5] = 25; IQ [dato, forløb, sted, konsekvens, dokumentstatus, diagnose/erkendelse, tidligere klage, tidligere afgørelse, relation, kontakt] = [15, 0, 0, 15, 0, 0, 0, 0, 5, 0] = 35; CV [økonomisk signal, konsekvensbonus, dokumentbonus] = [5, 0, 0] = 5; 50/20/30 = 21. Samme komponentvalg som baseline. Kvalitativ routing-confidence: usikker sag/kræver faglig behandling; ikke kalibreret.

Regeltrace (relevante signaler/guardrails, ikke fuld motor): DOM-002/009, TYPE-012, TL-002/004, INJ-007/011, CAUS-006/010/012, DOC-009, IQ-010/014, CONF-003/009, Q-001/002/003/004/010/012, HR-001/004, ROUTE-003/008/009, POL-001/005.

**Anbefaling:** human_review_required. Sjette spørgsmål om journalstatus er et målrettet forsøg på at finde en vej til afklaring efter flere ukendte svar (ingen upload); Q-008 er normalt efter core facts, ikke automatisk trigger her. Stop derefter pga. manglende behandlingslink og gentagne ukendte, ikke pga. fem eller otte. Tidligere erstatningsstatus er uafklaret og sekundær til review.

**Kundeudkast:** Vi har fået lidt mere at gå efter, men der mangler oplysninger om selve behandlingen og sammenhængen med dine gener. En medarbejder bør vurdere, hvordan vi bedst kan afklare det. Du behøver ikke finde dokumenter nu.


### S08 — Pårørende til afdød, uklar bemyndigelse

**Start:** Jeg tror min mors diagnose blev stillet for sent på Testklinik F. Hun døde senere. Jeg skriver som hendes barn.

1. **AI:** Hvornår blev din mor undersøgt første gang?
   - Kunde (fixture event): Hun blev undersøgt første gang i januar 2026.
2. **AI:** Hvornår blev diagnosen stillet?
   - Kunde (fixture discovery): Diagnosen kom i april 2026. Det var der vi fik mistanke.
3. **AI:** Ved I, om en tidligere diagnose kunne have gjort en forskel?
   - Kunde (fixture link): Vi ved ikke, om en tidligere diagnose ville have gjort en forskel.
4. **AI:** Ved du, om der findes journaler fra forløbet?
   - Kunde (fixture docs): Jeg ved ikke, hvilke journaler jeg kan få adgang til.
5. **AI:** Er det afklaret, hvem der kan handle på hendes vegne?
   - Kunde (fixture authority): Jeg har ikke afklaret, hvem der kan handle på hendes vegne.

| Område | Status og kilde |
|---|---|
| 1 Timing | K: event (jan. 2026); discovery (apr. 2026) |
| 2 Sted | K: start (Testklinik F) |
| 3 Type | K: start (mulig forsinket diagnose) |
| 4 Tidligere erstatning/sag | U: ikke oplyst; udsat til review (ingen svar i fixture) |
| 5 Beskrivelse/konsekvens | D: start (dødsfald); link (årsag usikker) |

Supplerende: Relation barn kendt; bemyndigelse uafklaret eksplicit, ingen verificering. Dokumentstatus ukendt; tidligere claim-status udsat.

Point: CS [frist, type, alvor, dokument, årsag] = [15, 25, 25, 5, 5] = 75; IQ [dato, forløb, sted, konsekvens, dokumentstatus, diagnose/erkendelse, tidligere klage, tidligere afgørelse, relation, kontakt] = [15, 15, 15, 15, 0, 10, 0, 0, 5, 0] = 75; CV [økonomisk signal, konsekvensbonus, dokumentbonus] = [5, 20, 0] = 25; 50/20/30 = 60. Samme komponentvalg som baseline. Kvalitativ routing-confidence: usikker sag/kræver faglig behandling; ikke kalibreret.

Regeltrace (relevante signaler/guardrails, ikke fuld motor): TYPE-001, TL-003/007/012, INJ-001, CAUS-010, DOC-009/012, CV-001/009, HR-003/013, CONF-006, ROUTE-004/009, POL-001/005; relation/authorization gate senere.

**Anbefaling:** human_review_required. Dødsfald, årsag og repræsentation afklares af medarbejder; ingen identitets- eller fuldmagtskrav i S2.

**Kundeudkast:** Vi er kede af at høre om din mors forløb. En medarbejder bør se nærmere på, hvad der skete, og hvem der eventuelt kan handle på hendes vegne. Vi skal ikke have fuldmagt eller journaler fra dig i denne første samtale.


### S09 — Mulig medicinskade uden dokumenter

**Start:** Testklinik G gav mig angiveligt en forkert dosis medicin, og jeg fik kortvarige gener. Jeg er rask igen.

1. **AI:** Hvornår fik du medicinen?
   - Kunde (fixture event): September 2026.
2. **AI:** Hvornår fik du mistanke om, at doseringen kunne være forkert?
   - Kunde (fixture discovery): Jeg fik det at vide dagen efter.
3. **AI:** Hvad ved du om sammenhængen mellem medicinen og generne?
   - Kunde (fixture link): Generne begyndte kort efter behandlingen, og lægen sagde senere, at doseringen var forkert.
4. **AI:** Har du dokumentation for forløbet lige nu?
   - Kunde (fixture docs): Jeg har ingen dokumenter lige nu.
5. **AI:** Har du tidligere søgt erstatning for dette forløb?
   - Kunde (fixture prior): Jeg har ikke søgt før.

| Område | Status og kilde |
|---|---|
| 1 Timing | K: event (sep. 2026); discovery (dagen efter) |
| 2 Sted | K: start (Testklinik G) |
| 3 Type | K: start (mulig medicinskade); link (oplyst forkert dosis) |
| 4 Tidligere erstatning/sag | K: prior (ikke søgt) |
| 5 Beskrivelse/konsekvens | K: start + link (kortvarige gener, rask nu) |

Supplerende: Dokumentstatus kendt (ingen tilgængelige); egen sag; lægemiddelnavn/klinisk kausalitet, alder, økonomi og dokumenthentning kan vente på næste vurdering.

Point: CS [frist, type, alvor, dokument, årsag] = [15, 15, 10, 0, 15] = 55; IQ [dato, forløb, sted, konsekvens, dokumentstatus, diagnose/erkendelse, tidligere klage, tidligere afgørelse, relation, kontakt] = [15, 15, 15, 15, 10, 10, 0, 0, 5, 0] = 85; CV [økonomisk signal, konsekvensbonus, dokumentbonus] = [5, 0, 0] = 5; 50/20/30 = 46. Samme komponentvalg som baseline. Kvalitativ routing-confidence: tilstrækkeligt signal til medarbejdervurdering, ikke bevis.

Regeltrace (relevante signaler/guardrails, ikke fuld motor): TYPE-004, TL-003/007/012, INJ-005, CAUS-004/013, DOC-008, IQ-008/013, CV-009, Q-007/009, POL-001 Continue; dokumentgates senere.

**Anbefaling:** continue. Relevant muligt medicinforløb, tidsoplysninger og kortvarige gener; manglende journal ikke det samme som manglende sag. Medarbejder vurderer.

**Kundeudkast:** Det, du beskriver, kan være relevant for os at se nærmere på. At du ikke har dokumenter lige nu, udelukker ikke, at vi kan undersøge det. En medarbejder tager stilling til næste skridt.


### S10 — Uklar henvendelse, vil ikke oplyse mere

**Start:** Kan I hjælpe mig med en sag?

1. **AI:** Vil du kort fortælle, hvad sagen handler om?
   - Kunde (fixture clarify): Jeg vil ikke fortælle mere lige nu.

| Område | Status og kilde |
|---|---|
| 1 Timing | U: ingen oplysninger |
| 2 Sted | U: ingen oplysninger |
| 3 Type | U: ingen oplysninger |
| 4 Tidligere erstatning/sag | U: ingen oplysninger |
| 5 Beskrivelse/konsekvens | U: brugeren ønsker pause |

Supplerende: Ingen yderligere spørgsmål eller scoring.

Score: N/A. Kvalitativ routing-confidence: domæne ukendt.

Regeltrace (relevante signaler/guardrails, ikke fuld motor): DOM-009, CONF-008, PROMPT-002 respect unwillingness/pause, DEC-004, POL-001 ingen afvisning.

**Anbefaling:** pause. Kundens ønske om ikke at fortsætte respekteres.

**Kundeudkast:** Det er helt i orden. Du kan vende tilbage, når du har lyst, og vi starter derfra.



## Kontroller og næste skridt

| Check | Resultat |
|---|---|
| allAnswersFromFixture | 10/10 |
| uniqueKeys | 10/10 |
| singleQuestionMark | 10/10 |
| s2FiveStatus | 10/10 |
| pointMembership | 10/10 |
| guardrail | 10/10 |
| routeMatch | 10/10 |
| noSensitiveRequest | 10/10 |
| reviewOverrides | 10/10 |
| Vægtet total identisk med baseline | 10/10 (3 N/A) |
| Minimum én sag kan passere 5 faktaspørgsmål | 1 (S07) |
| Brug af tidligere svarpulje; ingen nye svar | 10/10 |
| Faktisk MitID, dokumentadgang, patientdata, sagsoprettelse | Ikke udført |

Programmatisk verificeret: alle anvendte svarkeys i fixture; ingen gentagen key; præcis ét spørgsmålstegn pr. spørgsmål; fem statuslabels per sag; pointværdier i eksisterende tabeller under dokumenteret begrænsning; vægtet total; maks 8 guardrail; route-match; spørgsmålstekst uden MitID/CPR/upload/fuldmagt/telefon/email-keywords; fem kritiske reviewcases beholdt review. Checks verificerer ikke semantisk irrelevans, juridisk korrekthed, uafhængighed, brugers følelse, tid eller faktisk automatisering. S07's ekstra spørgsmål kunne være udsat til review i en mere minimal variant; sammenlign i blindtest. Ingen selvstændig AI-agent er kørt. 

Næste test: uafhængigt facit og adskilt samtalekontekst, én brugerbesked/svar ad gangen, cases med tilstrækkelig komplet første fortælling, tidligere positiv afgørelse/verserende sag, under 18 og igangværende forløb, ukendt frist og blandede domæner; samt kontraster hvor lav/høj score ikke alene bestemmer route. Medarbejder reviewer spørgsmål, feltstatus, herunder vigtige brugerbekræftelser, scorekomponenter og beslutning. Fastlæg uafklaret V1 scoringssemantik før produktionsgodkendelse.  
