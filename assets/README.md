# 🍔 Burger House – Bestell-App

Eine Bestell-Webseite für das fiktive Restaurant **Burger House**. Man stöbert durch die Speisekarte mit Burgern, Pizzen und Salaten, legt Gerichte in den Warenkorb und schließt eine (simulierte) Bestellung ab.

Das Projekt ist mit **reinem HTML, CSS und JavaScript** umgesetzt, ohne Frameworks, Bibliotheken oder Backend.

## Features

- **Speisekarte in drei Kategorien:** Burger, Pizza und Salate, jeweils mit Foto, Zutaten und Preis
- **Dynamisches Rendering:** Alle Gerichte kommen aus einer Datenquelle (`js/db.js`) und werden per Template-Funktionen in die Seite geschrieben
- **Warenkorb**
  - Gerichte hinzufügen, Menge mit `+` / `−` ändern oder ganz entfernen
  - Zähler am Warenkorb-Symbol zeigt die Anzahl der Artikel
  - Animiertes Ein- und Ausklappen
- **Preisberechnung:** Zwischensumme, Liefergebühr und Gesamtbetrag werden live berechnet
- **Liefern oder Abholen:** Umschalter im Warenkorb; bei Selbstabholung oder ab 25 € Bestellwert entfällt die Liefergebühr von 4,99 €
- **Bestellbestätigung:** Nach dem Kauf erscheint ein Bestätigungsdialog und der Warenkorb wird geleert
- **Responsive Design:** angepasstes Layout für Desktop und Mobilgeräte, inklusive eigener Navigationsleiste unten auf dem Smartphone

## Technologien

| Bereich | Umsetzung |
|---|---|
| Struktur | HTML5 (inkl. `<dialog>`-Element) |
| Gestaltung | CSS3 mit Custom Properties, Flexbox, Animationen und Media Queries |
| Logik | Vanilla JavaScript (ES6, Template Literals) |
| Schriften | [Arima](https://fonts.google.com/specimen/Arima) und [Palanquin](https://fonts.google.com/specimen/Palanquin), lokal eingebunden |

## Projekt starten

Es ist keine Installation nötig.

1. Repository klonen:
   ```bash
   git clone https://github.com/VaterGans/bestell-app.git
   ```
2. `index.html` im Browser öffnen

Alternativ lässt sich das Projekt in VS Code mit der Erweiterung **Live Server** starten.

## Projektstruktur

```
bestell-app/
├── index.html          # Seitengerüst
├── style.css           # Haupt-Stylesheet
├── styles/
│   ├── root.css        # Farbvariablen
│   └── fonts.css       # Schrift-Einbindung
├── script.js           # Logik: Warenkorb, Preisberechnung, Dialog
├── js/
│   ├── db.js           # Speisekarte (Kategorien, Gerichte, Preise, Zutaten)
│   └── templates.js    # HTML-Templates für Gerichte, Warenkorb und Rechnung
└── assets/
    ├── fonts/          # Arima, Palanquin, Palanquin Dark
    └── img/
        ├── photo/      # Fotos der Gerichte und Header-Bild
        └── pic/        # Logos, Icons, Favicon
```

## Speisekarte anpassen

Alle Gerichte stehen in `js/db.js`. Ein Eintrag sieht so aus:

```js
{
    "id": 12,
    "name": "All meat burger",
    "picture": "assets/img/photo/B_all-meat.jpg",
    "price": 15.90,
    "basic_ingredients": [
        { "name": "Beef", "choosen": true },
        { "name": "Bacon", "choosen": true }
    ],
    "inBasket": false,
    "quantity": 0
}
```

Die `id` ist zweistellig: Die erste Ziffer steht für die Kategorie (1 = Burger, 2 = Pizza, 3 = Salate), die zweite für die Position des Gerichts innerhalb der Kategorie. Neue Gerichte müssen diesem Schema folgen, damit der Warenkorb sie findet.

## Mögliche Erweiterungen

- Zusatzzutaten auswählen (die Datenstruktur `additional_ingredients` ist bereits angelegt)
- Warenkorb im `localStorage` speichern, damit er nach einem Neuladen erhalten bleibt
- Echte Bestellabwicklung mit Backend

## Hinweise

Dies ist ein Lernprojekt. Das Restaurant „Burger House“, die Bewertungen und die Bestellungen sind fiktiv; es werden keine echten Bestellungen ausgelöst.

Die Schriften Arima und Palanquin stehen unter der [SIL Open Font License](https://openfontlicense.org/).
