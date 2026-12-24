# Quizuitslag en laadscherm

- Titel, vragen, laadscherm en uitslag liggen in één raster. Titel is onzichtbaar bij laden en uitslag, zijn ruimte blijft.
- Vanaf 990 px telt de uitslag niet mee voor de hoogte (`contain: size`): vak even hoog als bij de vragen.
  Op telefoons groeit het vak mee (keuze Youri), zodat de beste match groot kan.
- Laadscherm: draaiende wasmachine, per antwoord een stuk was erbij, ongeveer 3,5 seconden. Eerdere versie met een fles vond Youri te druk. Intussen laden de productfoto's.
  Kleur aan het eind = familie van de beste match. Bij 'minder beweging' direct naar de uitslag.
- 'Past bij jouw keuzes' noemt alleen antwoorden waarvan de tag echt bij het product staat.
- Kaarten in gebroken wit, gelijk aan de achtergrond van de productfoto's.
- Getest op 360, 390, 768, 1000 en 1440 px in een lokale voorvertoning, niet in Shopify zelf.
- Verandert de hoogte (vooral telefoon), dan groeit of krimpt het vak in 0,6 seconde. Volgorde: laadscherm op gewone grootte, vak groeit, dan pas de uitslag. Bij 'minder beweging' direct.
- Geurtonen bij hoveren op alle drie de kaarten met noot-tags. Op aanraakschermen vast onder de tekst van de beste match.
- Tegen onrust: vragen lopen in elkaar over, laadscherm vervaagt vóór de uitslag, foto's zijn eerst geladen, en de pagina scrollt hooguit één keer.
