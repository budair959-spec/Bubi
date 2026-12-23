# Anatomie bis ins Molekül

Interaktiver Anatomie-Atlas auf Deutsch. Auf ein Körperteil tippen, es wird groß, und dann stufenlos weiter hineinzoomen: vom Organ über Gewebe und Zelle bis zum Molekül.

- 3D-Körper mit 3.187 benannten Teilen in neun Ebenen (deutsch, meist auch lateinisch) und 705 Flächen für Ursprung und Ansatz der Muskeln
- Oberflächen je Gewebe (PBR), berechneter Faserverlauf der Muskeln, weiche Schatten, Umgebungsverdeckung
- Drei Qualitätsstufen, automatisch gewählt; feine Netze werden nachgeladen
- Prüfstand an jedem Teil: Maße geprüft, plausible Rekonstruktion oder vereinfacht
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
| `js/koerper.js` | 3D-Körper (three.js), Auswahl, Kamera, Qualitätsstufen |
| `js/netze.js` | Netze laden, entpacken, Normalen, Rundung |
| `js/stoffe.js` | Materialien und Shader der Gewebe |
| `js/mikro.js` | stufenloser Zoom durch verschachtelte Szenen |
| `js/szenen1.js`, `js/szenen2.js` | die gezeichneten Szenen mit Beschriftung |
| `js/organe.js` | Organe, Kurztexte, Zuordnung zu den Reisen |
| `daten/fotos.json`, `daten/fotos/` | echte Mikroskop-Fotos mit Nachweis |
| `daten/inhalt.json` | Texte, Größen und Quellen je Stufe |
| `daten/atlas.json` | Teilenamen und Aufbau des 3D-Modells |
| `daten/grund/` | einfache Netze für alle Ebenen (gzip, als Base64) |
| `daten/fein/` | feine Netze je Gruppe, werden bei Bedarf geladen |
| `werkzeuge/modell/` | baut `daten/` aus dem Quellmodell (`alles.sh`) und prüft es (`pruefen.py`, Ergebnis in `pruefung.json`) |
| `werkzeuge/` | Skripte und Recherche, aus denen `daten/` entstanden ist |

## Lizenzen

- 3D-Modell und Teilenamen in `daten/atlas.json`, `daten/grund/`, `daten/fein/`: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Grundlage ist [Z-Anatomy](https://www.z-anatomy.com/) (CC BY-SA 4.0) auf Basis von BodyParts3D, © The Database Center for Life Science (CC BY 4.0), in der Zusammenstellung von [Svitylo](https://github.com/authorOd/3d-anatomy-atlas) (npm `@authorod/svitylo-3d-anatomy-data` 1.2.0). Nieren und Harnleiter: Human Reference Atlas (CC BY 4.0). Ohr: OpenEar (CC BY 4.0). Hirnrinde: Brain for Blender (CC BY-SA). Vollständige Nachweise: `daten/HERKUNFT-3D.md`. Der Lizenz-Audit der Quelle ist laut Quelle noch offen.
- Eigene Änderungen am Modell: Seitenfehler berichtigt, deutsche Namen ergänzt, vertauschte Ursprungs- und Ansatzflächen nach Gray's Anatomy (1918) getauscht, zehn Nervenpaare auf veröffentlichte Querschnitte verdickt, Muskelfaserverlauf und Verdeckung berechnet, Farben angepasst.
- Oberfläche am Körper (`js/stoffe.js`): Fett am Herzen, feine Äderchen und Maserung sind berechnet und keine benannten Strukturen. Umschaltbar auf Lehrfarben.
- Mikroskop-Fotos: Wikimedia Commons und CC-BY-Artikel aus PubMed Central. Urheber, Lizenz und Link je Foto stehen in `daten/fotos.json` und in der App.
- three.js: MIT, siehe `lib/three-LICENSE`.

Zum Lernen gedacht, nicht für Diagnosen. Die Mikroskop-Bilder sind Schemata. Kein Teil des 3D-Modells wurde von einer Fachperson einzeln abgenommen. Texte und Übersetzungen stammen aus einer KI-Recherche und sind nicht fachlich geprüft.
