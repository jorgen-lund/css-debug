# FASIT – CSS-debugging øvelser

Denne siden inneholder **8 bevisste feil** som skal demonstreres og feilsøkes med
nettleserens dev tools. Hold denne filen skjult for publikum.

Rekkefølge på CSS-filer i `index.html` (har betydning):
`base.css` → `components.css` → `layout.css`

---

## 1. Skrivefeil i CSS-egenskap (åpenbar)

**Hvor:** [css/layout.css](css/layout.css) – `.main-nav ul`
**Feil:** `dipslay: flex;` (skrivefeil for `display`).
**Symptom:** Menypunktene stables vertikalt i stedet for på rad.
**I dev tools:** Egenskapen vises som ugyldig (gjennomstreket / advarsel) i Styles-panelet.
**Fiks:** `dipslay` → `display`.

---

## 2. Stil blir overskrevet (spesifisitet)

**Hvor:** Knappens farge settes i [css/components.css](css/components.css)
(`.btn--primary { background: var(--brand); }`) men overstyres av
[css/layout.css](css/layout.css) (`.hero .btn { background: #6b7280; }`).
**Symptom:** «Kjøp billetter»-knappen er grå i stedet for rød.
**I dev tools:** `.btn--primary { background }` vises **gjennomstreket** fordi
`.hero .btn` (0,2,0) er mer spesifikk enn `.btn--primary` (0,1,0).
**Fiks:** Fjern/endre `.hero .btn`-regelen, eller øk spesifisiteten på primærknappen.

---

## 3. Manglende `display: grid` (gråtonede egenskaper)

**Hvor:** [css/layout.css](css/layout.css) – `.player-grid`
**Feil:** `grid-template-columns`, `gap` og `align-items` er satt, men
`display: grid;` mangler.
**Symptom:** Spillerkortene stables i full bredde i stedet for i rutenett.
**I dev tools:** `grid-template-columns` og `gap` vises **grået ut / gjennomstreket**
fordi de ikke har effekt uten `display: grid`.
**Fiks:** Legg til `display: grid;` på `.player-grid`.

---

## 4. `:hover`-feil (bruk «:hov» i dev tools)

**Hvor:** [css/components.css](css/components.css) – `.player-card:hover .player-card__name`
**Feil:** `color: #ffffff;` på hover, mens kortets bakgrunn er hvit.
**Symptom:** Spillernavnet forsvinner når man holder musen over kortet (i lyst tema).
**I dev tools:** Tving tilstanden via **:hov → :hover** i Styles-panelet for å se
regelen uten å måtte holde musen stille.
**Fiks:** Fjern eller endre hover-fargen (f.eks. `color: var(--brand);`).

---

## 5. Mørkt tema ødelagt (hardkodet farge i stedet for variabel)

**Hvor:** [css/components.css](css/components.css) – `.player-card`
**Feil:** `background: #ffffff;` er hardkodet i stedet for `var(--card-bg)`.
**Symptom:** I **mørkt tema** forblir kortene hvite mens teksten (`var(--text)`)
blir lys → navn/rolle blir tilnærmet usynlig (lys tekst på hvit bakgrunn).
**I dev tools:** Veksle tema med knappen, inspiser `.player-card` og se at
`background` ikke endrer seg med `[data-theme="dark"]`.
**Fiks:** `background: #ffffff;` → `background: var(--card-bg);`.

---

## 6. Dårlig kontrast (fargeblindhet / tilgjengelighet)

**Hvor:** [css/base.css](css/base.css) – `.site-footer__note`
**Feil:** `color: #3a4a6d;` (mørk blågrå) på `--brand-blue` (#00205b) bakgrunn.
**Symptom:** Footer-teksten er nesten uleselig; faller gjennom kontrastkrav.
**I dev tools:** Bruk **Rendering → Emulate vision deficiencies** og/eller
kontrast-sjekken i fargevelgeren (viser «lavt kontrastforhold»).
**Fiks:** Lysere farge, f.eks. `color: #ffffff;` eller `#cfd8e8;`.

---

## 7. Horisontal overflow / uønsket sidescroll

**Hvor:** [css/layout.css](css/layout.css) – `.stats-banner`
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

**Hvor:** [css/components.css](css/components.css) – `.team-badge` / `.team-badge img`
**Feil:** `.team-badge` er `position: relative` med bredde men **ingen høyde**.
Bildet er `position: absolute; inset: 0; height: 100%;` → 100 % av 0 = 0.
**Symptom:** Lagbadgen (bildet) vises ikke i kampkortet selv om `<img>` har
naturlig størrelse.
**I dev tools:** Velg `.team-badge` og se at boksen er 120×0 px (høyde 0).
Bildet arver 100 % av en høyde som ikke finnes.
**Fiks:** Gi forelderen høyde (f.eks. `.team-badge { height: 120px; }` eller
`aspect-ratio: 1;`).

---

## Rask sjekkliste for presentasjonen

| # | Tema i dev tools                                  | Seksjon         |
|---|---------------------------------------------------|-----------------|
| 1 | Ugyldig egenskap / skrivefeil                     | Header-meny     |
| 2 | Spesifisitet og overstyring (gjennomstreket)      | Hero-knapp      |
| 3 | Gråtonede egenskaper uten `display`               | Spiller-grid    |
| 4 | Tvinge `:hover` med :hov-panelet                  | Spillerkort     |
| 5 | Lyst/mørkt tema og CSS-variabler                  | Spillerkort     |
| 6 | Kontrast / fargeblindhet-emulering                | Footer          |
| 7 | Finne kilde til horisontal scroll                 | Statistikk-banner |
| 8 | Forelder med 0 høyde skjuler barn                 | Kampkort-badge  |
