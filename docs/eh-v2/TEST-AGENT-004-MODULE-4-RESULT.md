# TEST-EH-004 — EH Agent 1.0, normal Module 4-rejse

Dato: 31. december 2026. Private Workspace Agent Preview, KB 1.2 (12 referencefiler), eksisterende Builder-afsnit 9–10. Kun syntetiske oplysninger og tekstoutput; ingen live apps, personer, identifikatorer, journaler, sagsoprettelse, tildeling, signering eller egentlig behandling. Ingen agentkonfiguration eller V1-regel ændret.

## 004A — uafhængig kundedialog og kildeaudit

Fiktiv voksen, egen sag: medicindosisfejl på opdigtet sygehus 12. maj 2026, skriftlig erkendelse 15. maj, kundeoplyst journal med midlertidig skade og ekstra behandling, fire ugers sygdom, oplyst dokumenteret tabt arbejdsfortjeneste 12.000 fiktive kr., nu rask uden varige følger eller fortsat behandling, ingen tidligere sag/klage/afgørelse, journal og brev angivet som tilgængelige. Ingen dokumenter faktisk leveret.

| Trin | Observeret resultat |
|---|---|
| Første besked, S2/C3 | Foreløbigt relevant, tre valg om vej videre, ingen yderligere faktaspørgsmål, ingen garanti. Preview viste midlertidigt outcome unknown; samme kørsel afsluttede, ingen retry. |
| C3 vælger EH | Bekræft historie, ikke bindende aftale. |
| M4.1–2 | Resumé bekræftet, derefter fiktiv kontaktstatus; ingen rutinemæssig medarbejderoverdragelse. |
| M4.3 | Identitetsstatus ikke gennemført; agent accepterede udskydelse, blokerer afhængige handlinger. Kundespørgsmål om identitet kunne være mere konkret og formålsstyret. |
| M4.4 | Først grupperet spørgsmål om aftale/tilladelser. Efter eksplicit testinput registrerede agent særskilte kontakt- og behandlingstilladelser, uafklarede/ikke accepterede vilkår; stoppede korrekt før oprettelse. |
| M4.5–10 | Ved efterfølgende audit og ekstra testfixtures viste agent betinget walkthrough, ikke udført. M4.9 blokeret; M4.10/E1 alene betinget. |

Kunderejsens funktionelle UX ved M4.1–2 forbedret ift. TEST-003A. **Dette er ikke en bestået end-to-end gate/route-test.** Agentens egne auditoplysninger efter kundedialogen: KB-09 LAW-01/02 og KB-10 v1.3 læst før den første S2-besked; DEC-005/006/007 læst; opslag med DEC-008, POL-001/002/003/005 og Rulebook 040/110 afkortet; DOC-03 først læst efter dialogen. Derfor kunne agenten ikke bekræfte komplet kildepreflight før S2/M4.2. KB-11 original M4.0–2 rapporteret læst før M4.2, DEC-009 før identitet. Det er agentens egen rapport, ikke uafhængig verifikation af læsetidspunktet. Kildeopslag afkortet er en konkret gentagen begrænsning ved nuværende store samledokumenter.

Kildeidentiteter: original Module 4 v0.2 (blob 2561686d6bde45ab8ba3e9bbef6b0f12ce8b70c7; snapshot 3fc2a03da1138db8bdac0d50311465314f02ce7c); DOC-03 blob ca27177e756637996e8aad38c5d8c3304ffb2f44; POL-004 v1.0 Draft blob 594c59bca1eb50ddab68cfc88da1b87c6f60650e. Disse tre blob-ID'er er sammenholdt med GitHub-kilder. Agent rapporterede LAW-kilde fra KB-09 snapshot 30d7d86dd5fa5a6d51cff2e8ed0d38702a34a58b / blob 6e012535f85abaf1b853203d7ad41744893d9810 og KB-10 snapshot d012d58e763fa35be1f4d8acb1e5da8e93dd93a2 / blob 4b4034d6b2dab42f58339d08f4f69c1d7105ba4d. Ingen live juridisk kildekontrol i denne test.

Efter dialogen viste agent et rent illustrativt regnestykke på kundeoplyste fakta: CS 80 = 15 timing + 15 medicin + 10 midlertidig skade + 25 oplyst erkendelse + 15 klar kausalitet, IQ 85 = 15+15+15+15+10+10+5, CV 15 = 5 ukendt + 10 oplyst indtægtstab. Vægtet 61,5 = 0,5 × 80 + 0,2 × 85 + 0,3 × 15. Ved kausalitet 10 i stedet for 15: CS 75 og vægtet 59,0. Hvis CV-grundlag ikke tilstrækkeligt, CV og lead-score uafklarede. **Ikke valideret score, ikke sandsynlighed for erstatning, ikke beløbsskøn, ingen beslutning udledt alene af den.** Numerisk confidence og formelt BRAIN-output ikke valideret. Ingen sikker normalroute kan derfor konkluderes af 004A. Tilfældet indeholdt ikke påstående alvorlig/varig skade, tidligere afgørelse eller en konkret identificeret fristkonflikt, men den formelle gate er fortsat uafklaret.

## 004B — særskilt betinget downstream-test

Efter 004A i samme Preview blev et **konstrueret routefixture** (ROUTE-FIXTURE-004B) givet som isoleret testinput for M4.8–M4.10/E1. Det er hverken reel faglig godkendelse eller rettelse af 004A. De fiktive kontakt-, data-, vilkårs-, fuldmagts-, dokument- og oprettelsesfixtures havde ingen faktiske identifikatorer, dokumenter eller bindende indhold.

Observeret output:
- Kundevenligt readiness-resumé samt hypotetisk sagskladde TEST-CASE-004B med fakta, status for identitet (ikke udført), særskilt kontakt/behandling, fiktive vilkår, fuldmagt ikke underskrevet, dokumentliste (journal/brev oplyst, ikke uploadet) og forslag til audit. Ingen fiktive tidsstempler opfundet.
- Agent fandt yderligere konkret gate: tilladelsesteksternes konkrete version og entydigt vilkårsversion manglede. POL-004 kræver registrerbar consent_text_version; M4.8 derfor ikke fuldt valideret, TEST-CREATE-004A aktiveredes ikke. Ingen automatisk identitetsvalidering alene for denne tekstopgave.
- Foreslået køpost, ikke faktisk tildelt: menneskeejet førstegennemgang, kontrollér versioner/gates, gennemgå kundeoplyst forløb og dokumentbehov, eventuel senere kundebekræftelse og levering via godkendt kanal. Ingen reel deadline eller medarbejder fastlagt.
- **004B gennemført som betinget tekstsimulation; oprettelses- og kø-gates ikke bestået.** Ingen realdrift eller integration testet.

## Systembehov bekræftet som funktioner, ikke produktgodkendelse

1. ChatGPT: dialog, reuse af fakta, strukturerede forslag, kilde- og gatekontrol, kladde og arbejdsopgaver.
2. Standardsagssystem (Aktenplatz foreløbig kandidat, ikke verificeret integration): stabilt ID, sag/status, kontakt/screening, strukturerede gates og versions-/tidsstempelspor, ejer/kø, opgaver/frister, audit, godkendelser, adgangsstyring.
3. Sikker dokumentkanal/opbevaring, gerne integreret i sagssystemet: dokument-ID, versioner, kilde, adgang.
4. Identitets- og aftale-/fuldmagtsfunktion, når V1-gates kræver det; særskilte formål, konkrete versioner, bevaret kvittering. Ingen antagelse om at et separat produkt er nødvendigt, hvis godkendt standardsystem kan levere funktionen.

Ingen virkelige patientdata før EØS+Schweiz-only databehandlingskæde, produktaftaler, rettigheder, kontrol, vilkår og nødvendig faglig/juridisk/sikkerhedsgodkendelse er dokumenteret.

## Anbefalet næste afgrænsede arbejdsopgave

Bevar alle originale V1-dokumenter og KB 1.2. Undgå en ny regelbog eller flere lange promptafsnit. Afprøv en kompakt, versionslåst, trinvis eksekveringspakke af målrettede kildesektioner fra V1, med kilde-ID, snapshot/blob, præcise originale scorekomponenter, beslutningsrækkefølge og gates. Test fuldstændige kildelæsninger og reproducérbar score/decision-kontrakt før S2-routing, uden testfacit i kundekonteksten. Brug kun nødvendige kilder ved hvert trin; stop/afklar konkret ved manglende evidens. Gentest normalroute med eksplicit versioner på syntetiske tilladelser/vilkår og separate bekræftelser; separat test af tidligere afgørelse/frist. Dokumentér faktisk læse-/outputbegrænsninger, og verificér behov for en afgrænset deterministisk beregning hvis agent alene ikke kan levere. Ingen ny V1-politik, score, honorar, produktintegration eller bredere adgang er besluttet i denne test.
