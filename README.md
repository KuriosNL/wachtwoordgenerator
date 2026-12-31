# Wachtwoordgenerator

**[Open de app](https://kuriosnl.github.io/wachtwoordgenerator/)**

```
https://kuriosnl.github.io/wachtwoordgenerator/
```

[![Wachtwoordgenerator: sterke wachtwoorden van Nederlandse woorden](og.png)](https://kuriosnl.github.io/wachtwoordgenerator/)

## Wat doet de app?

De app maakt wachtwoorden van gewone Nederlandse woorden met streepjes ertussen en een getal erachter, bijvoorbeeld `Tuin-tocht-garnaal-ratel-52`. Dat is makkelijker te onthouden en over te typen dan een reeks willekeurige tekens.

- **Vernieuwen** maakt een nieuw wachtwoord.
- **Kopiëren**, of een tik op het wachtwoord, zet het op je klembord.
- **Hoofdletter** maakt de eerste letter groot of klein.
- **Vreemd teken** zet een teken als `!`, `?` of `#` achter het getal.
- **3 of 4 woorden**: kies hoe lang het wachtwoord is. Voor belangrijke accounts zijn 4 woorden beter.

Wissel je de hoofdletter, het teken of het aantal woorden, dan blijft de rest van het wachtwoord staan. Alleen **Vernieuwen** maakt alles nieuw.

Er zijn zes uiterlijken: Molennacht, Straatnaambord, Delfts blauw, Leesplank, Vertrekbord en Strak. De app onthoudt je keuzes.

## Op je iPhone of iPad

1. Open de app in Safari.
2. Tik op de deelknop.
3. Kies **Zet op beginscherm**.

Na de eerste keer openen werkt de app ook zonder internet.

## Privacy en veiligheid

- Wachtwoorden worden op je eigen toestel gemaakt, met de willekeurgenerator van de browser (`crypto.getRandomValues`).
- Wachtwoorden worden niet bewaard of verstuurd. Alleen je instellingen blijven op je toestel.
- De woordenlijst telt 4096 gangbare woorden en is openbaar. De sterkte komt van de willekeurige keuze, niet van geheime woorden.

## Techniek

Een statische webapp zonder framework of bouwstap: `index.html`, een service worker (`sw.js`) voor offline gebruik en een manifest. Gehost op GitHub Pages. Verhoog bij een wijziging de cacheversie in `sw.js`.

## Bronnen en licenties

- Woorden gecontroleerd met de [OpenTaal-woordenlijst](https://github.com/OpenTaal/opentaal-wordlist) (CC BY 3.0).
- Woorden gekozen op gebruiksfrequentie met [FrequencyWords](https://github.com/hermitdave/FrequencyWords) (CC BY-SA 4.0).
- Lettertypen: zie de `LICENSE`-bestanden.
