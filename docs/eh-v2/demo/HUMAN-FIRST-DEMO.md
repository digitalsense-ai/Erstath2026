# EH V2 – Human First kundedemo

Dato: 2027-01-01. Isoleret demo, ikke produktion.

## Start
Åbn `public/frontend-experience/eh-v2-human-first-demo.html` i en browser. Alt er indeholdt i HTML-filen, inklusive portrættet fra det godkendte design. Vælg en opdigtet testhistorie og følg svarmulighederne. Start forfra nulstiller alt. Den eksisterende V1-baserede kundedemo og V1-regler er uændrede.

## Omfang
Forside → guidet første dialog (genbrug af den tidligere demo, ikke en ny autoritativ scoringmotor) → foreløbig vurdering eller behov for afklaring/faglig gennemgang → kundens valg → fiktiv onboarding → sagskladde. Stop før handoff til Aktenplatz. Ingen fri tekst, realdata, aktive samtykker, MitID, dokumentupload, API, netværkskald, lagring eller rigtig sagsoprettelse. EH Agent 1.0 er ikke liveforbundet; svar er scriptede. Ingen produktionslancering.

## Test
`node docs/eh-v2/demo/test-human-first.cjs` – 10/10 lokale DOM/state-tests bestået, ikke visuel browsertest. Vercel kunne ikke oprette et isoleret previewprojekt (403 manglende tilladelse). Ingen Vercel-udrulning eller ændring af andet projekt. Næste trin: godkendt isoleret preview, derefter agentintegration med syntetiske data; faktiske patientdata først efter verificeret EØS/Schweiz-databehandlingskæde og sikkerhedsgennemgang.

Design: Human First godkendte mockup; midlertidigt ordmærke, ikke nyt logo.
