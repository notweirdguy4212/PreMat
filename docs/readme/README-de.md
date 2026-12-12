# PreMat — Interior Studio

**Gestalte Räume in 3D. Mach jedes Detail zu deinem.**

PreMat ist ein browserbasiertes Interior-Design-Studio mit Three.js und Vite. Es kombiniert einen prozeduralen Möbelkatalog, einen bearbeitbaren 3D-Raum, Fotoreferenzen, Projektdateien und hochauflösende Exporte.

## Funktionen

Erstelle Räume mit anpassbaren Maßen, Wandfarben und Bodenbelägen. Lade ein Foto als visuelle Referenz hoch; ein einzelnes Foto rekonstruiert keine verborgene Geometrie. Durchsuche 1.000 SKU-Varianten aus 20 prozeduralen Modelltypen und 20 Oberflächen. Ziehe Möbel in den Raum, wähle sie aus, verschiebe, drehe, dupliziere oder lösche sie. Bis zu 40 Änderungen rückgängig machen oder wiederholen. Speichere `.premat.json`-Projekte, stelle lokale automatische Sicherungen wieder her und exportiere PNGs bis 6K oder interaktive HTML5-Szenen.

## Studio-Modi

Orbit: drehen, zoomen und verschieben. Grundriss: Draufsicht. Ansicht: Frontansicht. Rundgang: Bewegung mit W/A/S/D und Maus. Messen: zwei Bodenpunkte anklicken und Abstand in Metern messen. Licht: warmes Studio- oder Tageslicht. Präsentation: Bedienfelder ausblenden; Escape zum Beenden.

## Installation

Für den statischen Server ist Python 3.10+ erforderlich; für Vite Node.js 20+ und npm. Ordner entpacken, `python3 server.py` starten (Windows: `py server.py`) und `http://127.0.0.1:4173` öffnen. Entwicklung: `npm install`, `npm run dev`. Prüfung und Build: `npm run check`, `npm run build`, `npm run preview`.

## Tastenkürzel

1 Orbit · 2 Grundriss · 3 Ansicht · 4 Rundgang · 5 Messen · L Licht · P Präsentation · Strg/⌘+K Befehle · Strg/⌘+Z Rückgängig · Strg/⌘+Umschalt+Z Wiederholen · Entf Löschen · Escape Schließen.

## Projekte und Export

Projekt speichern lädt eine bearbeitbare JSON-Datei herunter. Beim Öffnen werden Format und Daten geprüft. Autosave verwendet den lokalen Browserspeicher; lade ein Projekt als dauerhafte Sicherung herunter. PNG zielt auf 6.144 Pixel Breite, begrenzt durch die GPU. HTML5 enthält die Szenendaten und lädt Three.js über ein CDN, benötigt also Internet. PNG/JPEG/WEBP-Fotos bis 30 MB.

## Fehlerbehebung

Bei leerer 3D-Ansicht WebGL aktivieren und Grafiktreiber aktualisieren. Wenn Module nicht laden, jsDelivr-Verbindung prüfen oder Vite verwenden. Ist Port 4173 belegt, den anderen Prozess beenden. Bei fehlgeschlagenem großem PNG GPU-intensive Tabs schließen. Lokaler Speicher kann große Fotos ablehnen; lade das Projekt herunter.

## Technischer Hinweis

Raum und Möbel sind prozedurale Three.js-Netze. Die 1.000 SKUs sind Finish-, Größen- und Preisvarianten von 20 Modellen, keine 1.000 separaten GLB-Dateien. Das Foto dient als Referenztextur; KI-Rekonstruktion, GLB/GLTF-Import, verbundener Shop und Cloud-Synchronisierung sind nicht enthalten.

---

[English master guide](../../README.md) · PreMat Interior Studio 3.0.0
