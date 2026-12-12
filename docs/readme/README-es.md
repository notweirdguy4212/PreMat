# PreMat — Estudio de interiores

**Diseña una habitación en 3D. Haz tuyo cada detalle.**

PreMat es un estudio de interiorismo en el navegador, creado con Three.js y Vite. Incluye una biblioteca de muebles procedural, una habitación 3D editable, referencias fotográficas, proyectos y exportaciones de alta resolución.

## Funciones principales

Crea habitaciones con dimensiones, paredes y suelos ajustables. Añade una foto como referencia visual; una sola foto no reconstruye la geometría oculta. Explora 1.000 referencias SKU generadas a partir de 20 modelos procedurales y 20 acabados. Arrastra muebles, selecciónalos, muévelos, gíralos, duplícalos o elimínalos. Deshaz y rehaz hasta 40 cambios. Guarda proyectos `.premat.json`, restaura el autoguardado local y exporta PNG de hasta 6K o escenas HTML5 interactivas.

## Modos del estudio

Órbita: gira, acerca y desplaza la cámara. Plano: vista superior. Alzado: vista frontal. Recorrido: usa W/A/S/D y el ratón. Medir: selecciona dos puntos del suelo para medir en metros. Iluminación: alterna luz cálida y luz diurna. Presentación: oculta los paneles; pulsa Escape para volver.

## Instalación

Necesitas Python 3.10+ para el servidor estático o Node.js 20+ y npm para Vite. Extrae la carpeta y ejecuta `python3 server.py`; en Windows usa `py server.py`. Abre `http://127.0.0.1:4173`. Para desarrollo: `npm install`, `npm run dev`. Para comprobar y compilar: `npm run check`, `npm run build`, `npm run preview`.

## Atajos

1 órbita · 2 plano · 3 alzado · 4 recorrido · 5 medir · L iluminación · P presentación · Ctrl/⌘+K comandos · Ctrl/⌘+Z deshacer · Ctrl/⌘+Shift+Z rehacer · Supr eliminar · Escape cerrar.

## Proyectos y exportación

Guardar proyecto descarga un archivo editable JSON. Abrir proyecto valida el formato y los datos antes de cargarlo. El autoguardado utiliza el almacenamiento local del navegador; descarga un proyecto para conservar una copia. PNG apunta a 6.144 píxeles de ancho, limitado por la GPU. HTML5 incluye los datos de la escena y carga Three.js desde CDN, por lo que necesita internet. Las fotos PNG/JPEG/WEBP admiten hasta 30 MB.

## Solución de problemas

Si la vista 3D está vacía, activa WebGL y actualiza los controladores gráficos. Si no se cargan módulos en el servidor estático, comprueba el acceso a jsDelivr o usa Vite. Si el puerto 4173 está ocupado, libera ese puerto. Si falla el PNG grande, cierra pestañas que usen mucha GPU. El almacenamiento local puede no admitir fotos grandes; descarga el proyecto.

## Nota técnica

Los muebles y la habitación son mallas Three.js generadas por código. Los 1.000 SKU son variaciones de acabados, escala y precio de 20 modelos, no 1.000 archivos GLB independientes. La foto es una textura de referencia; no hay reconstrucción IA, importación GLB/GLTF, tienda conectada ni sincronización en la nube.

---

[English master guide](../../README.md) · PreMat Interior Studio 3.0.0
