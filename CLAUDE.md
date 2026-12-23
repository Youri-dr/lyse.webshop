# lyse studio: projectbriefing voor de webshop

Dit document is de volledige context voor het bouwen van de webshop van **lyse studio**. Lees het helemaal voordat je iets bouwt. Werk in het Nederlands, werk stap voor stap, en **benoem onduidelijkheden in plaats van ze zelf in te vullen**.

---

## 1. Wat is lyse studio

- **Merk:** lyse studio, een rustig, Scandinavisch-minimalistisch merk voor mooie dingen in huis.
- **Eerste product:** **wasparfum**. Een geconcentreerde geur die je bij de was doet (in het bakje van de wasverzachter, 10–20 ml per wasbeurt). Je was ruikt er dagen naar.
- **Later uit te breiden** met andere huisgeur in dezelfde geurfamilies (geurstokjes, interieurspray). Het merk is bewust breder dan alleen wasparfum.
- **Eigenaar:** Youri. Doet dit naast een fulltime baan. Koopt zelf in, houdt zelf voorraad en verstuurt zelf, alleen in Nederland.
- **Platform:** Shopify, met het thema in GitHub.

## 2. Bedrijfsmodel

- **Start als dealer** van bestaande wasparfummerken. Later eventueel overstappen op een eigen wasparfum (white label) voor een hogere marge.
- **Mogelijke merken** (nog niet gekozen, dealervoorwaarden nog niet bekend):
  - **B&B Italiaans Wasparfum**: Nederlands familiebedrijf uit Blokker, adviesprijs €9,95 per 250 ml, in te kopen via Faire.
  - **Horomia**: Italiaans, op basis van etherische oliën, adviesprijs €16,95 per 250 ml, €25,95 per 500 ml, cadeaudoos €44,95.
  - **Le Essenze di Elda**, **Flowsteam**: Italiaans, middensegment.
- **Waarom wasparfum:** wordt verbruikt (terugkerende aankoop), geopend product wordt niet geretourneerd, groeiende vraag. In Google Trends (Nederland, 5 jaar) is de zoekinteresse ongeveer verdubbeld, gestaag en zonder hype-piek.
- **Groei:** organisch (vindbaarheid in Google, social media), niet primair via betaalde advertenties.
- **Concurrentie:** grote webshops (bijv. De Online Drogist) verkopen dezelfde merken al rond de adviesprijs, met gratis verzending vanaf €25. Concurreren op prijs kan niet. **Onderscheid zit in beleving, advies en gemak.**

## 3. Hoe de webshop zich onderscheidt

1. **Geurquiz:** 3 vragen ("fris, bloemig of warm?", enz.) die naar 2–3 passende geuren leiden. Lost het grootste probleem op: je kunt online niet ruiken.
2. **Proefsets:** 4 kleine flesjes als instap. Wie een proefset koopt, krijgt korting op een grote fles.
3. **Geur als sfeer:** elke geur beschreven als een moment ("zondagochtend met verse lakens"), niet als een lijst geurnoten.
4. **Abonnement:** rekenhulp ("hoeveel wassen per week?" → "je fles is over 6 weken leeg") en automatisch opnieuw bezorgen. Via Shopify Subscriptions.
5. **Blog als vraagbaak (SEO):** artikelen als "Wasparfum of wasverzachter?", "Hoe lang blijft wasparfum ruiken?", "Wasparfum bij een gevoelige huid", "Hoeveel dop per was?", en eerlijke vergelijkingen tussen merken.
6. **Hele huis in één geur:** later huisgeur in dezelfde geurfamilies als cross-sell.
7. **Bij elke bestelling** een gratis proefflesje van een andere geur.

## 4. Merkidentiteit

### Naam
- *Lyse* is Noors voor "licht, helder, opklaren". Het moment waarop het licht wordt: rust, frisheid, een schoon begin.
- Altijd in **kleine letters**: lyse studio. Uitspraak "lie-se studio".

### Toon
- Rustig, zintuiglijk, kort en eerlijk. Geen superlatieven, geen uitroeptekens. Aanspreekvorm: **je**, niet u.
- Knoppen: "Kies je geur", "In winkelmand", "Ontdek de proefset".

### Logo
- **Woordmerk:** "lyse" in Jost 400 (groot), daaronder "studio" in Jost 300, klein, letterafstand 0.5em. Kleur antraciet op licht, ivoor op donker.
- **Beeldmerk:** de opkomende zon. Een zon die net boven een lijn uitkomt. Standaard in lavendel.
- **Combinaties:** primair (beeldmerk links van woordmerk: header, mail), gestapeld (beeldmerk boven woordmerk: etiket, social), beeldmerk los (favicon, profielfoto).
- **Regels:** vrije ruimte rond het logo minstens de hoogte van de zon; beeldmerk nooit kleiner dan 16 px; alleen in lavendel, antraciet of ivoor; op een lavendel vlak in antraciet.

Beeldmerk-SVG (64 × 64):
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M18.6 38 A14 14 0 1 1 45.4 38 Z" fill="#8C7BC4"/><rect x="10" y="42" width="44" height="3" rx="1.5" fill="#8C7BC4"/></svg>
```

Favicon-SVG (dikkere lijnen voor 16–64 px):
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#8C7BC4"/><path d="M15.5 37 A17.5 17.5 0 1 1 48.5 37 Z" fill="#2F2F32"/><rect x="8" y="42" width="48" height="6.5" rx="3.25" fill="#2F2F32"/></svg>
```

### Kleuren

| Token | Hex | Gebruik |
|---|---|---|
| `wit` | `#FAF8F4` | paginaachtergrond (gebroken wit, voor meer contrast) |
| `ivoor` | `#F4EEE3` | zachte vlakken |
| `zand` | `#EAE0CF` | kaarten, productblokken, footer |
| `antraciet` | `#2F2F32` | koppen en lopende tekst, donkere vlakken |
| `inkt-zacht` | `#5E5249` | secundaire tekst, bijschriften |
| `taupe` | `#9E8D7F` | decoratief: lijnen en randen, nooit tekst |
| `taupe-licht` | `#B9AA9C` | zachte vlakken, kleine tekst op antraciet |
| `lijn` | `#D8CDBB` | haarlijnen, randen van invoervelden |
| `lavendel` | `#8C7BC4` | **accentkleur**: beeldmerk, iconen, grote vlakken |
| `lavendel-diep` | `#5E4FA2` | knoppen en links |
| `lavendel-zacht` | `#E6E0F3` | meldingen, badges |

- **Verdeling:** ±70% gebroken wit (met zand voor kaarten), ±20% antraciet (tekst en donkere vlakken zoals proefset en footer), ±10% lavendel (knoppen en accenten).
- **Kleurritme van blokken:** de achtergrond verandert alleen als het onderwerp verandert. Verwante blokken delen wit of ivoor, met halve tussenruimte. Lavendel voor het keuzeblok (quiz), donker voor de proefset. Staat de proefset direct boven de donkere footer, dan lavendel. Zand alleen voor kaarten, niet als achtergrond van een blok.
- **Contrast:** `lavendel` op ivoor is 3,1:1. Alleen voor het beeldmerk, iconen en tekst vanaf 24 px. Knoppen en links in `lavendel-diep` (5,8:1) met ivoor tekst.

### Typografie
Eén lettertype: **Jost** (Google Fonts). Hoogste gewicht 400, nooit vet. Enige uitzondering: de resterende besteltijd bij het verzendmoment ("Nog 4 uur 43 min.") in 500, op verzoek van Youri.

| Stijl | Grootte / regelhoogte | Gewicht | Gebruik |
|---|---|---|---|
| display | 56 / 60 | 300 | grote koppen op de homepage |
| kop-1 | 36 / 42 | 400 | paginatitels |
| kop-2 | 24 / 30 | 400 | sectiekoppen, productnamen |
| body | 16 / 26 | 400 | lopende tekst |
| klein | 13 / 20 | 400 | bijschriften, prijsinfo |
| label | 11 / 16 | 400 | labels in hoofdletters, letterafstand 0.2em |

### Ruimte en vorm
- Ruimte: 4, 8, 16, 24, 40, 64 px. Tussen secties 64 px. Veel witruimte.
- Hoeken: 4 px (velden), 6 px (kaarten, knoppen), 12 px (favicon, grote beelden), 999 px (pillen).
- Haarlijnen in plaats van schaduwen. Geen verlopen, geen schaduwen.

### Beeldtaal
Natuurlijk ochtendlicht, witte of zandkleurige stoffen, linnen, hout. Rustige composities met veel lege ruimte. Een vleugje lavendel in beeld. Geen stockfoto's met lachende modellen.

### Iconen
Dunne lijniconen (1,5 px), afgeronde uiteinden, in antraciet of lavendel. Geen gevulde iconen, geen emoji.

## 5. Technische opzet

- **Repository:** `Youri-dr/lyse.webshop` (bevat nu alleen een README).
- **Shopify GitHub-koppeling:** werkt twee kanten op. Wijzigingen in de thema-editor van Shopify komen als commit terug in GitHub.
- **Branches:**
  - `main` = het live thema.
  - `dev` = gekoppeld aan een tweede, niet-gepubliceerd thema om te bouwen en testen.
  - Pas naar `main` als iets af en getest is.
- **Let op conflicten:** bewerk niet tegelijk in de thema-editor en in de code hetzelfde bestand, vooral `config/settings_data.json` en `templates/*.json`.
- **Lokaal ontwikkelen:** Shopify CLI, `shopify theme dev` voor een live voorbeeld.
- **Basis:** het gratis Shopify-thema **Dawn**, niet vanaf nul bouwen. Verwijder wat niet nodig is, voeg de eigen stijl toe.
- **Taal:** winkel en alle teksten in het Nederlands.

### Kleuren als CSS-variabelen
Eén plek voor alle merkwaarden, bijvoorbeeld bovenaan `assets/base.css`. Gebruik daarna overal deze variabelen in plaats van losse kleurcodes:
```css
:root {
  --wit: #FAF8F4; --ivoor: #F4EEE3; --zand: #EAE0CF; --antraciet: #2F2F32;
  --inkt-zacht: #5E5249; --taupe: #9E8D7F; --taupe-licht: #B9AA9C; --lijn: #D8CDBB;
  --lavendel: #8C7BC4; --lavendel-diep: #5E4FA2; --lavendel-zacht: #E6E0F3;
  --radius-s: 4px; --radius-m: 6px; --radius-l: 12px;
  --ruimte-1: 4px; --ruimte-2: 8px; --ruimte-3: 16px; --ruimte-4: 24px; --ruimte-5: 40px; --ruimte-6: 64px;
  --font-sans: "Jost", system-ui, sans-serif;
}
```

### Pagina's (klein houden)
Homepage, product, collectie, winkelmand, "over ons", blog (+ artikel), juridische pagina's (algemene voorwaarden, privacy, retour en herroeping, verzending).

### Eigen secties (met schema, zodat ze in de editor aan te passen zijn)
1. **Geurquiz**: 3 vragen → 2–3 geuradviezen met link naar product.
2. **Geurfamilies**: per familie een kleurvlak, sfeerbeschrijving en de bijbehorende geuren.
3. **Proefset-blok**: proefset als instap, met de korting op een grote fles.
4. **Hoe gebruik je het**: 3 stappen met lijniconen.
5. **Veelgestelde vragen**: uitklapbaar (goed voor Google).
6. **Abonnement-rekenhulp**: wassen per week → hoe lang een fles meegaat.

### Productpagina (belangrijkste pagina)
Bovenaan: foto, naam, geur als sfeer, prijs, keuze eenmalig of abonnement, knop in `lavendel-diep`. Daaronder: hoe gebruik je het, reviews, veelgestelde vragen, proefset als alternatief.

### Header en footer
- Header: primair logo links, menu rechts, achtergrond ivoor.
- Knoppen: `lavendel-diep` met ivoor tekst, `radius-m`. Tweede knop: rand in antraciet, transparant.
- Productkaarten: zand vlak, productfoto, naam in kop-2, prijs in body.

### Kwaliteit
- **Mobiel eerst**, het meeste bezoek komt van telefoons.
- **Snel:** weinig apps; afbeeldingen via `image_url` met `widths` en `sizes`; één lettertype.
- **Toegankelijk:** tekstcontrast minstens 4,5:1, echte `<button>` en `<a>`-elementen, labels bij velden, alt-teksten.
- **Rustig:** geen animaties behalve een zachte fade.

## 6. Ontwerpbronnen (in Claude)

- Ontwerpboek (design system) lyse studio: https://claude.ai/artifact/TA6yuhN8kJCWb9QiNUKrWJ
- Ontwerpcanvas met logovarianten, beeldmerken en accentkleuren: https://claude.ai/artifact/BMUdxWr42RCZAgvYq8nohr

## 7. Nog open

- Welke wasparfummerk(en), en de dealervoorwaarden (marge, minimale bestelling, online verkopen toegestaan).
- Prijzen, assortiment en geurnamen.
- Productfoto's en vaste fotostijl.
- Domeinnaam (bijv. lysestudio.nl): nog niet gecontroleerd.
- Merkencheck "LYSE" in TMview (klassen 3, 20, 24, 35): er bestaat een groot Noors energiebedrijf met de naam Lyse (andere branche).
- KvK-inschrijving, zakelijk e-mailadres.
- Faire vraagt voor online winkels om een live website en een actief zakelijk social-media-account met posts, prijzen en reacties. De webshop moet dus eerst live staan voordat merken worden benaderd.

## 8. Voorgestelde eerste stappen

1. Dawn in de repository zetten op een `dev`-branch, en die koppelen aan een niet-gepubliceerd thema.
2. De CSS-variabelen toevoegen en Jost als lettertype instellen.
3. Header, footer, knoppen en productkaart in de huisstijl zetten.
4. Productpagina opbouwen volgens sectie 5.
5. Eigen secties bouwen: eerst de geurquiz en het proefset-blok.
6. Blogtemplate en de eerste artikelen voorbereiden.
