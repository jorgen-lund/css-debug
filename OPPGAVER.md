# Oppgaver – Landslaget på vei mot VM 2026 ⚽

Denne siden har **15 innbakte feil**. Din jobb er å finne og fikse dem – med
nettleserens DevTools som hovedverktøy.

**Kom i gang:** `npm install` → `npm run dev` → [http://localhost:5173](http://localhost:5173)

`npm run dev` starter to prosesser: `server.js` (API + bilder på port 3000) og
Vite (React-frontenden på 5173). Vite proxier `/api` og `/images` videre til
`server.js`. ⚠️ Åpne alltid **5173**, ikke 3000 – ellers forsvinner nettverks-,
cache- og 404-øvelsene.

Regler:

- Bruk DevTools til å *finne og verifisere* feilen først – deretter fikser du
  den i koden (Vite laster siden på nytt automatisk).
- Hintene er gradvise: hint 1 sier hvilket verktøy, hint 2 hva du skal se
  etter, hint 3 er nesten fasit. Prøv uten hint først!
- Ikke kikk i `FASIT.md` 🙂

---

## Del 1 – CSS (Elements-panelet)

### Oppgave 1 · Menyen stables nedover

Punktene i toppmenyen skal ligge på én rad, men stables oppå hverandre
vertikalt.

<details><summary>Hint 1</summary>
Inspiser elementet som eier menypunktene (<code>&lt;ul&gt;</code>-en), ikke
punktene selv. Les reglene i Styles-panelet nøye.
</details>
<details><summary>Hint 2</summary>
Ser du en egenskap med advarselstrekant / gjennomstreking? Nettleseren
forstår ikke selve <em>egenskapsnavnet</em> – da ignoreres hele linjen.
</details>
<details><summary>Hint 3</summary>
<code>.main-nav ul</code> i <code>layout.css</code> – les egenskapsnavnet
foran <code>: flex</code> bokstav for bokstav.
</details>

### Oppgave 2 · «Kjøp billetter»-knappen er grå

Knappen i hero-en skal være rød (merkefargen), men er grå.

<details><summary>Hint 1</summary>
Inspiser knappen og se på rekkefølgen i Styles-panelet. Hvilken
<code>background</code>-regel vises gjennomstreket, og hvilken vinner?
</details>
<details><summary>Hint 2</summary>
Sammenlign spesifisiteten til de to reglene. En regel med to klasser i
selektoren slår en regel med bare én. Hvor kommer den grå fargen fra?
</details>
<details><summary>Hint 3</summary>
<code>.hero .btn</code> (0,2,0) i <code>layout.css</code> overstyrer
<code>.btn--primary</code> (0,1,0) i <code>components.css</code>. Fjern/endre
<code>.hero .btn</code>-regelen, eller øk spesifisiteten på primærknappen.
</details>

### Oppgave 3 · Spillerkortene stables i full bredde

Spillerkortene skal ligge i et rutenett, men stables i full bredde nedover.

<details><summary>Hint 1</summary>
Inspiser <code>.player-grid</code>. Noen av egenskapene i Styles-panelet
vises nedtonet/grået ut – hold musen over informasjonsikonet.
</details>
<details><summary>Hint 2</summary>
<code>grid-template-columns</code>, <code>gap</code> og <code>align-items</code>
gjør ingenting av seg selv. Hva slags container krever de?
</details>
<details><summary>Hint 3</summary>
Det mangler <code>display: grid;</code> i <code>.player-grid</code>-regelen i
<code>layout.css</code>.
</details>

### Oppgave 4 · Spillernavnet forsvinner når du holder musen over

Hold musepekeren over et spillerkort (i lyst tema): navnet blir borte.

<details><summary>Hint 1</summary>
Vanskelig å inspisere noe som krever at musen står stille? Styles-panelet
har en knapp for å tvinge tilstander: <strong>:hov</strong>.
</details>
<details><summary>Hint 2</summary>
Tving <code>:hover</code> på spillerkortet og sammenlign navnets
tekstfarge med kortets bakgrunnsfarge.
</details>
<details><summary>Hint 3</summary>
<code>.player-card:hover .player-card__name</code> i <code>components.css</code>
setter <code>color: #ffffff;</code> på hvit bakgrunn. Bytt til f.eks.
<code>var(--brand)</code>.
</details>

### Oppgave 5 · Mørkt tema: kortene forblir hvite

Bytt til mørkt tema med temaknappen. Bakgrunnen blir mørk, men spillerkortene
forblir hvite – med nesten usynlig lys tekst.

<details><summary>Hint 1</summary>
Inspiser <code>.player-card</code> og se på <code>background</code>. Bytt tema
frem og tilbake mens du følger med: endrer verdien seg?
</details>
<details><summary>Hint 2</summary>
De andre flatene bruker en CSS-variabel som får ny verdi i
<code>[data-theme="dark"]</code>. Hva er <code>background</code> på kortet satt
til i stedet?
</details>
<details><summary>Hint 3</summary>
<code>.player-card</code> i <code>components.css</code> har en hardkodet
<code>background: #ffffff;</code>. Bytt til <code>var(--card-bg)</code>.
</details>

### Oppgave 6 · Uleselig footer

Teksten i footeren er nesten umulig å lese mot den mørkeblå bakgrunnen. Benytt en farge som gir minst AA rating

<details><summary>Hint 1</summary>
Klikk på fargeprøven til <code>color</code> i Styles-panelet – fargevelgeren
har en innebygd kontrastsjekk.
</details>
<details><summary>Hint 2</summary>
Prøv også <strong>Rendering → Emulate vision deficiencies</strong> for å se
hvordan footeren oppleves med nedsatt fargesyn.
</details>
<details><summary>Hint 3</summary>
<code>.site-footer__note</code> i <code>base.css</code>: mørk blågrå tekst på
mørkeblå bakgrunn. Velg en lysere farge som består AA-kravet – f.eks.
<code>#ffffff</code> eller <code>#cfd8e8</code>.
</details>

### Oppgave 7 · Siden har horisontal scrollbar (Skip hvis det ikke er sidescroll på siden i deres Mac)

På vanlige skjermbredder kan hele siden dras sideveis. Noe er for bredt.

<details><summary>Hint 1</summary>
Ett element er bredere enn viewporten. Et klassisk triks: legg
<code>* { outline: 1px solid red }</code> inn øverst i Styles-panelet, eller
inspiser deg nedover fra <code>body</code> og se på bredder.
</details>
<details><summary>Hint 2</summary>
Se på statistikk-banneret. Hva sier boksmodellen om bredden – og hva er
egentlig forskjellen mellom <code>100%</code> og <code>100vw</code>?
</details>
<details><summary>Hint 3</summary>
<code>.stats-banner</code> i <code>layout.css</code> har <code>width: 100vw;</code>
(som inkluderer scrollbar-bredden). Bytt til <code>width: 100%;</code>.
</details>

### Oppgave 8 · Lag-badgen vises ikke i kampkortet

I «Neste kamp»-kortet skal det ligge en lag-badge (bilde), men den er borte –
selv om <code>&lt;img&gt;</code>-en finnes i DOM-en.

<details><summary>Hint 1</summary>
Inspiser <code>.team-badge</code> og se på boksmodellen (den fargede boksen
nederst i Styles-panelet). Hva er høyden?
</details>
<details><summary>Hint 2</summary>
Bildet inni er <code>position: absolute</code> med <code>height: 100%</code>.
100 % av <em>hva</em>? Hva mangler forelderen?
</details>
<details><summary>Hint 3</summary>
<code>.team-badge</code> i <code>components.css</code> har bredde, men ingen
høyde → boksen blir 120×0 px. Gi den en høyde (<code>height: 120px;</code>
eller <code>aspect-ratio: 1;</code>).
</details>

---

## Del 2 – Nettverk (Network-panelet)

### Oppgave 9 · Målscorer-tabellen er tom

Tabellen «Norske målscorere i VM 2026» er helt tom, mens resten av siden
fungerer.

<details><summary>Hint 1</summary>
Åpne Console først – hva sier den? Gå så til <strong>Network → Fetch/XHR</strong>
og finn den røde raden.
</details>
<details><summary>Hint 2</summary>
Klikk på den røde raden → <strong>Response</strong>. Serveren forteller deg
faktisk hva som gikk galt. Hvorfor gir det en <code>data.map is not a
function</code> i Console? (Hint: et 404-svar er ikke en liste.)
</details>
<details><summary>Hint 3</summary>
<code>ScorersTable.tsx</code> henter fra <code>/api/scores</code>, men
endepunktet heter <code>/api/scorers</code>. Rett URL-en. Bonus: sjekk
<code>res.ok</code> og vis en feilmelding i UI-et.
</details>

### Oppgave 10 · «Neste kamp»-kortet er tomt i noen sekunder

Etter hver reload står «Neste kamp»-kortet tomt i ~2,5 sekunder før innholdet
dukker opp. Ingenting antyder at det laster.

<details><summary>Hint 1</summary>
<strong>Network → Waterfall</strong>. Finn <code>next-match</code>-kallet og
åpne <strong>Timing</strong>-fanen. Hvor ligger tiden – nedlasting eller
venting?
</details>
<details><summary>Hint 2</summary>
Nesten all tid er «Waiting for server response» (TTFB) – serveren er treg, det
er ikke en stor nedlasting. Skru på <strong>throttling → Slow 4G</strong> og se
at det blir verre. To ting kan forbedres: hva ser brukeren mens man venter, og
hvorfor venter serveren i det hele tatt?
</details>
<details><summary>Hint 3</summary>
1) Frontend: vis «Laster …» i <code>NextMatch.tsx</code> mens kallet pågår.
2) Backend: fjern/reduser den kunstige forsinkelsen på <code>/api/next-match</code>
i <code>server.js</code>.
</details>

### Oppgave 11 · Alle bildene lastes på nytt ved hver reload

Reload siden to ganger med Network-fanen åpen og «Disable cache» AV. Bildene
hentes i sin helhet begge gangene.

<details><summary>Hint 1</summary>
Sammenlign <strong>Size</strong>-kolonnen for bildene med f.eks. CSS/JS-filene
ved andre gangs load. Hva <em>burde</em> stått der for bildene?
</details>
<details><summary>Hint 2</summary>
Klikk på et bilde → <strong>Headers → Response Headers</strong>. Finn
<code>Cache-Control</code>. Hvem setter den? (Bildene går gjennom
<code>server.js</code>, ikke Vite.)
</details>
<details><summary>Hint 3</summary>
<code>server.js</code> setter <code>Cache-Control: no-store</code> på bildene.
Bytt til f.eks. <code>public, max-age=86400</code> og se at reload nr. 2 sier
«(memory cache)» / «(disk cache)».
</details>

---

## Del 3 – Ytelse og Lighthouse

Kjør gjerne en Lighthouse-rapport (Performance + Accessibility + SEO, Desktop)
først – den peker på det meste i denne delen.

### Oppgave 12 · Hero-bildet er tungt: ~2,3 MB

Med throttling (Slow 4G) er siden nesten «ferdig» før hero-bakgrunnen i det
hele tatt dukker opp. Finn den største ressursen og gjør noe med den.

<details><summary>Hint 1</summary>
<strong>Network → Img</strong>, sortér på Size. Lighthouse maser også om dette
under «Improve image delivery» / LCP.
</details>
<details><summary>Hint 2</summary>
Bildet er 5200 px bredt – langt mer enn noen skjerm trenger. Finnes det en
mindre variant i <code>images/</code>-mappen?
</details>
<details><summary>Hint 3</summary>
Bytt <code>hero_jubel_original.jpg</code> → <code>norge_jubel.jpeg</code> (44 kB)
i <code>.hero</code>-regelen i <code>components.css</code>. Snakk gjerne om
<code>srcset</code> og <code>loading="lazy"</code> for bilder under folden.
</details>

### Oppgave 13 · Siden «hopper» rett etter innlasting

I «Øyeblikket»-seksjonen dytter et bilde innholdet under seg nedover når det
lastes. Tydeligst med throttling + Disable cache.

<details><summary>Hint 1</summary>
Kjør Lighthouse og se på CLS / «Image elements do not have explicit width and
height», eller ta opp en reload i <strong>Performance</strong>-panelet og se
etter <strong>Layout shift</strong>-markeringer.
</details>
<details><summary>Hint 2</summary>
Finn bildet i «Øyeblikket». Hva vet nettleseren om størrelsen på bildet <em>før</em>
det er lastet ned? Hvordan kan du reservere plassen på forhånd?
</details>
<details><summary>Hint 3</summary>
<code>&lt;img className="moment__photo"&gt;</code> i <code>Moment.tsx</code>
mangler <code>width</code>/<code>height</code>. Sett dem (f.eks.
<code>width="1200" height="800"</code>) eller bruk <code>aspect-ratio</code> i CSS.
</details>

### Oppgave 14 · Hvit side merkbart lenge ved hver load

Siden bruker påfallende lang tid før den tegner noe i det hele tatt.

<details><summary>Hint 1</summary>
Ta opp en reload i <strong>Performance-panelet</strong> og se etter en lang gul
<strong>Evaluate script</strong>-blokk før første paint. Lighthouse:
«Eliminate render-blocking resources».
</details>
<details><summary>Hint 2</summary>
Se i <strong>Network → Waterfall</strong>: hvilket skript lastes i
<code>&lt;head&gt;</code> og stopper HTML-parsingen? Hva gjør
<code>defer</code>/<code>async</code> med et slikt skript?
</details>
<details><summary>Hint 3</summary>
<code>&lt;script src="/analytics.js"&gt;</code> i <code>index.html</code> laster
render-blokkerende. Legg på <code>defer</code> (eller flytt det til slutten av
<code>&lt;body&gt;</code>).
</details>

### Oppgave 15 · Lighthouse-funnene ingen ser med øynene

Kjør Lighthouse (Accessibility + SEO). Utover det du allerede har fikset skal
du finne og fikse **to** ting til:

1. Søkemotorer får ingen beskrivelse av siden.
2. Ett spillerbilde mangler alternativ tekst.

<details><summary>Hint 1</summary>
Begge står i rapporten: «Document does not have a meta description» og «Image
elements do not have <code>[alt]</code> attributes». Klikk på funnet – du havner
rett på elementet i Elements-panelet.
</details>
<details><summary>Hint 2</summary>
1: <code>&lt;head&gt;</code> i <code>index.html</code>. 2: gjelder bildet av
Antonio Nusa – hvor defineres spillernes data?
</details>
<details><summary>Hint 3</summary>
Legg til
<code>&lt;meta name="description" content="Følg Norge på vei mot VM-tittelen 2026." /&gt;</code>
i <code>index.html</code>, og gi Nusa en <code>alt</code>-tekst i
<code>src/data/players.ts</code>.
</details>

---

Ferdig? Kjør Lighthouse en siste gang og sammenlign med den første rapporten. 🎉
