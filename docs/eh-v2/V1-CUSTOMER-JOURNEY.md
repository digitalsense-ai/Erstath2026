# EH V2 — Kunderejsen fra V1 som chat-first arbejdsgrundlag

Version 0.3 · 30. december 2026 · S2-kundens valg godkendt af Jan. V1-genbrug og systemmapping er arbejdsgrundlag; ingen ny produktionsgodkendelse.

## Udgangspunkt

Jan ønsker at genbruge den allerede designede V1-kunderejse, ikke opbygge et nyt system. V1 Sprint 1 havde en komplet klikbar prototype for begge rejser. Kilder: [Sprint 1 brugeraccepttest](../../public/frontend-experience/sprint1-user-acceptance-test.html), [DOC-17](../17-user-journey.md), [UX-001](../ux/UX-001-user-journey-overview.md), [DOC-021](../experience/DOC-021-digital-first-conversation-flow.md), [DOC-28](../28-ai-guided-screening-flow.md), [FE-001](../../frontend-experience/FE-001-user-journey.md), [Module 4 blueprint](../../frontend-experience/MODULE-4-CASE-CREATION-BLUEPRINT.md). De tilknyttede projektstatus-PDF'er dateret 13. juli 2026 (4, 5, 6 og Chat Opsummering 5) beskriver gennemgangen af prototypen og overgangen til planlagt backendarbejde; ikke dokumentation for produktionsdrift. Kun V1-dokumenter og prototypekilder er gennemlæst; der er ikke kørt nyt UAT.

Bevar formål, kundens sagsforløb, data, regler, matrix, beslutninger, alle nødvendige gates og evaluering. Erstat ikke disse med chat uden struktureret sagsstatus. Chat er betjeningsform; eksisterende sagssystem/dokumentarkiv er autoritativt. Ved formelle handlinger og dokumenter bruges sikre eksisterende funktioner, evt. startet fra chatten. Kunden skal kunne få menneskelig kontakt. Kunde- og medarbejderroller har adskilt adgang. Brug "vi" og almindeligt dansk, med tydelig oplysning om AI og privat virksomhed.

## V1's ti kundetrin bevaret

| V1-trin (oprindelig brugeraccepttest) | V2-fortolkning, forslag | Hvem har næste handling / gate |
|---|---|---|
| 1. Første besøg | Enkel offentlig indgang: hvad EH hjælper med, pris/vilkår når afklaret, privatliv, AI og privat afsender, gratis direkte myndighedsalternativ; tydelig start på sikker dialog. Ingen kontaktfelter, CPR, MitID eller dokumenter i første skærmbillede. | Kunden vælger at starte; godkendt databehandling og sikker kanal inden helbredsoplysninger. |
| 2. Guidet samtale | Fri beskrivelse, menneskelig refleksion og væsentlige bekræftelser/korrektioner, dynamiske svarvalg med frit svar. AI udleder fem S2-områder og spørger kun om beslutningsrelevante huller. | AI afklarer, kunden svarer/retter. Ingen automatisk medarbejderoverdragelse ved manglende felt alene. |
| 3. Foreløbig screening | Giv tidligt et forsigtigt relevanssignal, ikke retlig afgørelse eller løfte. V1-score, policy og matrix internt. AI spørger videre hvis svaret har værdi, ellers næste fase/korrekt review/neutral vejledning. Ved ansvarlig positiv route: valg om EH-hjælp, selv at gå videre eller tænke over det. | AI foreslår; obligatoriske faglige review- og route-gates bevares. Medarbejder godkender faktisk accept eller afslag. |
| 4. Opret sagen | Fortsæt samme dialog med bekræftet resumé, nødvendige kontaktoplysninger, evt. senere dokumenter og case readiness. Sagssystem opretter kladde/triage-pakke med entydigt ID efter relevante adgangs- og behandlingskrav. | Kunde bekræfter; medarbejdergodkendelse hvor krævet; oprettet kladde er ikke automatisk accepteret klient. |
| 5. Samarbejdet begynder | Forklar vilkår, pris, samarbejde, identitetsvalidering, behandlingsgrundlag og specifik fuldmagt. Brug eksisterende sikre signerings-/identitetsfunktioner. | Kunde accepterer/signérer eksplicit; EH verificerer mandat, identitet, aftale og fuldmagt før afhængige handlinger. |
| 6. Min sag | Chat er primær indgang til godkendt status, opgaver, beskeder og dokumenter. Vis altid hvem har bolden, næste handling, hvad kunden skal gøre; behold oversigt og dokumentadgang i eksisterende platform. | Kunden kun ved nødvendig opgave; ellers EH. Medarbejder gennemgår forslag og kritiske fakta. |
| 7. Sagen er sendt | AI forbereder ansøgning og bilag; medarbejder godkender og sender via autoriseret kanal. Chat orienterer først om faktisk afsendelse efter verificeret kvittering. | EH følger videre; verificeret myndighedsreference/kvittering. |
| 8. Afventer behandling | Forklar bekræftet status og hvorfor der eventuelt er stille. Ved nyt brev analyserer AI krav, frist og mangler, foreslår handling; kunden får kun nødvendige opgaver og godkendte beskeder. | Myndighed eller EH/kunde ved konkrete opgaver; validerede frister og medarbejderkontrol. |
| 9. Afgørelsen forklaret | Forklar afgørelse, økonomi og relevante videre muligheder i almindeligt dansk efter faglig gennemgang; indhent kundens beslutning hvor relevant. | Medarbejder verificerer resultat, frister og eventuel anke/genoptagelse; kunden vælger næste skridt. |
| 10. Sagen afsluttet | Afsluttende status og resumé, økonomi, åbne opgaver og eventuelle genoptagelsesmuligheder gennemgås; arkivering/sletning efter godkendt politik. | Medarbejder godkender afslutning; ingen løs opgave eller uverificeret frist. |

Trinene er V1's oplevelsesrækkefølge, ikke automatisk eksekverbare gates. Gatekrav kan gøre rækkefølgen anderledes; behandlingsgrundlag og information før behandling af følsomme data, identity gate når relevant, review før bindende beslutning, fuldmagt før repræsenterende handling. Ingen direkte MitID-trigger ud fra A/B eller score. Brug eksisterende myndighedskanaler efter verifikation. Ny sag, verserende sag og tidligere afgørelse går ind i samme overordnede rejse på passende trin og bevarer historikken uden blind gentagelse. Ingen patientdata i nuværende ChatGPT/GitHub; EØS+Schweiz-gate uændret.

## Start næste walkthrough: trin 1–3

Formål: Kunden får et tidligt, brugbart svar på "Er der noget at undersøge?" uden først at skulle gennem et interview om hele sagen. Start fri tekst, udled S2-områder fra [S2 v1.3.1](S2-SCREENING.md), stil kun spørgsmålet med størst aktuel beslutningsværdi. Brug relevante klikvalg hvis de er nemmere end tekst. Eksempel på valg ved manglende tidligere sagsstatus: "Nej, aldrig søgt", "Ja, afventer svar", "Ja, har fået afgørelse", "Ved ikke / skriv selv". Dette er et eksempel, ikke en ny obligatorisk rækkefølge. Dokumenttype, præcise arbejdsmængder og økonomi kan vente til uddybning, medmindre oplysningerne konkret ændrer første forsvarlige route. Ukendt kommerciel værdi er ikke lav værdi. Stop efter et foreløbigt relevanssignal, når afklaring er tilstrækkelig; fortsæt kun for nødvendige signaler. Ved obligatorisk review behold reviewflag og blokér afhængige beslutninger. Kunden skal ikke møde en ny formular eller blive bedt om at genfortælle sin historie i trin 4.

V1's brugeracceptkriterier bevares: ingen død ende, hvem har bolden, én tydelig næste handling, myndighedssprog forklaret, ingen genfortælling. V2 tilføjer mål for samlet antal kundeturns, tid til første relevanssignal, beslutningskvalitet, unødige/gentagne spørgsmål, egnede svarvalg og korrekt gate/review. Ingen nyt facit, KPI-tærskel eller gennemført test påstås.

## Beslutningspunkt efter S2 (godkendt)

S2 afsluttes med en hurtig foreløbig vurdering og, ved ansvarlig positiv route, kundens valg om at gå videre med EH, selv at gå videre eller tænke over det. Ved relevant sag uden EH-fit: respektfuld vejledning efter godkendt policy, ikke retligt afslag. Ved uafklaret sag: målrettet AI-afklaring eller krævet faglig review. I V2 kommer den frivillige interessetilkendegivelse **inden** yderligere sagsoprettelse. V1's senere bekræftelse af selve samarbejdet forbliver adskilt; se [S2 v1.3.1](S2-SCREENING.md). Ingen kontaktoplysninger eller dokumenter blot for at give kunden alternativet. Eksisterende V1-regler, score, matrix og gatekrav bevares.

## Trin 4–5: genbrug den færdigdesignede V1-oplevelse

Jan har gennemgået V1's designflow i Vercel og ønsker ikke flere nye funktioner eller visualiseringer som udgangspunkt. Genbrug de eksisterende processer og designet som acceptgrundlag; drop målet om eget sagsbehandlingssystem, egen dokumentportal og egen workflowmotor. Undersøg, om standardfunktioner/integrationer kan opfylde V1-kravene; byg kun et specifikt hul, hvis en senere særskilt beslutning dokumenterer behov. Dette er en funktionel mapping, ikke ny UX eller leverandørvalg.

Kilder: [Module 4 blueprint](../../frontend-experience/MODULE-4-CASE-CREATION-BLUEPRINT.md), [Module 4 klikprototype](../../public/frontend-experience/module4-case-creation-prototype.html), [trin 4 klar til samarbejde](../../public/frontend-experience/module4-case-creation-flow.html), [Sprint 1 brugeraccepttest, trin 4–5](../../public/frontend-experience/sprint1-user-acceptance-test.html), [sagens livscyklus](../../public/frontend-experience/customer-case-lifecycle.html), [CRM & Workflow v2.0](../05-crm-workflow.md). Module 5-prototypefilen på GitHub kunne kun læses som et ufuldstændigt HTML-dokument i denne gennemgang; brug derfor ovenstående faktiske V1-kilder, [DEC-009](../../decisions/DEC-009-identity-gate.md), [DEC-010](../../decisions/DEC-010-consent-gate.md), [DEC-011](../../decisions/DEC-011-document-readiness.md), [POL-004](../../policies/POL-004-identity-and-consent-policy.md) og [POL-006](../../policies/POL-006-document-collection-policy.md) som grundlag. Det beviser ikke, at Vercel-designet er mangelfuldt. Ingen ny Vercel-gennemgang eller ændring.

| Eksisterende V1-funktion | Hvordan den løses som V2-standardflow (arbejdsgrundlag) |
|---|---|
| M4.0–1: overgang og bekræft opsummering | Chat fortsætter fra S2-valget. Genbruger screeningen og beder kun om bekræftelse af væsentlige, ikke allerede bekræftede fakta; ret uden genstart. Valg og relevante rettelser gemmes med kilde. |
| M4.2–3: kontakt/identitet | Chat guider til minimum nødvendige V1-kontaktfelter (navn, e-mail, telefon), genbrug kendte oplysninger. CPR/adresse/fødselsdato kun hvis nødvendigt under godkendt policy; følsomme identifikatorer i godkendt standardformular/identitetsløsning, ikke fri chat. MitID kun ved konkret gate, ikke ved screening. |
| M4.4: tilladelser/vilkår | Chat forklarer; formelt databehandlingsgrundlag afklares før enhver patientdatabehandling, og relevante yderligere tilladelser og versionsstyrede vilkår registreres eksplicit. Ingen præ-afkrydsning eller bundling. S2-valg er ikke accept. |
| M4.5: repræsentation | Fuldmagt ved konkret behov, relevant rækkevidde og partsstatus kontrolleres; brug godkendt eksisterende signering/officielt fuldmagtsflow. Blokér handling på kundens vegne, før mandatet er verificeret. |
| M4.6–7: dokumenttjek, upload/AI-læsning | Spørg kun om relevante dokumenter. Brug eksisterende sikre dokumentmodtagelse/opbevaring med godkendt behandling; AI udtrækker foreslåede fakta/tidslinje med kilde. Manglende dokumenter kan normalt vente; følg readiness/collection/analysis-gates. Ingen patientdata i GitHub eller nuværende ChatGPT. |
| M4.8–10: klar sag og medarbejderhandover | AI samler eksisterende S2-resultat, bekræftet historie, fakta/mangler, tilgængelige dokumenter, godkendelsesstatus og næste handling. Eksisterende sagssystem holder entydigt sags-ID og sagsstatus, arbejdskø, dokumentlinks, ansvar, review og revisionsspor. Kunde bekræfter anmodning. Klargjort/åbnet kladde er ikke automatisk accepteret klient. |
| Trin 5: samarbejdet begynder | Bevar V1-flowet, hvor EH ikke overtager før nødvendig samarbejdsaftale, tilladelser og identitetsbekræftelse. Forklar faktisk pris/vilkår når godkendt; kunden accepterer eksplicit. Medarbejder godkender faktisk accept og kontrollerer gates/mandat. Ingen antaget honorarmodel eller MitID-rækkefølge ud over V1-policy. |
| Overgang til trin 6: Min sag | Efter relevant bekræftet status: kunden kan genoptage dialogen, se egne godkendte oplysninger og dokumenter i eksisterende sikker løsning. Fortæl hvem har bolden, næste handling, hvad kunden skal gøre. |

M4-blueprintet inkluderer funktioner, ikke nødvendigvis skærmrækkefølge. V1's prototype til trin 4 viser klargjort sag før formelt samarbejde, og M4-blueprintet inkluderer også tilladelser/fuldmagt når relevante. Bevar afhængighederne, ikke en kunstig dobbeltindsamling eller to underskrifter for samme handling. Først når de relevante gates er opfyldt, aftalen er indgået og faktisk EH-accept er godkendt, er klient-/repræsentationsstatus bekræftet; endeligt juridisk aftaletidspunkt, pris og obligatoriske MitID-/fuldmagtskrav skal afklares før drift. Eventuelle krav om tidligere review må ikke omgås.

### Hvad skal sættes sammen (ikke ny systemarkitektur)

- ChatGPT som ønsket kundedialog og medarbejderassistent; indhenter/strukturerer, forklarer, genbruger V1-viden og foreslår næste handling.
- Et eksisterende sagsbehandlingssystem som autoritativt register, med kontakt, sagsnummer, status, opgaver, scores som interne signaler, data med kilde, dokumentreferencer, review og godkendelser. Brug indbyggede standardworkflows først.
- Sikker dokumentopbevaring/ind- og udlevering, helst i samme system. Ingen dobbelt opbevaring unødigt.
- Eksisterende identitets- og underskrifts-/fuldmagtsfunktioner og officielle myndighedskanaler; ingen automatisk myndighedsafsendelse uden verificeret kanal og menneskelig godkendelse.
- Kun den minimale nødvendige forbindelse mellem disse. Foreslået mapping er ikke bevis for, at valgte produkter allerede kan integreres. Verificér EØS+Schweiz for hele patientdatakæden, adgang, samtykke, logs, retention og leverandørgodkendelser før rigtig drift. Brug fiktive data indtil da.

De resterende kundetrin 6–10 og alle ti medarbejdertrin er nu kortlagt i [V1 end-to-end systemmapping](V1-END-TO-END-SYSTEM-MAPPING.md). Næste arbejdsopgave er verificering af de få standardløsninger og konkrete integrationer ud fra funktionskortet (ikke ny designrunde). Afprøv derefter flowet med fiktive cases; ingen nye tests kørt.

## Seneste syntetiske agenttest, 30. december 2026

[TEST-EH-003A](TEST-AGENT-003-S2-V1.3.1-C4-RESULT.md): C3-valg og C4/M4.0–1 (betinget interesse og bekræftet historie) observeret. Ingen gentagelse af screening, intet formelt samarbejde. Efterfølgende intern kontrol viste konkret mulig varig skade-reviewårsag og manglende læsbar original Module 4 i agentens tidligere KB. Original blueprint er nu tilføjet i [KB 1.2](knowledge-base/1.2/README.md) og Builder-afsnit 10. Normal M4.2 (kontakt), eventuelt M4.3 (identitet), M4.4 (tilladelser/vilkår), M4.5 (fuldmagt), M4.6–7 (dokumenter), M4.8 (readiness) og M4.9–10 (menneskeejet sagskø/handoff) er ikke end-to-end gentestet. Brug V1's eksisterende rækkefølge og afhængigheder; hvis review før tilbud er påkrævet, respektér M4.0 og dokumentér konkret flag. Ingen rutinemæssig ekstra medarbejderoverdragelse alene pga. bekræftet resumé. Ingen patientdata eller produktionsgodkendelse.

## Videre arbejdsrækkefølge

1. Kundetrin 1–3: kundens valg godkendt; test senere med syntetiske, uafhængigt bedømte cases.
2. Trin 4–5: V1 Module 4 og samarbejdsflow funktionelt kortlagt ovenfor; behold designet, afklar kun åbne gates og konkrete systemintegrationer.
3. Trin 6–10: funktionelt kortlagt i [systemmapping](V1-END-TO-END-SYSTEM-MAPPING.md).
4. Alle ti medarbejdertrin fra Sprint 1-UAT er tilsvarende funktionelt kortlagt i [systemmapping](V1-END-TO-END-SYSTEM-MAPPING.md). Næste: verificér produktfit, region, pris og konkret integration. Ingen ny softwareudvikling eller agentaktivering.

Åbne emner: konkret kundens indgang og sikker chatplatform, præcis pris/vilkår og klientstart, identitets- og fuldmagtskrav, data-/værktøjsgodkendelser, relevant systemvalg, faglig godkendelse af routes. V2-arbejdsudkastet er ikke godkendelse af disse.

## Opfølgning 31. december 2026

[TEST-EH-004A/B](TEST-AGENT-004-MODULE-4-RESULT.md) har efterfølgende demonstreret normal dialog M4.1–2, udskydelse af identitet og adskilt status for tilladelser/vilkår. Kildepreflight og normalroute dog ikke fuldt valideret. Separat betinget M4.8–10/E1-test gav en tekstbaseret sagskladde og køpost, men M4.8 stoppede på uafklarede tilladelses-/vilkårsversioner. Ingen faktisk sag eller integration. Original rækkefølge og gates bevares. Tidligere status ovenfor er historisk; end-to-end endnu ikke bestået.
