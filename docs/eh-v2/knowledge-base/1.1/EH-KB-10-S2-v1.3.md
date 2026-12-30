# EH Knowledge Base 1.1 — tillæg til uændret EH KB 1.0

Kun privat syntetisk test. Original V1-kilder og ni KB 1.0-filer er uændrede. Ingen testfacit; ingen realdata eller liveforbindelse. Dette supplement har forrang for ældre V2-procesbeskrivelser alene på det udtrykkeligt godkendte område og ændrer ikke V1-score, menneskelige reviewtriggere eller sikkerhedsgates.

# SOURCE: docs/eh-v2/S2-SCREENING.md

- Repository: digitalsense-ai/Erstath2026
- Ref: d012d58e763fa35be1f4d8acb1e5da8e93dd93a2
- Original blob: 4b4034d6b2dab42f58339d08f4f69c1d7105ba4d
- Kilde: https://github.com/digitalsense-ai/Erstath2026/blob/d012d58e763fa35be1f4d8acb1e5da8e93dd93a2/docs/eh-v2/S2-SCREENING.md
- Coverage: Fuld fil

<!-- SOURCE LINES 1–75 -->
# EH V2 — S2: første kundedialog og minimums-screening

**Version:** 1.3 (forsøgsgrundlag) · **Dato:** 30. december 2026  
**Beslutning:** Jan har præciseret og godkendt, at S2 er fem oprindelige hovedområder, ikke maks. fem spørgsmål. Den tidligere TEST-003-forudsætning er superseded; historikken bevares. Jan har 30. december 2026 godkendt vejledende svarmuligheder og AI-afklaring før unødvendig medarbejderoverdragelse. Jan har desuden godkendt kundens valg mellem videre hjælp fra EH og selv at fortsætte som det første egentlige beslutningspunkt efter S2. Jan har desuden godkendt v1.3: offentlig kildereference i agenten og særskilt foreløbigt S2-relevanssignal/kundeinteresse versus formel klientaccept/routing. Ingen produktionsgodkendelse.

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
3. Brug Smart Skip og de fem områder som intern dækningsoversigt, ikke som fem skærme. Ét fokuseret spørgsmål ad gangen. Vælg det manglende signal med størst betydning for den foreløbige relevans, især tidsforløb, behandlingskontekst, konsekvens og tidligere sag. Udnyt alle brugbare oplysninger i hvert svar; spørg ikke igen for at få en mere detaljeret version, hvis den ikke ændrer næste beslutning. Acceptér omtrentlige oplysninger. Status per område: kendt (kundeoplyst, ikke verificeret), delvist kendt, ukendt/udsat (med årsag), ikke relevant. Registrér separat bekræftelse/kilde, usikkerhed, rettelser og fremtidig opgave.
4. Afslut første screening tidligt ved et ansvarligt foreløbigt svar (relevant at undersøge / ikke umiddelbart relevant / reelt uafklaret); det er en EH-triage, ikke en juridisk afgørelse eller endeligt tilbud/afslag. De fem områder skal være belyst i det omfang beslutningen kræver det; ukendt eller ikke relevant må ikke opfindes eller gøre et komplet skema til et mål. Manglende oplysninger skal som udgangspunkt afklares af AI med næste relevante spørgsmål, ikke sendes til medarbejder alene fordi et felt eller score er uafklaret. Fortsæt kun, hvis svaret har sandsynlig beslutningsværdi. Stop ved tilstrækkelig information, brugerens pause/ønske om medarbejder, manglende udsigt til afklaring, eller når policy/sikkerhed kræver stop. Markér obligatorisk review straks; indsaml fortsat sikre relevante fakta, hvis det kan ske uden at forsinke/omgå review eller overskride en gate. Ingen væsentlig handling eller endelig accept/afvisning før påkrævet godkendelse. V1 PROMPT-002/Q-011's otte spørgsmål bruges i V2 som observationssignal til at kontrollere friktion og loop, ikke som automatisk kundestop eller review-trigger; dette er en V2-forsøgsændring, som skal valideres. Ved gentagelser/teknisk loop: stop gentagelsen, tilbyd pause eller medarbejder, bevar tilstanden. Sikkerhedsstop og obligatorisk review bevares.
5. Ingen MitID, CPR, fuldmagt, signering, faktiske dokumenter, kontaktfelter eller myndighedskontakt i første screening. Mål er intern triage. Dokumentstatus kan afklares, normalt efter kernedata; undtagelse ved blokkeret afklaring kun hvis status kan åbne en praktisk vej til medarbejderreview.
6. Beregn V1-score efter faktagrundlaget, tillad ukendt; route via policy + review, ikke score alene. Afslut med kort kundevenlig næste handling og internt screeningskort inkl. mangler. Medarbejder godkender faktisk accept, afslag, faglige vurderinger og alle relevante efterfølgende gates. Ingen garanti om erstatning.

### Vejledende svarmuligheder (godkendt 30. december 2026)

Genbrug V1 [DOC-28](../28-ai-guided-screening-flow.md): AI tilbyder få, relevante, lette svarmuligheder direkte i chatten, når det gør det nemmere at svare. Brug f.eks. tidsintervaller eller statusvalg, ikke en statisk formular. Kunden kan altid svare med egne ord, vælge "Ved ikke" eller "Andet / skriv selv", og rette tidligere forståelse. Valg skal være neutrale, ikke antyde et ønsket svar eller retlig konklusion. Brug ikke klikvalg til at tvinge en kompleks historie ind i forkerte kategorier. Et valgt svar er kundeoplyst, ikke verificeret evidens. Ved klart første svar springes både tilsvarende spørgsmål og klikvalg over. Bekræft væsentlig AI-infereret information, ikke alle fakta en ekstra gang. Én meningsfuld beslutning pr. chatbesked; ingen rå tags/scorer. Valg kan kun erstatte indtastning, ikke nødvendige identitets-, samtykke- eller godkendelseshandlinger.

### To adskilte niveauer

S2 = hurtig intern relevansvurdering ud fra fem områder. Uddybning, dokumenter, detaljeret arbejdsevne/økonomi, sagsoprettelse og verificering = næste relevante fase, medmindre en oplysning faktisk er nødvendig for forsvarlig S2-triage. En AI-anbefaling om at gå videre er ikke et tilsagn om samarbejde. Fortsæt samme samtale efter S2, hvor næste gate tillader det; kunden skal ikke genfortælle historien.

### S2-afslutning: kundens valg (godkendt 30. december 2026)

Når den nødvendige information om de fem områder er belyst, anvendes V1's eksisterende regler, scorer, historiske forretningsmatrix, informationskvalitet, confidence og aktuelle V1-policy/review. Hold potentiel faglig relevans adskilt fra EH's forretningsmæssige egnethed. Der er ikke indført nye point, acceptgrænser eller priser. Afklar kun yderligere, hvis det kan ændre det foreløbige næste skridt.

| Situation | Kundeoplevelse og intern handling |
|---|---|
| Relevant nok til at undersøge videre, og EH kan ansvarligt tilbyde næste afklarende trin | Forklar kort, hvorfor forløbet virker relevant, med forbehold. Valg: "Jeg ønsker hjælp fra ErstatningsHjælp", "Jeg ønsker selv at gå videre", "Jeg vil tænke over det". Valget af EH er en tilkendegivelse om videre klargøring/vurdering, ikke en bindende aftale eller accept af repræsentation. |
| Potentielt relevant, men opfylder ikke godkendte EH-samarbejdskriterier | Efter nødvendig godkendelse: forklar, at EH ikke kan tilbyde hjælp ud fra de oplysninger/policy; ikke at kunden ikke kan få erstatning. Vejled om selv at fortsætte eller anden relevant hjælp. Ukendt CV er ikke bevis for lav CV. |
| Mangler afgørende information | Fortsæt AI-dialogen målrettet, hvis kunden kan afklare det. |
| Obligatorisk faglig gennemgang | Bevar reviewflag og blokér afhængige beslutninger; fortsæt kun sikker relevant indsamling hvis policy tillader det. Ingen automatisk afvisning. |
| Klart uden for EH's område | Respektfuld vejledning efter DEC-012/POL-001/002/005; tillad rettelse og efterlev godkendelseskrav. Ingen afgørelse om erstatningsret. |

Ved frivilligt valg af selvbetjening: giv relevant neutral vejledning; ved ny patientskadesag henvis til [Patienterstatningens officielle gratis ansøgningsmulighed](https://patienterstatningen.dk/soeg-erstatning/soeg-erstatning-online) (ved allerede eksisterende sag/afgørelse: vejled til relevant officiel proces, uden automatisk juridisk konklusion). Ingen yderligere onboarding, dokumentanmodning, CPR, MitID, fuldmagt eller pres for EH-samarbejde. Ved pause: forklar hvordan kunden kan fortsætte, uden unødigt kontaktkrav. Bevar kun nødvendige status- og revisionsoplysninger efter godkendt privacy/retention. Adskil kundens frivillige valg fra EH's interne route. Ved valg af EH: genbrug alle indsamlede fakta og fortsæt V1's [Module 4–5-arbejdsgang](V1-CUSTOMER-JOURNEY.md) efter gældende review og gates. Registrér valget og næste handling med kilde/tidspunkt (i forsøg kun fiktivt). Ingen ny automatisering eller formel klientaccept.

### S2 v1.3: relevanssignal, kundevalg og formel route er forskellige beslutninger (godkendt af Jan 30. december 2026)

Det eksisterende femområders-flow og alle V1-regler, scorevægtninger og obligatoriske reviewtriggere bevares. Skeln:

1. **Foreløbig relevans:** På baggrund af de oplysninger kunden allerede har givet, vurder om forløbet virker relevant at undersøge, ikke om kunden juridisk har en erstatningsberettiget skade. Triage kan være foreløbig selv om årsag, varighed, økonomi og formel score/confidence endnu ikke er afklaret. Registrér disse som kundeoplyst/ukendt/udsat med begrundelse, og anvend relevante public-law-referencer i [OFFICIAL-LEGAL-SOURCES](OFFICIAL-LEGAL-SOURCES.md) i det omfang de påvirker forespørgslen.
2. **Kundens frivillige interesse:** Ved ansvarligt foreløbigt relevanssignal, hvor V1-policy/sikkerhed tillader det, præsenter de tre eksisterende valg. Det udtrykker alene ønske om næste tilladte afklaring. Det beslutter ikke EH-fit, accepterer klienten, indgår aftale, giver repræsentationsmandat eller ændrer formel sagsstatus. Hvis en formel beslutning er blokeret, kan ønsket registreres som betinget interesse, hvis policy ikke blokerer dette; kommuniker at næste afhængige beslutning afventer vurdering. Hvis konkret review/sikkerhedsregel blokerer selve kundevalget, forklar det kort og bevar flag; ingen omgåelse.
3. **Formel route og handling:** Før formel accept/afslag, identitet, samtykke, fuldmagt, indsendelse, juridisk konklusion eller anden betydelig handling anvendes de fulde relevante V1 DEC/POL, BRAIN-018 og kontrakter, kildefakta, score og confidence samt krævede godkendelser. En foreløbig positiv interesse er ikke et grønt lys til at springe dem over.

Confidence: BRAIN-016 anviser AI-estimat og kvalitativt op/ned; POL-003 bruger nyere confidencebands og policyhierarkiet har forrang ved konflikt. Registrér begrundelse, evidens, kontekst og usikkerhed; en beregnet/estimeret værdi er ikke en juridisk sandsynlighed. Ingen ny formel, vægt eller selvopfundet tærskel. Hvis et numerisk værdiestimat kan begrundes efter eksisterende V1, mærk det som modelestimat, ikke statistisk kalibreret sandsynlighed. Hvis det ikke kan valideres, er formel route fortsat blokeret; det er ikke i sig selv stop for en uforpligtende, sikker afklaring eller registrering af frivillig interesse. V1's konkrete obligatoriske reviewtriggere gælder stadig og skal markeres straks. Brug ikke et teknisk krav om komplet datakontrakt som en fiktiv, generel reviewer-trigger for enhver manglende S2-oplysning. Spørg kun om det, der kan ændre den næste tilladte beslutning.

For denne version: den offentlige kildepakke er dateret, ikke liveverificeret i agenten. Brug kilde-ID, paragraf, version og kontrolstatus separat fra EH-score. Ved uklar eller ikke-verificeret retskilde: ingen endelig juridisk beslutning; relevant faglig gennemgang, og fortsæt kun tilladt afklaring. Ingen patientdata i offentlige opslag. Ingen produktionsgodkendelse.

## 3. Scoring og beslutningsgrundlag (ikke ny scoremodel)

Genbrug [DOC-03 Scoring Engine v2.0](../03-scoring-engine.md), [Rulebook](../rulebook/RULEBOOK-000-index.md), [BRAIN-020](../ai-case-brain/BRAIN-020-first-50-mvp-rules-catalog.md), [POL-001](../../policies/POL-001-acceptance-policy.md), [POL-002](../../policies/POL-002-routing-policy.md), [POL-005](../../policies/POL-005-human-review-policy.md), DEC-005/006/007/008/009/010/011. Bevar Case Strength 50 %, Information Quality 20 %, Commercial Value 30 %. Score er internt prioriteringssignal, ikke vinderchance, og CV må ikke afgøre alene. Brug seneste V1 decision-/policymodel, ikke superseded direkte A–D score-til-MITID/REJECTED. Ingen nye point for at have udfyldt fem områder. Negative tidligere-søgt svar registreres, men ingen ekstra point i gentestens konservative fortolkning. De uafklarede V1-spørgsmål om pointstabling, negative svar, kategori- og confidencefortolkning forbliver åbne; [gap review](V1-RULES-SCORING-AND-GATES-GAP.md).

Interne routes: continue (forbered medarbejdervurdering), collect_more_information (målrettet), human_review_required (herunder frist, alvorlig skade/død, tidligere afgørelse, uklar bemyndigelse eller lav sikkerhed), guide_elsewhere_respectfully (klar non-fit; tillad rettelse), pause (bruger ønsker at stoppe). Ingen automatisk kundegodkendelse. Ved non-fit eller utilstrækkeligt ukendt domæne: score N/A fremfor opdigtning. 

**Historisk forretningsmatrix og kommerciel vurdering:** Se [V1-REUSE-AND-MATRIX](V1-REUSE-AND-MATRIX.md). Bevar matrixen som dokumenteret business signal, adskilt fra aktiv V1-policy og fra de tre numeriske scorer; ukendt kommercielt potentiale må ikke tolkes som belyst lav værdi. TEST-004 afprøvede ikke den positive samarbejdsgren. Ingen nye point eller automatisk accept/afslag er indført.

## 4. Test og KPI

[TEST-003-FIXTURE](TEST-003-FIXTURE.md) er historisk låst input; [TEST-003-RESULT](TEST-003-RESULT.md) bevaret som fem-spørgsmålsbaseline, ikke fremtidig S2-instruks. [TEST-004-RESULT](TEST-004-RESULT.md) viser gentest med fem områder, ekspliciteret feltstatus, V1-score og policy. Mål: korrekte nødvendige fakta og route, informationstab, unødige/gentagne spørgsmål, korrekt stop, review, ingen følsomme krav eller eksponering af interne scorer. Mål antal faktaspørgsmål, samlet antal kundeturns (inkl. bekræftelser), tid til første foreløbige vurdering, genbrug af kendte oplysninger, unødige detaljespørgsmål, forståelse af svarvalg, beslutningskvalitet og andel review med reel nødvendighed. Antal er observation, ikke en fast kvote; en dialog på mere end otte spørgsmål er et friktionssignal, ikke i sig selv en review-grund. Brug ved senere test samme syntetiske cases, registrér ændrede routes og årsager, og verificér at obligatoriske review/gates ikke omgås. Nye ændringer er endnu ikke gentestet. Separat blind og faglig test er fortsat påkrævet. Geografi og godkendelseskrav er uændrede.

# END SOURCE: docs/eh-v2/S2-SCREENING.md
