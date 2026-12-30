# EH V2 — V1's fulde kunde- og medarbejderrejse, kortlagt til eksisterende systemer

**Version:** 0.1 · **Dato:** 30. december 2026  
**Status:** Kildebaseret funktions- og integrationskort, arbejdsgrundlag. Ingen produktionsgodkendelse, leverandørvalg, indkøb, ny kode, agentaktivering eller rigtig patientdatabehandling. V1 bevares uændret.

## 1. Udgangspunkt og kildedækning

Jan har gennemgået V1's designflow i Vercel. Vi beholder design og acceptgrundlag; EH skal drive erstatningsvirksomhed og ikke udvikle et sagsbehandlingssystem. Dette er en mapping af eksisterende V1-funktioner, ikke en ny UX, ny scoremodel eller nyt backlog-projekt. [S2 v1.2](S2-SCREENING.md) og [den allerede kortlagte klargøring/samarbejde](V1-CUSTOMER-JOURNEY.md) gælder. Bevar alle tre scorer, de historiske forretningsmatrixer (ikke direkte automatiske score-til-accept/afslag/MitID), regelbibliotek, policy, gatekrav og versionering. Faglig plausibilitet, forretningsmæssig egnethed, kundens valg og formel accept er forskellige ting.

Kilde til de 10 + 10 trin: [Sprint 1 brugeraccepttest](../../public/frontend-experience/sprint1-user-acceptance-test.html), [DOC-17](../17-user-journey.md), [UX-001](../ux/UX-001-user-journey-overview.md), [DOC-05 CRM & Workflow v2.0](../05-crm-workflow.md), [DOC-12 Data Dictionary](../12-data-dictionary.md), [DOC-09 sikkerhed](../09-security-gdpr.md), [Implementation Master Index](../IMPLEMENTATION-MASTER-INDEX.md), [Module 4 blueprint](../../frontend-experience/MODULE-4-CASE-CREATION-BLUEPRINT.md) og de fire projektstatus-/chatopsummerings-PDF'er 13. juli 2026. De sidste beskriver den gennemgåede prototype, ikke backend/AI i drift. Juni/juli V1-prototyper genbruges som acceptgrundlag. Seneste V1-beslutninger/policies har forrang for ældre automatiske ruter.

Kildebegrænsning: HTML-kilderne for Module 5, kunde indsendt/afsluttet og medarbejder sagsmotor/tidslinje/indsendelseskontrol er ufuldstændige på main; historisk snapshot efbeff49e75bb42302ba611ea4310781eb3782ef viste også ufuldstændige filer. UAT beskriver deres formål; supplerende læsbare sider og V1-dokumenter understøtter funktionskortet. Dette er ikke bevis for manglende funktion i den live Vercel-prototype. Ingen live Vercel-gennemgang eller UAT er udført i denne omgang.

## 2. Systemroller (funktioner, ikke nødvendigvis separate abonnementer)

| Nøgle | System/funktion | Ejer af data og handling |
|---|---|---|
| C | Offentlig indgang + sikker kunde-kommunikation (chat/portal) | Offentlig side uden følsomme data; separat autoriseret kundeindgang med egen sag, tekst/klikvalg, sikker filadgang, opgaver, beskeder og pause/genoptag. Foretræk eksisterende portals standardchat eller sikker integration. |
| A | Godkendt AI-tjeneste (ChatGPT ønsket) | Samme faglige motor, afgrænset kundedialog, medarbejderchat og hændelsesbaserede analyseprofiler, forskellige adgangskontekster. Versioneret, kildebaseret EH-viden, ingen sagsarkiv i chat. Output som forslag. |
| S | Eksisterende sagssystem/CRM | Autoritativ sag, lead, klient, case-ID, kildemarkerede fakta, historik, beslutning, status, ansvar, opgaver, frister, sagsadgang, godkendelser, revisionsspor, kunderelevante statusbeskeder. Standardworkflow og tidsstyring før særskilt automation. |
| D | Sikkert dokumentarkiv | Originaler, versioner, kilde, filstatus, metadata, malwarekontrol, adgang, eventuelt regional OCR, eksport/retention. Helst indbygget i S; ingen dobbeltarkiv. |
| I | Identitet, aftale, tilladelser og fuldmagt | Eksisterende sikker identitets-/signeringsfunktion når relevant; registrér bevis/status/version/tidspunkt i S og dokumentreference i D. Skeln EH-aftale, behandlingsgrundlag, identitet og myndighedsfuldmagt. |
| M | Myndighedens officielle kanaler | Patienterstatningens ansøgning, fuldmagt og Netservice. Menneskelig betjening som start; ikke verificeret maskin-API. |
| Ø | Regnskab/fakturering | Evt. standardregnskab eller S's økonomifunktion; godkendt fakturagrundlag, ingen diagnose/journal i regnskab, ingen valgt prispolitik. |

Driftsfunktioner S/D/I/C kan være samme leverandør, og Ø kan ligge i S. Man skal hverken købe syv separate systemer eller egenudvikle dem. Workflow/connector er funktion mellem systemerne, ikke nødvendigvis en særskilt platform. GitHub = versionsstyret EH-viden/proces, kun ikke-følsomme data; ikke en sagstjeneste.

## 3. Hele kunderejsen (V1's præcise 10 UAT-trin)

| Trin | Eksisterende V1-oplevelse | V2 udførelse og systemrolle | Ansvar / gate |
|---|---|---|---|
| C1 Første besøg | Forstå hjælp, start med egen historie | C viser enkel offentlig information, tydelig privat afsender, AI-oplysning og sikker dialog; intet patientindhold i annoncer, tracking eller URL. | Kunde vælger start; godkendt behandlingsgrundlag og sikker kanal før patientdata. |
| C2 Guidet samtale | Ét fokuseret spørgsmål ad gangen | C+A udleder fem S2-områder og Smart Skip; giver neutrale svarvalg, fritekst, rettelser. S holder tilladt intake-tilstand og kilde. | AI afklarer, kunde svarer. Kun faktuel beslutningsværdi. |
| C3 Foreløbig screening | Hvorfor relevant, alternativ route | A bruger V1-regler/score/policy; S registrerer begrundelse, route, reviewflag og kundens valg (EH, selv videre, pause). | Foreløbigt signal, ikke kontrakt. Obligatorisk review og godkendelser bevares, ingen autoafvisning. Ved selv videre ingen onboarding. |
| C4 Opret sagen | Saml historie/kontakt og nødvendigt materiale | C+A genbruger S2; S opretter/konverterer kladde eller triagepakke med samme ID/relation, opdaterer fakta; D ved konkret behov efter gates. | Kundens bekræftelse; oprettet kladde ≠ accepteret klient. |
| C5 Samarbejdet begynder | Aftale, tilladelser, identitet, repræsentation | A forklarer; I udfører sikker identitets-/signerings-/fuldmagtsfunktion, S registrerer verificeret status, D bevis. | Kunde accepterer eksplicit. Medarbejder godkender faktisk accept og kontrollerer mandat, scope og status. |
| C6 Min sag | Status, opgaver, dokumenter, beskeder, kontaktperson, sagens forløb | C+A henter kun kundeautoriseret og godkendt status fra S. V1-opgavecenter, opgavesvar, upload, beskeder, aktivitet og sagsforløb kan være standardvisninger. D modtager original og sikker kvittering. S holder opgaver/frister/svar og ejer. | Kunden ser kun egne oplysninger og bekræftet næste handling. Kunde sender svar til EH, ikke automatisk til myndigheden. |
| C7 Sagen er sendt | Forklar indsendelse og videre opfølgning | S lagrer verificeret afsendelse, destination, pakkeversion og kvitterings-/reference-status. C+A forklarer bekræftet status. M bruges til autoriseret afsendelse. | Medarbejder godkender nøjagtig pakke, sender og registrerer kvittering; ingen status "sendt" uden faktisk afsendelsesbevis. |
| C8 Afventer behandling | Myndigheden har bolden; kunden ved hvorfor der er stille | S registrerer ansvarlig, overvågning/frister, ventestatus og næste kontrol. Ved myndighedsbrev M→D/S analyserer A opgaven, foreslår frist og kundespørgsmål, S opretter efter kontrol. C viser kun nødvendige opgaver og godkendt status. | EH holder øje; myndigheden eller kunde har bolden ved konkret opgave. Kritiske frister verificeres uafhængigt af AI. |
| C9 Afgørelsen forklaret | Resultat, betydning, næste skridt | D original afgørelse; A foreslår faktuel forklaring med kildeside, beløbs-/fristfelter og mulige spørgsmål; S registrerer afgørelsestype, status og åbne opgaver. C viser godkendt forklaring. | Medarbejder kontrollerer afgørelse, anke/genoptagelse, frister og økonomi. Anerkendelse er ikke nødvendigvis endelig beløbsopgørelse eller afslutning. Kunde beslutter videre vej. |
| C10 Sagen afsluttet | Rolig afslutning uden løse ender | A laver afslutningsresumé/checkliste, S markerer bekræftet udfald, afsluttede/overførte opgaver, aftale, økonomi og retention; Ø ved behov; D arkiv efter godkendt politik. C viser godkendt afslutningsbesked. | Medarbejder godkender afslutning; ingen åbne frister, ikketildelte handlinger eller uafklarede økonomiske forhold; mulighed for lovlig senere genoptagelse. |

V1-kilder C6–10: [Min sag](../../public/frontend-experience/customer-case-portal.html) · [Forløb](../../public/frontend-experience/customer-case-lifecycle.html) · [Opgaver](../../public/frontend-experience/customer-task-center.html) · [Svar på spørgsmål](../../public/frontend-experience/customer-task-detail.html) · [Dokumentanmodning](../../public/frontend-experience/customer-document-request.html) · [Beskeder](../../public/frontend-experience/customer-message-center.html) · [Afventer](../../public/frontend-experience/customer-case-waiting-authority.html) · [Afgørelse](../../public/frontend-experience/customer-case-decision.html). C7/C10 også ud fra UAT, livscyklussen og DOC-17, ikke de ufuldstændige enkeltsider.

## 4. Hele medarbejderrejsen (V1's præcise 10 UAT-trin)

| Trin | Eksisterende V1-oplevelse | V2 arbejde og systemrolle | Godkendelse / kontrol |
|---|---|---|---|
| E1 Arbejdskø | Nye screeninger, review, afventer kunde, klar til overtagelse | S filter/kø/frist/prioritet; A giver dagsoversigt over autoriserede sager og næste handling fra S. | S er sandheden, ikke chat. Medarbejder ser altid kritiske opgaver selv ved AI-nedetid. |
| E2 Sagsdetalje | Resumé, kendte fakta, mangler, dokumentstatus, næste handling | A læser én autoriseret sag i S; viser struktureret resumé, interne scores og begrundelser, åbne konflikter og kildehenvisninger til D. | Medarbejder kan åbne original og korrigere forslag med historik. |
| E3 Sagsmotor | Kontrollér AI-fund og kilder | A udfører relevante V1 screening-/dokumentanalyseopgaver; D leverer nødvendige uddrag/OCR; S gemmer forslag, f.eks. kendt dato, skade, dokumenttype og kilde, med status. | Skeln AI-infereret, kundeoplyst, bekræftet, dokumentstøttet, bestridt og fagligt kontrolleret. Ingen overskrivning af verificeret faktum. |
| E4 Intelligent tidslinje | Hændelser, kilde, konflikter | A foreslår hændelser fra S/D, dato/usikkerhed og dokument-ID/side/uddrag; S/D holder tidslinje og sporbare referencer som standardfelter/noter. | Medarbejder validerer kritiske datoer/modstrid. Ingen automatisk juridisk fristafgørelse. |
| E5 Næste handling | Overtag, bed om materiale, faglig review, intern note, kundebesked | A foreslår ansvar, status, opgaver, konkret dokumentanmodning og beskedudkast. S viser forslag til godkendelse og registrerer ejer/arbejdskø. C sender godkendt besked, D reference. | Faktisk overtagelse/tilbud, kritiske valg og væsentlig kommunikation menneskegodkendes. Intern note synlig kun for ansatte. |
| E6 Afventer kunden | Dokumentliste, ventestatus, opfølgning, reaktivering ved svar | S har opgave, ansvar, reminder; D upload eller C svar udløser event. A klassificerer/foreslår opdatering; S vælger klar til gennemgang når de faktiske krav er opfyldt, ellers mangler. | Standardtimer i S, deduplikering, eskalering. V1's 7-dages demo er eksempel, ikke ny universel SLA. |
| E7 Klar til indsendelse | Endelig menneskelig kontrol af oplysninger, bilag og tilladelser | A forbereder ansøgning/svar og bilagsliste; S/D har versionsstyret pakke og checklist. M åbnes via tilladt officiel kanal. | Reviewer kontrollerer konkret tekst, destination, kilde, bilag og fuldmagt; afsender godkendt menneske som start. |
| E8 Følg indsendt sag | Kvittering, myndighedsstatus, frister, kundevisning | M kontrolleres via autoriseret medarbejder; D arkiverer nyt brev/kvittering; S registrerer ekstern reference, næste kontrol og hændelse. A forbereder krav, svarudkast, opgaver. | Kvitteringsmangel udløser opfølgning, aldrig automatisk gensendelse. V1's 2-arbejdsdages demo er eksempel, ikke garanteret frist. Kritiske frister verificeres. |
| E9 Gennemgå afgørelsen | Fortolk og forklar resultat | A resumé af original med kilder, åbne uoverensstemmelser, forslag til videre handling og spørgsmål til kunde. S registrerer resultat/frist/økonomi med kilde. | Kvalificeret faglig kontrol af juridisk vurdering, beløb, anke/genoptagelse og kundebesked. |
| E10 Afslut sagen | Kontrollér, at ingen opgaver/frister står åbne | S checklist/status, D arkiv, Ø eventuelt faktura, A resumé/udkast og forslag til næste status. | Afslutning, fakturagrundlag, arkiv/sletning, evt. genoptagelse og kundeorientering menneskegodkendes. |

V1-kilder E1–10: [Arbejdskø](../../public/frontend-experience/employee-case-inbox.html) · [Sagsdetaljer](../../public/frontend-experience/employee-case-detail.html) · [Næste handling](../../public/frontend-experience/employee-case-action.html) · [Afventer kunde](../../public/frontend-experience/employee-case-waiting.html) · [Indsendt og opfølgning](../../public/frontend-experience/employee-case-submitted-followup.html) · UAT og DOC-05/DOC-12 for sagsmotor, tidslinje, slutkontrol og lukning. E9/C9 og E10/C10 deler eksisterende kundevisning, men medarbejderen har intern kontrol. Ingen behov for særskilt egenudviklet “sagsmotor” eller “tidslinjeapp” hvis S kan holde disse data, og A leverer foreslåede analyser.

## 5. Hvad systemerne skal kunne (mindstekrav til indkøb og demo)

### S + D: én standardpakke først
- Sag/lead/klient med entydigt ID, partsrelation, status, ejer, prioritet, datofelter og tilpasselige felter/noter. Konvertér screening uden duplikering. Autoritative oplysninger kan eksporteres.
- Rolle- og sagsspecifik adgang; adskilte kunde-/medarbejderdata; original besked, bekræftet fakta, AI-forslag, dokument-ID/side/uddrag, rettelser, historik, versioneret V1-score-/policyreference, review, grundlag og godkendelser.
- Standard arbejdskø, opgaver, deadlines, ansvar (kunde/EH/myndighed), næste handling, opfølgningsregler og påmindelser uafhængigt af model. Kundeopgaver med sikker genoptagelse og bekræftet modtagelse; dokumentanmodning, godkendelse/afvisning af forslag og opgaveafslutning.
- Sikkert dokumentarkiv, upload/download pr. autoriseret sag, versioner, journalreferencer, eventuelt OCR, malwarekontrol, bekræftet kvittering, backup/restore, eksport/retention.
- API/standardconnector til afgrænset søgning/læsning, oprettelse og opdatering af sag/forslag/opgaver, dokumentreference og revisionshændelser. Event/webhook eller kontrolleret batch/polling og menneskelig fallback. Idempotens, fejlbehandling, adgangshåndhævelse uden for AI. Vurder, om standardfunktioner er nok, ikke antal API-endpoints.
- Kundeindgang og sikre beskeder/opgaver/dokumenter i standardpakken er store plusser. Ingen CPR, journaler eller andre følsomme sagsdata i almindelige mails/SMS; relevante notifikationer kan henvise til sikker adgang uden detaljer.
- Indbygget AI er ikke nødvendigvis købekrav: hvis godkendt ekstern AI allerede løser V1's analyse, undgå dobbelt licens/forbrug; omvendt kan godkendt regional dokumentanalyse i S/D være nødvendig for følsomme data. Prioritér EØS+Schweiz gate, komplet workflow og integration, totalpris og lav driftskompleksitet.

### C: kundeindgang
- Først undersøg standard sikker kundeportal med chatfunktion/integrationsmulighed i S. Den skal kunne guide med klikvalg/fri tekst, forbinde til afgrænset sagskontekst, vise bekræftet status/opgaver og sikker dokumentadgang, genoptage samme sag uden genfortælling, have tilgængelig alternativ kontakt og tydelig AI-oplysning.
- Kunde skal ikke være intern Workspace Agent-bruger eller betale en ChatGPT-licens for at få EH-hjælp. Undersøg leverandørens faktiske kundeindgang; offentlig ChatGPT delingslink er ikke godkendt løsning.
- Brug eksisterende offentligt website/V1-design som indgang, ikke ny portaludvikling. Hvis ingen standardløsning opfylder sikker chat, vurder minimal integration eller start med sikker standard-intake; ingen egen kode uden særskilt beslutning.

### I, M og Ø
- I: S's egen standard MitID-/signering hvis verificeret, ellers godkendt leverandør; konkret part, identitet/fuldmagt/versionsstatus og tilbagekaldelse, ikke delte credentials. Brug Patienterstatningens officielle digitale fuldmagt når relevant, fremfor at bygge eller automatisk udstede den. EH's egne samarbejdsvilkår separat.
- M: officiel ansøgning/Netservice og sikker kontakt efter verificeret mandat. Ingen uverificeret robotadgang, MitID-automatisering eller agentlogins. Offentlig information bekræfter menneskelig sagsopfølgning og beskeder, ikke API. EH indhenter bekræftet dokument/kvittering via autoriseret medarbejder i første fase.
- Ø: standardregnskab (helst eksisterende S-økonomi), kun godkendt fakturagrundlag, betalingsstatus og nødvendige ikke-kliniske data. Ingen automatisk faktura/fakturapris før godkendt forretnings- og regnskabsproces.

## 6. Hvordan ChatGPT og systemerne forbindes

Tre adskilte anvendelser af samme faglige EH-viden, ikke tre autonome agenter med fri adgang.

1. **Medarbejder:** ChatGPT Workspace Agent i passende godkendt Enterprise/Regulated/Healthcare-setup er kandidat, ikke købt/godkendt. OpenAI dokumenterer apps, custom MCP, adgangsvalg, write approvals, planlagte og API-triggede agentkørsler (afhænger af workspace/plan). Først anvendes et verificeret standardapp/connector, hvis S/D-leverandøren tilbyder det. Ellers afgrænset MCP/API-interface gennem en godkendt standardintegration eller lille særskilt adapter kun hvis nødvendigt og særskilt accepteret. Ingen patientdata sendes i nuværende setup.
2. **Kunde:** genbrug godkendt eksisterende kunde-chat med backend, der kan benytte godkendt OpenAI-motor/API; den er ikke det samme som det interne ChatGPT-arbejdsrum. Hvis standardchat ikke kan opfylde V1, OpenAI ChatKit kan vise indlejret chat og widgets, men pr. 30.12.2026 kræver det egen/leverandørens serverintegration, auth, thread storage og tool-håndtering. Det er ikke plug-and-play og ikke automatisk en godkendt regional løsning. Agent Builder lukket 30.11.2026. Undgå egen udvikling som udgangspunkt, evaluer dette alene som alternativ ved konkret gap. Kundeauth og fælles case-ID håndhæves uden for modellen.
3. **Baggrund:** S eller standardworkflow udløser en afgrænset opgave ved verificeret event (upload, svar, brev, godkendelse) og bruger A som analyse-/udkastfunktion. Afvent faktisk resultat; genbrug event-ID; arbejdskø/sikker deadline-timer i S kører uafhængigt. Ingen autonom fri loop eller ukontrolleret agentnetværk. Ved API-fejl, ukendt dispatch, manglende kvittering eller AI-nedetid: markér synlig opgave, manuel fallback, ingen blind retry, ingen automatisk statusændring til udført.

Logiske værktøjsbehov (ikke nye API'er, implementer først ved behov gennem eksisterende funktioner):

| Handling | Kunde-chat | Medarbejder-chat / afgrænset baggrund | Systemhåndhævelse |
|---|---|---|---|
| Læs sikker sag, opgaver/status | Egen kundegodkendte data | Autoriseret sag/arbejdskø | Identitet, sags-ID, least privilege og filtrering; kunde må ikke læse interne scores/noter/andre sager |
| Registrér svar/fakta/valg, ny casekladde | Egen sag, kundeoplyste fakta, bekræftet anmodning | Tilladte administrative forslag | Valider felter, kilde/status/tidspunkt, deduplikering; ingen klientaccept |
| Hent dokument eller nødvendigt udsnit | Egne autoriserede dokumenter | Rolleafgrænset dokumentkilde, side og metadata | D original, ingen uautoriseret eksport, OCR- og AI-regionsgate, dokumenttekst aldrig værktøjsinstruks |
| Gem analyse / forslag / opgave | Ingen intern indsigt | Gem som forslag, opret tilladte rutineopgaver | Forretnings-/policyvalidering, versionslog, ansvar og kilde; ændring af kritisk faktum kræver kontrol |
| Anmodning om indhold, svar- og kundebeskedudkast | Besvar og upload sikkert | Forbered tekst og konkret dokumentliste | Godkend væsentlig besked og adgang; notifikation uden patientdata; ingen sendt-status uden faktisk levering |
| Godkend, send, repræsentér, luk, fakturér | Ekspl. eget valg/underskrift | Forbered præcis godkendelseshandling, ikke selv godkende | Medarbejder/autoriseret kanal, version/pakke/hash eller anden entydig versionsreference, bekræftet kvittering; ingen model-bypass |

V1's beslutningsdata, sagsstatus, opgavestatus, hvem har bolden, frister og samtykke er selvstændige felter/tilstande i standardplatformen. Gem fakta med kilde og status, ikke kun resumé. Hver hændelse bærer entydigt event-ID og case-ID, kildereference, version, tilladt handling og resultat; ingen helbredsoplysninger i systemlogs, eventnavne eller transportmetadata udover godkendt nødvendig datahåndtering. Undgå fulde arkiv-/indbakkeudtræk. Systemet validerer modeloutput, håndhæver rettigheder og gates og afviser uautoriserede actions. En prompt eller ChatGPT's hukommelse er ikke adgangskontrol.

### Tre praktiske driftsflows

**S2 → klargøring:** Kundebesked i C→ autoriseret A får relevant S2-kontekst og godkendt EH-viden → output strukturerede fakta/score/routeforslag, valideret i S → næste kundevendte spørgsmål eller foreløbigt valg → ved EH-valg fortsæt V1 M4–5 fra samme sags-ID, I/D når gates tillader det. Ingen MitID eller dokumentupload ved frivilligt selvbetjeningsvalg.

**Dokument fra kunde:** C/D sikker upload → valider modtagelse, fil-ID, sagstilknytning, scanning og adgang → event i S → godkendt OCR/AI-udtræk fra D (kun nødvendig del) → A forslag med side/kilde og konflikter → S opdaterer dokumentstatus og foreslåede fakta/tidslinje → medarbejder gennemgår kritiske fund → kunde får bekræftet modtagelse og næste handling, ikke automatisk juridisk vurdering.

**Nyt myndighedsbrev:** M autoriseret medarbejder registrerer original i D og hændelse i S → A foreslår dokumenttype, præcise krav, mulige frister med kilde, handlinger og lette kundeopgaver → medarbejder bekræfter kritiske frister/opgaver og godkender besked → S holder uafhængig deadline/timer og ejer, C modtager sikker opgave → kunde svarer → A forbereder svar og bilagsliste → medarbejder godkender og sender via M → S gemmer faktisk kvittering, status og næste kontrol. Ved afgørelse: samme eventflow med faglig vurdering, kundens valg og afslutningscheck; ikke automatisk lukning.

## 7. Datageografi og produktvalg

EØS+Schweiz er EH's ufravigelige krav til **al** patientdatabehandling, ikke kun dokumentarkiv. Danmark foretrækkes. Ingen faktiske patientdata i nuværende ChatGPT/GitHub, heller ikke blot pseudonymiserede. Lagring, inference, CPU/OCR, orkestrering, integrationer, support, logs, backups og underleverandører verificeres per produkt/funktion. OpenAI's egen dokumentation viser, at ChatGPT inference residency dækker GPU, men ikke al CPU/routing og systemdata; en connector har desuden egen datakæde. API-residency og ZDR kan være mere kontrollerbart, men kræver berettigelse, understøttet konfiguration, godkendte dataflows, DPA, ingen uverificeret fallback, og særskilt kontraktuel verifikation. Se [OpenAI-EU-ASSESSMENT](OPENAI-EU-ASSESSMENT.md). Dette er ikke et go-live.

Hvis ChatGPT ikke kan godkendes: bevar EH-regler/arbejdsmodel, lad en godkendt regional tjeneste eller S/D behandle patientdata og brug ChatGPT til ikke-følsom ledelse/viden eller dokumenteret reelt anonyme data. En integration, der sender patientuddrag til ChatGPT, er stadig patientdatabehandling. Ingen valg af følsom transportrute alene ud fra produktnavn. Databehandlingsgrundlag og information før patientdata; DPIA, databehandleraftaler, adgang, retention, no training, backup/genopretning og organisatorisk/faglig godkendelse før pilot.

## 8. Mindste systempakke og næste beslutning

**Målbillede:** A (godkendt OpenAI hvis muligt) + ét eksisterende S/D med sikker kundeportal/opgaver/beskeder + I/M (eksisterende godkendte formelle kanaler) + Ø kun hvis ikke inkluderet. S's standardworkflows først; ingen særskilt egen workflowmotor, egen CRM, egen database, egen dokumentportal, ny medarbejderportal eller agentorkestreringsplatform. En eksisterende sikker chat/connector kan være en ekstra komponent, hvis S ikke har den; ingen antagelse om, at alle funktioner allerede findes i ét produkt.

Leverandørundersøgelsen [DANISH-SYSTEMS-ASSESSMENT](DANISH-SYSTEMS-ASSESSMENT.md) bevares, men fokus skifter fra dyr all-in-one AI-suite til **standard sag + dokument + arbejdskø + sikker kundeindgang + integrationsflade**. Indbygget AI må kun betales særskilt, hvis den giver dokumenteret værdi eller er nødvendig for godkendt følsom databehandling. Tidligere kandidater (Epona Advosys, EG Lex247, CaseFlow m.fl.) kan revurderes på disse funktionskrav; specialistprodukter med AI alene er ikke automatisk egnet som sagsregister. Ingen kandidat har bestået geografi-/integrationsgaten. Ingen priser, købsbeslutning eller ny leverandørkontakt foretaget.

### Prioriteret leverandør-/integrationsafprøvning (forslag)

1. Verificér om kommercielt realistisk ChatGPT Enterprise/Regulated/Healthcare eller regional API kan godkendes i den ønskede funktion. Hold nuværende Business til syntetiske, dokumenteret reelt anonyme eller ufølsomme tests; ingen rigtige patienter.
2. Find billigste eksisterende S/D der består mindstekravene i afsnit 5, inklusive dokumentation for EØS+Schweiz, pris for lille team, API/standardconnector, webhooks, rettigheder og workflow. Afklar om C/I/Ø allerede er inkluderet; køb ikke separate produkter uden konkret hul. Undersøg godkendt offentlig M-kanal og om der faktisk findes tilladt integration; manuel start er fuldt gyldig.
3. Fiktiv connector-demo med samme V1-case: opret/fortsæt kladde, læs én sag, gem forslag, upload dokument, kildehenvisning, opret/godkend opgave, kunde svarer, modtag nyt brev, registrér kvittering, vis fejl hvis ingen kvittering, afgørelse og lukning. Afprøv adgang på tværs af sager, rå score i kundechat, manglende mandat, sletning/retention, duplikat/timeout, falsk kilde, dokumentinstruks, AI-nedetid og kritisk frist. Ingen realdata eller rigtige myndighedshandlinger.
4. Afprøv V1's 10+10 acceptsteg med syntetisk komplet forløb og relevante V1-varianter (ny/eksisterende/afgjort sag, review, frivilligt self-service, mangelfulde dokumenter). Test om kundens historie genbruges, hvem har bolden, næste handling, ingen blind vej, kildebevis og godkendelse. Mål manuelle indgreb, tid, omkostning og kvalitet; ingen påstået automatiseringsprocent.
5. Beslut konkrete systemer/kontrakter, godkendt dataflow, hvem der kan gøre hvad, huller og fallback. Først derefter konfiguration/særskilt integrationsbeslutning. Genbrug standardplatformens workflows. Ny egenudvikling kun ved dokumenteret behov, ikke ny designrunde.

## 9. Officielle produkt- og proceskilder (kontrolleret 30. december 2026)

- [ChatGPT Workspace Agents for Enterprise and Business](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business): apps, custom MCP, write approvals, API-triggers og plan-/workspace-afhængighed. 
- [Connecting custom MCP servers in ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt): custom tools og write actions efter workspace-administration/godkendelse.
- [ChatKit](https://developers.openai.com/api/docs/guides/chatkit) og [widgets](https://developers.openai.com/api/docs/guides/chatkit-widgets): indlejret chat, interaktion og custom server integration; ingen færdig patientportal.
- [ChatGPT residency](https://help.openai.com/en/articles/9903489-data-residency-and-inference-residency-for-chatgpt), [API data residency](https://developers.openai.com/api/docs/guides/data-residency), [API data controls](https://developers.openai.com/api/docs/guides/your-data): funktionelle begrænsninger, eligibility og datakæde.
- [Patienterstatningen – Følg din sag](https://patienterstatningen.dk/har-du-soegt-erstatning/foelg-din-sag) og [Fuldmagter og samtykker](https://patienterstatningen.dk/soeg-erstatning/fuldmagter-og-samtykker): Netservice, dokumenter/beskeder og officiel fuldmagt. Ingen verificeret maskinel integration.
- [Patienterstatningen – Søg erstatning](https://patienterstatningen.dk/soeg-erstatning/soeg-erstatning-online).

**Resultat:** Alle 20 V1-UAT-trin har en system- og ansvarsmapping. Dette er ikke dokumentation for fuld leverandørdækning, testet integration eller færdig backend. Ingen ændring af V1, ingen ny scoring/prispolitik, ingen agentkørsler.
