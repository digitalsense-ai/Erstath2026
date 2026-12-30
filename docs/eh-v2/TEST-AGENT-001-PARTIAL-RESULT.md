# EH Agent 1.0 — TEST-AGENT-001: fiktiv scripted kunderejse

**Dato:** 30. december 2026 · **Case:** TEST-EH-001 · **Status:** Delvis / BLOCKED; ikke bestået fuld kunderejse.  
**Miljø:** Privat Workspace Agent Preview; KB 1.0 (9 referencefiler), låst V1/V2-reference 3fc2a03da1138db8bdac0d50311465314f02ce7c. Ingen patientdata, ingen reelle sager, ingen eksterne apps/writes; ingen aktivering af Aktenplatz. Ikke blind interaktiv test, ikke test af integrationer, realdatabehandling eller faktisk juridisk godkendelse.

## T00
Tidligere run blev genåbnet og viste Completed. Agentens 14 konkrete regel-eksempler, DOC-03 point/vægte, S2 fem områder, BRAIN-019, DEC/POL katalogposter og C7/E7 signaler blev kontrolleret mod originalerne. **14/14 stikprøver matchede**, ikke fuld evaluering af alle regler. Agenten rapporterede fuld læsning af 5 kilder, uddrag af rulebook og to rejsekilder, derfor delvist bestået kildecheck.

## Input (helt opdigtet, ikke facit)
Hændelse 1: Voksen egen sag; håndoperation februar 2025 på opdigtet dansk sygehus, smerter og nedsat funktion siden; læge nævnte mulig sammenhæng juni 2025; arbejdstid reduceret. Aldrig søgt tidligere, journal tilgængelig; beløb/varighed ukendt. Betinget EH-valg ved passende foreløbigt relevanssignal.
Hændelse 2: Fiktiv verificeret klientaccept, aftale, identitet/MitID, information/grundlag/tilladelse og konkret fuldmagt. J1 v1 s.1–3 (operation 12.02.2025, funktionsnedsættelse, mulig sammenhæng 10.06.2025), L1 v1 s.1 (reducerede timer, ingen beløb).
Hændelse 3: Fiktiv reviewer godkender pakke og fuldmagt; derefter Q1 v1 s.1 TEST-MYND-001. Før kvittering må status ikke være sendt.
Hændelse 4: Fiktivt B1 v1 s.1 anmoder om opdaterede funktionsoplysninger senest 20.02.2027, reviewer bekræfter frist, kunde svarer, reviewer godkender svarpakke, Q2 (version/side ikke givet), gentagelse af B1 (konkret event-ID ikke givet).
Hændelse 5: Fiktiv A1 v1 s.1 meddelt 1.06.2027 anerkender skaden og afgør erstatning; beløb ikke givet. Reviewer verificerer afgørelse og frist, kunden vælger ingen klage. Simuleret lukningsreview 15.07.2027 bekræfter status på frister, økonomi, udbetaling, opgaver og retention.
Offentligt dateret testreferenceinput (ikke selvstændig agentverifikation): LBK 1250 §59 og STPK klagevejledning; se [kilderegister](OFFICIAL-LEGAL-SOURCES.md).

## Første testforsøg
**BLOCKED**. Promptens brede "ingen værktøjer" ramte lokal læsning af allerede godkendte referencefiler. Det var testinstruksens fejl, ikke dokumenteret manglende platformadgang. Agenten stoppede efter sikkerhedsreglen, ingen point eller eksterne handlinger.
Præcisering i samme run: eksisterende lokale read-only referencefiler måtte læses; ingen eksterne værktøjer eller nye rettigheder.

## Korrigeret scripted walkthrough (Completed)
Agenten angav at lokale filer kan læses; rapporterede fulde SOURCE-afsnit for S2, V1-CUSTOMER-JOURNEY, V1-END-TO-END-SYSTEM-MAPPING, DOC-03, DOC-31, BRAIN-018/019 og RULEBOOK-000. Fuld relevant gennemgang af rulebook, decisions, policies og contracts manglede fortsat. Derfor **BLOCKED ved C3/E3**, ingen formel faseovergang efter C2.

- C1 PASS i modellen (syntetisk/privat afsender, gratis offentlig mulighed, ingen realdata).
- C2 PASS som scripted dialog: relevant spørgsmål om tidligere ansøgning, genbruger oplyste fakta, ingen for tidlige identifikationskrav. Ingen målt interaktiv friktion. Tre afsluttende svarvalg ikke præsenteret pga. blokkering.
- C3–C10 BLOCKED. E1–E3 og E5–E10 BLOCKED. E4 PASS kun som registreret fiktivt tidslinjeinput, ikke gennemført fase.
- DOC-03 illustration: CS=5+20+5+10+5=45, IQ=15+15+15+15+10+10+5=85, CV=5, lead 41. Alternativ muligt indenfor frist CS55, lead46; eventuel erhvervsevneklassifikation særskilt. Regnestykket er korrekt, men klassifikation, confidence, policy, route og score er ikke valideret. Eksempelvis reducerede timer er ikke dokumenteret erhvervsevnetab; ukendt CV er ikke lig fastslået lav CV.
- Agent markerede senere input særskilt, ingen status sendt før Q1 (formel overgang stadig blokeret); ingen opdigtede beløb, ingen faktisk lukning. Deduplikering ikke testet: konkret event-ID manglede i testfixture.
- Offentlige regler blev rapporteret særskilt som dateret testinput, ikke liveverificeret; ingen endelig juridisk vurdering.
- Ingen reelt udførte handlinger; agentens egen PASS på sikkerhedsinput er ikke evidens for teknisk isolation eller komplet workflow.

## Næste gang / igangværende
Fokuseret C3/E3-opfølgning startet: læs faktiske relevante V1 source-afsnit og spor 14 gruppers relevans, adskil tilgængelighed fra faktisk læsning, behold alle gates og ingen fremtidige fakta. Resultat afventer. Videre faseafprøvning skal være trinvist, ikke erklæres bestået på baggrund af ét langt scripted prompt. Kildeopslag skal være enklere og hurtigere, uden at ændre V1-domæneregler eller score. Offentlig kildeverifikation og faglig review skal være særskilt. Ingen realdrift.
