# EH V2 – privat AI-kundedemo 1.0

Dato: 2027-01-01. Separat preview; ingen ændring i eksisterende produktionsflow.

## Formål
Behold Human First-designet og lad OpenAI Responses API vælge næste relevante S2-spørgsmål blandt de manglende hovedområder og formulere det på dansk. Når de fem områder er dækket, vises en forsigtig foreløbig relevansillustration og valg om selv at fortsætte eller se EH's simulerede onboarding. Afslag/uklar afgørelse og ukendte oplysninger blokerer i denne begrænsede demo. Kun syntetiske historier og svar-ID'er accepteres. Ingen fri tekst, CPR, patientjournaler, reelle tilladelser, MitID, fuldmagt, sagsoverdragelse eller Aktenplatz. Ingen ny sagsdatabase.

## Kildegrundlag
19 uændrede, SHA-verificerede V1-filer i `lib/eh-ai-demo/knowledge.mjs`, hentet fra GitHub commit `968214891efa0a026e3fe7494b152756dd7cac84`. S2 v1.3.1, DEC/POL, DOC03 (CS/IQ/CV), DOC31, KB09 og flere relaterede kilder. Et deludsnit anvendes til opfølgende spørgsmål og alle 19 til terminalt svar. Dette er ikke hele V1-vidensbasen, og den historiske matrix er ikke fuldt valideret som maskinlæsbar beslutningsmotor. Ingen numerisk score eller godkendt formel route beregnes. Model-genererede kildereferencer og noter er selvrapporterede; SHA-validering og schema-kontrol beviser ikke, at modellen har tolket kilden korrekt. KB09 er et dateret offentligt kilderegister, ikke en aktuel juridisk opslagstjeneste. Ingen linkopslag eller juridisk afgørelse. S3 og senere funktionalitet er en scriptet, fiktiv illustration. Workspace-agenten er ikke ændret og kaldes ikke direkte.

## Aktiver den private preview
- Brug separat OpenAI Platform-projekt med API-adgang og API-billing; ChatGPT-abonnement dækker ikke API-forbrug. Indstil begrænset nøgleadgang, forbrugsalarmer og passende projekt-rategrænser. API-budgetalarmer er ikke et garanteret hårdt loft.
- Brug EU-regionprojekt/endpoint, når organisationsadgang og model understøtter det. Frankfurt-funktionen og EU-endpointet er ikke i sig selv dokumentation for behandling af patientdata inden for EØS/Schweiz. Globalt endpoint må kun vælges eksplicit for denne syntetiske test; ingen fallback.
- På Vercel-projektet: beskyt preview med Deployment Protection. Indstil følgende som Preview-miljøvariabler, helst afgrænset til `eh-v2/live-ai-demo-1.0`. Undlad at sætte dem i Production. Ingen API-nøgle i chat, repository, frontend, screenshots eller logs.
  - `EH_DEMO_OPENAI_KEY`: API-projektnøgle; kun server.
  - `EH_DEMO_ACCESS_TOKEN`: særskilt stærk, tilfældig minimum 32-tegns demo-adgangskode. Kun denne indtastes i demoens adgangsfelt.
  - `EH_DEMO_OPENAI_REGION`: `eu` (anbefalet, kræver korrekt projektadgang); alternativt `global` efter eksplicit godkendelse af syntetisk test.
  - `EH_DEMO_OPENAI_MODEL`: valgfri; standard `gpt-5.4-mini`. Verificér modeladgang i det valgte projekt.
  - `EH_DEMO_ENABLED`: `true` først når beskyttelse, nøgle, region og budget er kontrolleret.
- Redeploy branchens preview; åbn `/eh-ai-demo`. Funktionens serverguard er altid låst til `VERCEL_ENV=preview` og alle obligatoriske variabler. Uden dem returneres 503; ingen OpenAI-kald.
- Kør først én fiktiv samtale. Kontroller Vercel/OpenAI-forbrug, kilde- og routingtrace, ingen gentagne spørgsmål eller vildledende juridiske udsagn. Ingen automatisk retry og ingen varig ratebegrænser i denne prototype; hold den derfor privat, del ikke demo-adgangskoden offentligt, sluk igen efter test.
- Deaktiver ved at sætte `EH_DEMO_ENABLED=false`, redeploy og rotér nøglen ved behov.

## Test og begrænsninger
`node --test docs/eh-v2/demo/test-live-ai.mjs` fra repository-roden. 11 lokale tests med mock-provider, herunder browser-script i DOM-shim, kilder, spørgsmål, adgang, region, review/hold og fejlhåndtering. Ikke en fysisk browser-, Vercel-runtime- eller rigtig OpenAI-test. Faktisk API-test afventer sikker konfiguration. Al behandling af reelle patientoplysninger er uden for scope, indtil sikkerhed, databehandleraftaler, residency, vurderingsregler og governance er særskilt godkendt.
