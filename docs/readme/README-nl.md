# PreMat — Interieurstudio

**Ontwerp een kamer in 3D. Maak elk detail eigen.**

PreMat is een browsergebaseerde interieurstudio gebouwd met Three.js en Vite. De app combineert een procedurele meubelcatalogus, een bewerkbare 3D-kamer, fotoreferenties, projectbestanden en exports in hoge resolutie.

## Functies

Maak kamers met aanpasbare afmetingen, wandkleuren en vloeren. Voeg een foto toe als visuele referentie; één foto reconstrueert geen verborgen geometrie. Doorzoek 1.000 SKU-varianten uit 20 procedurele modellen en 20 afwerkingen. Sleep meubels naar de kamer, selecteer, verplaats, roteer, dupliceer of verwijder ze. Maak tot 40 wijzigingen ongedaan of opnieuw. Sla `.premat.json`-projecten op, herstel lokale autosaves en exporteer PNG tot 6K of interactieve HTML5-scènes.

## Studiomodi

Orbit: draai, zoom en verschuif. Plattegrond: bovenaanzicht. Aanzicht: vooraanzicht. Rondlopen: gebruik W/A/S/D en de muis. Meten: klik twee punten op de vloer voor de afstand in meters. Verlichting: warm studio- of daglicht. Presentatie: verberg de panelen; druk op Escape om terug te keren.

## Installatie

Python 3.10+ voor de statische server; Node.js 20+ en npm voor Vite. Pak de map uit, voer `python3 server.py` uit (Windows: `py server.py`) en open `http://127.0.0.1:4173`. Ontwikkeling: `npm install`, `npm run dev`. Controle en build: `npm run check`, `npm run build`, `npm run preview`.

## Sneltoetsen

1 orbit · 2 plattegrond · 3 aanzicht · 4 rondlopen · 5 meten · L verlichting · P presentatie · Ctrl/⌘+K opdrachten · Ctrl/⌘+Z ongedaan · Ctrl/⌘+Shift+Z opnieuw · Delete verwijderen · Escape sluiten.

## Projecten en export

Project opslaan downloadt een bewerkbaar JSON-bestand. Project openen controleert het formaat vóór het laden. Autosave gebruikt lokale browseropslag; download een project als blijvende kopie. PNG mikt op 6.144 pixels breed, begrensd door de GPU. HTML5 bevat de scènegegevens en laadt Three.js via een CDN, dus internet is nodig. PNG/JPEG/WEBP-foto’s tot 30 MB.

## Problemen oplossen

Is de 3D-weergave leeg, schakel WebGL in en werk grafische stuurprogramma’s bij. Laden modules niet, controleer jsDelivr of gebruik Vite. Is poort 4173 bezet, maak die vrij. Sluit GPU-intensieve tabbladen als een grote PNG-export mislukt. Lokale opslag kan grote foto’s weigeren; download het project.

## Technische notitie

Kamer en meubels zijn procedurele Three.js-meshes. De 1.000 SKU’s zijn afwerkings-, schaal- en prijsvarianten van 20 modellen, geen 1.000 afzonderlijke GLB-bestanden. De foto is een referentietextuur; AI-reconstructie, GLB/GLTF-import, gekoppelde winkel en cloudsynchronisatie zijn niet inbegrepen.

---

[English master guide](../../README.md) · PreMat Interior Studio 3.0.0
