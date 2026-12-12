# PreMat — Studio di interior design

**Progetta una stanza in 3D. Personalizza ogni dettaglio.**

PreMat è uno studio di interior design nel browser realizzato con Three.js e Vite. Riunisce un catalogo di arredi procedurali, una stanza 3D modificabile, foto di riferimento, progetti ed esportazioni ad alta risoluzione.

## Funzionalità

Crea stanze con dimensioni, pareti e pavimenti regolabili. Aggiungi una foto come riferimento visivo: una singola immagine non ricostruisce la geometria nascosta. Esplora 1.000 SKU generati da 20 modelli procedurali e 20 finiture. Trascina gli arredi, selezionali, spostali, ruotali, duplicali o eliminali. Annulla/ripristina fino a 40 modifiche. Salva progetti `.premat.json`, ripristina il salvataggio locale ed esporta PNG fino a 6K o scene HTML5 interattive.

## Modalità studio

Orbita: ruota, ingrandisci e sposta la vista. Pianta: vista dall’alto. Prospetto: vista frontale. Percorso: muoviti con W/A/S/D e mouse. Misura: seleziona due punti sul pavimento per misurare in metri. Illuminazione: luce calda o diurna. Presentazione: nasconde i pannelli; Esc per tornare.

## Installazione

Python 3.10+ per il server statico; Node.js 20+ e npm per Vite. Estrai la cartella, esegui `python3 server.py` (Windows: `py server.py`) e apri `http://127.0.0.1:4173`. Sviluppo: `npm install`, `npm run dev`. Controllo e build: `npm run check`, `npm run build`, `npm run preview`.

## Scorciatoie

1 orbita · 2 pianta · 3 prospetto · 4 percorso · 5 misura · L illuminazione · P presentazione · Ctrl/⌘+K comandi · Ctrl/⌘+Z annulla · Ctrl/⌘+Maiusc+Z ripristina · Canc elimina · Esc chiudi.

## Progetti ed esportazione

Salva progetto scarica un JSON modificabile. Apri progetto convalida formato e dati prima del caricamento. Il salvataggio automatico usa la memoria locale del browser; scarica il progetto per conservarne una copia. Il PNG punta a 6.144 pixel di larghezza, nei limiti della GPU. HTML5 include i dati della scena e carica Three.js da CDN, quindi richiede Internet. Foto PNG/JPEG/WEBP fino a 30 MB.

## Risoluzione dei problemi

Se la vista 3D è vuota, abilita WebGL e aggiorna i driver grafici. Se i moduli non si caricano, controlla jsDelivr o usa Vite. Se la porta 4173 è occupata, libera la porta. Se il PNG grande non riesce, chiudi le schede che usano molta GPU. La memoria locale può rifiutare foto grandi; scarica il progetto.

## Nota tecnica

Stanza e arredi sono mesh Three.js procedurali. I 1.000 SKU sono varianti di finitura, scala e prezzo di 20 modelli, non 1.000 file GLB separati. La foto è una texture di riferimento; ricostruzione IA, importazione GLB/GLTF, negozio collegato e sincronizzazione cloud non sono inclusi.

---

[English master guide](../../README.md) · PreMat Interior Studio 3.0.0
