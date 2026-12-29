# Flutlicht – Fußball-Quiz

Ein Fußball-Quiz im Pixel-Art-Stil, mit einem animierten Stadion bei Nacht.
Jede Frage ist ein Angriff, und jede Antwortstufe endet mit einer eigenen Szene. Je höher der Marktwert, desto mehr
Flutlichter gehen an.
Es braucht kein Build-Werkzeug und keine Installation: reines HTML, CSS und JavaScript.

## Tagesquiz und freies Spiel

- **Tagesquiz**: Die vier Umfrage-Modi haben jeden Tag fünf neue Fragen, für alle Spieler dieselben. Jeder Modus
  ist nur einmal am Tag spielbar, der Tag wechselt um Mitternacht deutscher Zeit. Wer die Seite
  mittendrin verlässt, macht bei derselben Frage weiter, die Uhr läuft aber durch.
- **Freies Spiel**: zufällige Fragen, so oft man will. Die Fragen des heutigen Tagesquiz fehlen dort.

Die Auswahl wird im Browser aus dem Datum berechnet (`js/tagesquiz.js`), einen Server braucht es nicht.
Jeder Modus nimmt die Fragen, die am längsten nicht dran waren, und keine Frage kommt am selben Tag in zwei
Modi vor. Wer die Fragen-Dateien ändert, ändert damit auch die Auswahl der Tagesquiz. Der Spielstand liegt nur
in `localStorage`, in einem anderen Browser kann man also erneut spielen.

## Spielarten

Derzeit gibt es 192 Wissensfragen, 119 Spieler im Karrierepfad und 56 Umfrage-Fragen mit zusammen über
1.200 Antworten. Die Angaben zur Zahl der Fragen gelten für das freie Spiel, im Tagesquiz sind es immer fünf.

- **Selbst antworten**, die Umfrage-Modi (freie Antwort, 5 Fragen, 30 Sekunden pro Frage)
  - *Häufigste*: Je öfter eine Antwort gegeben wird, desto höher der Marktwert.
  - *Seltenste*: Die seltenste gültige Antwort gewinnt.
  - *Älteste* / *Neueste*: Die früheste bzw. jüngste Jahreszahl gewinnt.
- **Spieler erraten**, der *Karrierepfad* (5 Spieler, 45 Sekunden pro Spieler): Die Vereine eines Spielers erscheinen
  nach und nach. Wer ihn früher erkennt, bekommt mehr. Zwei leichte, zwei mittlere, ein schwerer Spieler.
- **Aus vier wählen**, das Wissensquiz (Multiple Choice, 7 Fragen, 20 Sekunden pro Frage) in den Kategorien
  Bundesliga, WM & EM, Legenden, Europa und Zufallsmix.

Gewertet wird als Transfer-Marktwert: 1 Punkt = 250.000 €, also bis zu 25 Mio. € pro Frage.

## Szenen je Antwortstufe

| Stufe im Code | Szene | Anzeigetafel |
| --- | --- | --- |
| `perfekt` | Fallrückzieher in den Winkel, Mannschaftsjubel, La Ola | Traumtor! |
| `stark` | Gewaltschuss mit Feuerschweif, Kniejubel | Hammer-Tor! |
| `gut` | Lupfer über den herauslaufenden Torwart | Frech gelupft! |
| `knapp` | Latte, dann Abstauber | Abgestaubt! |
| `schwach` | Pfosten, der Ball springt zurück | Pfosten! |
| `daneben` | Flugparade | Gehalten! |
| `aus` (Zeit um) | Grätsche eines Verteidigers | Zeit ist um! |

Bei ungültigen Eingaben hebt der Linienrichter die Fahne, die Uhr läuft weiter. Die Szenen stehen in
`js/stadion.js` (`SZENEN`), die passenden Klänge in `js/ton.js`.

## Aufbau

```
index.html            Seitengerüst: Stadion, Anzeigetafel, Spielfläche, Skripte
css/style.css         Farben, Schriften, Anzeigetafel, Menü, Vitrine, Ergebnisbildschirm
js/fragen-quiz.js     Fragen des Wissensquiz (Konstante Q)
js/fragen-umfrage.js  Fragen der Umfrage-Modi (Konstante SV)
js/fragen-karriere.js Spieler und Stationen für den Karrierepfad (Konstante KP)
js/tagesquiz.js       Tagesauswahl, Spielstand des Tages und Serie (Konstante Tagesquiz)
js/spiel.js           Spiellogik: Antworterkennung, Wertung, Menü, Bildschirme, Tastatur
js/ton.js             8-Bit-Töne (Konstante Ton), anfangs ausgeschaltet
js/stadion.js         Das animierte Pixel-Stadion über die ganze Seite (Konstante Stadion)
```

Die Skripte werden in dieser Reihenfolge geladen: zuerst die drei Fragen-Dateien,
dann `tagesquiz.js`, `ton.js` und `stadion.js`, zuletzt `spiel.js`, das alle anderen benutzt.

## Starten

Die Seite lädt ihre Skripte als eigene Dateien. Manche Browser blockieren das, wenn man
`index.html` per Doppelklick öffnet. Am zuverlässigsten startest du einen kleinen
lokalen Server im Projektordner:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Danach im Browser `http://127.0.0.1:8765` öffnen.

### Hosten mit GitHub Pages

Das Projekt ist eine statische Seite. Unter *Settings → Pages* den Branch `main` und den
Ordner `/ (root)` wählen, dann ist das Spiel unter `https://<nutzer>.github.io/<repo>/`
erreichbar.

## Fragen ergänzen

### Wissensquiz (`js/fragen-quiz.js`)

Jede Frage ist ein Array aus Frage, vier Antworten und einem Fakt. **Die richtige Antwort
steht immer an erster Stelle**, die Reihenfolge wird im Spiel gemischt:

```js
["Wer erzielte das erste Tor der Bundesliga-Geschichte?",
 ["Timo Konietzka","Uwe Seeler","Lothar Emmerich","Rudi Brunnenmeier"],
 "Der Dortmunder traf am 24. August 1963 nach 58 Sekunden in Bremen."],
```

### Umfrage-Modi (`js/fragen-umfrage.js`)

```js
{id:'tuchel-stationen',            // eindeutige ID der Frage
 q:"Nenne eine Profimannschaft, …", // Fragetext
 p:1,                              // optional: Personen, der Nachname allein zählt auch
 h:"Es zählt das Jahr …",          // optional: was die Jahreszahl bedeutet
 a:["Borussia Dortmund|80|2015|dortmund;bvb", …]}
```

Jede Antwort hat das Format `Name|Bekanntheit|Jahr|Alias;Alias`:

- **Bekanntheit** (1–100) schätzt, wie oft Fußballfans diese Antwort geben. Daraus ergeben sich
  Prozente und Marktwert in *Häufigste* und *Seltenste*.
- **Jahr** ist nötig, damit die Frage in *Älteste* und *Neueste* vorkommt. Ohne Jahr bei
  allen Antworten erscheint die Frage nur in *Häufigste* und *Seltenste*.
- **Aliase** sind weitere Schreibweisen. Groß- und Kleinschreibung, Akzente und Umlaute
  (ä = ae) werden ignoriert, und kleine Tippfehler toleriert das Spiel.

Mit `x:['rb leipzig']` lassen sich Eingaben ausdrücklich ablehnen, die einer gültigen Antwort zu ähnlich sind.

Nur Antworten aus der Liste werden akzeptiert. Fehlt eine richtige Antwort, lehnt das
Spiel sie ab.

### Karrierepfad (`js/fragen-karriere.js`)

```js
{n:"Toni Kroos",l:1,s:["2007–2014|FC Bayern München","2009–2010|Bayer 04 Leverkusen","2014–2024|Real Madrid"]},
```

`l` ist die Schwierigkeit (1 leicht bis 3 schwer), `al` optional weitere Schreibweisen, mit `;` getrennt. Der Nachname
zählt immer. Die Stationen stammen aus der deutschsprachigen Wikipedia (Stand Dezember 2026), Reserveteams fehlen.
Bei Spielern, die noch aktiv sind, muss man neue Wechsel von Hand nachtragen.

## Häufigkeiten

Wie oft eine Antwort gegeben wird, ist eine Schätzung: der Wert *Bekanntheit* jeder
Antwort in `js/fragen-umfrage.js`. Es gibt keine Datenbank und keinen Server. Bestwerte
speichert der Browser in `localStorage`.

## Schriften

Die Pixelschriften *Silkscreen*, *Jersey 15* und *Doto* kommen von Google Fonts. Ohne
Internet nutzt die Seite Ersatzschriften und funktioniert genauso.
