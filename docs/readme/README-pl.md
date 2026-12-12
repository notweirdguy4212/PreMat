# PreMat — Studio wnętrz

**Projektuj pomieszczenia w 3D. Dopasuj każdy detal.**

PreMat to przeglądarkowe studio projektowania wnętrz zbudowane w Three.js i Vite. Łączy proceduralny katalog mebli, edytowalny pokój 3D, zdjęcia referencyjne, pliki projektów i eksporty wysokiej rozdzielczości.

## Funkcje

Twórz pokoje z regulowanymi wymiarami, kolorami ścian i podłóg. Dodaj zdjęcie jako odniesienie wizualne; pojedyncze zdjęcie nie odtwarza ukrytej geometrii. Przeglądaj 1000 wariantów SKU z 20 modeli proceduralnych i 20 wykończeń. Przeciągaj meble, zaznaczaj, przesuwaj, obracaj, duplikuj i usuwaj. Cofaj i ponawiaj do 40 zmian. Zapisuj projekty `.premat.json`, przywracaj lokalny autosave i eksportuj PNG do 6K lub interaktywne sceny HTML5.

## Tryby studia

Orbita: obrót, powiększanie i przesuwanie. Plan: widok z góry. Elewacja: widok z przodu. Spacer: ruch W/A/S/D i myszą. Pomiar: kliknij dwa punkty podłogi, aby zmierzyć odległość w metrach. Oświetlenie: ciepłe światło lub światło dzienne. Prezentacja: ukrywa panele; Escape przywraca edycję.

## Instalacja

Python 3.10+ dla serwera statycznego; Node.js 20+ i npm dla Vite. Rozpakuj folder, uruchom `python3 server.py` (Windows: `py server.py`) i otwórz `http://127.0.0.1:4173`. Rozwój: `npm install`, `npm run dev`. Kontrola i build: `npm run check`, `npm run build`, `npm run preview`.

## Skróty

1 orbita · 2 plan · 3 elewacja · 4 spacer · 5 pomiar · L oświetlenie · P prezentacja · Ctrl/⌘+K polecenia · Ctrl/⌘+Z cofnij · Ctrl/⌘+Shift+Z ponów · Delete usuń · Escape zamknij.

## Projekty i eksport

Zapis projektu pobiera edytowalny plik JSON. Otwieranie projektu sprawdza format przed wczytaniem. Autosave korzysta z pamięci lokalnej przeglądarki; pobierz projekt, aby zachować kopię. PNG ma docelowo 6144 piksele szerokości, zależnie od GPU. HTML5 zawiera dane sceny i pobiera Three.js z CDN, więc wymaga internetu. Zdjęcia PNG/JPEG/WEBP do 30 MB.

## Rozwiązywanie problemów

Jeśli widok 3D jest pusty, włącz WebGL i zaktualizuj sterowniki grafiki. Jeśli moduły się nie ładują, sprawdź jsDelivr lub użyj Vite. Jeśli port 4173 jest zajęty, zwolnij go. Przy błędzie dużego PNG zamknij karty obciążające GPU. Pamięć lokalna może odrzucić duże zdjęcia; pobierz projekt.

## Informacja techniczna

Pokój i meble to proceduralne siatki Three.js. 1000 SKU to warianty wykończenia, skali i ceny 20 modeli, a nie 1000 osobnych plików GLB. Zdjęcie jest teksturą referencyjną; rekonstrukcja AI, import GLB/GLTF, połączony sklep i synchronizacja w chmurze nie są dostępne.

---

[English master guide](../../README.md) · PreMat Interior Studio 3.0.0
