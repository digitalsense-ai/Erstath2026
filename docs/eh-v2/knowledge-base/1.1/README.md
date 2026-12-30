# EH Knowledge Base 1.1 — tillæg

**Dato:** 30. december 2026  
**Mandat:** Jan har godkendt tilføjelse af offentlig kildereference og adskillelse mellem S2-relevans/kundeinteresse og formel route. Kun syntetisk test.

[KB 1.0](../1.0/EH-AGENT-1.0-KNOWLEDGE-MANIFEST.md) er uændret: 9 referencefiler, 160 kilder (158 komplette, 2 uddrag), originalt snapshot 3fc2a03da1138db8bdac0d50311465314f02ce7c. KB 1.1 lægger to komplette (nye V2-versioner) til som separat overlay. Agenten har nu 11 gemte referencefiler, ingen GitHub-connector.

| Referencefil | Original | Kilderef | Kilde-blob | Eksport-blob |
|---|---|---|---|---|
| [EH-KB-09-Offentlige-retskilder.md](EH-KB-09-Offentlige-retskilder.md) | [OFFICIAL-LEGAL-SOURCES.md v0.2](../../OFFICIAL-LEGAL-SOURCES.md) | 30d7d86dd5fa5a6d51cff2e8ed0d38702a34a58b | 6e012535f85abaf1b853203d7ad41744893d9810 | be7479217324aa64c2bf7973a928fdf9a3c80852 |
| [EH-KB-10-S2-v1.3.md](EH-KB-10-S2-v1.3.md) | [S2-SCREENING.md v1.3](../../S2-SCREENING.md) | d012d58e763fa35be1f4d8acb1e5da8e93dd93a2 | 4b4034d6b2dab42f58339d08f4f69c1d7105ba4d | 183629517f2e434524a0d5cee9b0fd9528762aa0 |

Eksportfiler læst tilbage og sammenlignet med lokale Git-blob SHA. Begge uploadet i Agent Builder, 11 konkrete navne kontrolleret, instrukstillæg 8 bekræftet, Update afsluttet med Updated just now. Ingen andre adgangs- eller modelindstillinger ændret. Offentlig reference er dateret kildeinventar, ikke liveverificeret eller juridisk fuldstændig. Ingen reelle patientdata eller produktion. Ingen testfacit i agentens nye vidensfiler. V1-score og obligatoriske reviewgates uændrede; S2 v1.3 har forrang for ældre V2 S2 v1.2 alene for godkendt præcisering. [TEST-EH-002](../../TEST-AGENT-002-S2-V1.3-RESULT.md): foreløbigt C3-kundevalg bestået efter ét opfølgende spørgsmål; lovkildens metadata blev korrekt identificeret i efterfølgende intern kontrol, men agenten rapporterede at den ikke læste KB-09 før kundevurdering. Kildeopslag før relevanssignal er derfor et åbent arbejdspunkt; ingen fuld produktionsgodkendelse.
