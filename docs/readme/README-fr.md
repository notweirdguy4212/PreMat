# PreMat — Studio de décoration intérieure

**Concevez une pièce en 3D. Personnalisez chaque détail.**

PreMat est un studio de décoration intérieure dans le navigateur, construit avec Three.js et Vite. Il réunit un catalogue de mobilier procédural, une pièce 3D modifiable, des photos de référence, des projets et des exports haute résolution.

## Fonctionnalités

Créez une pièce avec dimensions, murs et sol réglables. Ajoutez une photo comme référence visuelle ; une seule photo ne reconstruit pas la géométrie cachée. Parcourez 1 000 références SKU issues de 20 modèles procéduraux et 20 finitions. Faites glisser les meubles, sélectionnez-les, déplacez-les, pivotez-les, dupliquez-les ou supprimez-les. Annulez/rétablissez jusqu’à 40 modifications. Enregistrez des projets `.premat.json`, restaurez la sauvegarde locale et exportez des PNG jusqu’à 6K ou des scènes HTML5 interactives.

## Modes du studio

Orbite : rotation, zoom et panoramique. Plan : vue de dessus. Élévation : vue de face. Visite : déplacement avec W/A/S/D et souris. Mesure : cliquez deux points au sol pour mesurer en mètres. Éclairage : lumière chaude ou lumière du jour. Présentation : masque les panneaux ; Échap pour revenir.

## Installation

Python 3.10+ est requis pour le serveur statique ; Node.js 20+ et npm pour Vite. Extrayez le dossier, lancez `python3 server.py` (Windows : `py server.py`), puis ouvrez `http://127.0.0.1:4173`. Développement : `npm install`, `npm run dev`. Vérification et build : `npm run check`, `npm run build`, `npm run preview`.

## Raccourcis

1 orbite · 2 plan · 3 élévation · 4 visite · 5 mesure · L éclairage · P présentation · Ctrl/⌘+K commandes · Ctrl/⌘+Z annuler · Ctrl/⌘+Maj+Z rétablir · Suppr supprimer · Échap fermer.

## Projets et exports

Enregistrer le projet télécharge un fichier JSON modifiable. Ouvrir un projet valide son format avant chargement. La sauvegarde automatique utilise le stockage local du navigateur ; téléchargez un projet pour conserver une copie. Le PNG vise 6 144 pixels de large, selon les limites du GPU. Le HTML5 contient les données de la scène et charge Three.js depuis un CDN, donc nécessite Internet. Photos PNG/JPEG/WEBP jusqu’à 30 Mo.

## Dépannage

Si la vue 3D est vide, activez WebGL et mettez à jour les pilotes graphiques. Si les modules ne se chargent pas, vérifiez l’accès à jsDelivr ou utilisez Vite. Si le port 4173 est occupé, libérez-le. En cas d’échec du grand PNG, fermez les onglets gourmands en GPU. Le stockage local peut refuser les grandes photos ; téléchargez le projet.

## Note technique

Les meubles et la pièce sont des maillages Three.js procéduraux. Les 1 000 SKU sont des variantes de finition, d’échelle et de prix de 20 modèles, pas 1 000 fichiers GLB distincts. La photo sert de texture de référence ; reconstruction IA, import GLB/GLTF, boutique connectée et synchronisation cloud ne sont pas incluses.

---

[English master guide](../../README.md) · PreMat Interior Studio 3.0.0
