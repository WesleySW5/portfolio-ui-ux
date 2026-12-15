# AGENTS.md · Portfolio Wesley

Werkafspraken voor mij en voor AI-tools die aan deze site werken.

## Project

Persoonlijk portfolio van een student Toegepaste Informatica. Lezers: recruiters en bedrijven die snel echte projecten willen zien.
Structuur, volgorde en inhoud: zie `content.md`. Verzin geen inhoud die daar niet staat.

## Stack

- Astro, statisch gegenereerd. Alle inhoud staat in de HTML die de server stuurt, niet pas na JavaScript.
- JavaScript alleen waar het echt nodig is (contactformulier, projectfilter), en de pagina werkt ook zonder.
- Online via Netlify. Het contactformulier gebruikt Netlify Forms (`data-netlify`, met honeypot).
- Thema: donker standaard, met een schakelaar voor een lichte modus (`data-theme="light"` op `<html>`, keuze in localStorage). De lichte kleuren staan ook in `tokens.css`.
- Talen: Nederlands op `/`, Engels onder `/en/`. Teksten in `src/i18n/ui.ts` en `src/data/projects.ts`. De Engelse vertaling is door AI gemaakt; Wesley leest ze na.
- `npm run check:tokens` controleert dat er geen losse waarden buiten `tokens.css` staan. Breakpoints zijn `@custom-media` in `tokens.css` (bv. `--wide`).

## Design system

- Alle tokens (kleur, typografie, spacing, radius, schaduw) staan in `src/styles/tokens.css`. Kijk daar voor de waarden, herhaal ze hier niet.
- Gebruik altijd een token: geen `#`, `px` of `rem` buiten `tokens.css`. Controle: zoek naar `#`, `px` en `rem` buiten dat bestand; elke treffer is fout.
- Tokennamen zijn semantisch: `--color-accent`, niet `--color-orange`.
- Componenten staan in `src/components/`. Herbruik een bestaand component voor je een nieuw maakt.
- Elk component heeft al zijn statussen: hover, focus, uitgeschakeld en fout.

## UI-principes

- Eén primaire actie per scherm: contact opnemen.
- Wat samenhoort, staat dicht bij elkaar; tussen secties meer ruimte dan binnen een sectie.
- Tekst links uitgelijnd op één rand, nooit gecentreerde lopende tekst.
- Projecten zijn het belangrijkste inhoudsblok en vallen het meest op.
- Gekozen richting (M): donker, één blauw accent (#42bfdd, het blauw van mijn vorige portfolio), grote koppen in Bricolage Grotesque met cursieve Instrument Serif als accentwoord, Geist voor lopende tekst. Home toont projecten als grote rijen, de projectenpagina als kaarten met browserkader.
- Contrast minstens 4,5 : 1 voor tekst, klikzones minstens 44 px, focus altijd zichtbaar.
- Echte `<button>`, `<a>` en `<label>`, nooit een `div` met een klik.
- Acties altijd zichtbaar, niet pas bij hover.
- Werkt van 320 px tot desktop, en bij 200 % zoom.

## Anti-slop

- Geen paarse of indigo verlopen, ook niet in tekst.
- Geen rij van drie kaarten met iconen, geen emoji als iconen.
- Geen verzonnen cijfers, logo's, reviews of projecten.
- Eén zachte blauwe spotlight op de achtergrond die de muis volgt (uit bij reduced motion en touch). Geen glow, glassmorphism of schaduw op kaarten en knoppen.
- De GT86-lijntekening (`src/components/Gt86.astro`) is het enige beeldmerk: op de home (met snelheidsmeter, inrijden en koplampen), klein bovenaan de andere pagina's, op de 404 en in de footer. Animaties gaan uit bij `prefers-reduced-motion`.
- Geen balk met voortgangsbalken voor vaardigheden ("Python 80 %").
- Geen typemachine-effect in de intro.

## Schrijfstijl

- Stem: nuchter, niet droog. Eerlijk, niet bescheiden.
- Ik-vorm, informeel, eerder zakelijk dan enthousiast.
- Knopteksten beginnen met een werkwoord: "Bekijk project", "Stuur bericht", "Download cv".
- Bij elk project eerst wat ik deed, dan de technologie.
- Teamprojecten heten teamprojecten. Zeg wat mijn deel was.

### Schrijf zoals deze zinnen

- "Bij Feest op Tafel bouwde ik mee aan een echte site voor een echte klant, en dat is iets anders dan een schoolopdracht."
- "Ik werk het liefst aan de voorkant: zorgen dat een pagina klopt, ook op gsm."
- "Bij PixelPanzer ging de meeste tijd naar de code zelf, en nog veel tijd naar alles samenvoegen in GitHub."
- "Ik leer het meest als ik iets bouw dat echt gebruikt wordt."

### Zeg dit, niet dat

- "ik bouwde", niet "ik creëerde"
- "werkt op gsm", niet "een naadloze ervaring"
- "4 projecten", niet "talloze innovatieve oplossingen"
- "ik leer graag bij", niet "gepassioneerde developer"
