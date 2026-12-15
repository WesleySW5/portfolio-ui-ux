# Ontwerpverslag · Portfolio Wesley Steijvers Wolfs

UI/UX, individuele opdracht · Toegepaste Informatica, Thomas More Geel

- Live site: https://wesley-steijvers-wolfs.netlify.app
- Repo: https://github.com/WesleySW5/portfolio-ui-ux
- Inhoudsplan: [content.md](content.md) · Werkafspraken: [AGENTS.md](AGENTS.md)

---

## 1. Voor wie is de site, en wat moet die bezoeker kunnen doen?

**Bezoeker:** een recruiter of iemand van een bedrijf die wil zien wat ik als developer kan, voor een stage, een studentenjob of later een job. De bezoeker heeft weinig tijd en scant eerst.

**Wat die moet kunnen:**

1. Meteen zien wie ik ben en wat ik doe (naam, opleiding, één zin).
2. Mijn projecten bekijken, en per project zien wat **ik** deed, want alles is teamwerk.
3. Contact opnemen, via het formulier of rechtstreeks via mail of LinkedIn.

Het is geen one-pager. Projecten, over mij en contact hebben elk een eigen pagina, en elk project heeft een detailpagina. Zo kan ik naar één project linken. De site is er in het Nederlands en het Engels.

![Eindresultaat home](docs/verslag/eind-home.jpg)

---

## 2. Welke richtingen verkende ik, en waarom koos ik deze?

Ik verkende 15 richtingen in 5 rondes. Elke richting was een werkende HTML-schets met mijn echte inhoud, op desktop en gsm.

**Ronde 1: A bouwplan, B changelog, C werkplaats.** Eén idee per richting: mijn werk als bouwtekening, als versielog of als werkbank. Ik vond ze te braaf, geen van de drie sprak me aan.

![Ronde 1](docs/verslag/ronde1-ABC.jpg)

**Ronde 2: D level select, E nummerplaat, F playbook.** Thema's uit mijn hobby's: games, auto's en basketbal. Origineler, maar te kinderachtig, en de structuur was niet goed: het thema nam het over van de inhoud.

![Ronde 2](docs/verslag/ronde2-DEF.jpg)

**Ronde 3D: G kamer, H eilanden, I straat.** Ik wou iets speciaals en probeerde een echte 3D-scène in Three.js. Uiteindelijk liet ik 3D vallen: je moet er iets heel specifieks voor kiezen, en het kan de website snel minder gebruiksvriendelijk maken.

![3D-richtingen](docs/verslag/ronde-3d-GHI.jpg)

**Ronde 3: A2, B2, C2.** De eerste ronde opnieuw, specialer en met meer pagina's. Ik vond ze nog altijd niet mooi.

![Ronde 3](docs/verslag/ronde3-A2B2C2.jpg)

**Ronde 4: J nacht, K editor, L spotlight.** Ik zocht zelf twee voorbeeldsites (een Webflow-portfoliotemplate en perryw-2023) en liet AI drie richtingen in die sfeer maken. J en L spraken me aan, K (een code-editor) niet.

![Ronde 4](docs/verslag/ronde4-JKL.jpg)

**Gekozen: M, een combinatie van J en L.** Het donkere komt van J. De grote naam als kop en de projecten als grote rijen komen van L.

![Richting M](docs/verslag/gekozen-M.jpg)

**Waarom M:**

- **Projecten vallen het meest op.** Op de home zijn het de grootste blokken na mijn naam, en op de projectenpagina staan ze als kaarten met een browserkader.
- **Het past bij wat ik doe.** Ik werk graag aan de voorkant. Een strakke, donkere site met grote typografie toont dat zonder dat ik het moet zeggen.
- **Eén accentkleur.** Het blauw van mijn vorige portfolio, voor wat klikbaar of belangrijk is, de rest is grijs op zwart. Zo zie je meteen waar je kan klikken.
- **Drie lettertypes met elk één taak:** Bricolage Grotesque voor koppen, Instrument Serif (cursief) voor één accentwoord, Geist voor lopende tekst.

---

## 3. Welke keuzes maakte ik zelf?

**Geen stage-portfolio, een gewoon portfolio.**
- Voor: AI ging uit van "recruiters voor een stageplek in webdevelopment", en schreef teksten als "beschikbaar voor stage en studentenjob".
- Na: ik stuurde bij, want het portfolio is niet specifiek om een stageplek te zoeken. De teksten zeggen nu gewoon wat ik doe, en contact staat open voor elke vraag.

**Geen verzonnen inhoud.** AI vulde gaten met dingen die niet kloppen. Ik haalde ze weg:

| Voor (AI) | Na |
|---|---|
| "Ik antwoord snel" op de contactpagina | weg: dat kan ik niet beloven |
| Datums bij projecten in de changelog-richting | weg: die datums waren gegokt |
| "#26" en een nummerplaat "1-WSW-26", afgeleid uit mijn mailadres | weg |
| "3 studentenjobs" | "2", want dat klopt |

**Mijn eigen zinnen.** AI schreef een eerste versie van de schrijfstijl in AGENTS.md. De zin over PixelPanzer schreef ik zelf: _"Bij PixelPanzer ging de meeste tijd naar de code zelf, en nog veel tijd naar alles samenvoegen in GitHub."_ Dat is wat er echt gebeurde, en dat staat nu ook op de site.

**3D eruit.** Ik vroeg zelf om 3D en liet AI drie scènes bouwen. Na het bekijken liet ik het weg, omdat 3D een heel specifiek concept vraagt en de site snel minder gebruiksvriendelijk maakt.

**Mijn eigen blauw in plaats van oranje.**
- Voor: richting M had een oranje accent, voorgesteld door AI.
- Na: ik koos het blauw (#42bfdd) van mijn vorige portfolio. Zo is het herkenbaar als mijn site, en het contrast op de donkere achtergrond blijft ruim boven 4,5 : 1.

| Voor | Na |
|---|---|
| ![Oranje](docs/verslag/voor-kleur.jpg) | ![Blauw](docs/verslag/na-kleur.jpg) |

**Een GT86 als persoonlijk detail.** Naast code zijn auto's mijn hobby. Daarom staat er een lijntekening van een Toyota GT86 in mijn blauw: groot op de 404-pagina, waar hij het beeld binnenrijdt, en klein in de footer. Op de homepage rijdt hij één keer binnen, remt af met een kleine duik van de neus, en de wielen stoppen met draaien. Ga je over de auto of de knop "Bekijk projecten", dan flitsen de koplampen aan. Dat werkt ook als je de knop met het toetsenbord kiest. Bij "beperk beweging" staat hij stil, en voor schermlezers is hij verborgen omdat hij alleen decoratief is.

**Combineren in plaats van kiezen.** AI stelde drie losse richtingen voor (J, K, L). Ik koos twee ervan en liet ze samenvoegen tot M.

**Privacy.** Mijn vorige portfolio toonde mijn telefoonnummer, adres en schoolmail. Die staan bewust niet op deze site. Er is alleen een persoonlijk mailadres, LinkedIn en GitHub.

**Feest op Tafel.** Dat is een echte klant. Ik vroeg of ik het project mocht tonen, en de klant en het team gingen akkoord.

---

## 4. Wat liep er mis, en hoe loste ik het op?

**De melding "geen projecten" stond altijd zichtbaar.**
De filter op de projectenpagina heeft een lege staat ("Geen projecten in deze categorie") met een knop om alles terug te tonen. Die melding stond er ook als alle projecten zichtbaar waren. De CSS-regel `display: grid` won van het HTML-attribuut `hidden`. Ik loste het op met één algemene regel `[hidden] { display: none !important; }` in `global.css`.

| Voor | Na |
|---|---|
| ![Voor](docs/verslag/voor-filter-leeg.jpg) | ![Na](docs/verslag/na-filter-leeg.jpg) |

**Horizontaal scrollen op gsm.** In verschillende schetsen schoof de pagina op 320 px opzij, door lange woorden en een grid met een vaste minimumbreedte. Ik loste het op met `min(100%, …)` in het grid, `overflow-wrap: anywhere` voor lange woorden zoals "B&B-reserveringssysteem", en `min-width: 0` op grid-items. Op de eindsite is de pagina op 320 px en bij 200 % zoom nergens breder dan het scherm.

**Losse waarden in media queries.** Mijn controle `npm run check:tokens` vond 9 losse waarden buiten `tokens.css`. 6 daarvan waren `@media (min-width: 52rem)`, omdat een CSS-variabele niet werkt in een media query. Ik loste het op met `@custom-media --wide` in `tokens.css` en een PostCSS-plugin. Nu staat ook het breakpoint bij de tokens, en geeft de controle 0 treffers.

**Foutmeldingen in het formulier.** Als je het formulier leeg verstuurt, krijg je een samenvatting bovenaan. Elk veld krijgt zijn eigen fout met hoe je het oplost, en de focus springt naar het eerste foute veld.

![Formulier met fouten](docs/verslag/eind-contact-fout.jpg)

**Test met iemand anders.**
_(Wesley: laat een of twee mensen de belangrijkste taak doen zonder te helpen, bijvoorbeeld "zoek een project waar Wesley front-end deed en stuur hem een bericht". Noteer wat je zag en wat je aanpaste.)_

---

## Gebruikte tools en modellen

| Tool | Model | Waarvoor |
|---|---|---|
| Claude (Claude Code, in een project in de Claude-app) | Claude Opus 5.5 | De opdracht en slides doornemen. Inhoud uit mijn vorige portfolio halen. content.md en AGENTS.md opstellen. De 15 richtingen als HTML-schetsen maken. De Astro-site bouwen. De Engelse vertaling. Screenshots maken met Playwright. Een eerste versie van dit verslag. |
| Astro | – | Statische site |
| Netlify | – | Hosting en contactformulier (Netlify Forms) |
| Fontsource | – | Bricolage Grotesque, Geist en Instrument Serif, open source en zelf gehost |

**Bronnen:**
- Teksten komen uit mijn vorige portfolio (portfoliowesleysw.netlify.app), in mijn eigen stem herschreven.
- Voorbeeldsites voor de sfeer van ronde 4: de Webflow-template "Daynight portfolio" en perryw-2023.webflow.io. Er is niets van overgenomen.
- Projectbeelden komen uit mijn vorige portfolio: eigen screenshots en foto's van de projecten. Feest op Tafel staat erop met akkoord van de klant en het team.
