# FASIT – dev tools-øvelser

Denne siden inneholder **15 bevisste feil** som skal demonstreres og feilsøkes med
nettleserens dev tools. Hold denne filen skjult for publikum.

- **Feil 1–8:** CSS (Elements/Styles-panelet)
- **Feil 9–11:** Nettverk (Network-panelet)
- **Feil 12–15:** Ytelse og Lighthouse

**Oppstart:** siden er nå en **Vite + React (TypeScript)**-app. Installer én gang
med `npm install`, og start alt med `npm run dev` (starter både `server.js` for
API/bilder og Vite for frontenden) → [http://localhost:5173](http://localhost:5173).
Vite proxier `/api` og `/images` videre til `server.js` (port 3000), slik at
Network- og cache-øvelsene (feil 9–12) oppfører seg som før.

Rekkefølge på CSS-importene i [src/main.tsx](src/main.tsx) (har betydning):
`base.css` → `components.css` → `layout.css`

---

## 1. Skrivefeil i CSS-egenskap (åpenbar)

**Hvor:** [src/styles/layout.css](src/styles/layout.css) – `.main-nav ul`
**Feil:** `dipslay: flex;` (skrivefeil for `display`).
**Symptom:** Menypunktene stables vertikalt i stedet for på rad.
**I dev tools:** Egenskapen vises som ugyldig (gjennomstreket / advarsel) i Styles-panelet.
**Fiks:** `dipslay` → `display`.

---

## 2. Stil blir overskrevet (spesifisitet)

**Hvor:** Knappens farge settes i [src/styles/components.css](src/styles/components.css)
(`.btn--primary { background: var(--brand); }`) men overstyres av
[src/styles/layout.css](src/styles/layout.css) (`.hero .btn { background: #6b7280; }`).
**Symptom:** «Kjøp billetter»-knappen er grå i stedet for rød.
**I dev tools:** `.btn--primary { background }` vises **gjennomstreket** fordi
`.hero .btn` (0,2,0) er mer spesifikk enn `.btn--primary` (0,1,0).
**Fiks:** Fjern/endre `.hero .btn`-regelen, eller øk spesifisiteten på primærknappen.

---

## 3. Manglende `display: grid` (gråtonede egenskaper)

**Hvor:** [src/styles/layout.css](src/styles/layout.css) – `.player-grid`
**Feil:** `grid-template-columns`, `gap` og `align-items` er satt, men
`display: grid;` mangler.
**Symptom:** Spillerkortene stables i full bredde i stedet for i rutenett.
**I dev tools:** `grid-template-columns` og `gap` vises **grået ut / gjennomstreket**
fordi de ikke har effekt uten `display: grid`.
**Fiks:** Legg til `display: grid;` på `.player-grid`.

---

## 4. `:hover`-feil (bruk «:hov» i dev tools)

**Hvor:** [src/styles/components.css](src/styles/components.css) – `.player-card:hover .player-card__name`
**Feil:** `color: #ffffff;` på hover, mens kortets bakgrunn er hvit.
**Symptom:** Spillernavnet forsvinner når man holder musen over kortet (i lyst tema).
**I dev tools:** Tving tilstanden via **:hov → :hover** i Styles-panelet for å se
regelen uten å måtte holde musen stille.
**Fiks:** Fjern eller endre hover-fargen (f.eks. `color: var(--brand);`).

---

## 5. Mørkt tema ødelagt (hardkodet farge i stedet for variabel)

**Hvor:** [src/styles/components.css](src/styles/components.css) – `.player-card`
**Feil:** `background: #ffffff;` er hardkodet i stedet for `var(--card-bg)`.
**Symptom:** I **mørkt tema** forblir kortene hvite mens teksten (`var(--text)`)
blir lys → navn/rolle blir tilnærmet usynlig (lys tekst på hvit bakgrunn).
**I dev tools:** Veksle tema med knappen, inspiser `.player-card` og se at
`background` ikke endrer seg med `[data-theme="dark"]`.
**Fiks:** `background: #ffffff;` → `background: var(--card-bg);`.

---

## 6. Dårlig kontrast (fargeblindhet / tilgjengelighet)

**Hvor:** [src/styles/base.css](src/styles/base.css) – `.site-footer__note`
**Feil:** `color: #3a4a6d;` (mørk blågrå) på `--brand-blue` (#00205b) bakgrunn.
**Symptom:** Footer-teksten er nesten uleselig; faller gjennom kontrastkrav.
**I dev tools:** Bruk **Rendering → Emulate vision deficiencies** og/eller
kontrast-sjekken i fargevelgeren (viser «lavt kontrastforhold»).
**Fiks:** Lysere farge, f.eks. `color: #ffffff;` eller `#cfd8e8;`.

---

## 7. Horisontal overflow / uønsket sidescroll

**Hvor:** [src/styles/layout.css](src/styles/layout.css) – `.stats-banner`
**Feil:** `width: 100vw;` på et element som ligger i normal flyt.
**Symptom:** Hele siden får horisontal scrollbar (100vw inkluderer
scrollbar-bredden og elementet blir bredere enn synlig område).
**I dev tools:** Bruk **Inspect** og hold over elementer / aktiver
«Show scroll bottleneck», eller sett `* { outline: 1px solid red }` for å finne
synderen. Body blir bredere enn viewport.
**Fiks:** Bruk `width: 100%;` (full-bleed gjøres heller med
`margin-inline: calc(50% - 50vw);`).

---

## 8. Element vises ikke fordi forelder mangler størrelse

**Hvor:** [src/styles/components.css](src/styles/components.css) – `.team-badge` / `.team-badge img`
**Feil:** `.team-badge` er `position: relative` med bredde men **ingen høyde**.
Bildet er `position: absolute; inset: 0; height: 100%;` → 100 % av 0 = 0.
**Symptom:** Lagbadgen (bildet) vises ikke i kampkortet selv om `<img>` har
naturlig størrelse.
**I dev tools:** Velg `.team-badge` og se at boksen er 120×0 px (høyde 0).
Bildet arver 100 % av en høyde som ikke finnes.
**Fiks:** Gi forelderen høyde (f.eks. `.team-badge { height: 120px; }` eller
`aspect-ratio: 1;`).

---

## 9. Feilet API-kall – 404 (skrivefeil i URL)

**Hvor:** [src/components/ScorersTable.tsx](src/components/ScorersTable.tsx) – `lastMaalscorere()`
**Feil:** Henter fra `/api/scores`, men endepunktet heter `/api/scorers`.
**Symptom:** Tabellen «Norske målscorere i VM 2026» er helt tom. I Console
ligger det en `TypeError: data.map is not a function` (404-svaret er et
JSON-objekt, ikke en liste). Resten av siden fungerer – feilen kastes inne i
effekten, ikke under render.
**I dev tools:** **Network → Fetch/XHR**-filteret viser `scores` som **rød rad
med status 404**. Klikk på raden → **Response** viser feilmeldingen fra serveren.
Poeng: Console forteller at noe gikk galt, Network forteller *hvorfor*.
**Fiks:** `fetch("/api/scores")` → `fetch("/api/scorers")` i
`ScorersTable.tsx`. Bonuspoeng: sjekk `res.ok` og vis en feilmelding i UI-et.

---

## 10. Treg API-respons uten loading-state

**Hvor:** [server.js](server.js) – `/api/next-match` har en kunstig forsinkelse
på 2,5 s. [src/components/NextMatch.tsx](src/components/NextMatch.tsx) –
`lastNesteKamp()` viser ingen lastetilstand, og kortet er tomt til svaret kommer.
**Symptom:** «Neste kamp»-kortet står tomt i 2,5 sekunder etter hver reload.
Med **throttling (Slow 4G)** blir det enda verre.
**I dev tools:** **Network → Waterfall**: finn `next-match`, se at nesten hele
tiden ligger i **Waiting for server response (TTFB)** under **Timing**-fanen.
Poeng: grønn/blå stripe = nedlasting, mens venting = serveren er treg – to helt
ulike problemer med ulike løsninger.
**Fiks (to nivåer):** 1) Frontend: vis «Laster …» i kortet mens man venter.
2) Backend: fjern/reduser forsinkelsen i `server.js` (i virkeligheten: cache
eller optimaliser spørringen).

---

## 11. Bilder caches aldri (`Cache-Control: no-store`)

**Hvor:** [server.js](server.js) – alle bildefiler sendes med
`Cache-Control: no-store` («midlertidig under utvikling» – klassikeren som ble
med til prod).
**Symptom:** Hver eneste reload laster ~3 MB bilder på nytt. På treg linje
lastes hele siden sakte – hver gang.
**I dev tools:** **Network**: reload to ganger og se at bildene får status
**200 og full størrelse begge ganger** i Size-kolonnen. Sammenlign med
CSS/JS-filene som får **304 Not Modified** (`no-cache` = revalider). Klikk et
bilde → **Headers → Response Headers → `Cache-Control: no-store`**. Vis også
hvordan **Disable cache**-checkboxen gjør akkurat det samme med vilje.
**Fiks:** I `server.js`: `no-store` → f.eks.
`public, max-age=86400` for bilder. Reload → Size-kolonnen viser
**(memory cache)** / **(disk cache)** og 0 ms.

---

## 12. Gigantisk hero-bilde (LCP-dreper)

**Hvor:** [src/styles/components.css](src/styles/components.css) – `.hero` bruker
`images/hero_jubel_original.jpg` (5200 px bred, ~2,3 MB – «originalen fra
fotografen»). Optimalisert versjon finnes: `images/norge_jubel.jpeg` (44 kB).
**Symptom:** Hero-en poppar inn sent; med **Slow 4G-throttling** er siden
«ferdig» lenge før bakgrunnen dukker opp. Lighthouse slakter LCP.
**I dev tools:** **Network → Img**, sortér på **Size** – 2,3 MB øverst.
**Lighthouse → Performance**: «Improve image delivery» / LCP-elementet pekes
ut. Kjør gjerne med throttling og vis **filmstrip** i Performance-panelet.
**Fiks:** Bytt tilbake til `norge_jubel.jpeg` i `.hero`-regelen. Snakk om
responsive bilder (`srcset`/`image-set`) og riktig eksportstørrelse.
Bonus: ingen bilder på siden har `loading="lazy"` – bilder under folden
(spillerkort, øyeblikket) burde hatt det.

---

## 13. Bilde uten dimensjoner (layout shift / CLS)

**Hvor:** [src/components/Moment.tsx](src/components/Moment.tsx) –
`<img className="moment__photo">` i «Øyeblikket»-seksjonen har verken
`width`/`height`-attributter eller CSS-høyde/`aspect-ratio`.
**Symptom:** Innholdet under hopper ned når bildet lastes (tydeligst med
throttling + Disable cache). Lighthouse flagger «Image elements do not have
explicit width and height» og CLS-score påvirkes.
**I dev tools:** **Lighthouse → Performance** (unsized images + CLS), eller
**Performance-panelet**: ta opp en reload og se etter **Layout shift**-hendelser.
**Fiks:** Sett `width`- og `height`-attributter på bildet (f.eks.
`width="1200" height="800"`) eller `aspect-ratio` i CSS, så reserverer
nettleseren plassen før bildet er lastet.

---

## 14. Render-blokkerende skript i `<head>`

**Hvor:** [index.html](index.html) – `<script src="/analytics.js"></script>`
ligger i `<head>` uten `defer`/`async` (og er *ikke* et ES-module, så det
blokkerer). Fila ligger i [public/analytics.js](public/analytics.js) og
blokkerer hovedtråden i ~600 ms («sporing fra sponsorbyrået»).
**Symptom:** Hvit side merkbart lenger ved hver load. Lighthouse:
«Eliminate render-blocking resources» / lang FCP.
**I dev tools:** **Performance-panelet**: ta opp en reload → lang gul
**Evaluate script**-blokk for `analytics.js` FØR første paint. Også synlig i
**Network → Waterfall**: HTML-parsingen stopper opp.
**Fiks:** Legg på `defer` (eller flytt skriptet til slutten av `<body>`).
Diskuter gjerne tredjeparts-skript som reell ytelsesrisiko.

---

## 15. Manglende meta description og alt-tekst (SEO / a11y)

**Hvor:** [index.html](index.html) – `<head>` mangler
`<meta name="description">`. I tillegg mangler bildet av Antonio Nusa
(`norge_ro.jpeg`) `alt` – definert i
[src/data/players.ts](src/data/players.ts) (Nusa-oppføringen utelater `alt`,
og [src/components/PlayerCard.tsx](src/components/PlayerCard.tsx) sender det
videre).
**Symptom:** Ikke synlig i UI-et – dette er poenget! Lighthouse
**SEO**-kategorien flagger manglende meta description, og
**Accessibility** flagger «Image elements do not have `[alt]` attributes».
**I dev tools:** Kjør **Lighthouse → Accessibility + SEO**. Vis at rapporten
peker rett på elementet i Elements-panelet.
**Fiks:** Legg til
`<meta name="description" content="Følg Norge på vei mot VM-tittelen 2026." />`
i `index.html`, og gi Nusa `alt: "Antonio Nusa konsentrert før avspark"` i
`src/data/players.ts`.

---

## Rask sjekkliste for presentasjonen

| #  | Tema i dev tools                                  | Seksjon / fil      |
|----|---------------------------------------------------|--------------------|
| 1  | Ugyldig egenskap / skrivefeil                     | Header-meny        |
| 2  | Spesifisitet og overstyring (gjennomstreket)      | Hero-knapp         |
| 3  | Gråtonede egenskaper uten `display`               | Spiller-grid       |
| 4  | Tvinge `:hover` med :hov-panelet                  | Spillerkort        |
| 5  | Lyst/mørkt tema og CSS-variabler                  | Spillerkort        |
| 6  | Kontrast / fargeblindhet-emulering                | Footer             |
| 7  | Finne kilde til horisontal scroll                 | Statistikk-banner  |
| 8  | Forelder med 0 høyde skjuler barn                 | Kampkort-badge     |
| 9  | 404 i Network (Fetch/XHR, rød rad)                | Målscorer-tabell   |
| 10 | Treg respons, Timing/TTFB, throttling             | Neste kamp-kort    |
| 11 | Cache-headere, 200 vs 304 vs memory cache         | Alle bilder        |
| 12 | Stort bilde, Size-kolonnen, LCP                   | Hero-bakgrunn      |
| 13 | Layout shift / unsized images                     | Øyeblikket-bilde   |
| 14 | Render-blokkerende skript, Performance-panelet    | analytics.js       |
| 15 | Lighthouse SEO + Accessibility                    | head / Nusa-bilde  |
