# PreMat — Interior Studio

**Design a room in 3D. Make every detail yours.** PreMat is a browser-based interior design studio built with Three.js and Vite. It combines a procedural furniture catalogue, an editable 3D room, room-photo reference, project files and high-resolution exports.

## Contents

- [What PreMat does](#what-premat-does)
- [Studio modes](#studio-modes)
- [Furniture library](#furniture-library)
- [Getting started](#getting-started)
- [Development and production build](#development-and-production-build)
- [Controls and shortcuts](#controls-and-shortcuts)
- [Projects, storage and exports](#projects-storage-and-exports)
- [Architecture](#architecture)
- [Troubleshooting](#troubleshooting)
- [Language guides](#language-guides)
- [Design references](#design-references)

## What PreMat does

- Create a room with adjustable width and depth, wall colour and floor finish.
- Add a room photograph as a visual reference on the back wall. A single photograph is a reference plane; it does not infer unseen geometry.
- Search, filter and browse 1,000 catalogue SKUs generated from 20 procedural furniture archetypes and 20 finish palettes. SKUs are finish/scale/price variations, not 1,000 separately authored mesh files.
- Add furniture by clicking the plus control or dragging a catalogue card into the room.
- Select objects in the viewport, drag them across the floor, adjust X/Z position and rotation, duplicate or delete them.
- Undo and redo up to 40 scene changes.
- Save a portable `.premat.json` project and reopen it later.
- Export a high-resolution PNG (6K target width, limited by the graphics device) or a standalone interactive HTML5 scene.
- Autosave the current design in browser local storage when available.

## Studio modes

| Mode | What it does |
|---|---|
| Orbit | Rotate, zoom and pan around the room. |
| Plan | Top-down camera for a floor-plan view. |
| Elevation | Front-facing view of the room. |
| Walk | First-person-style camera; use W/A/S/D to move and the mouse to look. |
| Measure | Click two points on the floor to calculate the straight-line distance in metres. |
| Lighting | Switch between warm studio and brighter daylight lighting. |
| Present | Hides the editing panels for a clean room presentation. Press Escape to return. |

## Furniture library

The catalogue contains 20 procedural archetypes: sofa, armchair, desk, coffee table, floor lamp, olive tree, bed, bookcase, sideboard, dining chair, dining table, rug, ottoman, mirror, pendant, wall art, TV console, wardrobe, side table and bench. Each archetype is offered in 20 named finishes with generated scale and indicative GBP price variations. The catalogue is a design aid; prices are estimates and are not connected to retailers or live stock.

## Getting started

### Requirements

- Python 3.10 or newer for the included static server.
- A current desktop or mobile browser with WebGL 2D/3D support (WebGL enabled).
- Internet access for the import-map Three.js modules and Google Fonts when using the static-server route.
- Node.js 20 or newer and npm for Vite development/build commands.

### Quick start — no npm install

1. Extract the `PreMat` folder.
2. Open a terminal in that folder.
3. Run `python3 server.py` (Windows: `py server.py`).
4. Open `http://127.0.0.1:4173`.
5. Add furniture from the left catalogue. Drag the view to orbit, scroll to zoom, and use the modes dock for plan, elevation, walkthrough, measurement, lighting and presentation.

The static server serves the source modules and public assets. It uses the browser import map in `index.html` to load Three.js from jsDelivr.

## Development and production build

```bash
npm install
npm run dev
```

Open the Vite URL printed in the terminal. To create and preview a production build:

```bash
npm run check
npm run build
npm run preview
```

`npm run check` performs a JavaScript syntax check. `npm run build` bundles the app and Three.js locally. The static Python server is a separate no-build route and serves the import-map version.

## Controls and shortcuts

| Input | Action |
|---|---|
| Left-drag on empty room | Orbit camera |
| Right-drag | Pan camera |
| Mouse wheel / trackpad | Zoom |
| Drag a furniture object | Move it on the floor |
| Double-click selected object | Focus camera on it |
| `1` / `2` / `3` | Orbit / Plan / Elevation |
| `4` | Walk mode |
| `5` | Measurement mode |
| `L` | Toggle lighting |
| `P` | Presentation mode |
| `Ctrl+K` / `⌘K` | Open command palette |
| `Ctrl+Z` / `⌘Z` | Undo |
| `Ctrl+Shift+Z` / `⌘⇧Z` | Redo |
| `Delete` | Delete selected furniture |
| `Escape` | Close command/export panel or exit presentation |

## Projects, storage and exports

- **Save project** downloads a `.premat.json` file containing room settings and furniture placements. Keep this file to continue editing later.
- **Open project** validates the file format, supported version, room dimensions, item count and catalogue IDs before changing the current scene.
- **Autosave** stores a recent project snapshot in local storage. Browser storage limits apply; large embedded room photos may prevent autosave. Use the project download for a durable backup.
- **PNG** renders the current viewport at a 6,144-pixel target width, constrained by the GPU's maximum texture/renderbuffer dimensions and available memory. The actual pixel dimensions are shown in the completion message.
- **Interactive HTML5** creates a self-contained HTML file with the room and furniture data. It includes a Three.js CDN import, so the exported file needs internet access to load Three.js.
- **Room photo** uploads accept PNG, JPEG and WEBP up to 30 MB. The photo is embedded in the project file when saved.

## Architecture

- `index.html` — document shell, fonts and browser import map.
- `src/main.js` — catalogue generation, scene state, Three.js room/furniture geometry, editor interactions, project validation and exports.
- `src/style.css` — responsive studio layout, catalogue, inspector, mode dock and command palette.
- `public/assets/` — branded product and decorative imagery.
- `server.py` — bounded local static-file server on `127.0.0.1:4173`.
- `package.json` — Vite scripts and Three.js dependency.

The room and furniture are procedurally generated Three.js meshes. Uploaded photographs are placed as a reference texture. The current application does not perform AI room reconstruction, physical lighting simulation, retailer checkout, cloud sync, multi-user collaboration or native GLB/GLTF import.

## Troubleshooting

- **Blank 3D viewport:** enable WebGL in the browser, update graphics drivers and try a current Chrome, Edge, Firefox or Safari release.
- **Static page fails to load modules:** check internet access to `cdn.jsdelivr.net`; use `npm install && npm run dev` to bundle dependencies locally.
- **Port 4173 is busy:** stop the other local process using that port before running `python3 server.py`.
- **Large PNG export fails:** close GPU-heavy tabs, reduce the browser viewport aspect ratio or use a device with a higher `MAX_RENDERBUFFER_SIZE`.
- **Autosave does not retain a photo:** browser local storage has a quota. Download the `.premat.json` project instead.
- **Project rejected:** use a PreMat `.premat.json` export and do not edit its catalogue IDs or numeric room values manually.

## Language guides

The following guides cover setup and core workflows in 14 languages:

- [English](README.md)
- [Español](readme/README-es.md)
- [Français](readme/README-fr.md)
- [Deutsch](readme/README-de.md)
- [Italiano](readme/README-it.md)
- [Português](readme/README-pt.md)
- [Nederlands](readme/README-nl.md)
- [Polski](readme/README-pl.md)
- [Türkçe](readme/README-tr.md)
- [العربية](readme/README-ar.md)
- [हिन्दी](readme/README-hi.md)
- [日本語](readme/README-ja.md)
- [한국어](readme/README-ko.md)
- [简体中文](readme/README-zh.md)

## Design references

The interface direction uses restrained dashboard chrome, clear navigation hierarchy, progressive disclosure, keyboard-first commands and responsive editor layouts. Research references consulted on 12 December 2026:

- [SaaSUI — real SaaS interface patterns](https://www.saasui.design/saas-design-inspiration)
- [SaaSUI — dashboard examples](https://www.saasui.design/best-saas-dashboard-ui-inspiration)
- [TheKitBase — dashboard design patterns for 2026](https://thekitbase.app/blog/saas-dashboard-design-trends-2026)

PreMat adapts general interaction principles; it does not copy proprietary screens or assets.

---

**PreMat Interior Studio · Version 3.0.0**

The 14-language guides are maintained in `docs/readme/`.
