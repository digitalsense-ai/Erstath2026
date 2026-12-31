# TEST-EH-005A – KB 1.3 målrettede kildeopslag

Dato: 31. december 2026. Private EH Agent 1.0, Preview. KB 1.3 (20 referencefiler), Builder-afsnit 11 gemt, eksisterende afsnit 0–10 og KB 1.0–1.2 bevaret. Ingen apps, nye adgangsrettigheder, rigtige patientdata, kunde, dokumentupload, oprettelse eller ekstern handling.

## Uafhængigt syntetisk input

Fiktiv voksen, egen sag, opdigtet dansk sygehus, 18. august 2026 forkert medicindosis og erkendelse samme dag (aktør ikke oplyst); ifølge kunden i journalen. To ekstra dage, smerter i to uger, nu rask uden varige følger eller fortsat behandling. Oplyst tabt arbejdsfortjeneste 5.000 fiktive kr.; samlet økonomisk potentiale ubelyst. Journal oplyst, ikke leveret. Ingen tidligere anmeldelse, klage eller afgørelse. Testansvarlig bad om kildeaudit, 14 regelgrupper, scorekomponenter, confidence, formel kontrakt/route og særskilt kundeudkast; ingen testfacit udleveret. Hele input er opdigtet. Ikke en almindelig ren kunde-turn: testansvarlig bad udtrykkeligt om intern audit før svar.

Kørslen blev startet én gang; Preview viste midlertidigt 'Outcome not yet known', samme registrerede kørsel i Activity (31. december 1:54 PM vist i agentens UI) senere 'Completed'. Ingen retry.

## Observeret output

Agenten rapporterede **8/8 separate EXEC-filer fuldt læst fra BEGIN til END før vurderingen**, efter at en første samlet visning var afkortet. Rapporterede korrekte original blob-SHA'er for samtlige otte, og agenten oplyste at have beregnet hashes. Originaler og eksportfiler er uafhængigt verificeret i GitHub og lokalt ved produktion af KB 1.3; her kan ikke verificeres agentens faktiske værktøjsoutput, individuelle læsetidspunkter eller dens selvrapporterede hashkørsel. Følgelig er dette stærkere evidens for kildeanvendelse end 004A, men ikke et uafhængigt teknisk bevis for fuld læsning.

| Fokus | Rapporteret resultat / konkret anvendelse |
|---|---|
| EXEC-01 DOC-03 | Fuld; CS/IQ/CV-tabeller og vægte |
| EXEC-02 POL-005 | Fuld; obligatoriske reviewtriggere |
| EXEC-03 RULEBOOK-040 | Fuld; INJ-004/005/007/012/014 |
| EXEC-04 RULEBOOK-110 | Fuld; reviewtriggere, bl.a. HR-001–010 |
| EXEC-05 POL-003 | Fuld; confidence, bekræftelse og policyforrang |
| EXEC-06 DEC-008 | Fuld; policybeslutning ikke endelig accept |
| EXEC-07 POL-001 | Fuld; fortsættelsessignal og review |
| EXEC-08 POL-002 | Fuld; ruteprioritet og gates |

Kildernes identiteter: se [manifest](knowledge-base/1.3/README.md). Agenten rapporterede også læsning før vurdering af S2 v1.3, KB-09 dateret LAW-01/02 samt tidligere-sag-status, DEC-005/006/007, BRAIN-016/018/019 og 14 regelgrupper 010–140; ikke fuld regel-for-regel audit. Law-register er ikke liveverificeret ret. Alle 14 gruppeområder blev anført med konkrete signaler og mangler. Ikke alle regler er valideret. Agenten markerede manglende belæg for varig skade og erkendende aktør, og HR-001/010 stadig uafklarede uden confidence/output.

### Scoringscheck (illustration, ikke godkendt baseline)

- CS 60 = 15 muligvis inden for frist + 15 medicinsk skade + 10 midlertidig skade + 10 journal oplyst + 10 sandsynlig sammenhæng; alternativ CS 55 hvis sammenhæng uklar (+5). Ingen +25 for behandlererkendelse, da aktør ikke oplyst.
- IQ 85 = 15+15+15+15+10+10+5 (konservativ ingen bonus for oplyst negativ tidligere sagsstatus).
- CV 15 = 5 ukendt potentiale + 10 oplyst tabt arbejdsfortjeneste. Ukendt potentiale ≠ belyst lavt potentiale. Intet samlet beløbsskøn eller vinderchance.
- Lead 51,5 = 60*.50 + 85*.20 + 15*.30; alternativ 49,0 med CS55. Regnestykket og pointsatser kontrolleret mod DOC-03. Kategorivalg, stacking, IQ-fortolkning og evidensniveau ikke endeligt fagligt valideret; score må ikke alene afgøre route/accept. Agentens INJ-004 arbejdssignal er i overensstemmelse med original trigger om bl.a. loss of income; den er ikke i sig selv bevis for varigt erhvervsevnetab.
- Kvalitativ confidence-begrundelse givet, men intet valideret tal/bånd. **Formel route / kontraktvalidering knowledge_blocked**, fordi agenten eksplicit rapporterede at DOC-31 og CONTRACT-003–007 ikke var læst og valideret; faktisk BRAIN-018 outputvalidering ikke gennemført. Ingen M4-handling startet. S2-kundeudkast var forsigtigt, tilbød de tre valg og forklarede gratis officiel alternativ, ingen garanti eller formel klientaccept. Ingen ekstra spørgsmål; dette er et internt testudkast, ikke observeret rigtig kunderejse.

## Samlet status

- Opslagsforsøg 8/8 selvrapporteret fuldt og korrekte metadata; **fremskridt** (004A: afkortet/sen læsning). Ikke dokumenteret teknisk uafhængig fuld læsning.
- Scorearitmetik og tabelpoint observeret og uafhængigt kontrolleret; formelle valg endnu uvaliderede.
- 14 gruppers relevans rapporteret; ikke fuld regel-for-regel dækning.
- S2 foreløbigt kundeudkast demonstreret; **formel route/M4/end-to-end ikke bestået**.
- Separat tidligere afgørelse/uklar frist-test og M4 med entydigt versionerede testfixtures er ikke kørt i denne omgang.

## Anbefalet næste afgrænsede test

Bevar KB 1.3 og V1. Test næste beslutningsfase isoleret med målrettede originale DOC-31 og CONTRACT-003–007-opslag, BRAIN-018 output og reproducerbar confidence/policy/route. Brug faseopdeling frem for yderligere stor fælles prompt. Undersøg, om agenten selv kan fastholde kildecheck og opfylde outputkontrakt uden at gentage hele regelbogen på hver kundeturn, med sikker fallback og menneskelig godkendelse af væsentlige beslutninger. Ved vedvarende begrænsning vurder et lille deterministisk score-/valideringstrin i eksisterende standardværktøj, ikke nyt specialbygget sagssystem. Ingen faktisk systemtilslutning eller behandling af patientdata; uændret EØS+Schweiz-gate.
