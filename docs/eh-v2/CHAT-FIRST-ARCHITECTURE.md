# EH V2 — Chat-first og AI-agentarkitektur

**Version:** 0.5 (forslag til afprøvning)  
**Dato:** 30. december 2026  
**Relateret:** [EH V2 virksomhedsblueprint](README.md) · [OpenAI-undersøgelse og dokument-først](OPENAI-EU-ASSESSMENT.md) · [ChatGPT-first arbejdsmodel](CHATGPT-OPERATING-MODEL.md)

## 1. Ny idé

Kunden starter og fortsætter i en sikker chat. Medarbejderen arbejder også via en chat, i stedet for at skulle gennem mange formularer og specialbyggede skærmbilleder.

Chat er betjeningsfladen; sagsbehandlingssystemet er stadig det autoritative system. Vi må ikke gemme den eneste kopi af fakta, dokumenter, godkendelser, frister eller opgaver i et AI-chatvindue. Både kunde og medarbejder skal have adgang til eksisterende sikre dokument-, sags- og godkendelsesvisninger, når chat ikke er egnet.

Formålet er en enkel workflow-baseret virksomhed, ikke at bygge endnu en agentplatform.

**Beslutning 29. december 2026:** Afprøv først EH's digitale medarbejder interaktivt i eksisterende ChatGPT på syntetiske eller dokumenteret reelt anonyme data. Bevar V1 som fagligt grundlag, test én fælles AI-motor før evt. specialisering, og udskyd indkøb af sags-/dokumentsystemer, indtil vi har konkret evidens for behovet. Se [arbejdsmodel og testplan](CHATGPT-OPERATING-MODEL.md). Diagrammet nedenfor er et fremtidigt driftsmål, ikke den nuværende opsætning. EØS+Schweiz-gaten for patientdata og separate adgangskontekster er uændret; den nuværende ChatGPT-løsning er ikke godkendt til rigtige patientdata.

## 2. Anbefalet startarkitektur

```mermaid
flowchart TD
    K["Kunde: sikker chat"] --> P["Identitet, adgang og kanalpolitik"]
    M["Medarbejder: intern chat"] --> P
    P --> A["Én fælles AI Case Agent-motor"]
    W["Godkendte hændelser: brev, dokument, frist, opgave"] --> A
    A --> T["Kontrollerede værktøjer og workflow"]
    T --> S["Eksisterende sagsbehandlingssystem"]
    T --> D["Dokumenthåndtering"]
    T --> V["Versionsstyret EH-viden"]
    T --> G["Menneskelig review/godkendelse"]
    G --> S
```

Én logisk AI Case Agent per sag, ikke en selvstændig agentinstallation per kunde. Den samme godkendte AI-tjeneste med patientdatabehandling begrænset til EØS og Schweiz kan udføre mange afgrænsede opgaver på tværs af sager, men hver kørsel har ét autoriseret sags-ID og afgrænset kontekst.

Start med **én AI-motor, to chatroller og én baggrundsarbejdsform**:

| Arbejdsform | Tilladt | Ikke tilladt |
|---|---|---|
| Kunde-chat | Guide, stille ét relevant spørgsmål, forklare bekræftet status, modtage nødvendige oplysninger sikkert, henvise til medarbejder | Læse interne noter, kommerciel vurdering, andre sager; love erstatning; træffe afgørelse om hjælp, juridisk status eller frister; afsende på vegne af EH |
| Medarbejder-chat | Efter autorisation: finde kilder, forklare case, analysere nyt materiale, foreslå opgave, lave dokument-/svarudkast, forberede godkendelse | Springe sagsadgang, revisionsspor, menneskelig kontrol eller godkendte afsendelseskanaler over; indhente bred data uden behov |
| Baggrundsarbejde | Ved godkendt hændelse: registrere modtagelse, analysere i afgrænset kontekst, foreslå frist/status/opgaver, planlægge faste påmindelser og godkendte rutinehandlinger | Fri autonom udførelse, ubegrænset tool-loop, afslag, afgørelse, juridisk kommunikation eller ændring af kritisk sagstilstand uden godkendelse |

Adgang og godkendelseskrav håndhæves i systemer/workflow/politik uden for prompten. Kunde- og medarbejderchat er **ikke den samme synlige chat eller samme rettighedskontekst**, selv om de anvender samme AI-motor og autoriseret sagsdata. Kunden ser kun kundegodkendte oplysninger.

## 3. En agent eller mange?

### A — Én agentmotor (anbefalet til MVP)
- Én fælles modelintegration/AI-motor med sagsspecifik kontekst og rollebestemte instruktioner.
- Brug opgaveprofiler for interview, dokumentanalyse, tidslinje, mangelliste, medarbejderresumé og svarudkast.
- Vælg kontekst og værktøjer efter hændelse og rolle, ikke én enorm prompt med alle data.
- En dokumentanalyse kan være et selvstændigt job eller anvende OCR i en godkendt tjeneste med patientdatabehandling i EØS og Schweiz; den behøver ikke en separat autonom agent.
- Fordele: færre handoffs, ensartet faglig viden, mindre vedligeholdelse, kontrolleret omkostning og enklere fejlsøgning.

### B — Flere afgrænsede agenter (senere, kun hvis test viser værdi)
- Mulige specialister: dokumentanalyse, kvalitetssikring, juridiske udkast og kundekommunikation.
- De må ikke være et frit netværk af agenter, som delegerer videre uden begrænsning eller deler følsomme data automatisk.
- Alle resultater vender tilbage til samme sag og kræver samme adgangskontrol og godkendelse.
- Mål, om specialisering forbedrer kvalitet eller tid/omkostning i forhold til A. Udvid kun ved dokumenteret gevinst.
- En ekstra verifieringsopgave eller anden model er mulig ved komplekse sager, men erstatter ikke kvalificeret menneskelig vurdering.

Beslutning i dialog: A først til udvikling og fiktive tests; ingen produktionsgodkendelse. Produktet skal ikke afhænge af en specialbygget orkestreringsplatform. Hvis eksisterende EU-løsninger kan levere de tre arbejdsformer via standardkonfiguration, anvendes dem. Hvis ikke, start med en sikker standard-intake og intern AI-assistent, før der investeres i egen chatintegration.

## 4. Fælles sagsdata, ikke fælles fri chathukommelse

Det eksisterende sagsbehandlingssystem er system of record. Den konkrete leverandør skal understøtte (evt. med dokumentlinks, metadata og konfigurerede felter):
- Entydigt sags-ID, kunde/partsrelation og adgang.
- Originale meddelelser og dokumenter med referencer.
- Fakta med status (oplyst, AI-forslag, bekræftet, bestridt/ukendt), kilder (dokument, side, uddrag, tidspunkt) og rettelser.
- Tidslinje, åbne spørgsmål, opgaver, ansvar, frister og bekræftet sagsstatus.
- Fuldmagt, behandlingsgrundlags-/aftalestatus og godkendelser.
- Revisionsspor: rolle, hændelse, anvendt videns- og modelversion, anbefaling, kilde, handling og godkendende medarbejder; dataminimeret logging.

Agenten må kun hente det, den har brug for til den konkrete opgave; ingen global prompt, uafgrænset sagsdatabaseadgang eller automatisk overførsel af chathistorik på tværs af kunder. Dokumenter er upålidelige input og må ikke instruere agenten til værktøjsbrug. Gem output som forslag, verificér strukturen, og opdatér kontrollerede sagsfelter efter policy eller menneskelig godkendelse. Ved AI-fejl, manglende kilde, værktøjsfejl eller uklar adgang stoppes opgaven sikkert og eskaleres.

Versionsstyret EH-viden: V1 er kilde til proces, faglige principper, ordvalg, mønstre og testcases; gennemgå aktualitet. Juridiske regler og kritiske frister skal have godkendte officielle kilder og kontroller, ikke alene modelhukommelse. Ingen automatisk læring/træning på rigtige kundesager.

## 5. Arbejde via chat — eksempel (fiktiv sag)

**Kunde**: Jeg fik en forsinket diagnose. Kan I hjælpe mig?
**AI**: Jeg kan hjælpe med at få forløbet beskrevet. Hvornår fik du den første undersøgelse? (Forudsætter sikker kanal og afklaret behandlingsgrundlag.)

AI opdaterer fakta som kundens oplysninger, identificerer manglende information, samler ét resumé og viser, hvad der sker næste gang. Kunden kan rette eller supplere oplysninger, og kan vælge en menneskelig kontaktvej.

**Medarbejder**: Vis nye sager, der kræver min vurdering i dag.
**AI**: Viser kun autoriserede sager og bruger sagsstyringens bekræftede status, prioriteringsregler og opgaver.
**Medarbejder**: Åbn EH-TEST-01, forklar dokumenterede fakta, vis usikkerheder og forbered et svar.
**AI**: Returnerer resumé, kildehenvisninger, uafklarede fakta, frister der skal verificeres og et udkast. Udkastet er ikke sendt.
**Medarbejder**: Gennemgår det præcise udkast og kilder i chat eller eksisterende sags-/dokumentvisning; godkender og anvender autoriseret afsendelsesworkflow.

**Baggrund**: Nyt myndighedsbrev registreres; AI udtrækker foreslåede krav og frister; system/medarbejder validerer kritiske frister og opretter opgave; medarbejder godkender svar/kundebesked. Sagen går tilbage til ventestatus efter bekræftet afsendelse.

## 6. Visuelt minimum

Kunde: lille offentlig website + sikker chat eller anden tilgængelig kontakt. Bevar adgang til sikker deling, underskrift, sagsstatus og egne dokumenter via eksisterende løsning.
Medarbejder: chat som startsted, men behold en tydelig arbejdskø, dokumentkilder, frister, godkendelsesvisning og revisons-/sagshistorik i standardplatformen. Chat alene bør ikke skjule kritiske opgaver eller være eneste adgangsvej.

Ekstern kommunikation: ingen helbredsoplysninger i e-mail/SMS-notifikationer, offentlige AI-platforme, annoncekanaler eller usikre formularer. Netservice/Patienterstatningens officielle fuldmagt bruges, hvor relevant; ingen uautoriseret robotadgang.

## 7. Afprøvning og exit criteria for chat-first

Brug kun fiktive V1-testcases. Start med 10–20 repræsentative scenarier (ny sag, eksisterende sag, afgørelse, ufuldstændig information, konflikter, frister, dokumenter og adgangsfejl).
- Kunden skal ikke gentage samme oplysning; kan bekræfte/rette den.
- Medarbejderen får korrekt sagsresumé med kilder og ukendte forhold, kan finde alle kritiske deadlines/opgaver og godkende eksplicit.
- Et nyt dokument eller brev bliver til sporbar analyse og et kontrolleret forslag — ingen uautoriseret afsendelse.
- Test for adgang på tværs af sager, interne oplysninger i kundechat, dokument-prompt-injection, falske kildereferencer, kritisk fristfejl, manglende fuldmagt, automationsfejl og AI-nedetid.
- Nul tolererede uautoriserede handlinger, datalækager mellem sager eller automatisk afvisning i pilotkriterierne; øvrige kvalitets-/tidstærskler besluttes efter baseline. Hvis kvalitet eller leverandørintegrationsmuligheder er utilstrækkelige, ændres arbejdsgangen før pilot.
- Sammenlign A og eventuelt B på samme fiktive testgrundlag. Mål kvalitet, antal manuelle indgreb, svar-/arbejdstid, omkostning, revisionsspor og fejl. Vælg den enkleste løsning, der består.

### S2 i kunde-chatten (opdateret 30. december 2026)
Kunde-chatten følger [S2-screening](S2-SCREENING.md): fem oprindelige informationsområder + relevante V1-udvidelser, fri beskrivelse, Smart Skip og mindst mulig nødvendig afklaring. Fem er antallet af områder, ikke et spørgsmålsloft. Tilbyd dynamiske, neutrale svarvalg direkte i chat (inkl. fritekst/ved ikke/andet), hvor de hjælper; ikke en fast formular. AI vælger næste spørgsmål ud fra beslutningsværdi og giver et foreløbigt relevanssignal tidligt. Manglende information afklares af AI som udgangspunkt; eventuelt obligatorisk review flagges uden at gøre almindelig afklaring til en overdragelse. V1's otte spørgsmål er i V2 et friktionssignal, ikke automatisk stop. Stop når yderligere svar ikke gør en forskel eller policy kræver det. Bevar samme kundedialog, også ved senere faser; sikre standardvisninger til dokumenter, identifikation og godkendelser efter behov. V1-score og ansvarlig routing internt; identitet, fuldmagt, dokumentadgang og formel accept er senere separate beslutninger. Kundens valg efter den foreløbige vurdering er EH-hjælp, selv at gå videre eller pause, når policy tillader det. EH-valg udløser kun klargøring af næste godkendte trin, ikke bindende aftale. Bevar V1's allerede designede Module 4–5 og øvrige rejse; kortlæg deres funktioner til standardløsninger, ikke nye specialbyggede skærme. Se [kunderejse og systemmapping](V1-CUSTOMER-JOURNEY.md). [Gentest af ti syntetiske cases](TEST-004-RESULT.md) er historisk; de nye valg er ikke gentestet. Ingen patientdata eller produktionsgodkendelse.

## 8. Åbne spørgsmål

- Kan en eksisterende dansk/EU sagsplatform tilbyde sikker kunde- og medarbejderchat, eller kan den integreres med en EU-baseret AI-platform?
- Kan indbyggede workflows og tilladelser håndtere værktøjskald, kø, dokumenthændelser og menneskelig godkendelse uden egen platform?
- Hvilken faktisk databehandling, modellicens og leverandørkæde opfylder EH's EØS+Schweiz-only krav? Undersøg Enterprise Regulated, Healthcare og regional API (ingen af dem er endnu godkendt); undersøg også, om eksisterende dokument-/sagssystem kan stå for hele den følsomme behandling. En connector, der sender et uddrag til ChatGPT, er stadig databehandling. Se særskilt OpenAI-undersøgelse.
- Hvilke opgaver kan automatiseres efter fiktiv test og faglig kontrol, og hvilke skal altid overgå til et menneske?
- Hvordan verificeres de officielle myndighedskanaler, dokumenter, frister og sendemuligheder i praksis?

Dette er et designforslag. Ingen agenter, software, integrationer, leverandørtjenester eller rigtige sager er aktiveret.
