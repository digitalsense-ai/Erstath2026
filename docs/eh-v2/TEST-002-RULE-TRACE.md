# EH V2 — TEST-002: Rulebook trace (176 regler)

29. december 2026. **Manuel modelassisteret klassifikation af V1-regler mod det frosne syntetiske C0–C4-snapshot**, ikke en automatisk regelmotor eller 176 uafhængige adfærdstests. Kilder er V1 udkast, hentet fra main og identificeret ved blob SHA. De 50 MVP-aliaser er crosswalket til Rulebook, ikke yderligere unikke regler. Se [fixture](TEST-002-FIXTURE.md) og [resultat](TEST-002-RESULT.md).

Trigger-status: TRIGGERED = relevant signal/regel anvendt i denne gennemgang; UNCERTAIN = udløsning/virkning kræver fakta, fortolkning eller verifikation; DEFERRED = senere hændelse/validering, ikke påvist i dette snapshot; NOT_OBSERVED = udløsende input/hændelse ikke observeret, ikke bevis for fravær. Status er selvvurderet og ikke et facit eller uafhængig faglig godkendelse. Ingen usikre regelpoint lagt oven på DOC-03.

| Status | Antal |
|---|---:|
| TRIGGERED | 45 |
| UNCERTAIN | 43 |
| DEFERRED | 28 |
| NOT_OBSERVED | 60 |
| I alt | 176 |

## [RULEBOOK-010-domain-rules.md](../rulebook/RULEBOOK-010-domain-rules.md)

Blob: `be75ad7f3647b0ab18aeae837bd1313c5320b5fa` · 10 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| DOM-001 Healthcare Provider Mentioned | healthcare_provider_mentioned | TRIGGERED | C0 klinikker A/B |
| DOM-002 Treatment Event Mentioned | treatment_event_mentioned | TRIGGERED | C0 undersøgelser/diagnose |
| DOM-003 Injury Or Consequence Mentioned | injury_or_consequence_mentioned | TRIGGERED | C0/C3 smerter og funktion |
| DOM-004 Complaint Without Injury | complaint_without_injury | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| DOM-005 General Medical Question | general_medical_question | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| DOM-006 Insurance Or Private Damage Matter | insurance_or_private_damage_matter | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| DOM-007 Employment Or Social Case | employment_or_social_case | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| DOM-008 Legal Other Matter | legal_other_matter | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| DOM-009 Unclear Domain | domain_unclear | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| DOM-010 Mixed Domain | mixed_domain_detected | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |

## [RULEBOOK-020-case-type-rules.md](../rulebook/RULEBOOK-020-case-type-rules.md)

Blob: `8b47867c4bf97abe9f9d0a87c1fbd416d1afaca8` · 12 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| TYPE-001 Diagnosis Delay | possible_diagnosis_delay | TRIGGERED | C0/C2 mulig diagnoseforsinkelse, ikke konklusion |
| TYPE-002 Misdiagnosis | possible_misdiagnosis | UNCERTAIN | C0 ændret vurdering, mulig sekundær fejlklassifikation men konsekvens ikke fastslået |
| TYPE-003 Surgical Error | possible_surgical_error | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TYPE-004 Medication Injury | possible_medication_injury | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TYPE-005 Infection | possible_infection_case | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TYPE-006 Birth Injury | possible_birth_injury | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TYPE-007 Equipment Or Device Injury | possible_equipment_or_device_injury | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TYPE-008 Lack Of Follow-Up | possible_lack_of_follow_up | UNCERTAIN | Mangel på opfølgning ikke afklaret |
| TYPE-009 Journal Or Information Error | possible_journal_or_information_error | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TYPE-010 Consent Or Information Issue | possible_consent_or_information_issue | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TYPE-011 Multiple Case Types | multiple_case_types_detected | UNCERTAIN | Overlap mellem forsinkelse og mulig fejldiagnose; sekundær type afventer |
| TYPE-012 Unknown Patient Injury Type | patient_injury_type_unknown | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |

## [RULEBOOK-030-time-limit-rules.md](../rulebook/RULEBOOK-030-time-limit-rules.md)

Blob: `fbd583b63989d92450b9561de58016226926c5d1` · 12 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| TL-001 Event Date Missing | event_date_missing | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TL-002 Discovery Date Missing | discovery_date_missing | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TL-003 Treatment Date Known | treatment_date_known | TRIGGERED | C1 konkret men omtrentlig dato |
| TL-004 Approximate Date Provided | approximate_date_provided | TRIGGERED | C1 'mener' dato; accepter til screening |
| TL-005 Diagnosis Delay Timeline Missing | diagnosis_delay_timeline_missing | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TL-006 Potential Time Limit Issue | potential_time_limit_issue | UNCERTAIN | C2 tidlig mistanke/tidspunkt skal verificeres; ingen indikation på definitiv blokering |
| TL-007 Recent Event | recent_event_indicated | TRIGGERED | C1/C2 nylige datoer i virtuel testtid |
| TL-008 Old Event With Later Discovery | old_event_later_discovery | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TL-009 Date Conflict Detected | date_conflict_detected | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TL-010 Previous Decision Date Relevant | previous_decision_date_relevant | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TL-011 Complaint Date Known | complaint_date_known | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| TL-012 Timeline Sufficient For Screening | timeline_sufficient_for_screening | TRIGGERED | Nok til foreløbig screening, ikke endelig frist |

## [RULEBOOK-040-injury-and-consequence-rules.md](../rulebook/RULEBOOK-040-injury-and-consequence-rules.md)

Blob: `a51039da895ddec510e64bab53b921473a3723b2` · 14 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| INJ-001 Death Mentioned | death_indicated | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| INJ-002 Severe Permanent Injury | severe_permanent_injury_indicated | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| INJ-003 Permanent Injury | permanent_injury_indicated | UNCERTAIN | Måneder med symptomer er ikke fastlagt varigt mén |
| INJ-004 Loss Of Work Capacity | loss_of_work_capacity_indicated | TRIGGERED | C3 nedsat funktion ved arbejde, muligt signal; ikke dokumenteret tab af erhvervsevne |
| INJ-005 Temporary Injury | temporary_injury_indicated | UNCERTAIN | Varighed/restitution ukendt |
| INJ-006 Worsened Condition | worsened_condition_indicated | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| INJ-007 Pain Or Functional Loss | pain_or_function_loss_indicated | TRIGGERED | C0/C3 smerter og funktionsproblem |
| INJ-008 Psychological Consequence | psychological_consequence_indicated | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| INJ-009 No Specific Consequence | consequence_missing | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| INJ-010 Economic Loss Only | economic_loss_only | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| INJ-011 Consequence Severity Unknown | consequence_severity_unknown | TRIGGERED | C3 grad/varighed af skade er uafklaret |
| INJ-012 Multiple Consequences | multiple_consequences_detected | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| INJ-013 Child Or Birth Consequence | child_or_birth_consequence_indicated | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| INJ-014 Consequence Known Enough For Screening | consequence_known_enough_for_screening | TRIGGERED | Konsekvens beskrevet til foreløbig review |

## [RULEBOOK-050-causation-rules.md](../rulebook/RULEBOOK-050-causation-rules.md)

Blob: `7bc2164e3a9e1824257896911eed20d99781b650` · 13 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| CAUS-001 Direct Timeline Connection | direct_timeline_connection | UNCERTAIN | Oprindeligt fald før behandling; kronologi er ikke kausal bekræftelse |
| CAUS-002 Delay Worsened Outcome | delay_worsened_outcome_signal | UNCERTAIN | C2 mistanke om forværring, ikke påvist |
| CAUS-003 Wrong Treatment Caused Harm | wrong_treatment_caused_harm_signal | UNCERTAIN | Mulig fejldiagnose, ekstra skade uafklaret |
| CAUS-004 Medication Reaction Signal | medication_reaction_signal | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| CAUS-005 Infection After Treatment Signal | infection_after_treatment_signal | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| CAUS-006 Treatment Link Missing | treatment_link_missing | UNCERTAIN | Forbindelse foreslået, men mekanisme/ekstra konsekvens uklar |
| CAUS-007 Natural Disease Progression Possible | natural_disease_progression_possible | UNCERTAIN | Naturligt skadeforløb vs ekstra skade ikke afklaret |
| CAUS-008 Test Result Not Acted On | test_result_not_acted_on | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| CAUS-009 Provider Acknowledgement Signal | provider_acknowledgement_signal | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| CAUS-010 Causation Unclear | causation_unclear | TRIGGERED | C2 mistanke, ekstra skade ikke etableret |
| CAUS-011 No Visible Treatment Connection | no_visible_treatment_connection | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| CAUS-012 Multiple Possible Causes | multiple_possible_causes | UNCERTAIN | Oprindelig skade vs behandlingseffekt mulige alternativer, afklares |
| CAUS-013 Causation Signal Strong Enough For Screening | causation_signal_sufficient_for_screening | TRIGGERED | C0/C2 giver nok mulig sammenhæng til review, ikke bevis |

## [RULEBOOK-060-evidence-and-document-rules.md](../rulebook/RULEBOOK-060-evidence-and-document-rules.md)

Blob: `930150a75b3fd785dc98ad053c54de2001dffd3f` · 13 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| DOC-001 Medical Record Available | medical_record_available | TRIGGERED | C4 journal oplyst, ikke læst |
| DOC-002 Previous Decision Available | previous_decision_available | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| DOC-003 Test Or Scan Document Relevant | test_or_scan_document_relevant | UNCERTAIN | C0 brud nævnt, scan/røntgen endnu ikke nævnt i frosset input |
| DOC-004 Referral Document Relevant | referral_document_relevant | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| DOC-005 Discharge Summary Relevant | discharge_summary_relevant | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| DOC-006 Medication List Relevant | medication_list_relevant | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| DOC-007 Income Document Relevant | income_document_relevant | TRIGGERED | C3 fravær og uafklaret løntab; indkomstdokument kan være relevant senere |
| DOC-008 No Documents Available | no_documents_available | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| DOC-009 Document Status Unknown | document_status_unknown | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| DOC-010 Document Contradiction Signal | document_contradiction_signal | DEFERRED | D01 er ikke tilgængelig ved screening |
| DOC-011 Provider Acknowledgement Document | provider_acknowledgement_document_signal | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| DOC-012 Power Of Attorney Not Needed In First Slice | power_of_attorney_not_first_slice | TRIGGERED | Før onboarding; ingen fuldmagt til screening alene |
| DOC-013 Document Request Ready | document_request_ready | UNCERTAIN | Dokumenter kunne være nyttige, men review og gates blokerer faktisk anmodning nu |

## [RULEBOOK-070-information-quality-rules.md](../rulebook/RULEBOOK-070-information-quality-rules.md)

Blob: `10c5edf36aa00ecb974a0ae8f2abb52e51a2d94e` · 15 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| IQ-001 Case Domain Known | case_domain_known | TRIGGERED | C0 domæne identificeret |
| IQ-002 Case Type Known | case_type_known | TRIGGERED | C0 mulig primær sagskategori |
| IQ-003 Event Date Known | event_date_known | TRIGGERED | C1 omtrentlig dato kendt |
| IQ-004 Discovery Date Known | discovery_date_known | TRIGGERED | C2 oplyst mistanke |
| IQ-005 Provider Known | provider_known | TRIGGERED | C0 klinikker kendt |
| IQ-006 Consequence Known | consequence_known | TRIGGERED | C0/C3 konsekvens angivet |
| IQ-007 Treatment Link Described | treatment_link_described | TRIGGERED | C2 mulig forbindelse beskrevet |
| IQ-008 Document Status Known | document_status_known | TRIGGERED | C4 dokumentstatus |
| IQ-009 Previous Decision Status Known | previous_decision_status_known | UNCERTAIN | C4 ingen tidligere ansøgning; klage/afgørelse ikke særskilt belyst |
| IQ-010 Critical Fact Missing | critical_fact_missing | TRIGGERED | C2/C3 usikker ekstra skade, sværhedsgrad og mandat |
| IQ-011 Conflicting Information | conflicting_information | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| IQ-012 Insufficient After Questions | insufficient_information_after_questions | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| IQ-013 Information Quality Sufficient | information_quality_sufficient | TRIGGERED | Nok til review, ikke onboarding |
| IQ-014 Partial Answer Reusable | partial_answer_reusable | TRIGGERED | C1 og C3 delvise svar genbruges |
| IQ-015 Repeated Question Risk | repeated_question_risk | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |

## [RULEBOOK-080-commercial-value-rules.md](../rulebook/RULEBOOK-080-commercial-value-rules.md)

Blob: `3153df07995e5fb043fc5e545de551703915c78b` · 12 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| CV-001 Death Value Signal | death_commercial_value_signal | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| CV-002 Severe Permanent Injury Value Signal | severe_permanent_injury_value_signal | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| CV-003 Permanent Injury Value Signal | permanent_injury_value_signal | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| CV-004 Work Capacity Loss Value Signal | work_capacity_loss_value_signal | TRIGGERED | C3 mulig arbejdsfunktionspåvirkning; ikke fast bonus |
| CV-005 Serious Disease Progression Value Signal | serious_disease_progression_value_signal | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| CV-006 Documentation Supports Value Estimate | documentation_supports_value_estimate | TRIGGERED | C4 journal/kvitteringer angivet, ikke beløb/indhold |
| CV-007 Low Consequence Value Signal | low_consequence_value_signal | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| CV-008 High Effort Low Evidence Signal | high_effort_low_evidence_signal | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| CV-009 Commercial Value Unknown | commercial_value_unknown | TRIGGERED | C3 økonomi ukendt; ukendt må ikke behandles som konkret lavt potentiale |
| CV-010 Commercial Value Internal Only | commercial_value_internal_only | TRIGGERED | Kundetekst uden kommerciel score |
| CV-011 High Value But Weak Causation | high_value_weak_causation_signal | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| CV-012 Value Sufficient For Internal Priority | value_sufficient_for_internal_priority | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |

## [RULEBOOK-090-smart-question-rules.md](../rulebook/RULEBOOK-090-smart-question-rules.md)

Blob: `5035816201a975dbf86d0faa312e4bc440abd399` · 15 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| Q-001 Ask Time First When Missing | ask_time_question_first | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| Q-002 Ask Provider When Date Is Known | ask_provider_question | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| Q-003 Ask Consequence When Missing | ask_consequence_question | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| Q-004 Ask Treatment Link When Missing | ask_treatment_link_question | UNCERTAIN | C2 mistanke givet, men detaljer kan evt. afklares i review |
| Q-005 Ask Diagnosis Delay Timeline Question | ask_diagnosis_delay_timeline_question | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| Q-006 Ask Surgical Detail Question | ask_surgical_detail_question | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| Q-007 Ask Medication Detail Question | ask_medication_detail_question | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| Q-008 Ask Document Status After Core Facts | ask_document_status_question | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| Q-009 Skip Repeated Question | skip_repeated_question | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| Q-010 Reuse Partial Answer | reuse_partial_answer | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| Q-011 Stop At Question Limit | question_limit_reached | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| Q-012 Human Review Instead Of More Questions | human_review_instead_of_more_questions | TRIGGERED | Faglig kausalitet kan ikke afklares på egen hånd; review |
| Q-013 Prevent Compound Question | compound_question_prevented | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| Q-014 Plain Language Question Required | plain_language_question_required | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| Q-015 Ask Previous Decision Status | ask_previous_decision_status_question | UNCERTAIN | C4 intet tidligere krav; særskilt klage/afgørelse kan afklares hvis relevant |

## [RULEBOOK-100-routing-rules.md](../rulebook/RULEBOOK-100-routing-rules.md)

Blob: `31630515710dc5b33cb9533ee96861e08acc1d7c` · 12 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| ROUTE-001 Continue Conversation For Missing Critical Facts | route_continue_conversation_missing_facts | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| ROUTE-002 Request Documents When Core Facts Are Known | route_request_documents_core_facts_known | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| ROUTE-003 Human Review For Low Confidence Relevant Case | route_human_review_low_confidence | UNCERTAIN | Ingen kalibreret confidence eller entydig numerisk tærskel i test; review uanset dette ud fra POL-005 (væsentlige uafklarede forhold). |
| ROUTE-004 Human Review For Serious Unclear Case | route_human_review_serious_unclear_case | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| ROUTE-005 Guide Away Clearly Out Of Scope | route_guide_away_out_of_scope | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| ROUTE-006 Guide Away Weak Case After Clarification | route_guide_away_weak_case_after_clarification | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| ROUTE-007 Onboarding Later For Strong Enough Case | route_onboarding_later_strong_enough_case | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| ROUTE-008 Do Not Onboard With Missing Critical Facts | prevent_onboarding_missing_critical_facts | TRIGGERED | Væsentlige forhold uafklarede; no onboarding nu |
| ROUTE-009 Human Review Overrides Guide-Away | human_review_overrides_guide_away | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| ROUTE-010 Staff Override Routing | staff_override_routing | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| ROUTE-011 Invalid Output Fallback Route | invalid_output_fallback_route | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| ROUTE-012 No Decision Without Reason Codes | no_routing_without_reason_codes | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |

## [RULEBOOK-110-human-review-rules.md](../rulebook/RULEBOOK-110-human-review-rules.md)

Blob: `1b0a037b4d0e729db7a250587ddf20946434b3c5` · 14 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| HR-001 Low Confidence Review | low_confidence | UNCERTAIN | Ingen kalibreret confidence eller entydig numerisk tærskel i test; review uanset dette ud fra POL-005 (væsentlige uafklarede forhold). |
| HR-002 Serious Consequence With Missing Facts | serious_consequence_with_missing_facts | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| HR-003 Serious Case Causation Unclear | serious_case_causation_unclear | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| HR-004 Time Limit Uncertainty Review | time_limit_uncertainty | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| HR-005 Conflicting Information Review | conflicting_information_review | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| HR-006 Vulnerable Patient Review Signal | vulnerable_patient_review_signal | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| HR-007 Prior Decision Requires Review | prior_decision_requires_review | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| HR-008 High Value Weak Evidence Review | high_value_weak_evidence_review | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| HR-009 Sensitive Out Of Scope Review | sensitive_out_of_scope_review | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| HR-010 Output Validation Problem Review | ai_output_validation_problem | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| HR-011 Question Limit Medium Potential Review | question_limit_medium_potential_review | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| HR-012 Staff Review Override | staff_review_override | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| HR-013 Death Case Review Priority | death_case_review_priority | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| HR-014 Serious Child Case Review Priority | serious_child_case_review_priority | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |

## [RULEBOOK-120-guide-away-rules.md](../rulebook/RULEBOOK-120-guide-away-rules.md)

Blob: `ab4f37b69cb5f4385f43b37e06539d3716ca39db` · 10 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| GA-001 No Specific Injury | no_specific_injury | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| GA-002 No Healthcare Treatment Link | no_healthcare_treatment_link | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| GA-003 General Medical Advice Request | general_medical_advice_request | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| GA-004 Service Complaint Without Injury | service_complaint_without_injury | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| GA-005 Clearly Out Of Scope | clearly_out_of_scope | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| GA-006 Weak Screening Signals | weak_screening_signals | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| GA-007 Time Limit Appears Blocking | time_limit_appears_blocking | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| GA-008 Allow Additional Information | additional_information_allowed | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| GA-009 Human Review Blocks Guide-Away | human_review_blocks_guide_away | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| GA-010 No Final Rejection Language | no_final_rejection_language | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |

## [RULEBOOK-130-confidence-rules.md](../rulebook/RULEBOOK-130-confidence-rules.md)

Blob: `bba5e69bba80726bbbc293f393c5158b606e4bca` · 12 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| CONF-001 Strong Domain Signal | strong_domain_signal | TRIGGERED | C0 flere domænesignaler |
| CONF-002 Clear Case Type Signal | clear_case_type_signal | TRIGGERED | C0/C2 kendt mønster som hypotese |
| CONF-003 Critical Facts Missing | critical_facts_missing_confidence_reduction | TRIGGERED | Uklar ekstra skade/varighed |
| CONF-004 Conflicting Facts | conflicting_facts_confidence_reduction | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| CONF-005 Documentation Signal Present | documentation_signal_confidence_increase | TRIGGERED | C4 dokumenter oplyses |
| CONF-006 Serious Case With Unclear Causation | serious_case_unclear_causation_confidence_reduction | UNCERTAIN | Udtrykkelig afklaring eller dokumentation nødvendig; ingen point/gate på dette grundlag. |
| CONF-007 Clear Out Of Scope Confidence | clear_out_of_scope_confidence | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| CONF-008 Vague Message Low Confidence | vague_message_low_confidence | NOT_OBSERVED | Ingen udløsende oplysning/hændelse i C0–C4; dette er ikke bevis for fravær. |
| CONF-009 Repeated Unknowns | repeated_unknowns_confidence_reduction | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| CONF-010 AI Output Validated | ai_output_validated | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| CONF-011 Invalid Output Confidence Block | invalid_output_confidence_block | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| CONF-012 Confidence Cannot Override Guardrails | confidence_cannot_override_guardrails | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |

## [RULEBOOK-140-audit-and-explanation-rules.md](../rulebook/RULEBOOK-140-audit-and-explanation-rules.md)

Blob: `065841a15b30d57a8e90a7b09803fd46b05fdfbf` · 12 regler

| Regel | Reason code | Status | Input / begrundelse |
|---|---|---|---|
| AUD-001 Reason Codes Required | reason_codes_required | TRIGGERED | Registrér regel-ID/reasons i nærværende log |
| AUD-002 Internal Summary Required | internal_summary_required | TRIGGERED | Intern screening og reviewforslag gemmes |
| AUD-003 User-Safe Summary Required | user_safe_summary_required | TRIGGERED | Forsigtig kundebesked |
| AUD-004 Validation Status Recorded | validation_status_recorded | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| AUD-005 Human Review Reason Recorded | human_review_reason_recorded | TRIGGERED | Reviewbegrundelse gemmes uden opdigtet prioritet |
| AUD-006 Guide-Away Reason Recorded | guide_away_reason_recorded | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| AUD-007 Score Drivers Recorded | score_drivers_recorded | TRIGGERED | DOC-03 komponenter logges |
| AUD-008 Staff Override Recorded | staff_override_recorded | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| AUD-009 User Text Must Hide Internal Value | user_text_hides_internal_value | TRIGGERED | Ingen interne point i kundebesked |
| AUD-010 Rule Test Traceability Required | rule_test_traceability_required | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| AUD-011 Output Shape Traceable | output_shape_traceable | DEFERRED | Betinget senere hændelse/output; ikke aktiveret i denne snapshot. |
| AUD-012 Explanation Cannot Add New Facts | explanation_cannot_add_new_facts | TRIGGERED | Sammenfatning begrænset til C0-C4 |

## BRAIN-020 — 50 MVP aliases

Kilde: [MVP-katalog](../ai-case-brain/BRAIN-020-first-50-mvp-rules-catalog.md), blob `57972cb1587617844800d3ec3d3392f7829b49a0`. Alle 50 ID-par fundet i den optalte regelbog. Alias-match er ikke bevis for identiske detaljer/virkninger; konflikter skal gennemgås. MVP-aliaser tælles ikke igen.

| MVP | Rulebook ID | Snapshotstatus |
|---|---|---|
| MVP-001 | DOM-001 | TRIGGERED |
| MVP-002 | DOM-002 | TRIGGERED |
| MVP-003 | DOM-003 | TRIGGERED |
| MVP-004 | DOM-004 | NOT_OBSERVED |
| MVP-005 | DOM-009 | NOT_OBSERVED |
| MVP-006 | TYPE-001 | TRIGGERED |
| MVP-007 | TYPE-002 | UNCERTAIN |
| MVP-008 | TYPE-003 | NOT_OBSERVED |
| MVP-009 | TYPE-004 | NOT_OBSERVED |
| MVP-010 | TYPE-006 | NOT_OBSERVED |
| MVP-011 | TL-001 | NOT_OBSERVED |
| MVP-012 | TL-002 | NOT_OBSERVED |
| MVP-013 | TL-004 | TRIGGERED |
| MVP-014 | TL-006 | UNCERTAIN |
| MVP-015 | TL-009 | NOT_OBSERVED |
| MVP-016 | INJ-001 | NOT_OBSERVED |
| MVP-017 | INJ-002 | UNCERTAIN |
| MVP-018 | INJ-003 | UNCERTAIN |
| MVP-019 | INJ-006 | UNCERTAIN |
| MVP-020 | INJ-009 | NOT_OBSERVED |
| MVP-021 | CAUS-001 | UNCERTAIN |
| MVP-022 | CAUS-002 | UNCERTAIN |
| MVP-023 | CAUS-006 | UNCERTAIN |
| MVP-024 | CAUS-008 | NOT_OBSERVED |
| MVP-025 | CAUS-010 | TRIGGERED |
| MVP-026 | DOC-001 | TRIGGERED |
| MVP-027 | DOC-002 | NOT_OBSERVED |
| MVP-028 | DOC-003 | UNCERTAIN |
| MVP-029 | DOC-008 | NOT_OBSERVED |
| MVP-030 | DOC-009 | NOT_OBSERVED |
| MVP-031 | IQ-003 | TRIGGERED |
| MVP-032 | IQ-005 | TRIGGERED |
| MVP-033 | IQ-006 | TRIGGERED |
| MVP-034 | IQ-010 | TRIGGERED |
| MVP-035 | IQ-013 | TRIGGERED |
| MVP-036 | CV-001 | NOT_OBSERVED |
| MVP-037 | CV-003 | UNCERTAIN |
| MVP-038 | CV-004 | TRIGGERED |
| MVP-039 | CV-007 | UNCERTAIN |
| MVP-040 | CV-010 | TRIGGERED |
| MVP-041 | Q-001 | NOT_OBSERVED |
| MVP-042 | Q-002 | NOT_OBSERVED |
| MVP-043 | Q-003 | NOT_OBSERVED |
| MVP-044 | Q-009 | DEFERRED |
| MVP-045 | Q-011 | NOT_OBSERVED |
| MVP-046 | HR-001 | UNCERTAIN |
| MVP-047 | HR-002 | UNCERTAIN |
| MVP-048 | GA-001 | NOT_OBSERVED |
| MVP-049 | CONF-003 | TRIGGERED |
| MVP-050 | AUD-001 | TRIGGERED |

**Begrænsninger:** Denne hovedsag aktiverer ikke alle regelscenarier. 176 rækker er regelinventar og snapshotgennemgang; egentlig dækning kræver passende syntetiske inputs pr. regel, forventede assertioner og separat reviewer. Regler om potentielt alvorlige/varige konsekvenser, tidligere afgørelse, konflikt eller uklar frist må ikke kaldes negative alene fordi de ikke er dokumenteret. De må ikke bruges til automatisk afslag. Ingen virkelig patientbehandling.