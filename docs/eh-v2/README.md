# EH V2 — virksomhedsblueprint

**Version:** 0.9 (arbejdsgrundlag)  
**Dato:** 30. december 2026  
**Status:** ChatGPT-first udviklingsretningen er besluttet af Jan; øvrige designforslag afventer afprøvning og produktionsgodkendelse.

**Seneste opdatering 30. december 2026 — S2 v1.3.1 og KB 1.2:** [TEST-EH-003A](TEST-AGENT-003-S2-V1.3.1-C4-RESULT.md) viste foreløbigt relevanssignal og tre valg efter første fyldestgørende kundebesked, bekræftet resumé i C4. Agent rapporterede offentlig kildekontrol før svar, med matchende kildemetadata, men fuld relevant V1-policy ikke læst før signal. Efterfølgende belagt relevant mulig varig skade-reviewflag og manglende læsbar original Module 4. [KB 1.2](knowledge-base/1.2/README.md) tilføjer original V1 Module 4 i fuld tekst; 12 filnavne og Builder-afsnit 9–10 er gemt og verificeret i EH Agent 1.0. Sidste rettelse endnu ikke gentestet. Næste: afprøv ny normal C4-route og frist/tidligere afgørelse med fuld kilde-/policykontrol før beslutning; fortsæt kun efter V1-gates. Ingen realdata, liveapps, scoreændringer eller produktionsgodkendelse.

**EH Agent 1.0, 30. december 2026:** Jan har godkendt at klargøre én privat ChatGPT Workspace Agent til syntetisk test. [Agentkonfiguration](EH-AGENT-1.0.md) og [versionslåst V1/V2-vidensmanifest](EH-AGENT-1.0-KNOWLEDGE-MANIFEST.md) er gemt. Konfigurationen genbruger V1's 14 regelgrupper, AI Case Brain, DOC-03-scoring, historisk matrix, DEC/POL, alle 20 rejsetrin og V2's S2-præciseringer. [EH Agent 1.0](https://chatgpt.com/agents/a/agt_6b3579d7ded48191b8ebfa7fa1ee3e4a) er nu faktisk oprettet i Digital Sense-workspace, privat for Jan. Builder-instruks er indsat, og T00-startprompt er konfigureret. Tolv referencefiler er gemt (KB 1.0 + 1.1 + 1.2); T00 er afsluttet og delvis verificeret, scripted rejsetest delvist gennemført, C3-valg/route blokeret; ingen automations. Ingen nye connector-rettigheder, live drift, patientdata, tidsplan, indkøb eller ændret forretningslogik.

**GitHub-adgangskontrol, 30. december 2026:** GitHub findes i Workspace Agent-appkataloget. Tilføjelsen blev stoppet før adgang blev tildelt, da appdialogen ikke viste en teknisk repo-/read-only-begrænsning. Read-only kontrol af den eksisterende GitHub-appinstallation viste 8 valgte repositories, inkl. EH, og EH's returnerede bruger-repository-permissions omfatter pull og push. Appens registrerede OAuth-scope-liste var tom (uoplyst, ikke bevis for read-only). Det beviser ikke, at agenten ville få skriverettigheder, men afgrænsningen til kun EH og read-only er ikke dokumenteret. Ingen forbindelse er tilføjet, global adgang er ikke ændret. Ingen ændringer i andre projekter. Anbefalet alternativ: versionslåst, kontrolleret eksport af V1/V2-regler, policy, scoring og rejser som agentviden (ingen sensitive data eller testfacit i kundekonteksten); opdateres eksplicit fra GitHub. Liveforbindelse afventer særskilt demonstrerbar repo-afgrænsning og read-only værktøjsadgang.

**EH Knowledge Base 1.0, 30. december 2026:** [Versionslåst eksport](knowledge-base/1.0/EH-AGENT-1.0-KNOWLEDGE-MANIFEST.md), commit `d32e3d358312cb180568c2b0790d132dd47eaa82`, fra kildesnapshot `3fc2a03da1138db8bdac0d50311465314f02ce7c`. 164 runtime-kandidater fra det oprindelige manifest; 158 komplette Git-blob-verificerede kilder, 2 markerede uddrag og 4 udeladte QA-/eksempelfiler = 160 eksporterede kilder. Alle 19 rulebook-filer/14 grupper, Case Brain, DOC-03, DEC/POL, V2 S2 og V1's 20 rejsetrin er dækket; ingen V1-originaler ændret. Eksporten er maskinelt kontrolleret for typiske identifikatorer og hemmeligheder; det er ikke en fuldstændig manuel persondatavalidering. Ni Markdown-referencefiler er uploadet og gemt i den private agent (bekræftet Update, ingen pending changes). Ingen GitHub-app eller automatisk synkronisering. T00-kildekontrol forsøgt manuelt i Preview uden patient-/sagsdata. UI sluttede med `Outcome not yet known`, uden læsbart svar. Adgang til kildeindhold og anvendelse er derfor ikke verificeret; T00 er ikke bestået, ingen blind retry. Næste trin: undersøg preview-kørslen og verificér kildesvar inden T01. Ingen T01–T05 eller produktionskørsler.

**T00 opfølgning, 30. december 2026:** Samme tidligere Preview-run (21:53) blev genåbnet i Activity og viste nu Completed / “T00: delvist verificeret”. Faktiske kildesignaler matchede originalerne ved separat kontrol: DOC-03 vægte 50/20/30, +25 diagnoseforsinkelse og IQ 15 behandlingssted; fem S2-områder; BRAIN-019 input/outputvalidering; DEC-006 og POL-005; C7/E7 krav om menneskelig godkendelse og kvittering. Alle 14 sample-regel-ID'er og indhold matchede: DOM-001, TYPE-001, TL-001, INJ-001, CAUS-001, DOC-001, IQ-001, CV-001, Q-009, ROUTE-001, HR-004, GA-008, CONF-003, AUD-001. Agenten rapporterede selv fuld læsning af 5 kilder, uddrag af rulebook (14 grupper + indeks) og to rejse-/mappingkilder; fuld-text retrieval og anvendelse pr. sag er ikke verificeret. T00: **delvis bestået, ikke fuld knowledge gate**. Ingen blind retry. Ny afgrænset fiktiv scripted C1–C10/E1–E10 test gennemført delvist, samlet BLOCKED ved C3/E3; første prompt blokerede utilsigtet lokal læsning og blev korrigeret. Se [TEST-AGENT-001](TEST-AGENT-001-PARTIAL-RESULT.md). Fokuseret C3/E3-opfølgning afsluttet: foreløbigt relevanssignal, agenten rapporterede fuld læsning af 14 regelgrupper og relevante policykilder, men kundevalg/route forblev blokeret pga. confidence-/kontraktfortolkning. Afklar dette før yderligere rejsetest. Ikke en blind interaktiv test eller teknisk integrationstest. Ingen reelle data/eksterne handlinger. Offentlig reference: [OFFICIAL-LEGAL-SOURCES](OFFICIAL-LEGAL-SOURCES.md), dateret udkast til mapping. Agentens permanente konfiguration og ni referencefiler er uændrede; offentlig fristkilde leveret som dateret testinput, ingen live verificering fra agenten.

**Aktuel opdatering 30. december 2026:** Jan har godkendt [S2 v1.3](S2-SCREENING.md) og [offentligt kilderegister v0.2](OFFICIAL-LEGAL-SOURCES.md) i agentens vidensgrundlag. [KB 1.1-overlay](knowledge-base/1.1/README.md) er gemt i GitHub og agenten (11 konkrete referencefilnavne verificeret, builder-afsnit 8 indsat og Update bekræftet). Det oprindelige KB 1.0-snapshot og alle V1-kilder forbliver uændrede. S2-relevans og kundens frivillige interesse er adskilt fra formel klientaccept/route. Ingen nye scorepoint, vægte, formler eller ændringer i obligatoriske reviewerkrav; offentlig kildepakke er dateret og kræver faglig/aktuel kontrol. [Interaktiv fiktiv TEST-EH-002](TEST-AGENT-002-S2-V1.3-RESULT.md) afsluttet: foreløbigt C3-kundevalg bestået efter ét opfølgende spørgsmål; kundevalg ikke formel accept. Agenten kunne identificere KB-09/10's korrekte kildemetadata men rapporterede, at KB-09 ikke var læst før kundevurderingen. Eksplicit relevant offentligt kildeopslag før relevanssignal er et åbent arbejdspunkt; formel route, numerisk V1-score og fuld gate ikke verificeret. Ingen realdata eller eksterne handlinger.

## Formål og forhold til EH V1

ErstatningsHjælp (EH) skal drive en erstatningsvirksomhed, ikke en softwarevirksomhed. EH V2 gentænker teknisk implementering og drift uden at kassere den eksisterende faglige viden, brugerrejser, test cases, regelbibliotek, sikkerhedsarbejde eller prototyper fra EH V1.

V1 bevares uændret i repository. V2 har sit eget dokumentationsspor i denne mappe. V1 er en videnskilde, ikke automatisk et krav om at implementere den gamle arkitektur. Intet i V2 er endnu produktionsgodkendt.

**Læs videre:** [ChatGPT som første digitale medarbejder — ny retning og konkret arbejdsmodel](CHATGPT-OPERATING-MODEL.md) · [Chat-first og AI-agentarkitektur](CHAT-FIRST-ARCHITECTURE.md) · [OpenAI-undersøgelse, EØS+Schweiz, pris og dokument-først](OPENAI-EU-ASSESSMENT.md) · [Danske systemer og priser](DANISH-SYSTEMS-ASSESSMENT.md).

**Ny beslutning, 29. december 2026:** Afprøv EH's processer med eksisterende ChatGPT og syntetiske eller dokumenteret reelt anonyme data, før vi køber systemer. Bevar V1 som vidensgrundlag. Start med én fælles AI-motor; vælg det mindste nødvendige eksterne sagssystem/dokumentarkiv ud fra konstaterede behov. Alt i V2 skal fortsat bestå EØS+Schweiz-gaten før rigtig patientdatabehandling. Dette er ikke en godkendelse af nuværende ChatGPT til patientdata, en ændring af geografikravet eller en beslutning om køb/udvikling.

**S2-præcisering, 29. december 2026:** Fem oprindelige informationsområder (ikke fem spørgsmål) er genindført. [S2-screening](S2-SCREENING.md) er fremtidig forsøgsinstruks. [TEST-004](TEST-004-RESULT.md) gentester de ti syntetiske sager; TEST-003 er bevaret, men dens fem-spørgsmålsloft er ikke længere gældende. V1-regler, scoring, policy og senere gates bevares.

**V1-genbrug inkl. beslutningsmatrix:** [V1-REUSE-AND-MATRIX](V1-REUSE-AND-MATRIX.md) dokumenterer historiske forretningsmatrixer, aktuelle V1-score-/policyversioner, chat frem for formularer, og den kommercielle dækningsmangel i TEST-004. Ingen aktivering af udfasede direkte scoregrænser eller ny prispolitik.

**Opdatering, 30. december 2026:** Jan har godkendt to ændringer: (1) dynamiske vejledende svarmuligheder i chatten med fri tekst/ved ikke, (2) AI fortsætter med relevant afklaring frem for at overdrage til medarbejder alene på grund af manglende oplysninger. S2 skal hurtigst muligt give en ansvarlig foreløbig relevansvurdering ud fra de fem hovedområder; ingen fast kvote, ingen unødige detaljer inden næste fase. V1-scoring, obligatorisk human review og efterfølgende gates er uændrede. Se [S2-screening v1.2](S2-SCREENING.md).

**Beslutning, kundens valg efter S2 (30. december 2026):** Jan har godkendt, at tilstrækkelig kort screening ender i et foreløbigt relevanssignal og, når policy tillader det, kundens valg om EH-hjælp, selv at gå videre eller tænke over det. Først ved EH-valg fortsættes klargøring efter V1; valget er ikke en indgået samarbejdsaftale. EH's forretningsfit er ikke kundens erstatningsret; henvis neutralt videre efter relevant policy og godkendelse. [S2 v1.2](S2-SCREENING.md). Jan har gennemgået V1's Vercel-designflow; behold designet og funktionerne som acceptgrundlag, undgå nye features/egen systemudvikling, og kortlæg standardfunktioner/integrationer. [Kunderejsen trin 4–5](V1-CUSTOMER-JOURNEY.md) beskriver genbrug af V1's klargørings- og samarbejdsflow; ikke produktionsgodkendt leverandøropsætning.

**Arbejdspunkt efter TEST-006:** [Interaktiv S2-test](TEST-006-RESULT.md) bevaret som historisk resultat; nye dialogændringer er endnu ikke gentestet. S2 justeres løbende i senere afprøvning af kunderejsen. Genbrug de eksisterende V1-kunde- og medarbejderrejser, se [DOC-17](../17-user-journey.md), [UX-001](../ux/UX-001-user-journey-overview.md) og [Module 4](../../frontend-experience/MODULE-4-CASE-CREATION-BLUEPRINT.md). [Kunderejsen fra V1 som chat-first arbejdsgrundlag](V1-CUSTOMER-JOURNEY.md) kortlægger de ti oprindelige kundetrin, herunder kundens valg og V1's klargørings-/samarbejdsflow. Alle 20 V1-UAT-trin er nu funktionelt kortlagt i [V1 end-to-end systemmapping](V1-END-TO-END-SYSTEM-MAPPING.md): kunde- og medarbejderrejse, minimumskrav til systemsammensætning, rolle-/datagrænser og tre integrationsflows. Næste: konkret leverandør-/integrationsverifikation, OpenAI's EØS+Schweiz-gate og fiktiv connector-demo med V1-acceptgrundlag. Systemmapping er et arbejdsgrundlag, ikke bevis for faktisk produktfit eller drift. Ingen nye agentkørsler, automatiseringer eller produktionsgodkendelse.

**Leverandørafklaring, 30. december 2026:** [Aktenplatz + ChatGPT — konkret vurdering mod V1](AKTENPLATZ-FIT-ASSESSMENT.md) gennemgår alle 20 kunde-/medarbejdertrin, V1-datamodel, datageografi, MCP/REST, pris, åbne huller og syntetisk testplan. Aktenplatz er en stærk kandidat til standard sag/dokumentarkiv/Min Sag; endnu ikke bevis for kundens AI-chat, MitID, gates, sagsisolering eller EØS+Schweiz-only. Ingen køb, produktionsgodkendelse eller aktivering. V1 uændret.

**Foreløbigt systemvalg og næste fase, 30. december 2026:** Jan har valgt at arbejde videre med Aktenplatz som foreløbigt internt sags- og dokumenthåndteringssystem sammen med ChatGPT som ønsket AI-motor. Stop generel leverandørsøgning for nu. Dansk kundedialog er fortsat et krav; Aktenplatz' dokumenterede tysk/engelske portal kan ikke uden videre være kundeindgang. Afklar dansk portal eller sikker dansk chatintegration, før kundeoplevelsen besluttes. Næste arbejdsfase (foreslået): (1) få demo-/testadgang efter særskilt aftale, (2) opret én fiktiv sag og et enkelt V1-konfigurationsgrundlag uden ny software, (3) afprøv afgrænset MCP-læsning, derefter særskilt godkendte administrative writes og rolle-/gatekontrol, (4) kør én komplet syntetisk 10+10 V1-rejse og mål huller; (5) afklar kun nødvendige integrationer, leverandørvilkår og EØS+Schweiz-gate før reel drift. Se [kravmatrix og testplan](AKTENPLATZ-FIT-ASSESSMENT.md). Ingen køb, leverandørkontakt, connectoraktivering, realdata, ny arkitektur eller produktion godkendt. V1 uændret.

## 1. Grundbeslutninger og designprincipper

- **AI-first i udviklingen:** Afprøv ChatGPTs arbejde som første digitale medarbejder; kortlæg viden, arbejdsprocesser, hukommelse, værktøjer, automatisering og beføjelser før systemindkøb.
- Anvend eksisterende sagsbehandlings- og dokumenthåndteringssystemer; udvikl ikke et selvstændigt CRM, en databaseplatform eller dokumentportal som udgangspunkt.
- Undersøg, om ét eksisterende system kan dække flere behov; færrest mulige leverandører og integrationer.
- Prioritér danske leverandører, med europæiske alternativer. Jan har godkendt EØS og Schweiz som geografisk grænse for patientdata. Kravene beskrives i afsnit 7. ChatGPT er ønsket AI-platform, ikke godkendt leverandør; se særskilt undersøgelse.
- Kunden fortæller historien én gang. Én sagsmappe og ét sagsnummer er det autoritative omdrejningspunkt.
- Automatisér indsamling, strukturering, rutineopgaver, opfølgning og administrativt forarbejde, hvor sikkerheden tillader det.
- AI assisterer; mennesker træffer beslutninger om klientaccept/afvisning, juridiske vurderinger, indsendelser, væsentlige kundebeskeder og afslutning.
- Bevar V1-princippet om, at kunden altid ved, hvem der har bolden, hvad der sker næste gang, og om kunden selv skal gøre noget.
- Kommunikér i almindeligt dansk og vær transparent om AI-brug og EH som privat virksomhed, ikke myndighed.
- Kundens primære indgang kan være en sikker chat. Medarbejderens primære indgang kan ligeledes være en chat. Dette er et nyt designforslag, der skal afprøves, ikke en beslutning om at bygge en ny chatplatform.

## 2. Kundetilgang

En lille offentlig hjemmeside som troværdig indgang: identitet, hvem vi hjælper, gennemsigtige priser/vilkår, faglig viden, tydelig kontakt/start og privatlivsinformation. Ingen omfattende egenudviklet portal som udgangspunkt.

Mulige kanaler: organisk AI-søgning, SEO, relevante søgeannoncer, samarbejdspartnere, patientforeninger, anbefalinger og direkte kontakt. Undersøg en offentlig ChatGPT/app-indgang som senere mulighed; ingen afhængighed af én søgeplatform. Offentlig information er adskilt fra fortrolig sagsbehandling; ingen patientdata i annoncer, målretning, offentlige chatløsninger, tracking eller URL-parametre.

EH skal skabe værdi ud over den gratis direkte ansøgningsmulighed hos Patienterstatningen. Forklar alternativet åbent; giv ingen garanti om erstatning.

## 3. Sagens OTTE faser

| Fase | Kunde / indgang | AI og automatisering (mål) | Menneskelig kontrol / afslutningsbetingelse |
|---|---|---|---|
| 1 — Kundeanskaffelse | Finder EH, ser relevant information og starter sikker kontakt; telefon/anden tilgængelig alternativ kanal | Registrér henvendelse; godkendt fagligt indhold og anonym/ikke-følsom kanalstatistik | Godkend offentligt indhold og markedsføring; tydelig identitet og indgang |
| 2 — Screening | Ny sag, eksisterende sag eller tidligere afgørelse; fortæller historien én gang | [S2-screening](S2-SCREENING.md): fem hovedområder, tværgående felter ved relevans, Smart Skip; guidede svarvalg og fritekst; strukturér fakta med kilde og status; V1-score og ansvarlig routing; hurtig foreløbig relevansafklaring, uden fast kvote eller unødige detaljer | Afklar informationspligt og behandlingsgrundlag før helbredsoplysninger; gennemgå usikkerhed; ingen løfter eller automatisk afvisning |
| 3 — Samarbejdsbeslutning | Kunden får foreløbig vurdering og vælger EH-hjælp, selv at gå videre eller pause, når policy tillader det; formelt samarbejde er et senere trin | Forbered sag og forslag; opret arbejdskø samt udkast til svar | Ansvarlig medarbejder godkender tilbud/afslag, vilkår og eventuel henvisning; ingen endelig retlig konklusion fra AI |
| 4 — Onboarding | Accepterer samarbejdsaftale; verificerer identitet efter behov; giver relevant fuldmagt | Eksisterende signeringsløsning, standard-beskeder, opgaver og sagsoprettelse | Kontroller aftale, legitim adgang, fuldmagtens omfang og status; EH's aftale adskilt fra Patienterstatningens fuldmagt og databehandlingsgrundlag |
| 5 — Dokumenter & forberedelse | Leverer kun nødvendigt materiale sikkert | Registrér og kategorisér dokumenter; kildebaseret udtræk; tidslinje; konflikter; dokument- og opgavemangler; forslag til ansøgning | Kontrollér dokumentkilder og kritiske fakta; undgå dobbelt indhentning; Patienterstatningen indhenter selv relevant journalmateriale efter ansøgning |
| 6 — Indsendelse | Informeres om forløb og næste skridt | Forbered ansøgning/svar og bilag; registrér bekræftet kvittering, myndighedsreference og næste opfølgning når muligt | Godkend fakta, bilag, fuldmagt og afsendelse; brug officielle autoriserede kanaler; ingen uverificeret integration eller automatisk myndighedsafsendelse |
| 7 — Aktiv myndighedssag | Modtager relevante opgaver og sikre statusbeskeder; skal ikke genfortælle historien | Ved nyt brev: registrér, analysér, udtræk krav/frister, foreslå opgaver/svar; påmindelser og godkendte rutinebeskeder under ventetid | Kontrollér frister, ansvar, partshøring, væsentlige kundebeskeder og juridiske svar; eskalér usikkerhed; følg officielle kanaler og dokumentér modtagelse/afsendelse |
| 8 — Afgørelse & afslutning | Får forståelig afgørelse, alternativer og afslutningsbesked | Kildebaseret udkast til forklaring, checkliste, fakturagrundlag, arkiveringsforslag | Medarbejderen gennemgår afgørelse, frist, anke/genoptagelse, økonomi og åbne opgaver; kunden træffer relevante beslutninger; arkivér/slet efter godkendt politik |

En sag kan bevæge sig tilbage til en tidligere fase eller fortsætte med genoptagelse, uden at historikken nulstilles. Ny, igangværende og afsluttet myndighedssag er forskellige indgange, ikke tre separate systemer.

## 4. Medarbejderens arbejdsmodel

Én ansvarlig medarbejder pr. sag; prioriteret arbejdskø, der viser det, som kræver handling. En sag under normal ventetid skal ikke skabe unødvendig administration. Frister, ansvar, nye breve og uafklarede risici skal være synlige i eksisterende sagsstyring. Kundens kommunikation føres tilbage på samme sag.

Foreslåede menneskelige funktioner (ikke nødvendigvis tre ansatte): virksomhedsansvarlig, sagsmedarbejder og faglig/complianceansvarlig. Ingen beregnet bemanding eller dokumenteret automatiseringsgrad endnu. Mål under pilot: tid pr. sag, kvalitet af fakta/kilder, gentagne spørgsmål, fristfejl, manuelle indgreb, kundetilfredshed, behandlingstid, omkostning og konvertering uden følsom annoncetracking.

## 5. Systemstrategi (kategorier, ikke valg)

1. Eksisterende sagsbehandlingssystem som system of record: kunde, sag, dokumenter eller links, fakta, kommunikation, status, opgaver, frister og sporbarhed. Vælg helst ét system med dokumenthåndtering og økonomi.
2. AI-platform med dokumenteret behandling i EØS og Schweiz: ChatGPT er den ønskede kandidat, betinget af fuld leverandør-/funktionsgodkendelse. Sikkert interview, faglig viden, dokumentanalyse og medarbejderassistance; ikke selvstændig journal/database. Undersøg også indbygget AI i det eksisterende dokument-/sagssystem.
3. Automatisering: anvend først sagsplatformens egne workflows og godkendte integrationer. Brug kun en særskilt EU-baseret automatiseringsplatform, hvis nødvendigt.
4. Tillægsydelser efter behov: lille hjemmeside, sikker kommunikation, digital underskrift, regnskab. Brug eksisterende offentlige løsninger til fuldmagt og myndighedsflow.

Der skal ikke vælges systemer, før krav og praktiske muligheder er testet. En chat kan være en minimal indgang via en eksisterende løsning; egne systemer eller egen chatudvikling er ikke en forudsætning. Ingen automatiseret browseradgang til myndighedsløsninger uden dokumenteret adgang og tilladelse. Anvend medarbejderbetjent workflow, hvis officiel integration mangler.

## 6. Første leverandørkandidater — ikke godkendte

Indledende undersøgelse fra 29. december 2026:
- Epona Advosys: sags- og dokumenthåndtering; leverandøren angiver dansk datacenter. Undersøg API, indbyggede workflows, rettighedsstyring og alle underdatabehandlere. [Produkt](https://epona.com/da/legal-software/advosys/) · [Hosting](https://epona.com/da/legal-software/advosys/epona-cloud-hosting/)
- EG CapLegal: sag, dokumenter og økonomi. Offentlig underdatabehandlerliste angiver også tredjelandsoverførsler; ikke godkendt under EU-only kravet uden dokumenteret alternativ. [Produkt](https://egsoftware.com/dk/legal-tech/eg-caplegal) · [Underdatabehandlere](https://egsoftware.com/documents/caplegal-sub-processors-dk)
- Mistral AI: fransk AI-leverandør med europæiske endpoints. Visse funktioner kan medføre tredjelandsoverførsel; kræver konkret konfiguration og kontraktkontrol. [Dataplacering](https://help.mistral.ai/en/articles/347629-where-do-you-store-my-data-or-my-organization-s-data) · [Dokumentanalyse](https://docs.mistral.ai/studio/document-processing)
- Addo Sign: MitID-signering og EU-opbevaring ifølge leverandøren. Kræver fuld leverandørkontrol. [Produkt](https://www.addosign.com/da/products/addosign) · [Trust Center](https://www.addosign.com/da/trust-center)

Ingen kandidat er godkendt eller købt. Ingen rigtige patientdata uploades under evaluering.

## 7. EØS+Schweiz-only og sikkerhed (EH-krav, ikke en generel juridisk konklusion)

- Dansk leverandør foretrækkes; europæisk alternativ. Afklar selskabs-/koncernstruktur, jurisdiktion og databehandling. EØS og Schweiz er godkendt som geografisk grænse; endnu ikke som godkendelse af en konkret leverandør.
- Dokumentér placering inden for EØS og Schweiz for lagring, model-inference, OCR, øvrig behandling, backup, katastrofegendannelse, logs, telemetri, support, underdatabehandlere og fjernadgang. Ingen adgang til eller behandling af patientdata uden for dette område efter EH's krav (også ved support).
- Databehandleraftaler og undersøgelse af underdatabehandlerkæde; leverandørens konkrete produkt, funktioner og aftale skal overholde EH-kravet. OpenAI's standardaftaler dokumenterer endnu ikke fuld opfyldelse; der må ikke sendes patientdata via ChatGPT eller integrationer før konkret godkendelse.
- Afklar behandlingsgrundlag for almindelige og følsomme oplysninger, gennemsigtighed, fuldmagt, retention, konsekvensanalyse, adgangskontrol, sikker kommunikation, incident response, backup/restore og dataeksport før pilot med rigtige kunder. Ingen helbredsoplysninger indsamles uden forhåndsafklaring.
- Ingen leverandørtræning på kundedata; krav til retention og dataminimering. Ingen sagsdata i offentlige AI-chats, GitHub, udvikling, demos eller tests; bevar originale dokumenter og ændringshistorik under fastlagt politik.
- Mindste privilegie, medarbejderadgang per autoriseret sag, kundens adgang kun til egen sag/gyldig fuldmagt; revisionsspor for adgang, AI-forslag, ændringer, godkendelser og afsendelser. Ingen følsomme oplysninger i almindeligt SMS/mail, logs eller annoncer.

Officielle referencekilder (kontrolleres igen før produktion):
- [Patienterstatningen — hvem kan søge](https://patienterstatningen.dk/kan-du-faa-erstatning/hvem-kan-soege-erstatning)
- [Søg erstatning online](https://patienterstatningen.dk/soeg-erstatning/soeg-erstatning-online)
- [Fuldmagter og samtykker](https://patienterstatningen.dk/soeg-erstatning/fuldmagter-og-samtykker)
- [Følg din sag / Netservice](https://patienterstatningen.dk/har-du-soegt-erstatning/foelg-din-sag)
- [Datatilsynet — cloud](https://www.datatilsynet.dk/regler-og-vejledning/cloud)
- [Datatilsynet — konsekvensanalyse](https://www.datatilsynet.dk/regler-og-vejledning/behandlingssikkerhed/konsekvensanalyse)

## 8. Etableringsrækkefølge og åbne beslutninger

1. Klargør et lille EH-vidensgrundlag fra V1, fælles arbejdsinstruks og fiktive sagskort i nuværende ChatGPT; kun syntetiske/reelt anonyme data. Se [den konkrete arbejdsmodel](CHATGPT-OPERATING-MODEL.md).
2. Gennemfør først en sammenhængende fiktiv sag og derefter relevante V1-scenarier; mål kvalitet, kildepræcision, faktisk medarbejdertid, fejl og omkostning. Afprøv ufølsomme eller fiktive hændelser manuelt før automatisering.
3. Kortlæg funktioner der mangler, og vurder kun nødvendige danske/EØS+Schweiz-systemer, priser og integrationer. Genbrug standardløsninger; egen udvikling kræver særskilt begrundet beslutning.
4. Verificér leverandører, databehandlingskæde, ChatGPT-produkt/konfiguration og myndighedsflow; EØS+Schweiz-only for patientdata er ufravigelig gate. Vælg evt. anden godkendt løsning til følsomme opgaver.
5. Konfigurér kun godkendte standardløsninger, gennemfør ende-til-ende-test, faglig/sikkerhedsmæssig gennemgang og særskilt godkendelse før kontrolleret pilot med virkelige kunder.

Åbent: pris-/honorarmodel, bemanding, budget, leverandører, præcis chatoplevelse, praktiske muligheder for officiel myndighedskommunikation, faktisk automatiseringsgrad, frist- og eskaleringspolitik, forretningsmæssige KPI'er og pilotkriterier.

Ingen kodedrift, agentkørsel, leverandøranskaffelse eller behandling af rigtige patientdata er godkendt gennem dette dokument.

## 9. V1 referencer

- [Oprindelig implementation master index](../IMPLEMENTATION-MASTER-INDEX.md)
- [AI Case Brain](../ai-case-brain/BRAIN-000-ai-case-brain-index.md)
- [Rulebook](../rulebook/RULEBOOK-000-index.md)
- [Sikkerhedsgrundlag](../09-security-gdpr.md)
- [Forretningstestbibliotek](../../test-cases/TC-000-test-case-catalog.md)
- [Eksisterende frontend-prototype](../../public/frontend-experience/)

Disse kilder genbruges og gennemgås for aktualitet; V2 erstatter alene den gamle tekniske retning, når nye beslutninger godkendes.

## 10. Agenttest 31. december 2026

[TEST-EH-004A/B: Module 4](TEST-AGENT-004-MODULE-4-RESULT.md): normal kundedialog nåede bekræftet historie og kontakt uden ekstra rutine-review; identitet blev udskudt og aftale uafklaret. Kildepreflight før S2/route var ikke fuldt bestået (afkortede opslag). Separat betinget downstream-simulation gav sagskladde og E1-køforslag, men stoppede før oprettelse på manglende tilladelses-/vilkårsversioner. Næste: kompakt versionslåst trinvis V1-eksekveringspakke og ny målrettet test; ingen ændring af regler eller systemvalg.

## 11. EH Knowledge Base 1.3 (31. december 2026)

[KB 1.3](knowledge-base/1.3/README.md): 8 identiske, hele V1-kilder eksporteret separat for at afhjælpe afkortede/sene opslag, originaler og de 12 eksisterende referencefiler bevaret. Alle 20 filer samt Builder-afsnit 11 gemt i eksisterende private EH Agent. Ny syntetisk screening TEST-EH-005A startet; resultat afventer. Ingen ændring af V1, model, adgang eller systemintegration.


**TEST-EH-005A afsluttet (31. december 2026):** [Se resultat](TEST-AGENT-005-KB-1.3-RESULT.md). 8/8 målrettede kilder selvrapporteret læst fuldt og korrekte originalhashes før vurderingen. Scorearitmetik og tabelpoint kontrolleret; fuld regel-for-regel evaluering, confidence, formel route og BRAIN/CONTRACT-validering ikke bestået (DOC-31/CONTRACT-003–007 ikke læst/valideret). Ingen M4 eller tidligere-afgørelse-gentest. Ingen patientdata eller integration.


**TEST-EH-006, 1. januar 2027:** [Isoleret beslutnings- og kontrakttest](TEST-AGENT-006-DECISION-CONTRACT-RESULT.md) afsluttet. DOC-31 og CONTRACT-003–007 rapporteret læst før resultat; tidligere afgørelse med uafklaret frist udløste korrekt faglig review uanset ens score/confidence-fixtures. Normal M4-route fortsat blokeret af uafklaret semantisk mapping mellem nyere policy og ældre BRAIN/CONTRACT, manglende fuldt valideret fakta/score/confidence/output. Ingen ændring af V1, konfiguration eller integration. Næste: afgrænset teknisk mapping, ikke ny tærskel.

**TEST-EH-007, 1. januar 2027 — Sagskort 1.0:** [afgrænset teknisk mapping](CASE-CARD-1.0.md), [fiktive sagskort](CASE-CARD-1.0-FIXTURES.json) og [selvstændig fixture-check](CASE-CARD-1.0-CHECK.mjs). 12/12 lokale kontroller bestod (2 gyldige fixtures og 10 ugyldige mutationer). A: policybaseret continue → M4.1-resuméspørgsmål, ingen tvungen ældre BRAIN-route. B: tidligere afslag → reviewkladde og blokeret normal M4.0. Testværdier og policyforudsætninger er konstruerede; ingen ny score-, confidence-, regel-, live agent- eller leverandørvalidering. Ingen V1-ændring eller integration. Næste: afklar den konkrete Aktenplatz-funktionsmapping; godkendt syntetisk agent-/integrationstest og EØS+Schweiz-gates før realdata.
