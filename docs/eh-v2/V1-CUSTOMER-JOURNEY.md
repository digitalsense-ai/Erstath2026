# EH V2 — Kunderejsen fra V1 som chat-first arbejdsgrundlag

Version 0.1 · 30. december 2026 · Arbejdsudkast, ikke godkendte nye produktrammer.

## Udgangspunkt

Jan ønsker at genbruge den allerede designede V1-kunderejse, ikke opbygge et nyt system. V1 Sprint 1 havde en komplet klikbar prototype for begge rejser. Kilder: [Sprint 1 brugeraccepttest](../../public/frontend-experience/sprint1-user-acceptance-test.html), [DOC-17](../17-user-journey.md), [UX-001](../ux/UX-001-user-journey-overview.md), [DOC-021](../experience/DOC-021-digital-first-conversation-flow.md), [DOC-28](../28-ai-guided-screening-flow.md), [FE-001](../../frontend-experience/FE-001-user-journey.md), [Module 4 blueprint](../../frontend-experience/MODULE-4-CASE-CREATION-BLUEPRINT.md). De tilknyttede projektstatus-PDF'er dateret 13. juli 2026 (4, 5, 6 og Chat Opsummering 5) beskriver gennemgangen af prototypen og overgangen til planlagt backendarbejde; ikke dokumentation for produktionsdrift. Kun V1-dokumenter og prototypekilder er gennemlæst; der er ikke kørt nyt UAT.

Bevar formål, kundens sagsforløb, data, regler, matrix, beslutninger, alle nødvendige gates og evaluering. Erstat ikke disse med chat uden struktureret sagsstatus. Chat er betjeningsform; eksisterende sagssystem/dokumentarkiv er autoritativt. Ved formelle handlinger og dokumenter bruges sikre eksisterende funktioner, evt. startet fra chatten. Kunden skal kunne få menneskelig kontakt. Kunde- og medarbejderroller har adskilt adgang. Brug "vi" og almindeligt dansk, med tydelig oplysning om AI og privat virksomhed.

## V1's ti kundetrin bevaret

| V1-trin (oprindelig brugeraccepttest) | V2-fortolkning, forslag | Hvem har næste handling / gate |
|---|---|---|
| 1. Første besøg | Enkel offentlig indgang: hvad EH hjælper med, pris/vilkår når afklaret, privatliv, AI og privat afsender, gratis direkte myndighedsalternativ; tydelig start på sikker dialog. Ingen kontaktfelter, CPR, MitID eller dokumenter i første skærmbillede. | Kunden vælger at starte; godkendt databehandling og sikker kanal inden helbredsoplysninger. |
| 2. Guidet samtale | Fri beskrivelse, menneskelig refleksion og væsentlige bekræftelser/korrektioner, dynamiske svarvalg med frit svar. AI udleder fem S2-områder og spørger kun om beslutningsrelevante huller. | AI afklarer, kunden svarer/retter. Ingen automatisk medarbejderoverdragelse ved manglende felt alene. |
| 3. Foreløbig screening | Giv tidligt et forsigtigt relevanssignal, ikke retlig afgørelse eller løfte. V1-score, policy og matrix internt. AI spørger videre hvis svaret har værdi, ellers næste fase/korrekt review/neutral vejledning. | AI foreslår; obligatoriske faglige review- og route-gates bevares. Medarbejder godkender faktisk accept eller afslag. |
| 4. Opret sagen | Fortsæt samme dialog med bekræftet resumé, nødvendige kontaktoplysninger, evt. senere dokumenter og case readiness. Sagssystem opretter kladde/triage-pakke med entydigt ID efter relevante adgangs- og behandlingskrav. | Kunde bekræfter; medarbejdergodkendelse hvor krævet; oprettet kladde er ikke automatisk accepteret klient. |
| 5. Samarbejdet begynder | Forklar vilkår, pris, samarbejde, identitetsvalidering, behandlingsgrundlag og specifik fuldmagt. Brug eksisterende sikre signerings-/identitetsfunktioner. | Kunde accepterer/signérer eksplicit; EH verificerer mandat, identitet, aftale og fuldmagt før afhængige handlinger. |
| 6. Min sag | Chat er primær indgang til godkendt status, opgaver, beskeder og dokumenter. Vis altid hvem har bolden, næste handling, hvad kunden skal gøre; behold oversigt og dokumentadgang i eksisterende platform. | Kunden kun ved nødvendig opgave; ellers EH. Medarbejder gennemgår forslag og kritiske fakta. |
| 7. Sagen er sendt | AI forbereder ansøgning og bilag; medarbejder godkender og sender via autoriseret kanal. Chat orienterer først om faktisk afsendelse efter verificeret kvittering. | EH følger videre; verificeret myndighedsreference/kvittering. |
| 8. Afventer behandling | Forklar bekræftet status og hvorfor der eventuelt er stille. Ved nyt brev analyserer AI krav, frist og mangler, foreslår handling; kunden får kun nødvendige opgaver og godkendte beskeder. | Myndighed eller EH/kunde ved konkrete opgaver; validerede frister og medarbejderkontrol. |
| 9. Afgørelsen forklaret | Forklar afgørelse, økonomi og relevante videre muligheder i almindeligt dansk efter faglig gennemgang; indhent kundens beslutning hvor relevant. | Medarbejder verificerer resultat, frister og eventuel anke/genoptagelse; kunden vælger næste skridt. |
| 10. Sagen afsluttet | Afsluttende status og resumé, økonomi, åbne opgaver og eventuelle genoptagelsesmuligheder gennemgås; arkivering/sletning efter godkendt politik. | Medarbejder godkender afslutning; ingen løs opgave eller uverificeret frist. |

Trinene er V1's oplevelsesrækkefølge, ikke automatisk eksekverbare gates. Gatekrav kan gøre rækkefølgen anderledes; behandlingsgrundlag og information før behandling af følsomme data, identity gate når relevant, review før bindende beslutning, fuldmagt før repræsenterende handling. Ingen direkte MitID-trigger ud fra A/B eller score. Brug eksisterende myndighedskanaler efter verifikation. Ny sag, verserende sag og tidligere afgørelse går ind i samme overordnede rejse på passende trin og bevarer historikken uden blind gentagelse. Ingen patientdata i nuværende ChatGPT/GitHub; EØS+Schweiz-gate uændret.

## Start næste walkthrough: trin 1–3

Formål: Kunden får et tidligt, brugbart svar på "Er der noget at undersøge?" uden først at skulle gennem et interview om hele sagen. Start fri tekst, udled S2-områder fra [S2 v1.1](S2-SCREENING.md), stil kun spørgsmålet med størst aktuel beslutningsværdi. Brug relevante klikvalg hvis de er nemmere end tekst. Eksempel på valg ved manglende tidligere sagsstatus: "Nej, aldrig søgt", "Ja, afventer svar", "Ja, har fået afgørelse", "Ved ikke / skriv selv". Dette er et eksempel, ikke en ny obligatorisk rækkefølge. Dokumenttype, præcise arbejdsmængder og økonomi kan vente til uddybning, medmindre oplysningerne konkret ændrer første forsvarlige route. Ukendt kommerciel værdi er ikke lav værdi. Stop efter et foreløbigt relevanssignal, når afklaring er tilstrækkelig; fortsæt kun for nødvendige signaler. Ved obligatorisk review behold reviewflag og blokér afhængige beslutninger. Kunden skal ikke møde en ny formular eller blive bedt om at genfortælle sin historie i trin 4.

V1's brugeracceptkriterier bevares: ingen død ende, hvem har bolden, én tydelig næste handling, myndighedssprog forklaret, ingen genfortælling. V2 tilføjer mål for samlet antal kundeturns, tid til første relevanssignal, beslutningskvalitet, unødige/gentagne spørgsmål, egnede svarvalg og korrekt gate/review. Ingen nyt facit, KPI-tærskel eller gennemført test påstås.

## Videre arbejdsrækkefølge

1. Gennemgå kundetrin 1–3 (indgang, dialog, foreløbig vurdering) og tilpas forløb/ordvalg; test senere med syntetiske, uafhængigt bedømte cases.
2. Trin 4–5: genbrug Module 4 og samarbejdsflow; fastlæg minimumsoplysninger og hvilke handlinger som er formelle gates.
3. Trin 6–10: genbrug Min sag, kundens opgaver, dokumenter, indsendt/ventestatus, afgørelse og afslutning.
4. Genbrug medarbejderrejsens ti trin fra samme Sprint 1-UAT: arbejdskø, sagsdetalje, sagsmotor, tidslinje, næste handling, afventer kunde, klar til indsendelse, opfølgning, afgørelse, afslutning. Kortlæg det til medarbejderchat + eksisterende sags-/dokumentfunktioner efter kunderejsen. Ingen ny softwareudvikling eller agentaktivering.

Åbne emner: konkret kundens indgang og sikker chatplatform, præcis pris/vilkår og klientstart, identitets- og fuldmagtskrav, data-/værktøjsgodkendelser, relevant systemvalg, faglig godkendelse af routes. V2-arbejdsudkastet er ikke godkendelse af disse.
