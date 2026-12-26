# Blogartikelen

Concepten om in Shopify te plaatsen onder *Webwinkel > Blogberichten*. Toon: rustig, kort en eerlijk. Aanspreekvorm *je*. Geen superlatieven, geen uitroeptekens. Controleer feiten (vooral merk- en productinformatie) voordat je publiceert.

## Gedateerde reeks (1 november tot en met 21 december 2026)

| Datum | Artikel | Haakt in op |
|---|---|---|
| 4 nov | `2026-11-04-was-binnen-drogen.md` | Begin stookseizoen, was weer binnen |
| 18 nov | `2026-11-18-microplastics-geurparels.md` | EU-verbod op toegevoegde microplastics (volgende stappen 2028) |
| 25 nov | `2026-11-25-hoeveel-wasparfum-heb-je-nodig.md` | Black Friday (27 november) |
| 3 dec | `2026-12-03-geur-cadeau-geven.md` | Pakjesavond (5 december) en kerst |
| 21 dec | `2026-12-21-de-kortste-dag.md` | Kortste dag van het jaar, betekenis van *lyse* |
| 26 dec | `2026-12-26-gourmetlucht.md` | Kerst en oud en nieuw, gourmetten |

Elk bestand begint met een kop met gegevens (titel, datum, handle, tags, SEO-titel, SEO-omschrijving, samenvatting en een beeldidee). In de map `html/` staat dezelfde tekst als HTML, zonder de titel, klaar om te plakken.

### Eerst controleren

- **Microplastics (18 nov):** bronnen spreken elkaar tegen over het jaartal voor geurcapsules (2028 of 2029). Het artikel noemt daarom alleen 2028 voor was- en schoonmaakmiddelen. Controleer op kvk.nl ("Verbod op microplastics") of in Verordening (EU) 2023/2055, bijlage XVII, punt 78.
- **Links:** de proefset-links wijzen nu naar `/collections/all`. Vervang die door de echte productlink zodra de proefset een definitieve handle heeft. De quizlink `/#geurquiz` gaat naar de quiz op de homepage.
- **Cadeau (3 dec):** de link naar de verzendpagina werkt pas als je verzendbeleid ingevuld is (*Instellingen > Beleid*).

## Zo plaats je een artikel

1. *Webwinkel > Blogberichten > Blogbericht toevoegen.*
2. **Titel:** de `titel` uit het bestand.
3. **Inhoud:** klik in de editor op de knop `<>` (HTML tonen) en plak de inhoud van het bestand uit `html/`.
4. **Uittreksel:** de `samenvatting`.
5. **Afbeelding:** een eigen foto in de stijl van het `beeld`-idee. Vul de alt-tekst in.
6. **Zoekmachinevermelding bewerken:** `seo_titel`, `seo_omschrijving` en als URL de `handle`.
7. **Tags:** de `tags`. Shopify zet tags op alfabetische volgorde. De eerste daarvan verschijnt als onderwerp op de kaart en boven het artikel. Houd het bij een paar vaste onderwerpen (Seizoen, Gebruik, Actueel, Over lyse), dan blijft het filter op de blogpagina overzichtelijk.
8. **Zichtbaarheid:** kies *Zichtbaar* en stel de datum in op de `datum` uit het bestand. Controleer na het opslaan of de juiste datum op de blogpagina staat.

## Basis van de vraagbaak (eerst plaatsen)

Vragen die mensen het hele jaar door stellen. Verdeeld over 4 november, 18 november, 2 december en 14 december 2026. Ze linken naar elkaar via `/blogs/vraagbaak/...`, de URL-naam van de blog in Shopify. Alle vier staan sinds 26 december 2026 in Shopify, met foto. Pas je daar iets aan, dan loopt dit bestand niet vanzelf mee.

1. `wasparfum-of-wasverzachter.md`
2. `hoeveel-dop-per-was.md`
3. `hoe-lang-blijft-wasparfum-ruiken.md`
4. `wasparfum-gevoelige-huid.md` (nalezen met het etiket van het gekozen merk erbij)

In `html/` staan dezelfde namen met `.html`.
