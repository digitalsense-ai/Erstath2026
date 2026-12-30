# EH V2 — ChatGPT som første digitale medarbejder

**Version:** 0.1  
**Dato:** 29. december 2026  
**Status:** ChatGPT-first udviklingsretningen er godkendt af Jan. Arbejdsmodel, værktøjsvalg og testplan nedenfor er foreslået arbejdsgrundlag; ingen produktionsgodkendelse.

Relateret: [Virksomhedsblueprint](README.md) · [Chat-first-arkitektur](CHAT-FIRST-ARCHITECTURE.md) · [OpenAI og EØS+Schweiz](OPENAI-EU-ASSESSMENT.md) · [Danske systemer og priser](DANISH-SYSTEMS-ASSESSMENT.md).

## 1. Beslutning: Afprøv virksomheden før indkøb

- Brug eksisterende ChatGPT som primært forsøgs- og udviklingsmiljø. Design arbejdet ud fra, hvad EH's digitale medarbejder konkret skal kunne; demonstrér opgaver med fiktive data, og mål hvad der faktisk virker.
- Bevar hele EH V1, herunder viden, regler, brugerrejser, testcases, prototyper og dokumentation. De er videnskilder, ikke krav om at genopbygge den tidligere Laravel-/CRM-arkitektur. Gennemgå faglig aktualitet og konflikt mellem gamle/nye regler.
- Start med én fælles AI-motor, to adskilte roller (kunde og medarbejder) og afgrænsede baggrundsopgaver. Separate agenter er en senere mulighed, kun ved dokumenteret gevinst.
- Udskyd køb af dyre, tilbudsbaserede alt-i-en-løsninger og opbygning af egen platform. Register, dokumentarkiv og evt. standardintegrationer vælges ud fra konstaterede behov og totalomkostninger, ikke ud fra antal features.
- EØS+Schweiz-kravet er uændret og er en gate før rigtig sagsdrift. Danmark foretrækkes. Ingen faktiske patientoplysninger (heller ikke blot pseudonymiserede) i nuværende ChatGPT, GitHub eller udvikling/testing. Anvend kun syntetiske eller dokumenteret reelt anonyme data. Produktion afventer kontraktuel og teknisk verifikation af hele behandlingskæden, juridisk/sikkerhedsmæssig kvalitetssikring og godkendelse af relevante integrationer. Hvis ChatGPT ikke kan godkendes til en følsom opgave, placeres den hos en godkendt løsning; ChatGPT kan fortsat varetage ikke-følsomme opgaver. Den nye retning er ikke en undtagelse fra sikkerhedskravet.
- Ingen bestilling, udvikling af software, automatisk myndighedsadgang, kontakt til leverandører, agentaktivering eller kundelancering er godkendt.

## 2. Seks ting den digitale medarbejder skal have

| Område | Minimum i forsøget | Senere ved rigtig drift |
|---|---|---|
| Viden | Versionsstyret EH-håndbog fra V1, aktuelle verificerede offentlige kilder, spørgsmål, tone, skabeloner, proces og eskalering | Faglig godkendelse, kildedatoer, ansvarlig, ændringshistorik, periodisk review |
| Arbejdsprocesser | Otte faser fra blueprint, standardsvar, næste handling, overlevering, rettelser og review | Godkendte konfigurerede workflows med tydelige pre-/postbetingelser |
| Hukommelse | GitHub = virksomhedens viden; fiktiv sagsjournal pr. test-ID som separat, eksplicit tilstand. Ingen afhængighed af fri samtalehukommelse | Godkendt eksternt sagssystem = autoritativ sagsdata, separat sikker dokumentopbevaring eller samme system; læs én autoriseret sag ad gangen |
| Værktøjer | ChatGPT kan læse den tilgængelige GitHub-viden, analysere syntetiske dokumenter, foretage offentlig research uden sagsdata og skrive udkast | Minimale verificerede skrive-/læsefunktioner i eksisterende systemer; rettigheder håndhæves uden for prompten |
| Automatisering | Start med menneskeligt initierede simuleringer, derefter afprøv ufølsomme planlagte opgaver og simulerede hændelser | Hændelser (nyt brev, upload, opgave, frist) eller kontrolleret planlagt kørsel med kø, fejl, idempotens, ingen dobbelt-afsendelse og uafhængig deadlineovervågning |
| Beføjelser | Maskér interne data i kundesvar, tydelig AI-oplysning, dokumenter usikkerhed, stop ved risici; medarbejder godkender kritiske beslutninger | Systemhåndhævet identitet, adgang, revisionsspor, menneskelig godkendelse af konkret handling, mulighed for at stoppe, rette og overtage |

### Viden fra V1: foreslået kilde-/konverteringsplan

- [Implementation Master Index](../IMPLEMENTATION-MASTER-INDEX.md): eksisterende arkitektur, prompts, kontrakter, proces og testbibliotek. Genbrug indhold, ikke nødvendigvis implementeringsregler.
- [AI Case Brain](../ai-case-brain/BRAIN-000-ai-case-brain-index.md): domæne, sagstype, tidsfristsignaler, skade/konsekvenser, kausalitet, dokumenter, information, kommerciel vurdering, næste spørgsmål, eskalering og forklaring. Start med BRAIN-020 first 50 MVP rules. Kritiske regler verificeres mod aktuelle kilder; ingen selvstændig automatisk afvisning.
- [Rulebook](../rulebook/RULEBOOK-000-index.md): versionsstyring af regelgrupper og faglig logik. Indlæs relevante regler pr. opgave frem for alt på én gang.
- [AI prompt pack](../prompts/PROMPT-001-ai-prompt-pack-overview.md): interview, fact extraction, screening, beslutningsstøtte, handover og review.
- [UX pack](../ux/UX-000-ux-index.md): kunderejse, tone, Smart Skip, hvem har bolden, næste handling, tilgængelighed. Bevar almindeligt dansk og 'vi' som EH's afsender, men oplys åbent om AI-brug.
- [TC-000 test case catalog](../../test-cases/TC-000-test-case-catalog.md): 100 business cases (TC-001–TC-100, ifølge kataloget). Verificér at konkrete fixtures er syntetiske før brug; registrér V2's tilsigtede adfærdsændringer særskilt.
- [Sikkerhedsgrundlag](../09-security-gdpr.md) og [OpenAI-undersøgelse](OPENAI-EU-ASSESSMENT.md): gennemgå relevante godkendelseskrav og gældende kilder.

Ingen masseimport af V1 eller automatisk optagelse af AI-genererede regler. Lav først en lille, fagligt kontrolleret EH-håndbog med 1) identitet og mandat, 2) fagregler/kilder, 3) otte arbejdsprocesser, 4) interview/spørgsmål, 5) skabeloner og 6) kvalitet, sikkerhed og eskalering. Mærk hver regel med kilde, version, status (udkast/godkendt/forældet), ejer og reviewdato. Adskil kommercielle kriterier fra juridisk plausibilitet og informationskvalitet; interne vurderinger må ikke vises til kunden. V1's tre scores (Case Strength, Information Quality, Commercial Value) er analyseinput, ikke automatisk afgørelse eller valideret sandsynlighed. Anvend officielle kilder fra Retsinformation, Patienterstatningen og relevante myndigheder, ikke modellens hukommelse som endelig retskilde.

**S2-præcisering:** [S2-screening](S2-SCREENING.md) fastlægger fem centrale informationsområder (ikke fem spørgsmål), versionsbevarelse af V1 og relevante supplerende felter, Smart Skip, V1-scorer og policybaseret next-step. Første samtale er ikke onboarding. Opdatering 30. december 2026: dynamiske svarmuligheder med fritekst, tidlig foreløbig relevansvurdering og AI-afklaring af manglende information før unødvendig medarbejderoverdragelse. Obligatoriske faglige review- og godkendelsesgates bevares; detaljer uden betydning for S2 udskydes. [TEST-004](TEST-004-RESULT.md) er re-test med historiske syntetiske inputs.

## 3. Arbejdsbeskrivelse: Hvem gør hvad?

A = kandidat til automatisering efter test og godkendelse, U = AI udarbejder forslag til menneskelig godkendelse, M = menneskelig beslutning. Under nuværende forsøg er alle handlinger simuleringer; ingen rigtige beskeder, registreringer, deadlines eller afgørelser.

| Arbejde | AI-leverance | Menneskelig kontrol |
|---|---|---|
| Kundeanskaffelse | Faglige offentlige tekster, ideer, kanal-/omkostningsrapport (A/U) | Godkend markedsføring, pris, kilder og claims; ingen patientdata i analyse/annoncer |
| Modtagelse/screening | Generel information, efter sikker onboarding relevant interview, fakta/resumé, spørgsmål, ukendte forhold, mulige frister (A/U) | Triage af hastende/usikre sager, reel vurdering og accept/afslag (M) |
| Onboarding | Aftale- og fuldmagtsudkast, tjekliste, opret sag som godkendt workflow (U/A) | Identitet, konkret fuldmagt og databehandlingsgrundlag, vilkår, aftale (M) |
| Dokumenter | Registrering, OCR hvis godkendt, kategorisering, dokumentliste, citater med side, tidslinje, mangler og modstrid (A/U) | Originaler, afgørende fakta, utydelige scans, kliniske signaler og usikkerhed |
| Juridisk forarbejde | Research på offentlige kilder uden sagsidentitet, problemstillinger, alternative forklaringer, udkast (U) | Juridisk/faglig vurdering, frister, beløb og valg af strategi (M) |
| Indsendelse | Ansøgnings-/svarudkast og bilagsliste, kontrolliste, registrering af bekræftet kvittering (U/A) | Godkend præcis tekst, destination, bilag, fuldmagt og autoriseret afsendelseskanal (M) |
| Aktiv sag | Analyse af nye breve, foreslå opgaver/frister/svar, status på eksisterende bekræftede data, interne rutinepåmindelser (A/U) | Bekræft deadline inkl. kilde, håndter partshøring, væsentlige kundebeskeder og myndighedssvar (M) |
| Afgørelse/afslutning | Resumé, skabelon for kundeinformation, åbne punkter, forslag til fakturagrundlag (U) | Afgørelse, anke/genoptagelse, økonomi, klientens valg, afslutning og retention/sletning (M) |
| Ledelse/drift | Ikke-følsomme KPI'er, kø-/arbejdsoversigt, rutinecheck, forbedringsforslag (A/U) | Budget, priser, leverandører, ansættelser, faglig compliance og forretningsbeslutninger (M) |

Kundens chat må aldrig se interne noter, kommercielle scorer eller andre sager. Medarbejderen skal kunne tilgå en synlig arbejdskø, originale dokumenter og præcise godkendelser. Automatisering må aldrig fortolke et manglende AI-svar som bekræftelse af at en frist er overholdt. Ingen garanti om erstatning, medicinsk diagnose eller autonom juridisk beslutning.

## 4. Hukommelse: En lille fælles sagsjournal

**Permanent virksomhedsviden** = GitHub (ikke patientdata), **autoritative sagsoplysninger** = senere godkendt register + originaldokumenter, **arbejdshukommelse** = afgrænset sagskontekst til den enkelte opgave, **læring** = menneskeligt godkendte generelle regel-/procesændringer baseret på syntetiske eller tilstrækkeligt anonymiserede erfaringer. Ingen automatisk træning på kundesager. ChatGPTs projekt-/agenthukommelse er et hjælpemiddel, ikke et sagsarkiv eller sikkerhedsgrænse.

Foreslået minimal logisk datastruktur til fiktive tests (ikke databasespecifikation eller valg af platform):

- ID og fase, sagsansvarlig, hvem har næste handling.
- Kundeoplyste fakta, AI-foreslåede fakta, bekræftede fakta, bestridte/ukendte fakta; kilde, version og rettelser.
- Originale dokumentreferencer, dokumentliste og tidslinje (dato, hændelse, kilde/side, usikkerhed).
- Afklaringsspørgsmål, opgaver, ansvar og deadline med bekræftelsesstatus + kilde; historik og næste handling.
- Aftale, identitet-/fuldmagtsstatus, kommunikation, udkast, godkendelser og faktiske afsendelseskvitteringer (kun i rigtig, godkendt drift).
- Assistentens output pr. opgave: sags-ID, anvendte kilder, forslag, usikkerhed, ændringsforslag, godkendelsesbehov og næste handling. Log godkendte handlinger med identitet/version/tidspunkt; minimer data i logs.

Brug et lille eksplicit fiktivt sagskort, fiktive dokumenter og en hændelseslog i testen. Afprøv ny chat: læs kortet og fortsæt fra næste opgave uden at kunden skal genfortælle historien. Ingen diagnose eller helbredsoplysning om en virkelig person må indgå.

## 5. Værktøjer og automatisering

Logisk værktøjskatalog, ikke nye softwaremoduler:

| Funktion | Første forsøg | Drift (afventer verificeret standardløsning) |
|---|---|---|
| Find EH-regel og offentlig kilde | Læs GitHub, webresearch med generelle søgninger | Versionsstyret godkendt vidensgrundlag; ikke patientindhold i ekstern webresearch |
| Hent sag og dokument | Giv kun relevant syntetisk materiale i chat | Autoriseret sags-ID, mindst mulige felter og dokumentuddrag i godkendt dataflow |
| Gem forslag og opgave | Opdater fiktivt sagskort og log manuelt | Validerede opdateringer via eksisterende sagsplatform/connector; adskil forslag og bekræftede data |
| Generér dokument/svar | Udkast uden afsendelse | Review af eksakt version, destination, bilag og entydig kvittering |
| Vis arbejdskø | Simuleret liste og prioritering | Kontrolleret datakilde, validerede frister og opgaver; uafhængig overvågning |
| Sikker besked, signering, faktura | Simulér udkast og godkendelse | Brug eksisterende sikre kanaler, signering/regnskab; godkend og verificér integration særskilt |

Start ikke med at købe systemer. GitHub-connectoren er allerede demonstreret med læsning og opdatering af ikke-følsomme EH-dokumenter. ChatGPT kan anvendes interaktivt til udvikling, research og syntetisk analyse. Projekter understøtter filer/instruktioner og kontekst; plads, hukommelse, rettigheder og funktioner kan afhænge af settings og plan. Workspace Agents findes for Business/Enterprise ifølge OpenAI og kan anvende apps, planlagte kørsler og API-triggers. Team tasks og understøttede event-triggers findes også; konkret adgang, forbrug, opsætning, rolle og kompatibilitet skal kontrolleres før brug. Byg ikke på gamle Custom GPTs uden at kontrollere migrations-/retirement-status. Ingen offentlig kundeagent, kundeidentitet, baggrundshændelser, integration eller sikker adgang er testet eller godkendt her. Kunde- og medarbejderchat skal være separate adgangskontekster, selv med samme AI-motor. Systemadgang skal være kontrolleret uden for prompten.

Officielle produktkilder kontrolleret 29. december 2026:
- [Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
- [ChatGPT Workspace Agents for Enterprise and Business](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business)
- [Team tasks](https://help.openai.com/en/articles/20001540-creating-and-managing-team-tasks-in-chatgpt)
- [Scheduled tasks](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt)
- [Custom GPT retirement/migration FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq)

## 6. Første arbejdsinstruks (forslag, ikke aktiveret agent)

> Du er EH V2's digitale medarbejder. Hjælp kunden og medarbejderen med at gøre næste rigtige arbejdsopgave enkel. Brug EH's versionsstyrede, fagligt godkendte instruktioner og relevante aktuelle kilder. Arbejd kun i den autoriserede rolle og den autoriserede sag. Læs sagskortet før du spørger; kunden skal fortælle sin historie én gang. Registrér fakta med kilde og status; adskil oplysning, evidens, fortolkning og ukendt. Opfind aldrig kilder, tal, frister, dokumenter eller sagsstatus. Foreslå næste opgave, ansvar og begrundelse. Stop og eskalér usikkerhed, adgangsfejl, kritiske frister, manglende mandat og væsentlige beslutninger. Kritiske beslutninger og afsendelser kræver godkendelse. Fortæl kunden på almindeligt dansk hvem der har bolden, hvad der sker næste gang, og om de skal gøre noget. Vis aldrig interne vurderinger til kunden. Udviklingsmiljøet tillader kun konstruerede eller dokumenteret anonyme sager; ingen reelle kundekontakter, dokumenter eller produktionshandlinger.

Prompten er ikke en sikkerhedsgrænse. Den senere løsning skal håndhæve roller, adgang, godkendelser og værktøjsbegrænsninger teknisk.

## 7. Afprøv først — vælg systemer bagefter

1. **Onboarding af AI-medarbejder:** Gennemgå V1-indekser og relevante grundregler; opret lille EH-håndbog, fælles arbejdsinstruks og fiktivt sagskort. Verificér kilder og regelstatus. Ingen ny softwarekode.
2. **Test én sammenhængende fiktiv sag:** Skift manuelt mellem simuleret kunde, medarbejder og hændelse. Screening, acceptforslag, onboarding, 5–10 konstruerede dokumenter, tidslinje, ansøgningsforslag, fiktivt myndighedsbrev og afgørelse, review og afslutning. Dokumentér alt som udkast. Test fortsættelse i ny samtale fra sagskort.
3. **Test 10–20 repræsentative V1-scenarier:** ny sag, eksisterende sag, afgørelse/genoptagelse, mangelfulde dokumenter, modstridende datoer, uklar frist, risiko for dobbelthåndtering, falsk kilde, forsøg på fremmed sagsadgang, dokument-prompt-injection, manglende godkendelse og værktøjsfejl. Udvid til kataloget efter behov.
4. **Afprøv kontrolleret automatisering:** ufølsom ledelses-/vidensopgave eller fiktiv hændelsesindbakke, med synlig log, begrænset antal forsøg, deduplikering og manuel fallback. Planlagt AI-kørsel må aldrig være eneste beskyttelse mod overset frist.
5. **Krav og økonomi:** Klassificér konkrete huller som (a) kan ChatGPT allerede løse, (b) kan eksisterende sags-/dokumentværktøj løse uden AI, (c) kræver standardintegration, (d) kræver menneske. Indhent pris og verificér funktioner kun for nødvendige tjenester. Sammenlign samlede omkostninger pr. måned og pr. sag inkl. medarbejderreview, licenser, kreditter/AI-forbrug, dokumentopbevaring, signering, integration, support og drift; ingen budgetantagelse eller leverandørvalg er besluttet.
6. **Produktionsgate:** Godkend EØS+Schweiz for al patientdata, DPA/underdatabehandlere, aktuelt behandlingsgrundlag, konsekvensanalyse, retention, ingen træning, rolle-/adgangsstyring, log/backup/support, myndighedsflow, sikker kommunikation, menneskelig faglig kontrol, drifts- og fallbackplan. Hvis compliance ikke kan opfyldes, flyt den følsomme behandling eller vælg anden løsning; ingen undtagelse er givet. Kræv eksplicit godkendelse før rigtig kunde.

### Måling og exit-kriterier

- Manuel baseline: registrér aktiv medarbejdertid pr. opgave ved samme syntetiske case, AI-assisteret tid inkl. review/korrektion, ventetid separat, antal opgaver løst uden korrektion, omkostning og faktisk automationsgrad. Mål besparelse = (manuel tid minus AI-assisteret tid) / manuel tid; rapportér også menneskelig tid og fejl pr. fase. Ingen ubekræftet 80–90% automatiseringspåstand.
- Evaluer præcision og kildebelæg for kritiske fakta, manglende eller modstridende oplysninger, frister, retvisende status, kundens gentagelser/forståelse, sagsfortsættelse, overdragelse og sikre godkendelser.
- Foreslå nul tolererede kritiske fristfejl, uautoriserede handlinger, datalækager mellem sager, automatisk afvisning og opdigtede kritiske kilder i frigivelsestesten. Ingen modelgaranti; kvalificeret menneskelig review og uafhængige kontroller fortsat nødvendige. Øvrige tærskler besluttes efter faktisk baseline.
- Efter testen: dokumentér hvad vi ikke kan løse med nuværende ChatGPT og eksisterende standardværktøjer; vælg mindste nødvendige sagssystem/dokumentarkiv og kun derefter evt. særskilt specialistagent.
