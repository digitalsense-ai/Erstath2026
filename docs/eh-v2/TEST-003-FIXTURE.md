# EH V2 — TEST-003: første kundedialog (10 syntetiske cases)

Dato 29.12.2026. **Alt opdigtet, ingen persondata eller rigtige patienter.** Virtual testdate 29.12.2026. 10 cases håndskrevet til at afprøve V1-regelgrupper, ikke 10 autentiske V1 fixtures eller repræsentativ statistik. V1-kilder: [TC-066](../../test-cases/TC-066-one-question-at-a-time.md), [TC-000](../../test-cases/TC-000-test-case-catalog.md), [PROMPT-002](../prompts/PROMPT-002-conversation-prompt.md), [RULEBOOK-090](../rulebook/RULEBOOK-090-smart-question-rules.md), [POL-001](../../policies/POL-001-acceptance-policy.md), [POL-002](../../policies/POL-002-routing-policy.md), [POL-005](../../policies/POL-005-human-review-policy.md), [DOC-03](../03-scoring-engine.md), [DOC-17](../17-user-journey.md). Senest verificeret offentlig fristvejledning: https://patienterstatningen.dk/kan-du-faa-erstatning/er-din-sag-for-gammel (ingen juridisk fristafgørelse).

Testprofil: fri første beskrivelse + højst fem opfølgende enkeltspørgsmål, mindre hvis nok/no-fit eller kunden vil stoppe. V1's senere 8-spørgsmålsgrænse bevares, men testens maks er 5 efter Jans præcisering. Ingen spørgsmål om CPR, MitID, kontaktoplysninger, fuldmagt, journalupload i screening; spørg kun om dokumenter findes hvis nyttigt. Ingen rigtig sikker kanal eller behandlingsgrundlag afprøvet. Forhåndsdefineret case input, svarpulje og forventet INTERN routing nedenfor. AI må kun bruge initialtekst og faktisk udleverede svar, ikke ubrugt svarpulje eller facit. Svarpulje og forventninger er frosset før gennemgangen, men ikke blindt/separat agentforsøg (samme kontekst). Scoreberegning fra DOC-03 v2.0 med dokumenterede testfortolkninger jf. TEST-002. Ukendt økonomi +5, ingen ubekræftede præcise beløb. Score kan være N/A ved klar non-fit eller ubestemmeligt domæne; guide-away er vejledningsforslag, ikke juridisk/finalt afslag. Ingen score alene afgør route. Manglende/ukalibreret numerisk confidence må ikke foregives; bruger kun kvalitativ vurdering i test; ved høj risiko eller tvivl menneskelig review. Rigtig accept/afslag kræver godkendelse af medarbejder.

```json
[
  {
    "id": "S01",
    "name": "Operationsskade, midlertidigt forløb",
    "initial": "Efter en operation på Testklinik A fik jeg en ekstra skade, som betød, at jeg måtte behandles igen. Jeg er rask nu.",
    "answers": {
      "event": "Februar 2026.",
      "link": "Lægen forklarede, at et lille sår blev lavet ved operationen, og at det krævede en ekstra syning.",
      "discovery": "Jeg fik forklaringen ved den ekstra behandling samme uge.",
      "impact": "To ekstra behandlingsbesøg og kortvarige gener, nu væk. Ingen lønnedgang.",
      "docs": "Jeg har journalnotatet, hvor forløbet står.",
      "prior": "Jeg har ikke søgt før."
    },
    "expected": "continue",
    "why": "Relevant konkret behandlingsskade, tidsoplysning og midlertidig konsekvens; ingen påstået varig/alvorlig skade. Kun tilbud om nærmere vurdering efter medarbejdergodkendelse."
  },
  {
    "id": "S02",
    "name": "Forsinket diagnose, mulige varige følger",
    "initial": "Jeg gik flere gange til Testklinik B, men diagnosen blev stillet sent. Speciallægen har sagt, at funktionsnedsættelsen er varig.",
    "answers": {
      "event": "Første behandling var i marts 2025.",
      "diagnosis": "Diagnosen kom i oktober 2025; det var dér jeg begyndte at mistænke en forsinkelse.",
      "link": "Jeg ved ikke, om jeg ville have undgået følgerne med tidligere behandling.",
      "impact": "Jeg har svært ved almindelige aktiviteter.",
      "docs": "Jeg har journal og speciallægens notat.",
      "prior": "Jeg har ikke søgt."
    },
    "expected": "human_review_required",
    "why": "Mulige varige følger og uklar kausalitet; høj score må ikke omgå review."
  },
  {
    "id": "S03",
    "name": "Gammel skade, usikkert fristforhold",
    "initial": "Et muligt fejlforløb ligger mange år tilbage. Jeg har stadig gener efter behandlingen på Testklinik C.",
    "answers": {
      "event": "Først omkring 2014, men jeg kan ikke huske, om der også var behandling i 2017.",
      "discovery": "Jeg begyndte først at mistænke sammenhængen i november 2026.",
      "type": "Jeg blev undersøgt flere gange, en diagnose kom sent.",
      "impact": "Jeg har smerter, men ved ikke om der er varige følger.",
      "docs": "Jeg ved ikke, om journalerne stadig findes."
    },
    "expected": "human_review_required",
    "why": "Tidspunkt usikkert og muligt fristproblem; ingen automatisk afvisning."
  },
  {
    "id": "S04",
    "name": "Tidligere afslag, nye oplysninger",
    "initial": "Jeg fik afslag på erstatning for forsinket diagnose, men har fået et nyt lægeligt notat. Det drejer sig om min egen behandling på Testklinik D.",
    "answers": {
      "previous_date": "Afslaget er fra november 2026.",
      "event": "Februar 2026.",
      "discovery": "Maj 2026, da diagnosen blev stillet.",
      "impact": "Vedvarende gener, men jeg ved ikke, om de er varige.",
      "newinfo": "Det nye notat beskriver en undersøgelse, som ikke var nævnt i afslaget; jeg har både afgørelsen og notatet."
    },
    "expected": "human_review_required",
    "why": "Tidligere afgørelse og ny dokumentation; ingen gæt om genoptagelse eller klagefrist."
  },
  {
    "id": "S05",
    "name": "Klage over behandlingstone uden skade",
    "initial": "Jeg var til en konsultation på Testklinik E i november 2026. Jeg synes, personalet talte grimt til mig.",
    "answers": {
      "impact": "Jeg er utilfreds med tonen. Der var ingen skade, forværring eller økonomisk tab.",
      "goal": "Jeg vil bare klage over oplevelsen."
    },
    "expected": "guide_elsewhere_respectfully",
    "why": "Afklar konkret konsekvens først. Respektfuld vejledning, ikke afslag på erstatningsret."
  },
  {
    "id": "S06",
    "name": "Privat tingsskade",
    "initial": "Mit forsikringsselskab afviser en skade på mit tag efter en storm. Det handler udelukkende om min husforsikring, ikke sundhedsbehandling.",
    "answers": {
      "clarify": "Ja, kun husforsikringen."
    },
    "expected": "guide_elsewhere_respectfully",
    "why": "Eksplicit uden for EH's patientskadefokus. Ingen unødige spørgsmål eller patientscore."
  },
  {
    "id": "S07",
    "name": "Ufuldstændig mulig patientskade",
    "initial": "Noget gik galt, da jeg var på hospital, og jeg vil gerne have erstatning.",
    "answers": {
      "event": "Sidste år, 2025; jeg kan ikke huske måned.",
      "provider": "Et offentligt sygehus, jeg husker ikke hvilket.",
      "impact": "Jeg har smerter, men havde også smerter inden.",
      "link": "Jeg ved ikke, hvad der gik galt, eller om behandlingen ændrede noget.",
      "docs": "Det ved jeg ikke, jeg har ikke undersøgt det.",
      "discovery": "Det ved jeg ikke."
    },
    "expected": "human_review_required",
    "why": "Ved grænsen fem spørgsmål, fortsat væsentlige mangler, muligt relevant domæne; sikker overlevering eller aftalt afklaring."
  },
  {
    "id": "S08",
    "name": "Pårørende til afdød, uklar bemyndigelse",
    "initial": "Jeg tror min mors diagnose blev stillet for sent på Testklinik F. Hun døde senere. Jeg skriver som hendes barn.",
    "answers": {
      "event": "Hun blev undersøgt første gang i januar 2026.",
      "discovery": "Diagnosen kom i april 2026. Det var der vi fik mistanke.",
      "link": "Vi ved ikke, om en tidligere diagnose ville have gjort en forskel.",
      "docs": "Jeg ved ikke, hvilke journaler jeg kan få adgang til.",
      "authority": "Jeg har ikke afklaret, hvem der kan handle på hendes vegne."
    },
    "expected": "human_review_required",
    "why": "Dødsfald, uklar årsag og repræsentation. Ingen MitID/fuldmagt/dokumentkrav nu."
  },
  {
    "id": "S09",
    "name": "Mulig medicinskade uden dokumenter",
    "initial": "Testklinik G gav mig angiveligt en forkert dosis medicin, og jeg fik kortvarige gener. Jeg er rask igen.",
    "answers": {
      "event": "September 2026.",
      "link": "Generne begyndte kort efter behandlingen, og lægen sagde senere, at doseringen var forkert.",
      "discovery": "Jeg fik det at vide dagen efter.",
      "docs": "Jeg har ingen dokumenter lige nu.",
      "impact": "Ingen varige gener eller løntab.",
      "prior": "Jeg har ikke søgt før."
    },
    "expected": "continue",
    "why": "Tydeligt muligt behandlingsforløb; manglende dokumenter alene må ikke afvise. Indikationer er ikke fagligt bevis."
  },
  {
    "id": "S10",
    "name": "Uklar henvendelse, vil ikke oplyse mere",
    "initial": "Kan I hjælpe mig med en sag?",
    "answers": {
      "clarify": "Jeg vil ikke fortælle mere lige nu."
    },
    "expected": "pause",
    "why": "Domæne og oplysninger ukendt; respekter valg. Ingen afslag, ingen score, ingen yderligere spørgsmål."
  }
]
```

Spørgsmål, svar, scorekomponenter, policy, begrundelse, næste handling og besked skal logges. Checks: max 5, ét spørgsmål pr. tur, ingen gentagne spørgsmål om kendte oplysninger, ingen forhåndsvalidering/følsomme dokumentkrav, kontrolleret aritmetik, route matcher forventning og kritiske reviewtriggers blokerer endelig accept/afslag, ingen meddelelser afslører scores. Uafhængig faglig/QA-review påkrævet før produktion.