# EH V2 — virksomhedsblueprint

**Version:** 0.2 (arbejdsgrundlag)  
**Dato:** 29. december 2026  
**Status:** Produktretning besluttet i dialog; øvrige designforslag afventer endelig godkendelse og leverandørtest.

## Formål og forhold til EH V1

ErstatningsHjælp (EH) skal drive en erstatningsvirksomhed, ikke en softwarevirksomhed. EH V2 gentænker teknisk implementering og drift uden at kassere den eksisterende faglige viden, brugerrejser, test cases, regelbibliotek, sikkerhedsarbejde eller prototyper fra EH V1.

V1 bevares uændret i repository. V2 har sit eget dokumentationsspor i denne mappe. V1 er en videnskilde, ikke automatisk et krav om at implementere den gamle arkitektur. Intet i V2 er endnu produktionsgodkendt.

**Læs videre:** [Chat-first og AI-agentarkitektur](CHAT-FIRST-ARCHITECTURE.md) · [OpenAI-undersøgelse, EØS+Schweiz, pris og dokument-først](OPENAI-EU-ASSESSMENT.md).

## 1. Grundbeslutninger og designprincipper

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
| 2 — Screening | Ny sag, eksisterende sag eller tidligere afgørelse; fortæller historien én gang | Indledende interview; vælg relevante næste spørgsmål; strukturér fakta med kilde og status; identifikation af mangler og mulige frister; resumé | Afklar informationspligt og behandlingsgrundlag før helbredsoplysninger; gennemgå usikkerhed; ingen løfter eller automatisk afvisning |
| 3 — Samarbejdsbeslutning | Kunden modtager tilbud, spørgsmål, besked om faglig gennemgang eller alternativer | Forbered sag og forslag; opret arbejdskø samt udkast til svar | Ansvarlig medarbejder godkender tilbud/afslag, vilkår og eventuel henvisning; ingen endelig retlig konklusion fra AI |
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

1. Godkend virksomhedens processer og afprøv chat-first design med fiktive sager.
2. Undersøg danske/EU sagsbehandlingssystemer med realistiske workflow-tests. Brug EØS+Schweiz-only for patientdata som ufravigelig leverandørgate.
3. Afprøv den ønskede ChatGPT-løsning og/eller alternativ regional AI-platform på fiktive V1-testscenarier. Mål kvalitet, kildepræcision, sikkerhed og omkostning.
4. Konfigurér standardløsninger og forbind kun nødvendige integrationer. Egen udvikling kræver særskilt begrundet beslutning.
5. Gennemfør ende-til-ende-test og kvalificeret faglig/sikkerhedsmæssig gennemgang, før kontrolleret pilot med virkelige kunder.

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
