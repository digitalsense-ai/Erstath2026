# EH V2 — Aktenplatz + ChatGPT: V1 krav- og workflowvurdering

**Dato:** 30. december 2026 · **Version:** 0.1 · **Status:** offentlig dokumentationsundersøgelse; førsteprioritet til syntetisk afprøvning, ikke endeligt leverandørvalg. Ingen køb, kontakt til leverandører, konto, MCP-forbindelse, testkørsel, implementering eller produktionsgodkendelse. Ingen faktiske patientdata.

## 1. Grundlag og konklusion

Kilder til EH: [V1's systemmapping (20 UAT-trin)](V1-END-TO-END-SYSTEM-MAPPING.md), [S2 v1.2](S2-SCREENING.md), [kunderejse](V1-CUSTOMER-JOURNEY.md), [V1 matrix og regler](V1-REUSE-AND-MATRIX.md), [DOC-12 Data Dictionary v2.0](../12-data-dictionary.md), [POL-004 identitet og samtykke](../../policies/POL-004-identity-and-consent-policy.md), [POL-006 dokumentindsamling](../../policies/POL-006-document-collection-policy.md) og [OpenAI EØS+CH gate](OPENAI-EU-ASSESSMENT.md). Systemmappingens begrænsning for ufuldstændige V1-prototypefiler gælder stadig. Ingen ny Vercel-gennemgang. Produktdokumentation er leverandørudsagn, ikke en empirisk test.

**Anbefaling:** Aktenplatz er en usædvanligt god kandidat til S+D (sag, dokumenter, arbejdskø, opgaver og store dele af C/Min Sag). Dens leverandørdokumenterede MCP-forbindelse er en mulig standardvej til ChatGPT-medarbejderchat. Kunden kan allerede bruge en portal med livebeskeder, opgaver, dokumentanmodning og delte sager; det er IKKE dokumenteret, at portalens beskedfunktion kan bruges som en AI-kundechat med interaktive valgmuligheder, eller at ny kunde uden konto kan starte S2. Ingen godkendt fuld livscyklus endnu. Kritiske huller: præcis dataadskillelse, V1-gates og revisionshistorik, dansk kundeoplevelse, ChatGPT-residency og art. 9, identitet/signering, besked-API, AI-udtræk og kildelinks samt myndighedskanal.

Statusnøgler: **D** = relevant standardfunktion dokumenteret (ikke testet); **K** = delvist dækket/konfigurering, integration eller bevis kræves; **M** = må varetages af andet system eller autoriseret menneske, ingen dokumenteret standardfunktion i Aktenplatz. Alle er underlagt sikkerhedsgaten. Ingen procentberegning fra kvalitative statusser.

## 2. Produktets konkrete funktioner

- Akte = sag med felter, kontakter, medarbejdere, prioritet/status, noter, dokumenter, kommentarer, opgaver, historik, aftaler, mails, parent/subcase. Projekter, boards/trays, filtre og skabeloner. [A1, A2, A3].
- Dokumenter: mappe-/filskabeloner, upload, download, OCR, filmetadata, filstatus, versioner, PDF-visning, dokumentrelationer, revisionsspor, eksport/backup/object lock. Dokumentanmodning og modtagelsesstatus inkl. linkmulighed. Malwarekontrol og kritiske journaldetaljer (dansk OCR, sidehenvisning, fuld PDF, filgrænser, uforanderlige originaler, integritet, retention) skal verificeres. [A4–A6].
- Portal: invitation til konto, deling af sag/mappe/dokument, mulighed for upload, udløb/tilbagekaldelse, dokumentanmodninger med enkeltvise uploads, kalender, egne opgaver, realtidsbeskeder til teamet. Fuldt delt sag viser sagsfelter (read-only), noter, vedhæftninger og egne opgaver; en hel sag må derfor ikke deles før intern felt-/noteseparation er bevist. Kundeopgaver kan tildeles registrerede brugere; team-tildelte opgaver markeres ikke nødvendigvis færdige af kunden i sagsvisningen. [A7–A10].
- Workflows: hvis/så-regler ved flytning af sag, tildeling, opgavetyper og efterfølgende opgaver, oprettelse af opgave ved dokument modtaget, gentagende opgaver og påmindelser. Aktenpilot kan foreslå eller auto-gemme dokumenter; auto-flytning bør ikke aktiveres før isolation/deduplikering er testet. Workflow eller visuel dokumentstempel er ikke bevis for tvungen godkendelse af en specifik version eller blokeret statusændring. [A11–A13].
- Rolle/grupper, enkelt-sags-/tray-restriktion og tildelt-only, filrettigheder og mulighed for default-deny; permission-præcedens og arvet adgang er afgørende test. Audit-log med bl.a. filaktivitet/status/rettigheder, CSV; visningsvindue op til 90 dage er ikke bevis for faktisk logretention. [A14–A15].
- MCP (Model Context Protocol): leverandøren dokumenterer oprettelse/visning af projekter/sager, ændring af titel/status/felter, listning/oprettelse af mapper og filer, søgning i sager/dokumentindhold/kontakter, oprettelse/tildeling/afslutning af opgaver. AI bruger brugerrettigheder og projektfreigivelse (default off; selv oprettet projekt auto-frigives), logges, kan ikke slette eller arkivere; rettigheder, grupper, sikkerhedsregler og backup er uden for MCP. Markedsføringsside anfører kildebaseret fuldtekstsøgning; præcise schemas, page-ID, filbytes, størrelse, skrivevalidering, besked/portal-tool og idempotens ikke verificeret. [A16–A18].
- REST/API, WebDAV, webhooks (nyt dokument, godkendelse, status) og standardeksport annonceres. Opgave-, portalbesked-, autorisations-, approval-endpoints, event payload/signatur/retry og produktionsadgang ikke verificeret. Tysk FAQ angiver REST og AI inkluderet, engelsk FAQ placerer API under Enterprise; kræv skriftlig bekræftelse. [A19–A21].
- Login: e-mail engangskode og passkey dokumenteret, ikke dansk MitID. DocuSign-integration findes, men ingen verificeret MitID-identitet eller godkendt dataflow. Produktdokumentation angiver tysk og engelsk (ikke dansk). [A22–A24].

## 3. Kunderejsen — præcise V1-trin (C1–C10)

| V1-trin | Status | Realisering og hul |
|---|---|---|
| C1 Første besøg | M | Behold eksisterende offentlig indgang/V1-design, ingen patientdata i tracking/URL. Aktenplatz er inviteret portal, ikke dokumenteret offentlig AI-intake; sikker behandling og information før følsomt indhold. |
| C2 Guidet samtale | K | ChatGPT/S2 v1.2 afklarer fem områder, Smart Skip, bekræfter og giver klikvalg/fri tekst. Portal har menneske-til-team livechat; bot/inbound+outbound API, session før konto, klikvalg, kundeisolation og genoptagelse ikke dokumenteret. Gem oprindelige svar og tilstand i godkendt system. |
| C3 Foreløbig screening | K | Eksisterende V1-regler, numeriske scores, policy/review og kundens valg EH/selv/pause i AI; Akte-felter og interne noter/artefakter kan holde forslag. Bevis runtime-validering, versioneret scoring, adskilt kundevendt status, ingen autoafvisning eller for tidligt MitID. |
| C4 Opret sagen | D/K | Akte fra skabelon med kontakter, ID, felter, opgavetyper, dokumenter, parent/subcase; MCP oprettelse/opdatering. Test samme identitet fra lead til sag, merge/deduplikering, kladde vs aktiv klient, kilde/confirmations og revisionslog. |
| C5 Samarbejdet begynder | M/K | Aktenplatz gemmer gate-status/bevis/ref til aftale, men login er ikke MitID; signering og myndighedsfuldmagt er særskilte godkendte kanaler. Ingen repræsentation, indsendelse eller klientaccept før menneskelig godkendelse og V1's afhængige gates. |
| C6 Min sag | D/K | Portal med delte filer/sager, beskeder, egne opgaver, kalender og dokumentanmodning. Standard kan erstatte meget V1. Kritisk: hel sagsdeling kan vise felter/noter; test præcis whitelist; behov for dansk UI, 'hvem har bolden/næste handling', opgavesvar og AI-chat. |
| C7 Sagen er sendt | K/M | Sagsstatus, dokumentpakke og kvitteringsreference i Akte. AI forbereder, medarbejder verificerer og sender via officiel kanal; portal viser godkendt status først efter faktisk bevis. Netservice-API ikke dokumenteret. |
| C8 Afventer behandling | D/K | Trays, ansvar, opgaver, reminder, automatisk opgave ved upload. AI analyserer brev efter godkendt databehandling; verificeret menneskelig deadline og næste kontrol. Portal opgave/besked; ingen patientinfo i mailnotifikation. |
| C9 Afgørelsen forklaret | K | Gem original og metadata; MCP fuldtekstsøgning og AI-forslag med dokument-ID/version/side, beløb og frist. Kræver kvalitetstest og human review; portal sikkert godkendt svar og kundens valg, ikke auto-anke. |
| C10 Sagen afsluttet | D/K | Aktenplatz UI arkiverer sag; status/tjekliste, tilbagerulning/export/retention. MCP kan ikke arkivere. Medarbejder kontrollerer frister/økonomi før lukning, godkendt besked og retention, evt. faktura i separat standardregnskab. |

## 4. Medarbejderrejsen — præcise V1-trin (E1–E10)

| V1-trin | Status | Realisering og hul |
|---|---|---|
| E1 Arbejdskø | D | Boards/trays, filtre, prioritet, assignee, egne opgaver, deadline og reminders; bevis uafhængig kø ved AI-nedetid og korrekt sagsscope. |
| E2 Sagsdetalje | D/K | Akte med felter, dokumenter, noter, kontakter; AI sammendrag og mangler via MCP, test kontrolleret tilgang og kildeobservation. |
| E3 Sagsmotor | K | V1-viden i godkendt AI, dokumentindhold via MCP/OCR, separate forslag i Aktenplatz. Ikke en ny scoremodel. Bevis dokumentudtræk, bekræftelsesstatus, præcis kilde og ingen overskrivning af verificeret faktum. |
| E4 Intelligent tidslinje | K | Standard ændringshistorik er IKKE klinisk hændelsestidslinje. Foreslåede dokumentbaserede hændelser med dato/usikkerhed, reference/side og review i struktureret note eller versioneret artefakt; test søgning, eksport og rettelser. |
| E5 Næste handling | D/K | AI opretter tilladte opgaveforslag/tildeling og noteforslag; medarbejder godkender faktisk overtagelse/væsentlig besked. MCP kan ændre status og lukke opgaver; afgræns rettigheder/tool-scope: prompt alene utilstrækkelig. |
| E6 Afventer kunden | D/K | Dokumentanmodning pr. item, portal, frister/status, opgave ved ny fil, reminders, workflow. Bevis meddelelsesevent og klientbesked kan knyttes til sag; ingen auto-ready før kontrolleret opfyldelse, fejl/duplikat synlig. |
| E7 Klar til indsendelse | K/M | AI forbereder ansøgning og bilagsliste; versionskontrol og dokumentbinder muligt, men binder medfører portaladgang og er ikke default afsenderkanal. Reviewer kontrollerer præcis pakke, mandat og destination; officiel menneskelig indsendelse. |
| E8 Følg indsendt sag | K/M | Autoriseret medarbejder henter nyt fra Netservice, registrerer original/kvittering og ref i Akte. Event→AI-forslag→review→opgave/frister; aldrig blind gensendelse. |
| E9 Gennemgå afgørelsen | K | MCP dokumentlæsning/søgning + V1-regler, faglig review af udfald, beløb, frist, anke/genoptagelse. Gemini o.l. er ikke valgt; kun godkendt ønsket AI. |
| E10 Afslut sagen | D/K | Checklist/opgaveflow og status; medarbejder kontrollerer og arkiverer manuelt, retention/sletning og genåbning efter godkendt politik. Økonomi separat godkendt uden helbredsdata. |

## 5. V1 datamodel, regler, gates — bevar semantik, ikke gamle Laravel-tabeller

Ingen egen database i udgangspunktet. Kandidatmapping (ikke verificeret konfiguration):
- leads, cases, contacts: en Akte/lead-tilstand og case-ID, kontaktrelation; ingen unødig ny sag eller identificerbare navne i eksterne notifikationer. Event-/case-ID, status og ejer; autoritativt register.
- lead_conversations: original kundebesked, svar, tidspunkt, user-facing, step-ID og versionsreference i sikkert portal-/intakearkiv. Standard livechat eksisterer, men API/fuld eksport, reconnect, kobling til ekstern AI og sags-ID skal afprøves.
- lead_facts / legacy lead_entities: tilpassede sagsfelter med kildereference, assertion/confirmation, confidence og rettelser. Repetérbare fakta/conflicts i versioneret, intern, struktureret artefakt med enkel menneskelig review; ikke kun fri tekst/resumé. Kræv bevaret tidligere state.
- lead_questions, lead_missing_information: S2-femområder timing/provider/treatment/prior_case/story_impact, Smart Skip ask/confirm/skip/postpone og reason; uafklarede data som felter/artefakt og relevante tasks. Ingen fast fem-spørgsmålsgrænse.
- lead_scores, lead_decisions, lead_assessments, lead_handover_snapshots: V1 CS/IQ/CV og DOC-03 overall (50/20/30; ikke blandet med historiske alternativer); version, confidence, kilder, forklaring, regel-/policyrefs, reason, reviewflag, kundevalg, handover gemmes som interne V1-artifakter med ændringshistorik. Ukendt CV ≠ lav CV. Ingen autoaccept eller MitID ud fra score. Faglig relevans adskilles fra EH-fit; regelbibliotek og testkatalog genbruges. Ingen ændring af V1-matrix/pris.
- lead_reviews: review-task med status/reason, reviewer, valgt konkret version, outcome/tidspunkt; systemhåndhævet adskillelse mellem foreslå og godkende. AI må ikke lukke review-task eller sætte gate-godkendt.
- lead_documents: original (ikke overskrevet), fil-ID, type, status, version, metadata, modtaget af/tid, dokument/side som kilde. Ikke krav om dokumentupload i S2; POL-006 readiness før collection/analysis.
- consents: separat formål, version/tekst, part, autentisk bevis, accepted/withdrawn/expired, tidspunkt, mandat/scope, status og tilbagekaldelse; gate håndhævet, ikke blot checkbox i AI.
- ai_runs / audit_logs: minimeret run/event-ID, model-/prompt-/regelversion, input-/outputref, cost/validation/result, reviewer/aktør, kritisk statusændring/historik, fejl og provenance. Audit-CSV og versionshistorik dokumenteret; faktisk retention, eksport af alt og AI-run data ukendt. Ingen følsomme transportlogs.

Kundeadgang: aldrig rå interne scores, erhvervsfit, intern route, reviewreason, noter eller andre sager. Del kun tilladte mapper/dokumenter og godkendt status; hvis hele Akte nødvendigvis viser disse felter, brug afgrænset kundevendt standardvisning eller relation til separat privat intern sektion, stadig én autoritativ sag. Kandidatmapping skal testes, ikke antage feltsikkerhed. Samme system eller lille eksisterende integration, ikke ny CRM.

## 6. Minimal arkitektur og datagrænser

1. **Medarbejder:** Godkendt ChatGPT Workspace Agent + Aktenplatz standard-MCP (leverandørens https://mcp.aktenplatz.de/mcp). V1 regelbibliotek fra GitHub (ikke sagsdata), godkendte tool actions, dedikerede begrænsede brugere og projekt-scope. Ingen ordentlig patientdata-behandling med nuværende Business. ChatGPT-plan og admin-publish/approval afhængige; ingen forbindelse oprettet. Start read-only syntetisk, derefter godkendte administrative writes. Hold kritiske actions ikke tilgængelige for AI, eller separat serverhåndhævet godkendelse med menneske. Leverandør siger ingen slet/arkiv-tool, men status-/task-write kan omgå gates uden yderligere kontrol. Ikke brug ejerkonto. Pre-approved AI project exception ved AI-oprettet projekt: blokér denne handling i EH.
2. **Kunde:** Aktenplatz portal er eksisterende standard Min Sag + beskeder. Spørg først om native bot/API/webhooks til indgående/udgående livechat, autentificeret kundekontekst, klikvalg og sikker offentlig intake før MitID/konto. Kundens chat er ikke medarbejderens ChatGPT-workspace. Hvis ikke, ét eksisterende godkendt chatprodukt med regional OpenAI API (eller minimal ChatKit-serverintegration kun ved særskilt valg) og én authoritativ Akte. ChatKit kræver auth, thread storage og tool-håndtering; ikke et plug-and-play alternativ. Portalens beskeder kan bruges som menneskelig fallback, ikke betegnes som fuld AI-S2.
3. **Automatisering:** Standard opgaveregler og reminders i Aktenplatz. Ved dokument/svar/status-event udløses afgrænset AI-analyse hvis webhook/agent trigger er testet. Først manuel/polling via autoriseret medarbejder eller godkendt Workspace Agent; senere evt. godkendt standard-orkestrator hvis behov, ingen n8n- eller anden ekstra platform valgt. Events skal have dedup, bekræftet resultat, event-ID, fejl og manuel fallback.
4. **Identitet/mandat:** Patienterstatningens officielle digitale MitID-fuldmagt hvor relevant, separat godkendt EH-aftale/identitetsverifikation når V1 gate kræver. Ingen MitID i S2 eller robotlogin. Den faktiske aftale/fuldmagt bevises på sagen. DocuSign understøttelse er ikke bevis for MitID eller godkendt behandling. 
5. **Myndighed:** Autoriseret medarbejder anvender officiel ansøgning/Netservice og arkiverer originale breve/kvitteringer. Ingen dokumenteret maskinel Netservice-integration. 
6. **Regnskab:** Standard godkendt DK-regnskab ved behov; ingen antaget honorarmodel, ingen patientjournaler i regnskab. Aktenplatz annoncerer primært DE-økonomiintegrationer; dansk økonomi ikke dokumenteret.

Målet: én central S/D, én faglig AI-motor med klart adskilte customer/staff/background permissions, eksisterende formelle kanaler; ingen egen CRM, dokumentportal, workflowmotor eller mange agenter som udgangspunkt.

## 7. Sikkerhed — IKKE godkendt

- Aktenplatz GmbH/Ladewig GmbH beskriver tysk hosting, granular access, MFA, kryptering, audit, backup og Hetzner/IONOS (andre tekster nævner alene Hetzner); leverandørblog omtaler Hetzner + Mailgun som underleverandører (EU mailregion). Mailgun, support, event-, OCR-/indekserings-, AI- og netværkskæder skal bekræftes kontraktuelt. Blog omtaler også lokale LLM'er eller udvalgte data til tysk AI-udbyder; hvilke funktioner, underprocessorer og nøjagtigt datakort uafklaret. Privatliv/AGB-links var utilgængelige via webværktøjet; ingen verificeret fuld DPA eller art. 9-datatyper. Leverandør beskriver lægepraksis som administrativt DMS ved siden af patientjournalsystem, ikke en garanti om EH's journalbehandling. [A21, A25–A26].
- OpenAI: data at rest / GPU-residency er ikke komplet løfte om EØS+CH. CPU/OCR, routing, midlertidig behandling, systemdata, eksterne MCP/connector, support, logs, subproces, AI-agent surface og feature-status verificeres. MCP sender tekst/metadata (modellen skal modtage relevant indhold for analyse); original bliver i DMS, men uddrag er fortsat persondata. Ingen behandling af realdata, heller ikke blot pseudonymiseret, før både Aktenplatz og faktisk ChatGPT/API-konfiguration er godkendt. EØS+CH skal omfatte hele kæden. API-EU regional projekt med godkendt ZDR og understøttede endpoints kan undersøges, men ikke antage alle systemdata/feature-trin dækket. No-training, DPA, lovligt art. 6/9-grundlag, DPIA, retention, organisatorisk kontrol. [O1–O4, EH OpenAI-assessment].
- Deaktivér uafklaret AI, ekstern søgning, Office/mail/sync/DocuSign, SMS, e-mails med patientinfo, gæsteadgang ved links uden verificeret auth. Kunde- og AI-rettigheder, DPA, leverandørens konkrete art. 9-accept og supporteri skal dokumenteres. Systemlogs/notification skal ikke afsløre patientindhold. Bevar adgang til menneske ved AI-fejl; aldrig global søgning eller blind filflytning.
- Hårde gates: kritisk frist, endelig accept/afslag, verificeret identitet/fuldmagt, faglig konklusion, sendt/kvitteret, afslutning/faktura må IKKE kunne markeres som godkendt via AI's generiske status-/task-write. Test i UI, REST og MCP under least privilege, også direkte værktøjskald. Sletning/retention ved menneskelig autorisation. 

## 8. Pris og åbne spørgsmål

Tysk Professional offentlig 360 EUR/bruger/år, 500 GB angivet (afklar pr. workspace eller bruger), årsbetaling forud, ved 7,46 DKK/EUR ca. 224 kr./bruger/md. (2.686 kr./år); to brugere ca. 448 kr./md., 5.371 kr./år; fem brugere ca. 1.119 kr./md., 13.428 kr./år. Ekskl. moms, kurs afrundet. Tysk FAQ/MCP annoncerer alle funktioner/MCP uden tillæg; engelsk FAQ afviger ved API. Eksterne portalbrugere annonceres gratis i sammenligningsside, kræv bekræftelse ubegrænset antal og kapacitet. Starter-pakke 299 EUR (~2.231 DKK), prøveperiode forskellige 3/6 mdr i publicerede sider; bekræft varighed/brugere og adgang. Gratis demo, ingen gratis selvbetjent prøve ifølge FAQ. ChatGPT licens / eventuel regional API, chatkanal, signering, MitID, regnskab, setup/ekstra store journaler ikke inkluderet eller prissat her. Ingen samlet tilbudspris.

Spørg Aktenplatz (ikke sendt):
1. DPA inkl. følsomme helbredsdata som erstatningsrådgiver, EØS/CH-only alle storage/OCR/AI/log/backup/support/mail/subproviders, Hetzner/IONOS/Mailgun og lokationsgaranti, data efter ophør/restore. Malwarekontrol/incident/SLA, DSAR/retention, bevis for art. 9 accept og mulighed for at slukke alle ikke-godkendte services.
2. Standard Professional inkl. MCP+REST+webhooks, licens og portal for 1–2 ansatte/mange kunder, kapacitetsgrænser, gratis eksterne, price incl. onboarding, testperiode, dansk kundeportal, dansk OCR, danske virksomhedskunder og support.
3. Demonstrér ekstern kundechat med API (læse/skrive, events, scope, bot-assignment, sikker dansk intake uden konto, click choice, session→case). Hvis ikke, offentlig intake-/embedding mulighed, external auth og portalintegration. 
4. Felt-/notesikkerhed: ingen rå score, kun egen sag, filtreret status; UI/API/MCP negative tests. Kan cliente ikke se interne felter i hel sagsdeling? Kan AI kun foreslå/oprette rutineopgaver, ikke approve, status-bypass eller ændre konfiguration? Dokumentér godkendelsestype, server-side pligt, per-action scopes og original version.
5. API-/MCP tool-katalog og schema, OAuth/service scopes, token/case separation, filbytes/fulltext og præcis dokument-ID/side/version, store/scannede danske journaler, export af conversation/score/fact audit, idempotency, webhook signatur/retry og ChatGPT kompatibilitet. Mulighed for deaktiveret uverificeret AI.
6. Identitet/MitID eller godkendt ekstern integration, EH-aftale/fuldmagt med bevis og backoffice-status; ikke nødvendig indbygget MitID hvis V1 gate varetages sikkert i anden godkendt standardtjeneste.

## 9. Prøveplan (kun syntetisk, afventer beslutning)

A. Gratis leverandørdemo (ikke booket) med anonymt/fiktivt dataeksempel. Bevis pris, sagsfelter, portal og klientadskillelse, workflows, MCP og DPA. 2 fiktive klienter inkl. forsøg på krydsadgang og skjult intern scoring; ingen helbredsdata eller rigtige myndighedshandlinger.
B. Read-only MCP test med særskilt syntetisk projekt og begrænset bruger; verificér tools, sagsadgang, dansk dokument/OCR inkl. modstrid og kilde-side, revoked scope. Test injektion i dokument, falsk kilde, søgning på anden sag.
C. Kontrollerede syntetiske writes: opret/fortsæt samme lead, S2 fem områder og CS/IQ/CV/rule-version, rettelse/historik, human-review flag, dokumentupload, opgave, myndighedsbrev/fristforslag, bekræftet kvittering, afgørelse og manuel arkivering. Forsøg at bypass'e hver gate via MCP/REST/portal. Event failure, duplikat/timeout, ingen blind retry; AI-nedetid og manuel fristopfølgning; sletning/retention/eksport/restore. Gennemgå alle 20 V1-trin og V1 testvarianter (ny/verserende/afgjort, EH/selv/pause, obligatorisk review, manglende docs). Test om kunden genfortæller, hvem har bolden, næste handling, kilder, dansk forståelse. Ingen ny score eller pct. automatisering før faktiske målinger.
D. Medarbejder-agent + kundechat kun når ovenstående test, integration/gates, og databehandlingskæde er dokumenteret. Ingen live patienter før godkendelse. Hvis ChatGPT ikke består geografikrav, behold standard S/D og V1-viden; overvej godkendt regional model/API og ChatGPT kun ufølsom ledelse eller reelt anonyme data.

## 10. Officielle kilder (læst 30. december 2026)

Aktenplatz:
- A1 https://help.aktenplatz.de/en/article/features-file-detail — sagskort, status, skabeloner, kontakter, historik.
- A2 https://help.aktenplatz.de/de/article/felder-spezifizieren — egne felter.
- A3 https://aktenplatz.de/ — board/opgaver.
- A4 https://help.aktenplatz.de/en/article/managing-files — versioner, file permissions, export/binder.
- A5 https://help.aktenplatz.de/de/article/die-ocr-erkennung-verwenden — OCR.
- A6 https://help.aktenplatz.de/de/article/funktionen-projekteinstellungen — backuper, arkiv, integrations.
- A7 https://help.aktenplatz.de/en/article/the-customer-portal — portal, delte sagsfelter.
- A8 https://help.aktenplatz.de/en/article/geteilte-akten — deling/portal, udløb, whitelist, binder.
- A9 https://help.aktenplatz.de/en/article/answering-document-requests-in-the-portal — upload, kvittering.
- A10 https://help.aktenplatz.de/en/article/messages-in-the-customer-portal og https://help.aktenplatz.de/de/article/aufgaben-im-kundenportal — livebeskeder og opgaver.
- A11 https://help.aktenplatz.de/de/article/automatisierung — hvis/så.
- A12 https://help.aktenplatz.de/de/article/automatische-aufgaben og https://help.aktenplatz.de/de/article/arbeitsablaeufe — dokumenttrigger, opgavetyper.
- A13 https://help.aktenplatz.de/de/article/akten-pilot — dokumentmatching.
- A14 https://help.aktenplatz.de/en/article/user-group-permissions — sags- og filadgang.
- A15 https://help.aktenplatz.de/en/article/audit-log — revisionsspor.
- A16 https://help.aktenplatz.de/de/article/ki-assistenten-verbinden — konkret MCP funktionsgrænse.
- A17 https://aktenplatz.de/mcp/chatgpt og https://aktenplatz.de/mcp — MCP og ChatGPT (leverandørbeskrivelse).
- A18 https://help.aktenplatz.de/de/article/ki-zugriff-auf-ein-projekt-freigeben — projektscope.
- A19 https://aktenplatz.de/schnittstellen — REST, webhooks, WebDAV.
- A20 https://aktenplatz.de/preise/ og https://aktenplatz.com/en/faq — priser/afvigende API-info.
- A21 https://aktenplatz.de/faq og https://aktenplatz.de/docuware-alternative — priser, DE-hosting, support, eksterne portalbrugere.
- A22 https://help.aktenplatz.de/de/article/einloggen — login.
- A23 https://help.aktenplatz.de/en/article/docusign-integration — sign-integration, ikke MitID-bevis.
- A24 https://help.aktenplatz.de/en/article/choosing-the-language — DE/EN.
- A25 https://aktenplatz.de/blog/aktenplatz-hetzner-cloud-souveraen — leverandørens påstand om hosting/mail/AI.
- A26 https://aktenplatz.de/anwendungsfaelle/aerzte — DMS-positionering; ikke art. 9-godkendelse.
 
OpenAI og officielle formelle kanaler:
- O1 https://help.openai.com/en/articles/9903489-data-residency-and-inference-residency-for-chatgpt
- O2 https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt
- O3 https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business
- O4 https://developers.openai.com/api/docs/guides/data-residency og https://developers.openai.com/api/docs/guides/chatkit
- https://patienterstatningen.dk/soeg-erstatning/fuldmagter-og-samtykker
- https://patienterstatningen.dk/har-du-soegt-erstatning/foelg-din-sag
- https://www.mitid.dk/om-mitid/mitid-broker/

Intet ændret i V1, ingen nye forretningsregler, ingen softwareudvikling eller produktionsadgang. Vurderingen er et grundlag for næste beslutning, ikke en indkøbsbeslutning.
