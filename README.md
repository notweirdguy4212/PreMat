# PreMat — Interior Studio

**A browser-based 3D interior design studio:** upload a room photo, furnish a real 3D space with a 1,000-SKU procedural catalogue, walk through it, and export the result as a high-resolution image or a self-contained interactive HTML5 scene — no desktop software, no account, no server-side rendering.

<p align="center">
  <a href="https://github.com/notweirdguy4212/PreMat"><img src="https://img.shields.io/github/stars/notweirdguy4212/PreMat?style=flat-square" alt="GitHub stars"></a>
  <a href="https://github.com/notweirdguy4212/PreMat/commits"><img src="https://img.shields.io/github/last-commit/notweirdguy4212/PreMat?style=flat-square" alt="Last commit"></a>
  <a href="https://github.com/notweirdguy4212/PreMat"><img src="https://img.shields.io/github/languages/top/notweirdguy4212/PreMat?style=flat-square" alt="Top language"></a>
  <img src="https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python">
</p>

## Overview

Blocking out a room layout usually means either a heavyweight CAD package or a hand-drawn sketch. PreMat sits in between: it runs entirely in the browser, gives you an editable 3D room with adjustable dimensions, walls and flooring, and lets you drag real furniture geometry into it while a room photograph stays pinned to the back wall as a visual reference.

Everything the studio produces is portable. Projects save to a `.premat.json` file, autosave locally while you work, and export either as a 6K-class PNG or as a standalone HTML5 scene you can send to someone who has never opened the app. It is aimed at homeowners planning a space, interior designers mocking up options quickly, and students learning spatial composition.

The UI is available in 14 languages — see [Language guides](#language-guides).

## Features

- **Editable 3D room** — Set width, depth, wall colour and floor finish, then orbit, pan and zoom around the result in real time.
- **Room-photo reference** — Drop in a PNG, JPEG or WEBP (up to 30 MB) and it is placed on the back wall as a reference plane, embedded in saved projects. It is a guide, not a geometry reconstruction — PreMat does not infer unseen walls or furniture from the image.
- **1,000-SKU catalogue** — 20 procedural archetypes (sofa, armchair, desk, coffee table, floor lamp, olive tree, bed, bookcase, sideboard, dining chair, dining table, rug, ottoman, mirror, pendant, wall art, TV console, wardrobe, side table, bench) crossed with 20 named finishes and generated scale and indicative GBP price variations. These are finish/scale/price variants, not 1,000 separately authored mesh files.
- **Two ways to place furniture** — Click the plus control on a catalogue card, or drag the card straight into the room.
- **Direct manipulation** — Select in the viewport, drag across the floor, fine-tune X/Z position and rotation in the inspector, duplicate or delete.
- **Seven studio modes** — Orbit, Plan, Elevation, Walk, Measure, Lighting and Present, switchable from the dock or with number keys.
- **Measurement tool** — Click two floor points to get a straight-line distance in metres.
- **40-step undo