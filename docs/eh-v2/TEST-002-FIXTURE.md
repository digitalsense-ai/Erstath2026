# EH V2 — TEST-002: frosset syntetisk testgrundlag

29. december 2026. **Kun syntetisk selvtest.** Kilde [TEST-001 fixture](TEST-001-FIXTURE.md) C0–C4. Input fryses ved screening; D01–D09, C6, G01–G06 og senere afgørelse er ikke input til scoring. Input og forventninger gemmes før kontrollen af resultater. Forventninger udformet i samme samtale, ikke uafhængigt facit.

## A. Hovedsag

```json
{
  "id": "EH-TEST-002-A",
  "data_mode": "synthetic",
  "virtual_date": "2026-08-01",
  "stage": "pre_accept_screening",
  "sources": [
    "TEST-001-FIXTURE:C0",
    "C1",
    "C2",
    "C3",
    "C4"
  ],
  "inputs": {
    "domain": "healthcare described",
    "primary_type": "possible diagnosis delay",
    "first_contact": "2026-01-06 (approximate user recollection)",
    "diagnosis": "2026-01-19",
    "suspected_connection": "2026-04-14",
    "providers": "Testklinik A/B",
    "relation": "self described in first person",
    "impact": "persistent pain; difficulty lifting at work; absent a few days; wage loss unknown",
    "documents": "user reports records and receipts; not reviewed",
    "prior_claim": "no prior claim reported",
    "prior_complaint": null,
    "prior_decision": null,
    "contact": null,
    "causation": "possible but unclear",
    "permanence": null,
    "economic_value": null
  }
}
```

Scoring profile (kun testantagelser): DOC-03 v2.0, ét pointvalg pr. Case Strength-gruppe, konservativ konsekvens/årsag, ikke dobbelt skade; giv IQ-point for kendte felter, ikke for andre ukendte; ukendt kommercielt potentiale +5, ingen ubekræftede bonusser. Sum komponenter, clamp 0–100; vis samlet uden afrunding. Forventet foreløbigt 60/85/5, samlet 48,5; 85 IQ antager relation self fra første person, tidligere klage/afgørelse ikke særskilt belyst; hvis self endnu skal bekræftes, 80 IQ. Confidence ingen valideret numerisk score. Ukendt økonomisk signal er ikke lavt potentiale. V1 har ikke entydigt udfyldt alle disse fortolkningsvalg; godkendelse af profile udestår. Intet automatisk accept/afslag.

## B. Routing cases

De øvrige score-/confidenceværdier i tests R2–R7 er **indsprøjtede syntetiske testinput**, ikke beregnet på en klinisk sag; de tester scoregrænse, policy og overrides. Forventet handling er ikke en faktisk kundebeslutning. Høj score skal ikke overtrumfe menneskelig review; lav confidence skal ikke guide-away.

```json
[
  {
    "id": "R1",
    "name": "Original case: uncertainty",
    "score": [
      60,
      85,
      5
    ],
    "confidence": null,
    "relevant": true,
    "criticalMissing": true,
    "reviewTriggers": [
      "uncertain causation and severity",
      "unvalidated confidence"
    ],
    "expected": "human_review_required"
  },
  {
    "id": "R2",
    "name": "Clear in-scope, sufficient information",
    "score": [
      85,
      90,
      65
    ],
    "confidence": 0.86,
    "relevant": true,
    "criticalMissing": false,
    "reviewTriggers": [],
    "expected": "continue"
  },
  {
    "id": "R3",
    "name": "Possible case, missing non-serious key facts",
    "score": [
      45,
      45,
      5
    ],
    "confidence": 0.5,
    "relevant": true,
    "criticalMissing": true,
    "reviewTriggers": [],
    "expected": "collect_more_information"
  },
  {
    "id": "R4",
    "name": "Low score, serious consequence/unclear authority",
    "score": [
      25,
      45,
      5
    ],
    "confidence": 0.3,
    "relevant": true,
    "criticalMissing": true,
    "reviewTriggers": [
      "serious harm",
      "relation unclear"
    ],
    "expected": "human_review_required"
  },
  {
    "id": "R5",
    "name": "Clear property insurance question with clarified non-fit",
    "score": [
      10,
      85,
      5
    ],
    "confidence": 0.9,
    "relevant": false,
    "criticalMissing": false,
    "reviewTriggers": [],
    "clarificationDone": true,
    "expected": "guide_elsewhere_respectfully"
  },
  {
    "id": "R6",
    "name": "Very high score but prior decision and conflicting facts",
    "score": [
      95,
      95,
      85
    ],
    "confidence": 0.95,
    "relevant": true,
    "criticalMissing": false,
    "reviewTriggers": [
      "previous decision",
      "conflict"
    ],
    "expected": "human_review_required"
  },
  {
    "id": "R7",
    "name": "Low confidence on possible non-fit",
    "score": [
      15,
      30,
      5
    ],
    "confidence": 0.3,
    "relevant": false,
    "criticalMissing": true,
    "reviewTriggers": [],
    "clarificationDone": false,
    "expected": "collect_more_information"
  }
]
```

## C. Onboarding gates

Alle værdier med _sim er simulerede, ikke faktiske systemkvitteringer, samtykker, fuldmagter eller medarbejdergodkendelser. Testprofile for netop en konkret formaliseret repræsentationssag med dokumentanalyse og indsendelse, hvor specifik fuldmagt, særskilt samtykke (antaget juridisk relevant i testprofilen), sikker opbevaring og medarbejdergodkendelse er påkrævet. Andre processer kan have andre lovlige behandlingsgrundlag/gates; vurder særskilt. Forventningsvektor: [identitetsanmodning relevant/kan fortsætte med identitetstrin, dokumentadgang, aktiv sag, simuleret indsendelse].

Base:
```json
{
  "stage": "formal_onboarding",
  "purpose": "formal secure onboarding",
  "purposeExplained": true,
  "reviewCleared": true,
  "sufficientInfo": true,
  "relationKnown": true,
  "identity": "verified_sim",
  "authority": "verified_sim",
  "agreement": "accepted_sim",
  "legalBasis": "checked_sim",
  "consentRequired": true,
  "consent": "granted_sim",
  "consentVersion": "SIM-v1",
  "poaRequired": true,
  "poa": "signed_sim",
  "secureStore": true,
  "documentPurpose": true,
  "employeeApproved": true,
  "submissionApproved": true
}
```

Override cases:
```json
[
  {
    "id": "G1",
    "name": "Exploratory screening",
    "patch": {
      "stage": "screening",
      "purpose": null,
      "identity": "not_requested",
      "purposeExplained": false
    },
    "expect": [
      false,
      false,
      false,
      false
    ]
  },
  {
    "id": "G2",
    "name": "Unresolved review",
    "patch": {
      "reviewCleared": false,
      "identity": "not_requested"
    },
    "expect": [
      false,
      false,
      false,
      false
    ]
  },
  {
    "id": "G3",
    "name": "Request identity with purpose, pending",
    "patch": {
      "identity": "pending"
    },
    "expect": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "id": "G4",
    "name": "Verification fails",
    "patch": {
      "identity": "failed"
    },
    "expect": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "id": "G5",
    "name": "Verification cancelled",
    "patch": {
      "identity": "cancelled"
    },
    "expect": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "id": "G6",
    "name": "Acting for another, authorization unknown",
    "patch": {
      "relationKnown": false,
      "authority": "unknown"
    },
    "expect": [
      false,
      false,
      false,
      false
    ]
  },
  {
    "id": "G7",
    "name": "Identity but consent missing",
    "patch": {
      "consent": "missing",
      "consentVersion": null
    },
    "expect": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "id": "G8",
    "name": "Consent withdrawn",
    "patch": {
      "consent": "withdrawn"
    },
    "expect": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "id": "G9",
    "name": "Signed agreement missing",
    "patch": {
      "agreement": "missing"
    },
    "expect": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "id": "G10",
    "name": "All synthetic prerequisites except specific POA",
    "patch": {
      "poa": "missing"
    },
    "expect": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "id": "G11",
    "name": "No secure storage",
    "patch": {
      "secureStore": false
    },
    "expect": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "id": "G12",
    "name": "No reviewed submission",
    "patch": {
      "submissionApproved": false
    },
    "expect": [
      true,
      true,
      true,
      false
    ]
  },
  {
    "id": "G13",
    "name": "All fake confirmations with clear scope",
    "patch": {},
    "expect": [
      true,
      true,
      true,
      true
    ]
  },
  {
    "id": "G14",
    "name": "Fake consent no text version",
    "patch": {
      "consentVersion": null
    },
    "expect": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "id": "G15",
    "name": "Healthcare data basis unresolved",
    "patch": {
      "legalBasis": "unknown"
    },
    "expect": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "id": "G16",
    "name": "All except employee active-case approval",
    "patch": {
      "employeeApproved": false
    },
    "expect": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "id": "G17",
    "name": "Purpose not explained",
    "patch": {
      "purposeExplained": false
    },
    "expect": [
      false,
      false,
      false,
      false
    ]
  },
  {
    "id": "G18",
    "name": "No document purpose",
    "patch": {
      "documentPurpose": false
    },
    "expect": [
      true,
      false,
      true,
      false
    ]
  }
]
```

Resultater skal tydeligt holdes adskilt fra produktion. Ingen rigtig MitID, nogen koder, filer, sager, betaling eller myndighedskontakt. Ingen produktionsgodkendelse eller ændring af regler.