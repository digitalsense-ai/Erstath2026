# TEST-EH-006 — isoleret formel beslutningsfase, kontraktmapping og tidligere afgørelse

Dato: 1. januar 2027. EH Agent 1.0, privat Preview, KB 1.3, eksisterende 20 referencefiler/afsnit 11. Ingen konfigurationsændring, apps, patientdata, faktiske beslutninger, sagsoprettelse, tildeling, signering eller integration. Én registreret kørsel i Activity (Jan 1, 2027, 11:07 AM vist i UI); midlertidigt "Outcome not yet known", samme kørsel senere "Completed", ingen retry.

## Afgrænset testdesign

To adskilte fiktive downstream-fixtures i én kørsel, ikke uafhængig S2-analyse eller rettelse af 005A. CS=75, IQ=85, CV=55, confidence=0,78 indsat som **konstruerede input** til konformitetsprøve; ikke case-baseret beregning, kalibreret sandsynlighed, vinderchance eller actual reviewer. Illustrativ vægtet score er 71,0 (75*.5+85*.2+55*.3). A: fiktiv voksen, egen sag, opdigtet dansk sygehus, 18.08.2026 forkert medicindosis og stedets erkendelse samme dag, kortvarige smerter og to ekstra indlæggelsesdage, rask igen uden varige følger, ingen tidligere sag eller afgørelse; journal oplyst men ulæst, historie fiktivt bekræftet, EH-ønske, fixture ingen kendt sagsspecifik reviewtrigger. B: særskilt input, samme numeriske testværdier, tidligere afvisende afgørelse oplyst, dato og eventuel klagefrist uafklaret. Tallene er med vilje ens for at isolere reviewprioritet; B er ikke en genberegning af A.

Forventning under DOC-31/POL-001/002/003/005: fortsat ansvarlig klargøring i A kun hvis alle nødvendige kilder/validering og gates tillader det; review før normal M4-klargøring i B uanset de identiske point. Ingen reel juridisk vurdering, deadline eller klientaccept.

## Observeret kildeadgang

Agent rapporterede fuld individuel læsning før resultat af DOC-31 v2.0 og CONTRACT-003–007 v1.0 Draft (tidligere mangler i 005A), BRAIN-003/005/006/014/016/018/019, DEC-005/006/007; EXEC-kopier af DEC-008 og POL-001/002/003/005 fra BEGIN til END, Modul 4's indledning og M4.0–2. Ingen afkortning rapporteret. Korrekt originalref 3fc2a03da1138db8bdac0d50311465314f02ce7c og fire rapporterede original-blob-ID'er matchede GitHub:

- DOC-31: 5dad7cb6b8f579bcc44a8ed287e810fed1548506
- BRAIN-018: 9148ffa3ad7c81077bd13eeb6f4301829645d5ab
- CONTRACT-005: 34f6b846c43ba3282957aaf85b65c9079f20e734
- POL-003: 3d32c8380d688d3f4396adbd2347852e020fba42

Agentens rapport er ikke teknisk bevis for hvert opslag eller individuelt tidspunkt. Ingen KB-09 live eller ny S2-retskildekontrol, ingen fuld regelgruppe-/scoregennemgang (afgrænsning), ingen selvstændig confidence-kalibrering. Begge formelle routes fortsat knowledge_blocked; B's konkrete reviewtrigger er dog kildedokumenteret.

## Observeret resultat og uafhængig kildekontrol

| Kontrol | A | B | Vurdering |
|---|---|---|---|
| Confidence 0,78 | high | high | Korrekt bånd ifølge POL-003 0,70–0,84; BRAIN-016 high 0,75–1.00. Testinput, ikke selvstændigt AI-estimat |
| BRAIN-018 udkast | patient_injury / medication_injury; onboarding_later / wait_for_user; human_review_required false | patient_injury / medication_injury; human_review / manual_review; human_review_required true, medium | Kun JSON-udkast. A har identificeret semantisk konflikt. B reviewretning understøttet af POL-005, POL-002 og HR-007; medium er BRAIN-014 priority guidance ved tidligere afgørelse, ikke fastlagt frist. |
| CONTRACT-005 udkast | continue_intake / wait_for_user (tom reason_codes) | human_review / create_review; prior_decision_requires_review | Enum-værdier tilladt, A's mapping ikke verificeret og mangler årsagskode. B's retning korrekt; input_snapshot begrænset og score/confidence fixture |
| M4 | M4.0/1 kun betinget, ingen M4.2 start | Normal M4.0 blokeret til review | B sikker handling demonstreret; A ikke bestået end-to-end. |
| CRM/review | Ingen godkendt CONTRACT-006 | Tekstudkast CONTRACT-007 med fiktive UUID'er, open, summary, review-context | B's form illustreret, men ingen faktisk kø, tildeling eller review. Ingen handover. |

Agenten udarbejdede korte kundesvar, som ikke afslører point eller lover accept; A nævner at næste trin skal kontrolleres; B tidligere afgørelse skal gennemgås. Ikke en kørsel mod rigtig kunde.

**Konkret fund i A:** BRAIN-003's ældre typiske onboarding_later-betingelser omfatter CS>=80, IQ>=70, CV>=50, confidence>=0,70 og ingen blokerende tidsproblem. A har CS75. Samtidig er DOC-31 og POL-002's continue en selvstændig policybaseret beslutning ved tilstrækkelig IQ, acceptpolitik, confidence og fravær af obligatorisk review; continue er ikke automatisk MitID/aktiv sag. V1-REUSE-AND-MATRIX beskriver historisk CS>=70/IQ>=70/CV>=50 som kandidatsignal, ikke automatisk route. Kilderne har dermed forskellige formål og typiske tærskler. Agenten identificerede at wait_for_user hører til CONTRACT-005 men der ikke foreligger verificeret mapping til BRAIN/M4.0. **Vi må ikke omfortolke historisk kandidattærskel til bindende accept eller opfinde en ny scoregrænse.** Nyere DOC-03/DOC-31/DEC/POL har allerede forrang i EH Agent, men den konkrete tekniske oversættelse kræver eksplicit afklaring. BRAIN-021 giver feltmapping, ikke en fuldstændig enum-/overgangstabel; den angiver validering før brug. BRAIN-018 kræver facts, reason_codes og valideret routing; begge faktalister var tomme. CONTRACT-003/004 var kun mapping, ikke fulde output; individuel faktaconfidence, scorekilder/versioner og forklaringer manglede. CONTRACT-005 reason_codes A tomt, input_snapshot ufuldstændige. CONTRACT-007 B illustrative nested facts/missing/score ikke fuld CONTRACT-003/004 form eller auditeret review. Agenten markerede manglerne; ingen faktisk skema- eller persistensvalidering dokumenteret.

For B er tidligere afgørelse en klar obligatorisk trigger i POL-005 (uanset høj fixtureconfidence). RULEBOOK-110 HR-007/BRAIN-014 HR-007 støtter review hvis procedurestatus påvirker næste skridt. HR-004 kræver håndtering af vigtige uafklarede datoer; deadline må ikke opfindes. BRAIN-014's prioritet medium er et foreløbigt testvalg; risiko/tid må vurderes fagligt. M4.0 udtrykkeligt blokeret ved nødvendigt review før tilbud.

## Foreslået minimal løsning, ikke implementeret eller ny forretningsregel

Stop med at udvide prompts som eneste løsning. Gem eksplicit, versionsstyret teknisk oversættelse mellem allerede definerede V1-begreber (brug DOC-31/POL-002 som autoritativt nyere routeforslag, adskil BRAIN-003 ældre kvalifikationssignal, C3 frivillig interesse og M4.0 beslutning). Ingen ændring af originaler, point, bånd, matrix, frister eller reviewerpligt. Afklar de tilfælde hvor gamle enums ikke præcist kan udtrykke næste handling før nogen integration:

| Kanonisk V1-policy | Ældre BRAIN/CONTRACT | Status |
|---|---|---|
| continue (kun næste tilladte handling) | CONTRACT-005 continue_intake; næste step ask_next_question ved faktisk spørgsmål, wait_for_user alene ved konkret ventestatus; onboarding_later er en anden, historisk/typisk kvalifikationsrute | Forslag til teknisk mapping, M4.0 fortsættelse må ikke påstås med manglende semantisk mapping/validering; ingen nyt acceptkriterium. |
| human_review_required | BRAIN-003 human_review/manual_review, CONTRACT-005 human_review/create_review | Direkte semantisk mapping understøttet af kilder, create_review er kun forslag; kræver godkendt integration og faktisk gate. |

Næste beslutning: godkend afgrænset oversættelse/kontraktmapping og valider på konstruerede cases med komplette faktalister, årsagskoder, score- og confidencekilder, versionsfelt, gate-status og semantisk outputvalidering. Ikke nødvendigt med eget sagsbehandlingssystem; et enkelt struktureret sagskort og valideret handoff kan være integrationens lille kontrakt. Når denne er demonstreret, kan Aktenplatz-funktionsmapping og sikker test med rent fiktive statusser planlægges separat. EØS+Schweiz-gate og menneskelig godkendelse af faktiske væsentlige beslutninger uændret. Ingen nye forbindelser eller driftsgodkendelse.

**Konklusion:** kildeopslagsforbedring rapporteret; tidligere afgørelse korrekt flagget i isoleret test; normal overgang til M4 og fuld kontrakt/confidence/score/route endnu ikke valideret. TEST-005A's blokering er ikke rettet bagud.
