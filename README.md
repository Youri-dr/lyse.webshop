# lyse studio: Shopify-thema

Thema voor de webshop van **lyse studio**, gebouwd op [Dawn 16.2.0](https://github.com/Shopify/dawn) (licentie: `LICENSE-dawn.md`).
De volledige briefing staat in `CLAUDE.md`.

## Branches

- `main`: het live thema.
- `dev`: koppel dit aan een tweede, niet-gepubliceerd thema om te bouwen en te testen.

Bewerk niet tegelijk in de thema-editor en in de code hetzelfde bestand (vooral `config/settings_data.json` en `templates/*.json`).

## Lokaal werken

```bash
shopify theme dev --store <jouw-winkel>.myshopify.com
```

```bash
shopify theme check
```

## Wat is er anders dan Dawn

| Onderdeel | Waar |
|---|---|
| Merkvariabelen (kleuren, hoeken, ruimtes, lettertype) | bovenaan `assets/base.css` |
| Huisstijl over Dawn heen + eigen secties | `assets/lyse.css` |
| Kleurschema's, Jost, knoppen, kaarten, geen schaduwen | `config/settings_data.json` |
| Logo (beeldmerk + woordmerk, zonder afbeelding) | `snippets/lyse-logo.liquid` |
| Favicon | `assets/lyse-favicon.svg` |
| Lijniconen | `snippets/lyse-icoon.liquid` |
| Geurfamilies, proefflesje, rekenhulp | Thema-instellingen > **lyse studio** |

Weggehaald uit Dawn: slideshow, collage, video, multirow, collapsible content (vervangen door de eigen FAQ), quick order lists en alle talen behalve Nederlands en Engels.

### Kleurschema's

| Schema | Achtergrond | Gebruik |
|---|---|---|
| 1 | gebroken wit | standaard pagina, header |
| 2 | zand | productkaarten |
| 3 | antraciet | donkere vlakken: aankondigingsbalk, proefset, footer, 'zo werkt het' op de productpagina |
| 4 | lavendel-zacht | rekenhulp, meldingen |
| 5 | lavendel | alleen grote tekst (antraciet op lavendel is 3,6:1) |
| 6 | ivoor | zachte vlakken |

### Kleuren van de geurfamilies

De families hebben elk een eigen zacht kleurvlak: Ochtend `#E6E0F3` (lavendel-zacht), Tuin `#EFE3E1` (zacht roze), Bos `#DFE2D3` (salie) en Haard `#EAE0CF` (zand).
Roze en salie vallen bewust buiten het merkpalet; ze worden alleen gebruikt als vlak achter antraciet tekst. Aan te passen in Thema-instellingen > lyse studio.

### Eigen secties (allemaal aan te passen in de editor)

- **lyse: hero**: rustige opening met knop naar de quiz.
- **lyse: geurquiz**: 3 vragen, advies via producttags.
- **lyse: geurfamilies**: 4 families met kleurvlak, sfeer en geuren.
- **lyse: proefset**: proefset als instap, met knop *In winkelmand*.
- **lyse: hoe gebruik je het**: stappen met lijniconen.
- **lyse: veelgestelde vragen**: uitklapbaar, met FAQ-structuurdata voor Google.
- **lyse: testimonials**: echte reacties met naam, plaats, geur en sterren. Blokken met het vinkje *Dit is een voorbeeld* zijn alleen in de editor zichtbaar, nooit voor bezoekers. Gebruik alleen echte reacties, met toestemming.
- **lyse: video-carrousel**: horizontaal scrollbare video's die stil afspelen zodra ze in beeld zijn (tik = pauze). Upload korte clips (5 tot 15 seconden) via de editor. Zonder video's is de sectie onzichtbaar voor bezoekers.
- **Video's op de productpagina**: blok **lyse: video** in de productsectie. Ze staan op desktop onder de productfoto en op mobiel onder de koopknop. Kop en vorm stel je in bij de productsectie. De sectie **lyse: hoe gebruik je het** kan ook video-blokken bevatten (video's links, stappen rechts); zonder video's staan de stappen naast elkaar over de volle breedte.
- **Blog:** het overzicht toont het nieuwste artikel groot, de rest in kaarten, en filterknoppen per onderwerp (de tags van je artikelen). Label en intro stel je in bij de blogsectie. Onder elk artikel toont **lyse: meer artikelen** drie andere artikelen. Artikelteksten en een stappenplan staan in `docs/blog/`.
- **lyse: sfeerbeeld**: een brede foto met een korte zin ernaast, om de homepage rustig op te breken. Zonder foto ziet een bezoeker niets. De proefset heeft nu ook een eigen fotoplek ('Eigen foto'). Prompts om sfeerbeelden te laten maken staan in `docs/beelden/prompts-homepage.md`.
- **Kleurenritme homepage:** hero ivoor, geurquiz lavendel-zacht, families wit, sfeerbeeld zand, ervaringen wit, proefset antraciet, video's ivoor, zo werkt het wit, vragen zand. Zet twee blokken naast elkaar nooit in hetzelfde schema.
- **lyse: rekenhulp**: wassen per week naar aantal weken per fles. Staat voorlopig uit (verborgen in de editor).

Op de productpagina staan deze extra blokken:
- **gekozen door**: opvallende regel boven de productnaam, bijv. "Al gekozen door 1.200 mensen", met optioneel sterren. Klikt naar de ervaringen. Het getal vul je in het blok in of per product via het metaveld `custom.gekozen_door` (geheel getal of tekst). Leeg = niet tonen. Alleen echte cijfers gebruiken.
- **geur als sfeer**: familielabel en sfeerzin (`custom.sfeer`).
- **aankoopkeuze**: eenmalig of abonnement (verschijnt met Shopify Subscriptions).
- **vertrouwen**: direct onder de koopknop het gratis proefflesje, tot drie beloftes, de proefset als tweede keuze en de betaalmethodes.
- **details**: uitklapbaar *Zo gebruik je het*, *Ingrediënten en veiligheid* (metaveld `custom.ingredienten`, meerdere regels tekst) en *Verzending en retour*.
- **koopbalk onderin**: prijs en knop zodra de koopknop uit beeld is gescrold.
In de winkelmand kiest de klant een familie voor het **gratis proefflesje** (komt als notitie *Proefflesje* bij de bestelling).

## Zo richt je de winkel in

1. **Producttags.** Geef elk product tags, in kleine letters:
   - `familie:ochtend`, `familie:tuin`, `familie:bos` of `familie:haard`
   - `intensiteit:licht` of `intensiteit:uitgesproken`
   - `gebruik:linnen` en/of `gebruik:kleding`
2. **Sfeerzin.** Maak onder *Instellingen > Aangepaste gegevens > Producten* een metaveld `custom.sfeer` (tekst, één regel). Vul per product een moment in, bijv. *Zondagochtend met verse lakens*.
3. **Proefset.** Maak een product *Proefset* en kies het in de secties proefset en geurquiz.
4. **Korting na de proefset.** Maak onder *Kortingen* een code aan en stuur die mee (bijv. in de bevestigingsmail of op een kaartje in het pakket).
5. **Abonnement.** Installeer de app *Shopify Subscriptions* en maak een abonnementsplan voor de grote flessen. Het blok *eenmalig of abonnement* verschijnt dan vanzelf.
6. **Menu's.** *Hoofdmenu* (`main-menu`): Wasparfum, Proefset, Blog, Over ons. *Footer* (`footer`): Verzending, Retour en herroeping, Algemene voorwaarden, Privacy, Contact.
7. **Over ons.** Maak een pagina *Over ons* met sjabloon `page.over-ons`.
8. **Juridisch.** Vul onder *Instellingen > Beleid* de voorwaarden, privacy en retour in, en maak een pagina *Verzending*.
9. **Reviews.** Kies een reviews-app; die verschijnt in het app-blok onder *Hoe gebruik je het* op de productpagina.

Conceptartikelen voor de blog staan in `docs/blog/` (wordt door Shopify genegeerd).
- **lyse: onze geuren** (homepage): een rij productkaarten. Kies de producten in de editor.
- **Productpagina:**
  - De koopknop is altijd gevuld (lavendel-diep), ook naast de snelle afrekenknop.
  - Blok **lyse: verzendmoment**: stel de besteltijd en de verzenddagen in. Zet het blok uit als je op vakantie bent.
  - Bij twee of meer maten in ml krijgt de voordeligste maat automatisch het label "bespaar X% per was", uitgerekend uit je echte prijzen.

