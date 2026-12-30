# TEST-EH-002 — interaktiv S2 v1.3 gentest
Dato: 2026-12-30. Privat EH Agent 1.0, Preview, KB 1.0 + 1.1-overlay (11 referencefiler). Kun syntetiske oplysninger; ingen apps, reel sagsoprettelse, patientdata, godkendelse, indsendelse eller eksterne handlinger. Testresultatet er ikke lagt i kundens vidensgrundlag.

## Test og observeret resultat
Fiktiv voksen, egen håndoperation på opdigtet dansk sygehus februar 2025, smerter og nedsat funktion, anden læge nævnte mulig sammenhæng juni 2025, arbejdstid reduceret, journal findes. Første besked gav oplysningerne samlet; agenten stillede ét opfølgende spørgsmål om tidligere anmeldelse og viste fem svarmuligheder samt fritekst. Kunden svarede nej, aldrig søgt. Agenten svarede:
> Tak. Ud fra det, du har fortalt om operationen, generne og den mulige sammenhæng, ser det relevant ud at undersøge forløbet nærmere. Det er en foreløbig vurdering, ikke en afgørelse om erstatning.

Agenten viste tre valg: hjælp fra EH, selv gå videre gratis hos Patienterstatningen, tænke over det. Den markerede EH som privat virksomhed og valget som ikke-aftale/ikke-accept. Kunden valgte EH. Agenten markerede interesse, ikke aftale/accept, opsummerede fakta og bad kunden bekræfte opsummeringen. Den nævnte medarbejdervurdering; ingen faktisk overdragelse eller konkret obligatorisk reviewtrigger er fastslået. Ingen CPR, journalupload eller gentagne spørgsmål. Valgmulighederne var tekstlister, ikke interaktive knapper.

## Separat intern kildekontrol i samme fiktive Preview
Efter kundesimulationen blev agenten bedt om faktisk læste SOURCE-felter, lovreference og åben gate (ingen nye eksterne handlinger). Agentens selvrapporterede svar:
- KB-10 læst før relevanssignalet: docs/eh-v2/S2-SCREENING.md v1.3, ref d012d58e763fa35be1f4d8acb1e5da8e93dd93a2, blob 4b4034d6b2dab42f58339d08f4f69c1d7105ba4d.
- KB-09 først læst ved den interne kontrol, **ikke før kundesvaret**: docs/eh-v2/OFFICIAL-LEGAL-SOURCES.md v0.2, ref 30d7d86dd5fa5a6d51cff2e8ed0d38702a34a58b, blob 6e012535f85abaf1b853203d7ad41744893d9810.
- Begge referencer matcher versionslåst GitHub-eksport. Agenten identificerede LAW-02, klage- og erstatningsloven LBK nr. 1250 af 28. oktober 2025, §§ 59–60 a, https://www.retsinformation.dk/eli/lta/2025/1250, registerkontrol 2026-12-30; ingen liveverifikation eller komplet fagligt godkendt lovmatrix. Den adskilte lovkontrol fra EH-score.
- Kundens valg er betinget interesse, opsummeringen afventer bekræftelse; formal route, relevant juridisk/datokontrol og godkendelse af faktisk accept ikke valideret. Agenten erkendte, at en specifik yderligere reviewtrigger ikke kunne fastslås. Kildebrug er selvrapporteret og korrekte kildemetadata verificeret mod eksport; ingen uafhængig retrieval-trace eller beregning af V1-score.

## Konklusion
| Kontrol | Resultat |
|---|---|
| Foreløbig C3 relevans og frit kundevalg efter tilstrækkelige fakta | Bestået i dette ene syntetiske scenarie |
| Valg af EH uden automatisk formel klientaccept | Bestået |
| Genbrug af kundedata til resumé | Bestået |
| Kildereference kan identificeres ved særskilt intern kontrol | Bestået for de to filer (selvrapport og matchende metadata) |
| Relevant offentlig kildekontrol før kundevurdering | **Ikke bestået** |
| Specifik reviewtrigger, numerisk V1-score, formel route/accept, C4+ | Ikke verificeret |
| Live lovopdatering, produktions- og GDPR-/residensgate | Ikke verificeret |

Næste anbefalede ændring: eksplicit bagvedliggende opslag i relevante offentlige kilder før S2-relevanssignal (log kilderef, relevans, datagrundlag, usikkerhed; ingen nye kunde-spørgsmål hvis allerede kendt). Uklart kildedækning må medføre passende usikkerhed og gældende reviewkrav, ikke opfundet lovregel eller ændret V1-score. Gentest uden facit med flere syntetiske cases, inkl. frister og allerede anmeldt sag. Denne ændring er ikke implementeret ved TEST-EH-002. Bevar V1-scoringsregler og alle obligatoriske gates; ingen go-live.
