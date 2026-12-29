# EH V2 — ChatGPT, reguleret databehandling og leverandørafklaring

**Dato:** 29. december 2026  
**Status:** Geografisk krav besluttet af Jan; leverandører, kontrakter, priser og sikkerhed afventer verifikation. Ingen produktionsgodkendelse.

Relateret: [Virksomhedsblueprint](README.md) · [Chat-first-arkitektur](CHAT-FIRST-ARCHITECTURE.md).

## 1. Beslutninger og ufravigelige krav

- EH må anvende EØS og Schweiz til opbevaring og behandling af patientdata. Det erstatter det tidligere snævre EU-only-geografikrav. Danmark foretrækkes for systemer og dataplacering.
- Ingen patientdata må lagres, behandles, tilgås (herunder support), kopieres eller videregives uden for EØS og Schweiz. Det gælder også OCR, AI, backup, logs/metadata med patientdata, midlertidig behandling, sikkerhedsbehandling, underdatabehandlere, integrationskæder og fjernadgang.
- ChatGPT er den ønskede primære AI-/arbejdsplatform, betinget af dokumenteret opfyldelse af kravene. Valget er ikke en godkendelse af en amerikansk ejet leverandør eller en undtagelse fra sikkerhedskravene. Afklar koncernstruktur, jurisdiktion og konkret aftale.
- Benyt eksisterende sags- og dokumenthåndteringssystemer som autoritative kilder. AI er ikke permanent journalarkiv. Intet i denne undersøgelse autoriserer rigtige patientdata i ChatGPT, GitHub eller testmiljø.
- Samme AI-motor kan have kundechat, medarbejderchat og afgrænsede baggrundsopgaver. Separate adgangsrettigheder og sagskontekst, faglig/menneskelig godkendelse af klientaccept/afslag, juridisk vurdering, kritiske frister/afsendelser og sagsafslutning.
- Ingen træning på EH-kundedata, minimeret retention, verificeret databehandleraftale, behandlingsgrundlag (GDPR art. 6 og 9, hvor relevant), konsekvensanalyse, adgangskontrol, sletning/retention og godkendte leverandør-/underleverandørkæder før pilot med rigtige kunder. Geografisk krav er EH's strengere egen politik, ikke en påstand om at tredjelandsoverførsel i sig selv altid er ulovlig.

## 2. OpenAI-produktundersøgelse

| Produkt | Mulighed | Status under EH-kravet |
|---|---|---|
| ChatGPT Business (nuværende plan) | Offentlig/ikke-følsom virksomhedsudvikling, markedsføring, fiktive testcases | **Udelukket til patientdata:** europæisk primær lagring er ikke regional inference; kopier af prompts og svar lagres midlertidigt i USA til sikkerhed/abuse-monitorering. |
| ChatGPT Enterprise (direkte OpenAI) | Europæisk storage residency og GPU inference residency for berettigede nye workspaces; adgangskontrol, audit, retention, integrationer, agenter | **Ikke dokumenteret:** CPU-baseret dokumentudlæsning, routing, koordinering, midlertidige processer og andre funktioner kan ligge uden for regionen. |
| ChatGPT Enterprise med Regulated Workspace | OpenAI angiver denne som HIPAA-berettiget med særlig BAA (Business Associate and Healthcare Addendum) | **Første kandidat til dialog:** specifik egnethed/adgang, regional compute, behandling af følsomme data, integrationer og pris skal bekræftes. Ikke en dokumenteret EØS/Schweiz-garanti. |
| ChatGPT for Healthcare | Enterprise-kontroller og sundhedsspecifik medicinsk kildesøgning; europæisk GPU-inference for berettigede kunder; BAA mulig | **Anden kandidat til dialog:** EH er erstatningsrådgiver, ikke hospital, og adgang, region, aftale, funktioner og pris skal afklares. Ingen dokumenteret garanti for al behandling. |
| OpenAI API, regionalt Europa-projekt | EØS+Schweiz region, understøttede endpoints/modeller (fx GPT-6.2 Sol, GPT-6.3 Astra i godkendte modes), ZDR for berettigede endpoints/kunder | **Alternativ kandidat:** mere kontrollerbar, men stadig krav til konkrete kontraktvilkår og undtagelser. Ikke produktionsgodkendt. |

HIPAA/BAA er en amerikansk sundhedsdatamodel, ikke et bevis for opfyldt GDPR, EH's europæiske geografikrav eller for tredjepartsservices. Workspace Agents står på listen over BAA-berettigede funktioner, men det er ikke dokumentation for fuld regional behandling; en funktion/connector skal vurderes separat.

Enterprise direkte: data residency omfatter understøttet kundeindhold og backups; inference residency omfatter GPU-behandling for understøttede workloads. De to indstillinger er separate. OpenAI's FAQ afviser, at inference residency garanterer al regional behandling. Enterprise købt gennem AWS Marketplace understøtter ifølge OpenAI kun amerikansk inference residency, selv om lagringsregion kan vælges; derfor ikke EH's spor. Standard-DPA med OpenAI Ireland Ltd. åbner for tredjelandsoverførsel, og Schedule 1 forudsætter som udgangspunkt ikke påtænkt overførsel af følsomme data. Få skriftlig, kontraktmæssig afklaring af planlagt behandling af helbredsoplysninger og hele behandlingskæden.

## 3. Prisundersøgelse (ikke tilbud)

- Enterprise: individuelt forhandlet pris. Data residency (lagring) er inkluderet uden yderligere betaling i Enterprise ifølge OpenAI. Ikke bekræftet pris for særskilt Regulated Workspace, bredere regional behandling, inference eller eventuelle forbrugskreditter.
- Healthcare: individuelt forhandlet, baseret på Enterprise med fælles kreditpulje; ingen verificeret offentlig pris for EH.
- Markedsindikation (CloudZero, ikke OpenAI): køberrapporter ca. USD 45–75 pr. licens/måned, ofte USD 60, og rapporteret 150 licenser som minimum på årsforpligtelse. OpenAI offentliggør ikke en bekræftet minimumsgrænse.
- Illustrativt ved budgetkurs 6,50 DKK/USD og USD 60/medarbejder/måned: 2 pladser = 780 DKK/md., 5 = 1.950, 10 = 3.900, 150 = 58.500 (702.000 DKK/år). Ekskl. moms, forbrug, øvrige systemer og eventuelle særvilkår. Ingen sikkerhed for køb af få pladser til de priser. Valutakurs er beregningsantagelse, ikke dagens verificerede spotkurs.
- Indhent tilbud på 2, 5 og 10 medarbejdere, pilotbetingelser, minimumskøb, binding, fast pris, kredit-/tokenomkostninger, funktioner og regional behandling.
- Hvis Enterprise ikke er tilgængelig eller økonomisk forsvarlig, undersøg regional API med eksisterende sikker chat, eventuelt anden godkendt AI-leverandør. Ingen omgåelse af geografikrav.

## 4. Regional API — mulig konfiguration, IKKE godkendt

- Nyt dedikeret Europa-projekt (region kan ikke ændres efter oprettelse), regional adresse `https://eu.api.openai.com/v1`, ingen fallback til andre regioner; kun verificerede modeller/endpoints/features.
- Stateløs `/v1/responses` med `store:false` og faktisk godkendt Zero Data Retention (ZDR), ikke blot request-parameter. Standard abuse-monitoring kan have retention; ZDR er ikke en blanketgaranti. Afklar safety paths, undtagelser, support, systemdata, logs og tredjepartsintegrationer.
- Undgå hosted conversations/threads, hosted ChatKit, varig fil-/vector-storage, remote tools og andre stateful/ikke-ZDR-egnede funktioner med patientdata. Hold OCR og originaler i godkendte systemer; send kun konkret nødvendigt dataudsnit efter godkendelse. Ingen patientoplysninger i systemdata, navne, URL'er, schemas, telemetri eller supporttickets. Hver integration og dataflow skal kontrakt- og funktionstestes.
- Kunde- og medarbejderchat kan bruge samme motor, hvis særskilte autoriserede, sikre indgange opfylder kravene; forbruger-ChatGPT eller offentlige GPT'er er ikke godkendte intake-kanaler.

## 5. Dokument-først (nyt undersøgelsesspor, ikke valgt løsning)

Et eksisterende dansk/europæisk dokument- eller sagsbehandlingssystem kan holde identitet, originale journaler, bilag og sagsdata i godkendt region. Undersøg, om det også kan håndtere sikker modtagelse, OCR, dokumentklassifikation, informationsekstraktion, struktureret tidslinje, søgning og integreret AI, således at der ikke skal udvikles en særskilt portal eller AI-infrastruktur.

- Opbevaring er ikke analyse. Hvis en connector/MCP sender tekst, uddrag, billeder eller metadata til ChatGPT, behandles de hos AI-tjenesten, også hvis originalfilen ikke kopieres permanent og AI kun får læseadgang.
- Mulighed A: dokument-/sagssystem med verificeret regional AI, som behandler alle patientdata dér; ChatGPT til ikke-følsomme opgaver eller genuint anonymt materiale.
- Mulighed B: godkendt dokumentudtræk og dataminimering i regionen, godkendt regional model behandler nødvendigt uddrag; resultat og kilder gemmes på autoritativ sag. Sags-ID/pseudonymisering er ikke automatisk anonymisering. Fjernelse af navn/CPR alene beskytter ikke mod genidentifikation via sjældne diagnoser, datoer m.v. Patientrelaterede uddrag og afledte data er underlagt EH-kravet medmindre faktisk anonymitet er dokumenteret.
- Mulighed C: ChatGPT som styrende assistent for ikke-følsomme opgaver, mens et separat godkendt system udfører følsom behandling uden at videregive patientdata i værktøjskald/svar, prompt, logs eller chat. Medarbejder ser patientresultater i godkendt system. Hvis ChatGPT skal føre et individuelt patientinterview, læse indholdet eller give konkret vurdering, er dette også følsom behandling.
- Afprøv først fiktive cases. Ingen automatisk sletning/redaktion eller teknisk filter anses som tilstrækkelig garanti uden kontrol. Ved usikkerhed sendes intet videre, og der eskaleres.

## 6. Spørgsmål til OpenAI (ikke sendt)

1. Kan EH som dansk, mindre patientskade-/erstatningsrådgivningsvirksomhed købe Regulated Workspace eller Healthcare og få pilot med 2/5/10 brugere?
2. Kan OpenAI aftalemæssigt tillade den planlagte behandling af GDPR art. 9-helbredsdata og dokumentere, at samtlige dataflows og processer for patientdata (inkl. CPU/OCR, sikkerhed, router, backup, support, logs, midlertidig behandling og underleverandører) er begrænset til EØS+Schweiz? Hvilke undtagelser, adgangsveje og myndighedspåbud gælder?
3. Hvilke funktioner, herunder Workspace Agents med planlagte og API-triggede kørsler, MCP, dokumenter og medicinsk kildesøgning, er dækket af regional garanti og særlige datavilkår? Hvordan håndhæves rettigheder og afgrænsning i praksis?
4. Hvad er kontrakt-/pilotmin., licens-/kredit-/tokenpris, retention, overage og bindingsperiode? Kan der aftales nul overage eller budgetloft?
5. Hvad gælder regional API, ZDR, model- og featurebegrænsninger, særlige safety paths, og hvilke vilkår kan dokumenteres?
6. Bed om produkt-/funktionsspecifik DPA, underdatabehandlerliste, datakort og sikkerhedsdokumentation. Ingen realdata før kontrakt, DPIA, sikkerheds-/integrationstest og kvalificeret faglig godkendelse.

## 7. Referencer (undersøgt 29. december 2026; genkontrollér før leverandørvalg)

- [OpenAI – ChatGPT Business residency](https://help.openai.com/en/articles/20001418-where-your-chatgpt-business-content-is-stored)
- [OpenAI – Enterprise/Edu data og inference residency](https://help.openai.com/en/articles/9903489-data-residency-and-inference-residency-for-chatgpt)
- [OpenAI – Healthcare](https://help.openai.com/en/articles/20001046-chatgpt-for-healthcare)
- [OpenAI – HIPAA-berettigede produkter og funktioner (inkl. Regulated Workspace)](https://help.openai.com/en/articles/20001069-hipaa-eligible-products-and-functionality)
- [OpenAI – europæisk residency, Healthcare-opdatering](https://openai.com/index/introducing-data-residency-in-europe/)
- [OpenAI – Workspace Agents](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business)
- [OpenAI – Data Processing Addendum](https://openai.com/policies/data-processing-addendum/)
- [OpenAI – API data residency](https://developers.openai.com/api/docs/guides/data-residency)
- [OpenAI – Data controls / Zero Data Retention](https://developers.openai.com/api/docs/guides/your-data)
- [OpenAI – Business/Enterprise pricing](https://openai.com/business/pricing/)
- [OpenAI – Flexible pricing](https://help.openai.com/en/articles/11487671-flexible-pricing-for-the-enterprise-edu-and-business-plans)
- [OpenAI – Sales](https://openai.com/contact-sales/)
- [CloudZero – uofficielle prisrapporter](https://www.cloudzero.com/blog/chatgpt-enterprise-pricing/)
- [Datatilsynet – pseudonymisering og anonymisering](https://www.datatilsynet.dk/regler-og-vejledning/behandlingssikkerhed/katalog-over-foranstaltninger/pseudonymisering-og-anonymisering)
- [Datatilsynet – personoplysninger](https://www.datatilsynet.dk/regler-og-vejledning/grundlaeggende-begreber/hvad-er-personoplysninger)
- [Datatilsynet – cloud](https://www.datatilsynet.dk/regler-og-vejledning/cloud)

Ingen tilbud modtaget, ingen sælgerkontakt foretaget, ingen licens købt, ingen løsning eller funktion godkendt til rigtige patientdata.
