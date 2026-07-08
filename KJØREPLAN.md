# KJØREPLAN – DevTools-workshop «Landslaget»

Alt du trenger for å kjøre workshopen live. Fasit per feil ligger i
[FASIT.md](FASIT.md) – dette dokumentet er dramaturgien rundt.

---

## Før workshopen (10 min)

1. **Sjekk at Node er installert:** `node --version` (alt fra v18 og opp).
2. **Installer avhengigheter én gang:** `npm install` i denne mappen.
3. **Start alt:** `npm run dev` →
   [http://localhost:5173](http://localhost:5173). Dette starter både
   `server.js` (API + bilder på port 3000) og Vite (React-frontend på 5173);
   Vite proxier `/api` og `/images` videre til `server.js`.
   ⚠️ Åpne alltid **5173**, ikke 3000. Ikke bruk `file://` – da forsvinner
   API-, cache- og 404-øvelsene (feil 9–11).
4. **Ta backup før du fikser noe live:** mappen er et git-repo, så commit
   utgangspunktet (`git add -A && git commit -m "utgangspunkt med alle feil"`).
   Da kan du nullstille alle live-fikser med `git checkout .` mellom
   gjennomkjøringer. Vite hot-reloader endringene automatisk.
5. **Nettleser:** bruk et rent Chrome-profil/inkognitovindu – utvidelser
   støyer i Network-fanen og ødelegger Lighthouse-score.
6. **For projektor:** DevTools → ⋮ → innstillinger, eller `Cmd/Ctrl` + `+`
   inne i DevTools for større skrift. Dock DevTools til høyre (siden er
   responsiv nok) eller bruk eget vindu.
7. **Lukk FASIT.md og KJØREPLAN.md** hvis du deler hele skjermen.
8. Ha **Console åpen som skuff** (`Esc`) under hele kjøringen – feil 9
   forutsetter at man legger merke til feilmeldingen der.

**Tilbakestilling mellom gjennomkjøringer:** `git checkout .` (Vite hot-reloader
tilbake til utgangspunktet) + hard reload (`Cmd+Shift+R`). Endrer du `server.js`
starter `npm run dev` den på nytt automatisk.

---

## Dramaturgi – tre akter

Åpne siden og la publikum se på den i 30 sekunder: «Denne siden har 15 feil.
Noen ser dere med en gang, noen merker dere bare på treg linje, og noen ser
dere ikke i det hele tatt. DevTools finner alle.»

Synlige symptomer fra start: menyen er stablet vertikalt, grå «Kjøp
billetter»-knapp, spillerkort i full bredde, tom målscorer-tabell, tomt
«Neste kamp»-kort i 2,5 s, horisontal scrollbar, uleselig footer.

### Akt 1 – CSS og Elements-panelet (feil 1–8, ~30–40 min)

Rekkefølgen 1 → 8 er pedagogisk stigende:

| Feil | Du introduserer | Nøkkelgrep |
|------|-----------------|------------|
| 1 skrivefeil | Styles-panelet, inspiser element | Gjennomstreket + ⚠ på ugyldig egenskap |
| 2 grå knapp | Spesifisitet | Gjennomstreket = overstyrt; vis hvem som vinner |
| 3 spillergrid | Gråtonede egenskaper | `grid-template-columns` uten `display: grid` |
| 4 hover-navn | :hov-panelet | Tving `:hover` uten å holde musen stille |
| 5 mørkt tema | CSS-variabler | Bytt tema, vis at `background` er hardkodet |
| 6 footer-kontrast | Fargevelger + Rendering-fanen | Kontrast-checker, Emulate vision deficiencies |
| 7 sidescroll | Finn for bredt element | `100vw`-fella; inspiser + let etter bredeste boks |
| 8 usynlig badge | Box-modellen | Velg `.team-badge` → 120×0 px |

**Poeng å hamre inn:** fiks alt live i Styles-panelet FØR du rører koden –
det er hele arbeidsflyten: eksperimenter i DevTools, kopier løsningen til
editoren. Vis også symptom→spørsmål-tabellen (den dere allerede har).

### Akt 2 – Network-panelet (feil 9–11, ~20–25 min)

Åpne Network-fanen, huk av **Disable cache** foreløpig AV, og reload.
Gå gjennom kolonnene (Status, Type, Size, Time, Waterfall) før du starter.

1. **Feil 9 – tom tabell (404).** Start i Console: «data.map is not a
   function» – hva betyr det? Gå til **Network → Fetch/XHR** → rød rad
   `scores`, 404. Åpne **Response**-fanen: serveren sier «Ukjent endepunkt».
   Fiks typoen i `ScorersTable.tsx` live (Vite hot-reloader). *Læringspoeng:
   Console sier AT noe feiler, Network sier HVORFOR.*
2. **Feil 10 – tomt kampkort (treg backend).** Reload og pek på at kortet er
   tomt i 2,5 s. Finn `next-match` i waterfallen → **Timing**-fanen → all tid
   er «Waiting for server response». Skru så på **throttling → Slow 4G** og
   vis at det blir verre. Fiks i to steg: loading-tekst i frontend, fjern
   forsinkelsen i `server.js` (loading-tekst legges i `NextMatch.tsx`).
   *Læringspoeng: TTFB vs nedlastingstid er to forskjellige problemer.*
3. **Feil 11 – ingenting caches.** Reload to ganger, vis at alle bildene
   lastes helt på nytt (200 + full størrelse), mens CSS/JS får 304. Klikk et
   bilde → **Headers** → `Cache-Control: no-store`. Fiks i `server.js` til
   `public, max-age=86400`, reload × 2 → «(memory cache)». *Læringspoeng:
   les alltid response-headerne; og dette er akkurat det «Disable cache»
   gjør med vilje.*

Avslutt akten med throttling på og reload: nå ser alle at 2,3 MB-bildet
(neste akt) er elefanten i waterfallen.

### Akt 3 – Ytelse og Lighthouse (feil 12–15, ~20–25 min)

Kjør **Lighthouse først** (Performance + Accessibility + SEO, Desktop) og la
rapporten være «bestillingslisten»:

1. **Feil 12 – 2,3 MB hero-bilde.** Lighthouse peker på LCP/image delivery.
   Bekreft i Network (sortér Img på Size). Fiks: bytt til den optimaliserte
   `norge_jubel.jpeg` i `src/styles/components.css`. Nevn `srcset` og
   `loading="lazy"`.
2. **Feil 13 – layout shift.** «Unsized images»-funnet i rapporten. Demo:
   throttling + reload, se innholdet hoppe. Fiks: `width`/`height` på
   `.moment__photo` i `Moment.tsx`.
3. **Feil 14 – blokkerende analytics.js.** Ta opp en reload i
   **Performance-panelet**: lang gul Evaluate script-blokk før første paint.
   Fiks: `defer` på `<script>`-en i `index.html`. Kjør gjerne opptaket på nytt
   og vis forskjellen.
4. **Feil 15 – SEO/a11y.** Manglende meta description (`index.html`) +
   manglende alt på Nusa-bildet (`src/data/players.ts`). Vis hvordan
   Lighthouse-funn klikker seg rett inn i Elements-panelet. Fiks begge.

**Finale:** kjør Lighthouse på nytt med alle fikser inne og vis
før/etter-score. Det er den beste avslutningen visuelt.

---

## DevTools-funksjoner som blir dekket

- Elements: Styles, computed, box-modell, :hov, ugyldige/overstyrte/gråtonede egenskaper
- Fargevelger med kontrast-checker, Rendering → Emulate vision deficiencies
- Console som feilsøkings-startpunkt
- Network: filtre (Fetch/XHR, Img), Status/Size/Time/Waterfall, Timing/TTFB,
  Headers, Response, Disable cache, throttling-presets
- Performance-panelet: opptak, Evaluate script, layout shifts, filmstrip
- Lighthouse: Performance, Accessibility, SEO – og før/etter-måling

## Feilsøking av workshopen selv

- **Tabellen/kampkortet virker plutselig?** Du har fikset feil 9/10 i en
  tidligere kjøring – `git checkout .` (Vite hot-reloader tilbake).
- **Bildene får 304/cache selv om feilen er inne?** Hard reload
  (`Cmd+Shift+R`) eller huk «Disable cache» av/på – `no-store` skal gi 200
  hver gang.
- **Lighthouse-score varierer:** kjør Lighthouse mot **dev-serveren**
  (`http://localhost:5173`) – der serveres bildene av `server.js` via proxy, så
  alle ytelses-/cache-feilene (11–14) er intakte. Kjør i inkognito, lukk andre
  faner, og bruk gjerne den andre av to kjøringer. (Merk: `npm run build`
  bundler bilder på Vite-vis og reproduserer *ikke* bilde-/cache-feilene like
  rent – bruk derfor dev-serveren til denne workshopen.)
- **Port opptatt?** Vite-porten endres i `vite.config.ts` (`server.port`),
  API-porten i `server.js` (`PORT`) – husk å oppdatere proxy-målet i
  `vite.config.ts` hvis du endrer sistnevnte.
- **Ser du to API-kall i Network?** Det skal være ett hver. Vi kjører bevisst
  uten `<StrictMode>` nettopp for å unngå dobbeltkall i dev.