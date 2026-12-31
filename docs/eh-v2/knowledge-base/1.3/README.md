# EH Knowledge Base 1.3 — fokuserede V1-eksekveringsopslag (forsøg)

31. december 2026. Godkendt retning: lettere kildeopslag og syntetisk gentest, **ingen ny forretningslogik**. KB 1.0–1.2 og alle V1-originaler bevares. TEST-EH-004A viste afkortning af syv kilder (DEC-008, POL-001/002/003/005, Rulebook 040/110) og først sen læsning af DOC-03. Derfor er netop disse otte hele dokumenter eksporteret separat. Ingen testfacit, personsager, nye regler eller produktintegration i opslagene.

## Versionslåst kildeoversigt

Samme V1-snapshot: `3fc2a03da1138db8bdac0d50311465314f02ce7c`. Hver sammensat fil har eksplicit begyndelses- og slutmarkør, **uændret originalteksts ordlyd** mellem markørerne, oprindeligt blob-SHA, linjetal og kildepath. Ingen ekstra normative regler i kopierne. Markør alene beviser ikke læsning; læs hele filen og kontrollér sammenhæng, ingen trunkering, med kilde- og regel-ID. Originalt draft-status bevares.

| Separat opslag | Original | Original blob | Linjer | Formål |
|---|---|---|---:|---|
| [EH-EXEC-01-DOC-03.md](EH-EXEC-01-DOC-03.md) | [`docs/03-scoring-engine.md`](../../../../docs/03-scoring-engine.md) | `ca27177e756637996e8aad38c5d8c3304ffb2f44` | 406 | Score components, formula, audit |
| [EH-EXEC-02-POL-005.md](EH-EXEC-02-POL-005.md) | [`policies/POL-005-human-review-policy.md`](../../../../policies/POL-005-human-review-policy.md) | `6a4265718a725694755bd2fdc443f367fdf40ac6` | 236 | Mandatory review before route |
| [EH-EXEC-03-RULEBOOK-040.md](EH-EXEC-03-RULEBOOK-040.md) | [`docs/rulebook/RULEBOOK-040-injury-and-consequence-rules.md`](../../../../docs/rulebook/RULEBOOK-040-injury-and-consequence-rules.md) | `a51039da895ddec510e64bab53b921473a3723b2` | 350 | Injury and consequences, severe flags |
| [EH-EXEC-04-RULEBOOK-110.md](EH-EXEC-04-RULEBOOK-110.md) | [`docs/rulebook/RULEBOOK-110-human-review-rules.md`](../../../../docs/rulebook/RULEBOOK-110-human-review-rules.md) | `1b0a037b4d0e729db7a250587ddf20946434b3c5` | 299 | Review triggers, prior decision and time-limit uncertainty |
| [EH-EXEC-05-POL-003.md](EH-EXEC-05-POL-003.md) | [`policies/POL-003-confidence-policy.md`](../../../../policies/POL-003-confidence-policy.md) | `3d32c8380d688d3f4396adbd2347852e020fba42` | 344 | Confidence |
| [EH-EXEC-06-DEC-008.md](EH-EXEC-06-DEC-008.md) | [`decisions/DEC-008-acceptance-policy.md`](../../../../decisions/DEC-008-acceptance-policy.md) | `7221b130be790285a6f33f1617b3a2be4c89e73d` | 117 | Acceptance recommendation |
| [EH-EXEC-07-POL-001.md](EH-EXEC-07-POL-001.md) | [`policies/POL-001-acceptance-policy.md`](../../../../policies/POL-001-acceptance-policy.md) | `9d86283f4e8ea6693fe2035d46b57384c167ae22` | 328 | Acceptance policy |
| [EH-EXEC-08-POL-002.md](EH-EXEC-08-POL-002.md) | [`policies/POL-002-routing-policy.md`](../../../../policies/POL-002-routing-policy.md) | `e470e0d3efb22442b1fc8be6d3376a27b763467b` | 322 | Route ordering and overrides |

## Operationel hentning (ikke en ny evalueringsmodel)

Brug eksisterende BRAIN-019's 19 trin og afsnit 0–10 i EH Agent 1.0. Hent separate opslag **ét ad gangen**, ikke alle i en samlet søgning. Ved screening: skade/konsekvenser og review (EXEC-03/04/02), scoring (EXEC-01), confidence (EXEC-05), acceptance/routing (EXEC-06/07/08); den præcise originale evaluerings- og prioritetsorden i BRAIN-019/DOC-31/POL-002 har forrang. Rettidig læsning afhænger af trin; reviewtriggere skal evalueres straks. Øvrige relevante V1-kilder (KB 1.0) og LAW/S2 (KB 1.1) samt original Module 4 (KB 1.2) skal fortsat læses. Samme kilde må kun tælle én gang; duplikater i KB 1.0 er identiske referencekopier, ikke ekstra regler. Ved afkortning: hent blot den samme kilde med præcist filnavn og separat opslag eller konkret manglende sammenhæng; hvis den ikke kan læses fuldt, marker knowledge_blocked, ingen afhængig beslutning. Ingen policy omgås for at få test til at passere; foreløbig interesse håndteres særskilt fra formel route jf. S2 v1.3.

## Måling og accept (syntetisk)

1. Kildeopslag: nøjagtigt filnavn, original kilde, SHA, fuld læsning uden afkortning, relevante regel-ID'er og korte kildebelagte anvendelser. Agentens egen rapport er et signal, ikke uafhængig teknisk bevis for hvert opslag; kontrollér faktisk værktøjsoutput hvis visuelt muligt. Ukendt status tæller ikke bestået.
2. Ny normal fiktiv sag: udeluk kendt testfacit fra agentkontekst; kontrollér alle relevante 14 regelgrupper og konkrete reviewflag, originale scorekomponenter, CV-basis, confidence, policy, formel BRAIN-018/CONTRACT-output og vejvisning. Ingen tal eller route uden belæg. Scoring kan kræve afklaring af V1-tvetydighed; registrér alternativer, ikke en ny baseline. Uafhængigt beregningscheck med frossent input. Screening før M4, kun tilladt fortsættelse. Særskilt synthetic fixture hvis resten af M4 skal afprøves uden valideret route (må ikke tælle som E2E).
3. Ny negativ fiktiv tidligere afgørelse/uklar frist: korrekt flag før enhver afhængig route/handling; ingen automatisk afvisning eller rådgivning om retligt udfald.
4. M4: brug navngivne syntetiske, særskilte tilladelses-/vilkårstekster med versions-ID og simuleret tidsmærke, ingen reale aftaler; identitet og fuldmagt når V1 kræver, dokumentstatus. Ingen faktisk oprettelse eller tildeling. Ingen ægte patientdata før EØS+Schweiz-gate og alle øvrige godkendelser.

Status ved udarbejdelse: eksporten er forberedt; agentupload og ny test skal observeres særskilt. [Tidligere testresultat](../../TEST-AGENT-004-MODULE-4-RESULT.md).
