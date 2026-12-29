# EH V2 — Dansk marked for samlet sagsstyring, dokumenter og AI

**Dato:** 29. december 2026  
**Status:** Offentlig leverandørundersøgelse, ingen kontakt, demo, tilbud, aftale eller produktionsgodkendelse.  
**Relateret:** [Virksomhedsblueprint](README.md) · [Chat-first-arkitektur](CHAT-FIRST-ARCHITECTURE.md) · [OpenAI-undersøgelse og dokument-først](OPENAI-EU-ASSESSMENT.md).

## 1. Evalueringsprincip

EH ønsker eksisterende standardløsning (helst én) med sikker kundeindgang, sagsstyring, dokumentarkiv, AI-dokumentanalyse, menneskelig godkendelse og begrænsede integrationer. EØS+Schweiz-only for **al behandling af patientdata** er ufravigelig gate; Danmark foretrækkes. Ingen AI-træning på patientdata. En erklæring om GDPR, regional lagring, EU GPU eller lokal model er ikke alene nok. Hver konkret funktion og underdatabehandlerkæde skal verificeres, inklusive OCR, embeddings, routing, logs, support, backup og web-/API-integration. Ingen rigtige patientdata i evaluering.

Vurdering = foreløbig produktfit, ikke konklusion om sikkerhed eller juridisk egnethed. Offentlige listepriser er ikke samlet tilbud; priser i DKK per bruger/måned ekskl. moms medmindre andet angivet. Ikke-prissatte moduler, forbrug, opsætning, migration, drift, andet abonnement og support kan ændre total. Antagelse: EH kan starte med 1–2 sagsmedarbejdere; ikke besluttet bemanding.

## 2. Kandidater

| Leverandør og produkt | Sags-/dokumentfunktion | AI | Pris | Foreløbig gate |
|---|---|---|---|---|
| Juris Legal ApS (Danmark) – Juris OS | Collections: dokumenter, chat, casekontekst, tidslinje, mails; Library; tilkøbt Workflow | Dansk/EU-retskilder, dokumentanalyse, AI-workflows med review | Core 395 årligt/495 månedligt; Pro 995 årligt/1.195 månedligt; workflow særtilbud | **Betinget/standard ikke godkendt:** DPA v1.3 nov. 2026 dækker art. 9-oplysninger, Azure Sverige/Irland og Firestore Frankfurt; chat-routing og websøgning kan behandle forespørgsler uden for EU. Kræv kontrakt og teknisk afkobling uden for EØS+CH inkl. patientoplysninger i søgetekst; fuld sag/portal ikke bevist. |
| Nordium ApS (Danmark) – Averix | Sagsspecifikt workspace, dokumentupload, OCR, tidslinje, sidehenvisning, roller | Egen lokalt drevet LLM ifølge leverandøren; dokumentchat og juridiske udkast | Pris ikke offentlig; AI angiveligt inkluderet uden tokenbetaling | **Undersøg demo:** venteliste; konkret model/hosting, dataflow og DPA ikke offentligt dokumenteret; ikke bevis for behandlingssted eller robust anonymisering; fuld livscyklus/portal/API ukendt. |
| APIZ ApS (Danmark) | Sagsmapper, upload, OCR, research og udkast; ikke dokumenteret komplet CRM/ESDH | Dokument-/juridisk chat, kilder; API/MCP på vej (Enterprise) | Basic 699, Pro 1.299, Enterprise tilbud | **Betinget:** venteliste; Azure/Azure OpenAI beskrives som EU/EØS (Sweden Central produktionswebapps); ekstern Exa-søgning i USA; leverandøren angiver ingen konkret sagsinformation/identifikatorer i Exa. Kræv afkobling, bevis for EU-kæde, behandling af art. 9 og adgangskontrol. |
| Levano ApS (Danmark) | Sager, deadlines, klienter/pipeline, dokumenter, faktura; Praksis inkl. Digital Post, klientportal, signering; Komplet API/webhooks | AI på egne sager, retskilder og agentiske workflows i Komplet | Basis 699 + AI; Praksis 1.699 + AI; Komplet 2.499 inkl. 300 kr. bruger-AI (yderligere forbrug muligt); assistent 299 (ikke sagsansvarlig); ingen minimum; årsaftale 10 måneders pris | **Afvist med nuværende AI-kæde:** DPA/subprocessor-listen v2.3 7/12/2026 angiver amerikansk behandling af prompts/kontekst (Anthropic), tekster (TypeSafe, OpenAI), semantisk indeksering (Voyage), web (Tavily); amerikansk transaktionsmail og andre eksterne tjenester. EU-lagring ændrer ikke dette. Bed om komplet regionlåst alternativ, inkl. embeddings, før revurdering. Pilot/tilgængelighed bekræftes. |
| cBrain (Danmark) – F2 | Komplet ESDH, sager, dokumenter, godkendelser, processer, audit | F2 AI Assistant, AI Expert og AI Task Specialist; konfigurerbar, lokalt/on-premises alternativ | Tilbud, ikke offentlig listepris | **Stærk teknisk kandidat:** lokalt AI-modul beskrevet af leverandøren; kræv konkret fuldt datakort/kontrakt. Målrettet offentlige myndigheder; om privat EH med få brugere kan få standardløsning til rimelig pris uafklaret. Helst leverandørdrift i DK, ikke egen infrastruktur. |
| EG Danmark – Lex247 (svensk udviklet) | Komplet case, dokument, tid, faktura, intake, integration med MS365 | AI-drevne workflows markedsføres; egentlig analyse af store journaler/OCR, pris og funktioner ikke dokumenteret | EUR 80 pr. basic bruger/md., ingen minimum (~597 DKK ved regnekurs 7,46 DKK/EUR); særmoduler/AI ukendt | **Standard ikke godkendt:** underdatabehandlerliste 1/6/2026 angiver tredjelandsoverførsel for Microsoft. Kræv konkret undtagelsesfri opsætning; dokumentanalyse er ikke bekræftet. |
| Epona Advosys (dansk produkt, dansk/nederlandsk koncern med global tilstedeværelse) | Sager, dokumenter og økonomi; Epona Cloud DK. JustiCase/Epona365 er nyere kombination. | Epona KMS (videnstyring) AI-agenter/MS365 og Copilot; konkret Advosys sagsanalyse ikke bekræftet | Tilbud; CORE/PRO, hosting og moduler, særskilt AI/M365-licens mulig | **Betinget:** dansk lager, men evt. Microsoft, koncernsupport og alle AI-dataveje skal dokumenteres. Ikke antage at KMS alene analyserer patientjournaler eller at AI er inkluderet. |
| Alphatrods ApS (Danmark) – CaseFlow | Konfigurerbare sagsprocesser, formularer, dokumentlæsning, sagsdata, regler, API, logning | Elias AI-sagsbehandler, mangler, dokumentudtræk, forslag, review | Tilbud | **Betinget:** ikke dokumenteret EØS/CH-only; undersøg originaldokumentarkiv/retention og hosted standardudgave til 2 brugere uden custom build; ellers modstrid med EH's enkelthed. |

## 3. Supplerende/frasorterede

- EG CapLegal: klassisk sag/dokument/økonomi; fast per bruger, offentlig beløbspris ikke fundet; ikke dokumenteret integreret dokumentanalyse; tidligere fund om tredjelandsoverførsler.
- OpenCase (Lamotech): dansk Nextcloud-baseret open-source ESDH med AI-assistent, arbejdsflows, sikker sagsjournal; lokalt/europæisk host muligt. Udviklet til kommuner, pris ikke fundet, AI-kæde og privat standardtilgængelighed ikke verificeret.
- KMD WorkZone: komplet ESDH, processer, OData API, AI til redaktions-/anonymiseringsforslag; omfattende AI-dokumentanalyse endnu ikke dokumenteret i produktguide 2026.2. Offentligt/enterprise; tilbud.
- Simplitize ESDH: dansk M365/SharePoint-baseret standardløsning til bl.a. juridiske/skadesager; kan udvides med Copilot/Power Automate. Prisliste bag download, beløb ikke verificeret. Ingen selvstændig regional AI-garanti.
- Legal Spark: funktionelt interessant pris 2.995 DKK/md. Advokat & Forsvarer, 9.995 DKK/md. Enterprise op til 7 brugere, filer/analyser begrænsede; **frasorteret** som dansk kandidat, da privatlivspolitik (opdateret 25/11/2026) angiver udbyder i Dubai, UAE og mulige overførsler uden for EU/EØS.
- Ingen kandidat er godkendt som løsning, og der er ikke verificeret tilbud, kontrakt eller fuld produktdrift.

## 4. Prioriteret afprøvning (forslag)

1. Juris OS: første demo for lille team hvis de kan levere låst region (og deaktivere/erstatte routing og web) og klare fuld sagsproces med standardkonfiguration.
2. Averix: tidlig demo for lokalt AI-koncept; få pris, faktisk adgang, databehandleraftale, datacenter, model, dokumentarkiv, workflow/frist/portal og integrationer.
3. cBrain F2: få afklaret om 1–2 brugere/privat virksomhed kan få driftet dansk standardløsning til rimelig totalpris.
4. APIZ: juridisk AI med dokumenter, pris og venteliste; afklar art. 9, Exa, fuld sagsproces, produktstatus og API/MCP.
5. Alphatrods CaseFlow: kun hvis standardkonfiguration kan leveres uden egen udvikling, dataflow er godkendt og prisen passer.
6. Levano: stærk funktionel benchmark men ikke i patientdatadrift med nuværende dokumenterede USA-afhængigheder. Genoptag kun hvis hele den følsomme behandlingskæde kan ændres. EG/Epona som alternative klassiske fundamenter ved dokumenteret løsning.

## 5. Konkrete priser ved to fulde brugere, ekskl. moms

| Produkt | Måned | År (12 mdr. ved månedlig afregning medmindre angivet) |
|---|---:|---:|
| Juris Core (måned) | 990 | 11.880 |
| Juris Core (år) | 790 effektivt | 9.480 |
| Juris Pro (måned) | 2.390 | 28.680 |
| Juris Pro (år) | 1.990 effektivt | 23.880 |
| EG Lex247 Basic | EUR 160 (~1.194 DKK) | ~14.323 |
| APIZ Basic | 1.398 | 16.776 |
| APIZ Pro | 2.598 | 31.176 |
| Levano Basis | 1.398 + AI/tilkøb | 16.776 + AI/tilkøb |
| Levano Praksis | 3.398 + AI | 40.776 + AI |
| Levano Komplet | 4.998 (+ evt. ekstra AI, SMS, mv.) | 59.976 (49.980 med offentlig årsrabat, evt. ekstra forbrug) |

Priser er ikke sammenlignelige totalomkostninger. Juris tilpassede workflows særskilt; APIZ venteliste; EG Basic AI-pris og dokumentanalyse ukendt; Levano aktuelt ikke godkendt til patientdata. Ingen reel pris kan fastsættes for tilbudsprodukter. Ingen faktisk valutakurs slået op; 7,46 DKK/EUR er budgetkurs.

## 6. Demo og tilbud på samme fiktive skadecase

- Opret kunde og case; indlæs 100–300 fiktive sider inklusive skannede bilag, breve, journaler. AI skal udtrække tidslinje, kildeside, dokumenterede kontra ubekræftede fakta, mangler og foreslå opgaver/frister.
- Casearbejde via chat, fælles EH-proces/regelbibliotek adskilt fra patientdata, godkendelsesstop før afsendelse og kritiske sagsændringer.
- Kundens sikre intake/portal, identitet, status, dokumenter og beskeder; spørg om kunde-chat med AI kan være begrænset til egen sag eller kræver separat integration.
- Caseejer, adgangsroller pr. sag, frist- og opgavekø, log, versioner, opbevaring, sletning/backup og eksport.
- Bed om skriftlig DPA for planlagt art. 9-data, hele geografiske datakæde (OCR, indeks, embeddings, LLM, routing, safety, logs, support, backups, integrationsleverandører); ingen patientdata udenfor godkendt region og ingen træning. Mulige uundgåelige lovkrav og supportadgang afklares.
- Bed om pris på 1, 2 og 5 brugere, 100/500 aktive sager og 300 sider/sag som illustrative scenarier; inkludér AI, dokumentkapacitet, OCR, sikker kundeindgang, workflows, API, opsætning, support, eksport, minimum/kontrakt/overage. Ingen bestilling eller pilot med realdata uden godkendelse.

## 7. Officielle referencer

- Juris: [Platform](https://juris.legal/platform), [priser](https://juris.legal/en/pricing), [DPA v1.3](https://os.juris.legal/databehandleraftale)
- Averix: [Produkt, venteliste og kontakt](https://averix.dk/)
- APIZ: [Priser og venteliste](https://www.apiz.dk/pakker-og-priser), [databehandling](https://www.apiz.dk/databehandling), [integrationer/advokater](https://www.apiz.dk/advokater)
- Levano: [Priser](https://levano.dk/priser), [seneste offentliggjorte subprocessor-liste EN](https://levano.io/security/sub-processors), [DA](https://levano.dk/sikkerhed/databehandlere)
- cBrain: [F2](https://www.cbrain.com/da/software-sider/cbrain-f2-platformen), [AI Task Specialist](https://www.cbrain.com/da/software-category/ai-task-specialist)
- EG: [Lex247](https://egsoftware.com/dk/legal-tech/eg-lex247), [pris](https://egsoftware.com/global/legal-tech/eg-lex247/price), [sagsstyring](https://egsoftware.com/dk/legal-tech/eg-lex247/sagsstyring), [underdatabehandlere](https://egsoftware.com/documents/eg-lex247-sub-processor-en), [CapLegal](https://egsoftware.com/dk/legal-tech/eg-caplegal)
- Epona: [Advosys](https://epona.com/da/legal-software/advosys/), [hosting](https://epona.com/da/legal-software/advosys/epona-cloud-hosting/), [AI/KMS](https://epona.com/da/legal-software/epona-kms/), [koncern](https://epona.com/da/about/)
- Alphatrods: [CaseFlow](https://alphatrods.dk/caseflow/)
- OpenCase: [produkt](https://opencase.dk/)
- KMD: [AI guide 2026.2](https://docs.workzone.kmd.net/2026_2/da-dk/Content/WZAI_Guide/Home.htm)
- Simplitize: [ESDH](https://simplitize.dk/esdh-sagsstyring/)
- Legal Spark: [privacy](https://www.legalspark.dk/privatliv), [pris](https://www.legalspark.dk/sagsforberedelse)

Ingen data om rigtige patienter. Kandidatliste, ikke valg eller juridisk godkendelse.
