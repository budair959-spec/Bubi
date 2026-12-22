# Anatomie bis ins Molekül

Interaktiver Anatomie-Atlas auf Deutsch. Auf ein Körperteil tippen, es wird groß, und dann stufenlos weiter hineinzoomen: vom Organ über Gewebe und Zelle bis zum Molekül.

- 3D-Körper mit 1.657 benannten Teilen (deutsch, meist auch lateinisch)
- 13 Mikroskop-Reisen mit 46 beschrifteten, gezeichneten Szenen
- Suche, Quiz und Maßstab

## Starten

Die App braucht keinen Build-Schritt, nur einen kleinen Webserver:

```sh
python3 -m http.server 8000
```

Dann `http://localhost:8000` öffnen.

## Aufbau

| Ort | Inhalt |
|---|---|
| `js/koerper.js` | 3D-Körper (three.js), Auswahl, Kamera |
| `js/mikro.js` | stufenloser Zoom durch verschachtelte Szenen |
| `js/szenen1.js`, `js/szenen2.js` | die gezeichneten Szenen mit Beschriftung |
| `js/organe.js` | Organe, Kurztexte, Zuordnung zu den Reisen |
| `daten/fotos.json`, `daten/fotos/` | echte Mikroskop-Fotos mit Nachweis |
| `daten/inhalt.json` | Texte, Größen und Quellen je Stufe |
| `daten/atlas.json` | Teilenamen und Aufbau des 3D-Modells |
| `daten/skin.json`, `organs.json`, … | die 3D-Netze (Uint16, als Base64) |
| `werkzeuge/` | Skripte und Recherche, aus denen `daten/` entstanden ist |

## Lizenzen

- 3D-Modell: BodyParts3D, © The Database Center for Life Science, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Aufbereitet von [human-atlas](https://github.com/ashemag/human-atlas) und A Bússola MED (npm `abussola-med-models`), Hautoberfläche aus [open-anatomy-3d](https://github.com/MervinR07/open-anatomy-3d). Hier vereinfacht, umbenannt und umgefärbt. Die Lungenoberfläche ist aus Bronchialbaum und Umgebung berechnet und nicht Teil des Originals.
- Mikroskop-Fotos: Wikimedia Commons und CC-BY-Artikel aus PubMed Central. Urheber, Lizenz und Link je Foto stehen in `daten/fotos.json` und in der App.
- three.js: MIT, siehe `lib/three-LICENSE`.

Zum Lernen gedacht, nicht für Diagnosen. Die Mikroskop-Bilder sind Schemata. Texte und Übersetzungen stammen aus einer KI-Recherche und sind nicht fachlich geprüft.
