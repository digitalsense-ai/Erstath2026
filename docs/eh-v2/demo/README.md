# EH V2 – Kundedemo 1.0 (1. januar 2027)

Jan ønsker at afgrænse en brugbar frontend, mens dialogen om Aktenplatz pågår. **Stop før den reelle sagsoprettelse / overdragelse.** Der er ikke bestilt, tilsluttet eller godkendt en leverandør.

## Åbn demoen

[`public/frontend-experience/eh-v2-customer-demo.html`](../../../public/frontend-experience/eh-v2-customer-demo.html) er en selvstændig HTML-fil. Download og åbn i en browser. Den kan også vises i en senere autoriseret preview-deployment fra denne branch; behold V1's routes og originale filer uændret. Ingen npm, database, netværksforbindelser, browserlagring, AI eller sagssystem i filen. Fiktive svar, kontaktværdier og handlinger er låst af hensyn til forsøgsrammen; ingen fri tekst eller upload for rigtige kundedata. Reelle datagates, aftaler og godkendelser bevares.

## Genbrug af V1

- [Landing](../../../public/frontend-experience/concept-c2a-human-advisor.html): det rolige EH-udtryk, logo-placeholder, farver, privat afsender, tidlig forklaring.
- [Guidet dialog](../../../public/frontend-experience/guided-interview-prototype.html): én relevant afklaring ad gangen, synlig opsummering; V1 var statisk/skærmorienteret, med localStorage for første historie. V2-demoen er ÉN chat og har ingen browserlagring.
- [Screening](../../../public/frontend-experience/module3-preferred.html): forklar relevans, usikkerhed og næste skridt, ingen visning af interne scores. [S2 v1.3.1](../S2-SCREENING.md) præciserer de tre kundevalg, ingen fast spørgerækkefølge og review.
- [Module 4 blueprint](../../../frontend-experience/MODULE-4-CASE-CREATION-BLUEPRINT.md) og [V1 kunderejse](../V1-CUSTOMER-JOURNEY.md): resumé, kontakt, særskilte demonstrerede vilkår/tilladelsesvalg og dokumentstatus; fiktive identity/MitID/fuldmagt er ikke gennemført og ingen bindende tekst opfundet. Rigtig behandling kræver forhåndsgodkendt grundlag og relevante gates. V1's module 5 HTML-kilde er ufuldstændig (745 tegn læst); blueprintet er derfor grundlag for denne demo.
- [Sagskort 1.0](../CASE-CARD-1.0.md): vis fiktiv kladde ved det tilsigtede handoff. Demoens JSON er **illustration** med schema_version EH-CASE-CARD-1.0-demo-preview, ikke fuld valideret C003–007 / BRAIN-018 / scoreoutput. Ingen claim om egentlig AI-rute, beregning eller sagsnummer.

## Testforløb

Fiktive cases: detaljeret normalhistorie, kort første besked, tidligere afslag. Normal sagsklargøring, selvbetjening, pause, ukendt tidligere status, review før normal onboarding, rettelse der ændrer route, og stop ved afvist testvilkår eller testtilladelse. Sags-/reviewkladde kan vises, men alle faktiske handlinger blokeret. I det normale scenarie kan kunden efter første besked og én afklaring få et foreløbigt relevanssignal; det er ikke “maks fem spørgsmål”. Kunden ser ikke rå scoring, og ved allerede kendt dokumentstatus gentages spørgsmålet ikke.

Validering: `node docs/eh-v2/demo/test-demo.cjs` afprøvede 10/10 kontroller i et afhængighedsfrit DOM-mock af de faktiske JavaScript event handlers; ingen netværks- og lagringsfunktioner, ingen realdata-input, CSP stopper forbindelser. Ingen egentlig browserlayouttest: installeret Chromium-wrapper kunne ikke starte, da det underliggende browserprogram manglede. Responsive CSS er skrevet, men ikke visuelt verificeret. Ingen fuld V1-regel-, juridisk- eller egentligt agentsvarvalidering.

## Næste tekniske skridt — AI og preview

EH Agent 1.0 er privat Workspace Agent med eksisterende V1 KB, endnu ingen live integration. OpenAIs [Workspace Agents trigger API](https://developers.openai.com/workspace-agents/trigger-runs) dokumenterer asynkrone triggers og status, men agentens svar returneres ikke via API'et. Direkte chatkobling er derfor ikke bevist; overvej den allerede kendte bro/returneringsmekanisme eller den dokumenterede [OpenAI ChatKit serverintegration](https://developers.openai.com/api/docs/guides/chatkit) med samme versionsstyrede V1-viden (ikke nye regler), og afprøv en enkelt syntetisk tur med måling af korrekt output og svartid før arkitekturvalg. Ikke en bestilling af API eller hosting. Alle patientdata i EØS+Schweiz for hele kæden, separat godkendelse af leverandører, identitet, adgang, behandling, logs, retention m.v. er fortsat hard gates.

Vercel-kontrol: teamets eneste synlige projekt var det separate AIOS-projekt; ingen projektmatch for repo digitalsense-ai/Erstath2026. V1's `vercel.json` outputDirectory public og eksisterende flow er bevaret. Ingen Vercel-ændringer/deployment. Forsøg på separat privat ChatGPT-preview blev stoppet af TLS-certifikatfejl i kildepush; ikke offentliggjort. Koden ligger uafhængigt af hosting i denne GitHub-branch.

Næste: giv Jan mulighed for at teste klikdemo og finde den gamle EH-Vercel-tilknytning eller godkende en isoleret preview. Derefter tilslut KUN syntetisk AI-kald, valider S2/routing og gates, afgræns handoff-kontrakt og vent på Aktenplatz. Ingen ny sagsbehandlingsplatform.
