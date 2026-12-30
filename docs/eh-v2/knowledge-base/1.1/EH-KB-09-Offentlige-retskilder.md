# EH Knowledge Base 1.1 — tillæg til uændret EH KB 1.0

Kun privat syntetisk test. Original V1-kilder og ni KB 1.0-filer er uændrede. Ingen testfacit; ingen realdata eller liveforbindelse. Dette supplement har forrang for ældre V2-procesbeskrivelser alene på det udtrykkeligt godkendte område og ændrer ikke V1-score, menneskelige reviewtriggere eller sikkerhedsgates.

# SOURCE: docs/eh-v2/OFFICIAL-LEGAL-SOURCES.md

- Repository: digitalsense-ai/Erstath2026
- Ref: 30d7d86dd5fa5a6d51cff2e8ed0d38702a34a58b
- Original blob: 6e012535f85abaf1b853203d7ad41744893d9810
- Kilde: https://github.com/digitalsense-ai/Erstath2026/blob/30d7d86dd5fa5a6d51cff2e8ed0d38702a34a58b/docs/eh-v2/OFFICIAL-LEGAL-SOURCES.md
- Coverage: Fuld fil

<!-- SOURCE LINES 1–35 -->
# EH V2 — Offentlige retskilder og kontrolpunkter

**Version:** 0.2 (arbejdsgrundlag) · **Kontrolleret:** 30. december 2026  
**Status:** Første kildeinventar og gap-analyse; ikke fagligt godkendt komplet lovmatrix, ikke ændring af V1-scoring, ikke produktionsgodkendelse.

## Hvad V1 allerede har

- [RULEBOOK-030](../rulebook/RULEBOOK-030-time-limit-rules.md), [DOMAIN-007](../domain/DOMAIN-007-time-limit-reference.md), BRAIN-007 og S2 v1.2 indsamler relevante datoer og understøtter review. DOMAIN-007 erklærer udtrykkeligt, at den ikke er en juridisk forældelsesguide.
- [DOMAIN-001](../domain/DOMAIN-001-patient-compensation-overview.md), RULEBOOK-010/020/040/050, DOC-03, DEC/POL beskriver screening og EH's interne beslutningsstøtte, ikke lovens endelige afgørelse.
- V2 henviser til Patienterstatningens officielle procesvejledninger, bl.a. [CHATGPT-OPERATING-MODEL](CHATGPT-OPERATING-MODEL.md), [S2](S2-SCREENING.md) og [systemmapping](V1-END-TO-END-SYSTEM-MAPPING.md).
- Gap: ingen påvist fuldstændig paragraf-for-paragraf-mapping eller live-verifikation i den private agent. De ni KB-filer er et låst snapshot. Links alene dokumenterer ikke aktuel retlig kontrol.

## Officielle referencer

| ID | Kilde og version | Anvendelse | EH-mapping, forslag til kontrol |
|---|---|---|---|
| LAW-01 | [Klage- og erstatningsloven, LBK nr. 1250 af 28.10.2025](https://www.retsinformation.dk/eli/lta/2025/1250), [officiel PDF](https://www.retsinformation.dk/api/pdf/251594), vist gældende ved opslag | §§ 19–21: dækningsområde, behandlingsskader og særlige diagnoseforhold; §20: specialistvurdering, udstyrssvigt, alternativ metode, komplikationers rimelighed | RULEBOOK-010/020/040/050; adskil signal, dokumenteret skade og årsag. Faglig vurdering af betingelser; ingen krav om en erkendt fejl eller ansvar alene. |
| LAW-02 | Samme LBK §§ 59–60 a | Behandlingsskade: 3 år fra faktisk/burde-kendskab til skaden, absolut 10 år fra forårsagelse; lægemiddelskade har særskilt bestemmelse og relevant udleveringsdato. | TL-001/002/006/008/010/012, DOMAIN-007, BRAIN-007, S2 timing. Kontroller datoens art, kildestatus, historisk gældende version og eventuelle særregler. Ved usikkerhed review, ikke automatisk afslag. |
| LAW-03 | Samme LBK §§ 58 b–d og 60 b; [STPK klagevejledning](https://www.stpk.dk/om-os/naevn/klag-over-en-afgorelse-fra-patienterstatningen/) | Klage til ankenævnet normalt inden en måned efter meddelelse; særlig dispensation/undtagelser kan være relevante. Domstolssag efter ankenævnsafgørelse har anden frist. §60 b har særskilte frister efter bindende afgørelse. | TL-010, HR-004, C9/E9 og C10/E10. Læs afgørelsesbrev og verificer konkret dato, sagstype, klagevejledning, frist og reviewer. Brug ikke frist for første anmeldelse ved genoptagelse/klage. |
| LAW-04 | Samme LBK §§24–24 c, [Erstatningsansvarsloven LBK nr. 1080/2025](https://www.retsinformation.dk/eli/lta/2025/1080) | Beregning og regulering, erstatningsposter, mén og erhvervsevnetab. | DOC-03 CV og konsekvens er ikke et erstatningsbeløb. C9/E9: dokumenter poster og gældende sats/version; ingen estimater uden grundlag. |
| GOV-01 | [Patienterstatningen: Hvem kan søge](https://patienterstatningen.dk/kan-du-faa-erstatning/hvem-kan-soege-erstatning); [Søg erstatning](https://patienterstatningen.dk/soeg-erstatning); [Fuldmagter og samtykker](https://patienterstatningen.dk/soeg-erstatning/fuldmagter-og-samtykker) | Praktisk proces, egen vs andens sag, ansøgningsmuligheder; officiel vejledning, ikke lovtekst. | C3–5/E1–2/DEC-009/010/POL-004. EH's identitetsgate, aftale, databehandlingsgrundlag og specifikke myndighedsfuldmagt er adskilt. |
| GOV-02 | [Patienterstatningen: Genoptagelse](https://patienterstatningen.dk/soeg-erstatning/vil-du-soege-genoptagelse) | Nye væsentlige oplysninger/ændrede forhold ved afsluttet sag; kontroller konkret retlig frist og proces. | S2 prior_case, C9/E9. Ingen automatisk genoptagelse eller genindsendelse. |
| GOV-03 | [Patienterstatningen: Vil du klage?](https://patienterstatningen.dk/kan-du-faa-erstatning/vil-du-klage), [STPK](https://www.stpk.dk/om-os/naevn/klag-over-en-afgorelse-fra-patienterstatningen/) | Adskil behandlingsklage, erstatningsansøgning og klage over afgørelse. | DOMAIN-001/DEC-012, C3 og C9. Ingen sammenblanding eller automatisk henvisning ud alene pga. EH-fit. |

Udvalgte §§ 20, 21, 24, 58 b–d og 59–60 b er læst i den officielle konsoliderede PDF. EAL og myndighedsvejledninger er kontrolleret på relevant overordnet niveau; ikke fuld juridisk dækningsanalyse, ikke kontrol af fuld forarbejds-/ændringshistorik eller retspraksis. Gældende satser, historiske overgangsregler, lægemiddelskadevilkår, særordninger, genoptagelse og praksis kræver særskilt faglig verifikation ved behov. Links og notat er offentlige oplysninger, ingen persondata.

## Minimal kontrol (godkendt til syntetisk forsøg, uden ny platform)

1. Under S2: kun de offentlige regler der kan ændre næste routing, fx domæne, første anmeldelse og mulig frist. EH-fit er adskilt fra mulig erstatningsret.
2. Før faktisk accept, indsendelse, afgørelse/klage/genoptagelse og lukning: relevant lovbestemmelse og gældende version, sagsfakta med dokumentkilde, fortolkning og usikkerhed, ansvarlig reviewer og dato.
3. Ved konflikt har den relevante gældende ret forrang for juridisk vurdering; ændr ikke EH's interne score automatisk. Ved manglende aktuel kilde/uklar lov eller fejl: markér legal_source_unverified, eskalér afhængig beslutning; hjælp fortsat med tilladt afklaring. Ingen patientdata i offentlige opslag; anvend generiske regelopslag.
4. Registrer kilde-ID, URL, lovnummer/paragraf, relevant version, verificeringsdato, kildestatus, intern regel-ID og reviewer. Gyldighed på relevant hændelses-/afgørelsestidspunkt kan afvige fra aktuel lov.
5. Juridisk ansvarlig gennemgår denne mapping før produktionsbrug. Senere opdateres kilderegister ved ændringer og før kritiske sagsgates. Automatisk monitorering er kun et forslag, ikke aktiveret.

Private EH Agent 1.0 har ingen live-appadgang. I den igangværende fiktive test leveres et dateret testreferenceuddrag om §59 og klagefrist via prompt. Dette er ikke dokumentation for selvstændig lovopdatering. Intet ændrer den eksisterende V1-regelbog, scores, vægte eller menneskelige godkendelser. Jan har 30. december 2026 godkendt at tilføje dette register som særskilt lokal reference i agenten og afprøve det med S2 v1.3. Ingen autorisation til liveopslag, automatiseret overvågning eller egentlig juridisk godkendelse af det samlede register. Kildeopslagenes oprindelige kontrolstatus og dato er uændret; denne revision tilføjer kun forsøgsmandatet.

# END SOURCE: docs/eh-v2/OFFICIAL-LEGAL-SOURCES.md
