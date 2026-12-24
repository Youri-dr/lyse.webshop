# Draaiplateau (opening homepage)

- Nieuwe sectie `lyse-plateau` vervangt de hero bovenaan de homepage. De oude hero staat verborgen in de template.
- Beelden zijn vooraf gerenderd (vier flessen in een 3D-set) en staan als `assets/lyse-plateau-*.webp`:
  `r` = rustbeeld per geur, `f` = stap in de draai (40 per kwartslag), `w` = wiegende takken.
- Scherp tijdens het draaien: de achtergrond komt uit het rustbeeld, alleen het plateaudeel wordt per stap ververst.
  Rond stilstand op 1920 breed, midden in de draai op 1440. Nooit mengen tussen twee stappen.
- Eerst laadt alleen het rustbeeld. De draaibeelden volgen na het laden van de pagina; op telefoons alleen de
  kwartslagen naast de gekozen geur. Bij databesparing of 'minder beweging' blijft het bij een wissel zonder draai.
- Naam, prijs, maat en geurnoten komen uit het product. Volgorde van de geuren ligt vast in de beelden.
- Nieuwe geur of ander etiket: beelden opnieuw renderen en een nieuwe bestandsnaam gebruiken (cache).
- Kleur per geur alleen in deze banner, afwijking van de huisstijl op keuze van Youri.
- Open voor livegang: toestemming van Horomia voor beeld van hun flessen.
