# Draaiende fles en geurtonen op de productkaart

- Bij hoveren (muis) of toetsenbordfocus draait de fles één keer rond. Geen effect op aanraakschermen of bij 'minder beweging'.
- Koppeling: een video bij het product met `draai` in de alt-tekst. Geen video, dan de gewone foto.
- Het voorbeeldbeeld van de video is ook het stilstaande kaartbeeld, zodat de fles niet verspringt.
- Achtergrond van de video is `#FAF8F4`, gelijk aan de pagina.
- Geurtonen komen uit de tags `noot:...`; de kleurblokjes staan in `snippets/lyse-geurtonen.liquid`.
- Geldt voor `lyse-productkaart` (homepage) en `card-product` (collectie, zoeken, aanbevolen).
- Open: de achterkant van de fles is leeg, omdat alleen de voorkant van het etiket beschikbaar is.

## Productpagina
- De draaivideo staat niet meer als los beeld met speler in de galerij, de miniaturen of de vergroting. Hij ligt over de eerste foto en draait één keer bij hoveren.
- Voorwaarde: het eerste beeld van het product is een foto. Die foto hoort gelijk te zijn aan het eerste beeld van de video, anders verspringt de fles.
- Op aanraakschermen draait de eerste foto één keer vanzelf, zodra hij in beeld is. Productkaarten staan daar stil.
- Desktop: de foto schaalt mee met de schermhoogte (30 tot 52rem), miniaturen zijn 64 px en nootbeelden lager, zodat "Wat je ruikt" zonder scrollen in beeld staat vanaf ongeveer 780 px vensterhoogte.
