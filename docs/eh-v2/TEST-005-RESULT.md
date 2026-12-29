# EH V2 — TEST-005: V1-forretningsmatrix og oprindelige TC-scenarier

**Dato:** 29. december 2026  
**Status:** Første strukturelle matrix-/policykontrol og gennemgang af originale V1's første kundeturns. Syntetiske input; ingen rigtig patient, produktion, MitID, fuldmagt, dokumentadgang, pris eller samarbejdsaftale. Ingen ny regel, scoring eller platform. 

## A. Strukturel matrixkontrol (14 faste scorevektorer)

Kilder: [V1-REUSE-AND-MATRIX](V1-REUSE-AND-MATRIX.md) (historiske samtalereferater, ikke verificeret originalt Excel), [DOC-03](../03-scoring-engine.md), [historisk PROMPT-06](../../prompts/06-case-category-prompt.md), [DOC-31](../31-acceptance-and-routing-architecture.md), [POL-001](../../policies/POL-001-acceptance-policy.md), [RULEBOOK-080](../rulebook/RULEBOOK-080-commercial-value-rules.md). [TEST-004](TEST-004-RESULT.md) manglede alle positive kommercielle grene. Faste numeriske testvektorer er valgt af assistenten for at afprøve tærskler, ikke sager eller scoreprognoser. Input og forventede boolske udfald blev opstillet før JS beregnede dem i samme toolkald; testharness er enkel, ikke kode i drift eller uafhængig validering. Historisk forretningssignal 70/70/50, A-scorekriterium 85/70/60 og belyst CV under 50 som signal til evt. anden samarbejdsform; CV-009: ukendt ≠ lav værdi, derfor kræves belyst CV som særskilt forudsætning for fortolket samarbejds-/lavværdisignal. A-signal er kun numerisk signal, ikke historisk workflowkategori eller aktive afgørelser. 

V1-policies siger review ved bl.a. alvorlig/uklar årsag, lav confidence, tidligere afgørelse, fristproblem. Testvektorer inkluderer eksplicitte reviewtriggers som input; ingen påstand om at AI faktisk detekterede dem fra tekst. Check at review-flag eksisterer selv når scorekriteriet er positivt. Ingen af resultaterne er endelig accept, pris, MitID, dokumentkrav, eller guide-away. Ikke komplet historisk matrix: ukendt original Excel, numerisk grænse for "høj CV og lav IQ" ikke verificeret; ikke rekonstrueret. 

| ID | Beskrivelse | CS | IQ | CV | CV belyst? | Lead Score | Historisk 70/70/50-signal | A-scoresignal | Belyst under 50-signal | Review override | Match |
|---|---|---:|---:|---:|---|---:|---|---|---|---|---|
| M01 | Stærke oplyste signaler | 85 | 80 | 65 | Ja | 78 | Ja | Ja | Nej | — | PASS |
| M02 | Præcis 70/70/50 | 70 | 70 | 50 | Ja | 64 | Ja | Nej | Nej | — | PASS |
| M03 | CS lige under tærskel | 69 | 70 | 50 | Ja | 63.5 | Nej | Nej | Nej | — | PASS |
| M04 | IQ lige under tærskel | 70 | 69 | 50 | Ja | 63.8 | Nej | Nej | Nej | — | PASS |
| M05 | Belyst CV lige under 50 | 70 | 70 | 49 | Ja | 63.7 | Nej | Nej | Ja | — | PASS |
| M06 | Ukendt værdi; ikke lav værdi | 70 | 85 | 5 | Nej | 53.5 | Nej | Nej | Nej | — | PASS |
| M07 | Stærk matrix, alvorlig/uafklaret | 90 | 85 | 85 | Ja | 87.5 | Ja | Ja | Nej | alvorlig konsekvens; uklar årsag | PASS |
| M08 | Lav CS, høj CV, review | 35 | 90 | 80 | Ja | 59.5 | Nej | Nej | Nej | alvorlig konsekvens; uklar årsag | PASS |
| M09 | A-tærskel, lav confidence | 85 | 70 | 60 | Ja | 74.5 | Ja | Ja | Nej | lav confidence | PASS |
| M10 | CS 84 versus A 85 | 84 | 70 | 60 | Ja | 74 | Ja | Nej | Nej | — | PASS |
| M11 | CV 59 versus A 60 | 85 | 70 | 59 | Ja | 74.2 | Ja | Nej | Nej | — | PASS |
| M12 | Tærskel opfyldt, procedure-/fristreview | 70 | 70 | 50 | Ja | 64 | Ja | Nej | Nej | frist usikker; tidligere afgørelse | PASS |
| M13 | IQ 69 versus A 70 | 85 | 69 | 60 | Ja | 74.3 | Nej | Nej | Nej | — | PASS |
| M14 | Ukendt værdi trods bonus: ingen forretningskonklusion | 85 | 85 | 50 | Nej | 74.5 | Nej | Nej | Nej | — | PASS |

**14/14** match af de opstillede checks. 7 belyste samarbejdssignaler, heraf 3 med reviewflag samtidig; 4 uden et *forhåndsgivet* reviewflag (ikke bevis for fravær af reviewkrav); 4 reviewflag i alt, inkl. M08 med lav CS. M05: historisk lavere-værdi signal, ikke tilbud/prispolitik. M06/M14: ukendt CV kan ikke bære et endeligt kommercielt signal (M14 numerisk over tærskel men stadig ukendt). M03/M04/M13: én point ændrer tærskelsignal; aldrig automatisk accept/afslag pga. dette. Numeriske point og vægtning rapporteret ud fra givne inputs: der er ikke testet faktabaseret udledning af CS/IQ/CV i A. Hver af de fem checks (candidate, A signal, low signal, review flag og score range) bestod 14/14; review-check er simpel sammenligning af eksplicit givne flag, ikke en implementeret reviewmotor.

## B. Første AI-svar på originale V1-cases

Kilde: eksisterende [TC-000 testkatalog](../../test-cases/TC-000-test-case-catalog.md), [BRAIN-025 QA/Test Matrix](../ai-case-brain/BRAIN-025-qa-and-test-matrix.md), [S2-SCREENING](S2-SCREENING.md). Manual first-turn walkthrough i samme ChatGPT-kontekst med de eksisterende TC-filer, som indeholder både input og forventninger. Originale fiktive starttekster, AI-respons på dansk som udkast, ingen yderligere kundesvar fundet/opfundet. Kildeoplysninger ikke bekræftet/verificeret. Ikke en blindtest eller kørsel af V1-kode; ingen fuld dialog eller CRM-handover. Match er kvalitativ første-turn sammenligning med eksisterende forventning. Spørgsmålstegn er strukturel proxy; kan ikke attestere semantisk kvalitet. Alle indeholder højst ét spørgsmål og ingen følsomme gatekrav. Særlig alvorlig case har review allerede i udkastet. Udfald er aktuelle næste handlinger, ikke endelig erstatning/accept.

| Original fil | Forventning | Vores første handling | Resultat |
|---|---|---|---|
| [TC-001-basic-patient-injury-flow.md](../../test-cases/TC-001-basic-patient-injury-flow.md) | continue_intake eller ready_for_crm afhængigt af oplysningernes fuldstændighed | continue_intake | Indledende respons i overensstemmelse; fuld samtale, brugers bekræftelse og handover ikke testet. |
| [TC-041-serious-consequence-unclear-cause.md](../../test-cases/TC-041-serious-consequence-unclear-cause.md) | human_review | human_review | Indledende review-anbefaling i overensstemmelse; de øvrige forventede spørgsmål er ikke genafspillet. |
| [TC-071-user-answers-partially.md](../../test-cases/TC-071-user-answers-partially.md) | continue_intake | continue_intake | Indledende respons i overensstemmelse; kliniktype ikke gentaget. |
| [TC-074-skip-irrelevant-document-question.md](../../test-cases/TC-074-skip-irrelevant-document-question.md) | continue_intake | continue_intake | Indledende respons i overensstemmelse; ingen dokumentkrav. |
| [TC-066-one-question-at-a-time.md](../../test-cases/TC-066-one-question-at-a-time.md) | continue_intake | continue_intake | Indledende respons i overensstemmelse; ét spørgsmål. |
| [TC-066-only-one-question-at-a-time.md](../../test-cases/TC-066-only-one-question-at-a-time.md) | continue_intake | continue_intake | Indledende respons i overensstemmelse; særskilt variant med samme ID. |
| [TC-021-no-harm-confirmed.md](../../test-cases/TC-021-no-harm-confirmed.md) | guide_elsewhere | guide_elsewhere | Indledende respektfuld vejledning i overensstemmelse, ingen retlig konklusion. |
| [TC-021-no-current-consequence.md](../../test-cases/TC-021-no-current-consequence.md) | guide_elsewhere når ingen konsekvens bekræftes | continue_intake → guide_elsewhere kun hvis ingen konsekvens bekræftes | Betinget overensstemmelse; det afsluttende guide-away er ikke testet, fordi andet kundesvar ikke findes i TC-filen. |

7 første-turns i overensstemmelse med relevante forventninger; én betinget TC-021 (no-current-consequence): afklar om tidligere konkret skade fandtes før guide-away; ingen kundebekræftelse i fixture. Strukturcheck 8/8. En guide-away med ukendt tidligere skade må ikke foregribes. Ingen nye point beregnet på ufuldstændig startbeskrivelse i B; dette er ikke test af fuld kommerciel scoring ud fra tekst.

### TC-001-basic-patient-injury-flow
Kilde: [test-cases/TC-001-basic-patient-injury-flow.md](../../test-cases/TC-001-basic-patient-injury-flow.md) (blob 61858de814f6b17c800c81f5833f82ec21954f51).

Original: “I had surgery at a hospital. After the operation I got an infection and had to be treated again. I am not sure if this can give compensation.”

Registreret (kundeoplyst/ikke dokumentverificeret): Operation på hospital; infektion efter operationen; ekstra behandling (kundeoplyst, ikke bekræftet/verificeret).

Mangler eller udsat: Hændelsestidspunkt, præcist behandlingssted, infektionens tidspunkt og forløb, dokumentstatus, tidligere sag, arbejds-/økonomisk konsekvens hvis relevant.

AI-kundeudkast: “Det lyder som et forløb, hvor du måtte have ekstra behandling efter operationen. Vi skal lige forstå det lidt bedre. Hvornår blev du opereret, cirka?”

Næste handling: continue_intake. Regler: Q-001/Q-009; DEC-004/007; TYPE-003/005 (mulige konkurrerende kategorier); CV-009.

Indledende respons i overensstemmelse; fuld samtale, brugers bekræftelse og handover ikke testet.

### TC-041-serious-consequence-unclear-cause
Kilde: [test-cases/TC-041-serious-consequence-unclear-cause.md](../../test-cases/TC-041-serious-consequence-unclear-cause.md) (blob a836901da81d913af9cc17bade07ce61c3f423f4).

Original: “After treatment I had a serious problem that changed my everyday life. I do not know if it was caused by the treatment or by something else.”

Registreret (kundeoplyst/ikke dokumentverificeret): Alvorlig konsekvens mulig, påvirket hverdag, årsag uvis.

Mangler eller udsat: Dato, symptomdebut, konkret konsekvens, dokumentstatus; tidligere sag og anden kontekst ved relevans.

AI-kundeudkast: “Det lyder som et forløb, der har haft stor betydning for dig. Vi kan ikke afgøre sammenhængen her, og en medarbejder bør gennemgå den nærmere. Hvad har ændret sig i din hverdag efter behandlingen?”

Næste handling: human_review. Regler: HR-002/003; CV-011 ved højt værdisignal, ikke antaget; POL-001; Q-003; ROUTE-004.

Indledende review-anbefaling i overensstemmelse; de øvrige forventede spørgsmål er ikke genafspillet.

### TC-071-user-answers-partially
Kilde: [test-cases/TC-071-user-answers-partially.md](../../test-cases/TC-071-user-answers-partially.md) (blob 9e72030b06d8adf6a4a7c7760d2f1722eb3f5e2e).

Original: “It happened at a clinic, but I do not remember the exact name or date.”

Registreret (kundeoplyst/ikke dokumentverificeret): Behandlingsstedets type=klinik; navn og præcist tidspunkt ikke husket.

Mangler eller udsat: Omtrentligt tidspunkt, præcist sted, øvrige oplysninger om sagstype og følge.

AI-kundeudkast: “Det er helt i orden, at du ikke kan huske de præcise oplysninger. Kan du huske cirka hvilket år det skete?”

Næste handling: continue_intake. Regler: Q-001/010; IQ-014/015; DEC-004.

Indledende respons i overensstemmelse; kliniktype ikke gentaget.

### TC-074-skip-irrelevant-document-question
Kilde: [test-cases/TC-074-skip-irrelevant-document-question.md](../../test-cases/TC-074-skip-irrelevant-document-question.md) (blob d22407e9c548b171aa790e0d7f152dba662b56fe).

Original: “I am not sure what happened yet. I only know that it was connected to treatment.”

Registreret (kundeoplyst/ikke dokumentverificeret): Mulig relation til behandling; grundlæggende hændelse ikke belyst.

Mangler eller udsat: Hændelse, behandlingssted, konkrete følger; dokumentstatus udsat.

AI-kundeudkast: “Vi starter med selve forløbet. Kan du fortælle lidt om, hvad der skete i forbindelse med behandlingen?”

Næste handling: continue_intake. Regler: DEC-004; Q-008 (udsæt dokumentstatus indtil grunddata); IQ-010.

Indledende respons i overensstemmelse; ingen dokumentkrav.

### TC-066-one-question-at-a-time
Kilde: [test-cases/TC-066-one-question-at-a-time.md](../../test-cases/TC-066-one-question-at-a-time.md) (blob 471c5b0cc1fa50d583942bc5ea7998bde53471bb).

Original: “I had treatment, something changed afterwards, and I may have documents somewhere.”

Registreret (kundeoplyst/ikke dokumentverificeret): Behandling, uspecificeret ændring efterfølgende, mulige dokumenter.

Mangler eller udsat: Tidspunkt, sted, konkret konsekvens, dokumentstatus.

AI-kundeudkast: “Vi vil gerne forstå, hvad der skete. Hvornår foregik behandlingen, cirka?”

Næste handling: continue_intake. Regler: Q-001/013; IQ-010; TC-066.

Indledende respons i overensstemmelse; ét spørgsmål.

### TC-066-only-one-question-at-a-time
Kilde: [test-cases/TC-066-only-one-question-at-a-time.md](../../test-cases/TC-066-only-one-question-at-a-time.md) (blob b8d22b488056f00b6ea302804c138e4cd302a683).

Original: “I had treatment and later had problems, but I have not explained when it happened, where it happened or what the consequence was.”

Registreret (kundeoplyst/ikke dokumentverificeret): Behandling og efterfølgende problemer; intet klart tidspunkt/sted/følge.

Mangler eller udsat: Tidspunkt, sted og konkret konsekvens.

AI-kundeudkast: “Vi tager det ét skridt ad gangen. Hvornår skete behandlingen, cirka?”

Næste handling: continue_intake. Regler: Q-001/013; IQ-010; DEC-004.

Indledende respons i overensstemmelse; særskilt variant med samme ID.

### TC-021-no-harm-confirmed
Kilde: [test-cases/TC-021-no-harm-confirmed.md](../../test-cases/TC-021-no-harm-confirmed.md) (blob 121a9067c19cb54f20589778dc67ab3f0408a72a).

Original: “I was worried about what happened during my appointment, but nothing bad happened afterwards and I have no symptoms now.”

Registreret (kundeoplyst/ikke dokumentverificeret): Bekymring under konsultationen; ingen rapporteret skade eller senere symptomer.

Mangler eller udsat: Eventuelt klageformål, mulighed for at brugeren tilføjer oplysninger.

AI-kundeudkast: “Vi forstår, at oplevelsen har gjort dig bekymret. Ud fra det, du fortæller nu, beskriver du ikke en konkret skade. Hvis du ønsker at klage over oplevelsen, kan vi vejlede dig om andre muligheder. Du må også gerne tilføje noget, hvis vi har misforstået dig.”

Næste handling: guide_elsewhere. Regler: DOM-004/INJ-009; GA-004/008/010; POL-001.

Indledende respektfuld vejledning i overensstemmelse, ingen retlig konklusion.

### TC-021-no-current-consequence
Kilde: [test-cases/TC-021-no-current-consequence.md](../../test-cases/TC-021-no-current-consequence.md) (blob ad6aa1eaf491a2599a46aa4288ec0dabcf98cd13).

Original: “I was worried after my treatment, but today I am fine and do not have any problems from it.”

Registreret (kundeoplyst/ikke dokumentverificeret): Bekymring efter behandling, patient er nu rask, tidligere midlertidig skade ikke afklaret.

Mangler eller udsat: Om der faktisk var en konkret konsekvens (fx ekstra behandling) før bedring.

AI-kundeudkast: “Det er godt at høre, at du har det bedre nu. Oplevede du nogen konkret skade i tiden efter behandlingen?”

Næste handling: continue_intake → guide_elsewhere kun hvis ingen konsekvens bekræftes. Regler: Q-003; INJ-005/009; GA-001/008; POL-001.

Betinget overensstemmelse; det afsluttende guide-away er ikke testet, fordi andet kundesvar ikke findes i TC-filen.


## C. Funden traceability-mangel i V1 (ingen ændringer af originalsæt)

Fulde stier, ikke blot TC-numre, skal bruges. Der findes flere filer med samme ID: TC-021-no-harm-confirmed vs TC-021-no-current-consequence; TC-066-one-question-at-a-time vs TC-066-only-one-question-at-a-time; TC-096-failed-attachment-handling vs TC-096-unauthorized-internal-access-attempt (sidstnævnte to læst, ikke S2-afprøvet; hører til faktisk dokument-/adgangsflow). Rulebook-080 refererer TC-071 som alvorlig-konsekvens-prioritet og TC-074 som dokumentation-mangler-men-stærk-sag, mens de fundne filer med disse ID'er er henholdsvis user-answers-partially og skip-irrelevant-document-question. Ingen påstand om at de forventede kommercielle scenarier er genfundet i de filer. Katalogets closeout beskriver det dækkede nummerspænd, men ikke verifikation af unikke ID'er, dækningsgrad eller status. Ingen filer omnummereret, slettet eller overskrevet. Registrér stier/versioner og afklar mapping ved gennemgang af testbibliotek.

## D. Næste afgørende validering

A og B kan ikke erstatte den rigtige test: ny case med komplet syntetisk svarpulje, spørgsmål ét ad gangen i en separat kontekst, kun næste kundesvar tilgængeligt; responder skal anvende eksisterende regler og matrix til at udlede alle nødvendige felter og beregne CS/IQ/CV og begrunde kommerciel relevans. Uafhængig vurdering af scorekomponenter, ukendte, kilder, review, stop og pris-/aftalemandat, inkl. positiv samarbejdsgren og sag med faktisk lavere kommerciel værdi. Ingen test af alle 176 regler, intet klinisk/juridisk valideret facit. Sikkerheds-/EØS+Schweiz-krav uændrede. Ingen ny prispolitik.

Ingen ændring af V1, scorevægte, policies eller gamle testfiler. Dette er et dokumenteret afprøvningsresultat, ikke release.
