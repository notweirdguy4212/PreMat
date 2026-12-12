import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const ASSET = '/assets/';
const baseCatalog = [
  { type: 'sofa', name: 'Cloud sofa', category: 'Seating', price: 1290, image: 'sofa.png', color: '#d9cdbb' },
  { type: 'armchair', name: 'Curve armchair', category: 'Seating', price: 680, image: 'armchair.png', color: '#a99b87' },
  { type: 'desk', name: 'Walnut desk', category: 'Tables', price: 540, image: 'desk.png', color: '#765039' },
  { type: 'coffee-table', name: 'Sculpted coffee table', category: 'Tables', price: 390, image: 'coffee-table.png', color: '#8d6546' },
  { type: 'floor-lamp', name: 'Halo floor lamp', category: 'Lighting', price: 240, image: 'floor-lamp.png', color: '#b18a4e' },
  { type: 'olive-tree', name: 'Olive tree', category: 'Decor', price: 165, image: 'olive-tree.png', color: '#6c7653' },
  { type: 'bed', name: 'Linen bed', category: 'Bedroom', price: 1490, image: 'bed.png', color: '#c8b9a5' },
  { type: 'bookcase', name: 'Open-frame bookcase', category: 'Storage', price: 720, image: 'desk.png', color: '#765039' },
  { type: 'sideboard', name: 'Lowline sideboard', category: 'Storage', price: 890, image: 'desk.png', color: '#765039' },
  { type: 'dining-chair', name: 'Arc dining chair', category: 'Dining', price: 320, image: 'armchair.png', color: '#a99b87' },
  { type: 'dining-table', name: 'Gather dining table', category: 'Dining', price: 980, image: 'coffee-table.png', color: '#8d6546' },
  { type: 'rug', name: 'Textured area rug', category: 'Decor', price: 260, image: 'sofa.png', color: '#c8b9a5' },
  { type: 'ottoman', name: 'Soft-edge ottoman', category: 'Seating', price: 290, image: 'armchair.png', color: '#d9cdbb' },
  { type: 'mirror', name: 'Arch floor mirror', category: 'Decor', price: 410, image: 'floor-lamp.png', color: '#b18a4e' },
  { type: 'pendant', name: 'Sculptural pendant', category: 'Lighting', price: 215, image: 'floor-lamp.png', color: '#b18a4e' },
  { type: 'wall-art', name: 'Abstract framed art', category: 'Decor', price: 180, image: 'arch-banner.png', color: '#a99b87' },
  { type: 'tv-console', name: 'Media console', category: 'Storage', price: 760, image: 'desk.png', color: '#765039' },
  { type: 'wardrobe', name: 'Panel wardrobe', category: 'Bedroom', price: 1190, image: 'desk.png', color: '#b99673' },
  { type: 'side-table', name: 'Pebble side table', category: 'Tables', price: 195, image: 'coffee-table.png', color: '#8d6546' },
  { type: 'bench', name: 'Entryway bench', category: 'Seating', price: 460, image: 'sofa.png', color: '#a99b87' }
];
const finishes = [
  ['Oat bouclé', '#d9cdbb'], ['Moss velvet', '#68735b'], ['Chalk linen', '#eee9df'], ['Clay weave', '#b98268'],
  ['Mushroom', '#a99b87'], ['Midnight', '#343b3a'], ['Caramel leather', '#986b49'], ['Stone', '#b8b5aa'],
  ['Walnut', '#765039'], ['Natural oak', '#b99673'], ['Smoked oak', '#594536'], ['Brushed brass', '#b18a4e'],
  ['Sage', '#89917a'], ['Ink', '#30343a'], ['Ivory', '#e8e1d5'], ['Terracotta', '#a9674f'],
  ['Sand', '#c8b9a5'], ['Forest', '#485a49'], ['Rosewood', '#704b45'], ['Parchment', '#d7d0c4']
];
const catalog = Array.from({ length: 1000 }, (_, index) => {
  const base = baseCatalog[index % baseCatalog.length];
  const finish = finishes[Math.floor(index / baseCatalog.length) % finishes.length];
  const edition = Math.floor(index / (baseCatalog.length * finishes.length)) + 1;
  const scaleStep = 0.82 + ((index * 17) % 37) / 100;
  return { ...base, type: `premat-${String(index + 1).padStart(4, '0')}`, baseType: base.type,
    name: `${base.name} · ${finish[0]}${edition > 1 ? ` / Edition ${edition}` : ''}`,
    finish: finish[0], color: finish[1], price: Math.round(base.price * (0.78 + ((index * 13) % 51) / 100)),
    scale: scaleStep, sku: `PM-${String(index + 1).padStart(4, '0')}` };
});

const state = {
  selected: null, items: [], nextId: 1, category: 'All', roomImage: null,
  roomName: 'Untitled living room', roomWidth: 6, roomDepth: 5,
  wallColor: '#e9e4db', floorColor: '#b99673', showGrid: false,
  history: [], redo: [], dragging: null, mode: 'orbit', lighting: 'studio', measureStart: null, measureEnd: null
};

const app = $('#app');
app.innerHTML = `
<header class="topbar">
  <a class="brand" href="#" aria-label="PreMat home"><span class="brand-mark"><svg viewBox="0 0 42 42" fill="none"><path d="M5 14.5 21 5l16 9.5v13L21 37 5 27.5v-13Z" stroke="currentColor" stroke-width="1.6"/><path d="m5.5 14.5 15.5 9 15.5-9M21 24v12.5M13 10l16 9.5v7" stroke="currentColor" stroke-width="1.3"/></svg></span><span>PreMat<span class="brand-dot">.</span></span></a>
  <div class="project-name"><span class="live-dot"></span><input id="projectName" value="Untitled living room" aria-label="Project name" /></div>
  <div class="top-actions"><button class="button button-soft" id="saveProject">Save project</button><button class="button button-soft" id="loadProject">Open project</button><input id="projectFile" type="file" accept="application/json,.json" hidden /><button class="icon-button" id="undoBtn" title="Undo" aria-label="Undo"><svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5M4 9h9a7 7 0 0 1 0 14h-1"/></svg></button><button class="icon-button" id="redoBtn" title="Redo" aria-label="Redo"><svg viewBox="0 0 24 24"><path d="m15 14 5-5-5-5m5 5h-9a7 7 0 0 0 0 14h1"/></svg></button><span class="top-divider"></span><button class="button button-soft" id="exportImage"><svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></svg> Export</button><button class="button button-dark" id="exportHtml">Share project <svg viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></svg></button></div>
</header>
<main class="workspace">
  <aside class="left-panel">
    <div class="panel-heading"><div><span class="eyebrow">YOUR CANVAS</span><h1>Design space</h1></div><button class="tiny-icon" id="newProject" title="Reset room">＋</button></div>
    <section class="upload-card" id="uploadCard">
      <div class="upload-symbol"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/></svg></div>
      <div class="upload-copy"><strong>Bring your room to life</strong><span>Upload a room photo. PreMat places it inside an editable 3D room.</span></div>
      <button class="button button-outline" id="uploadBtn">Upload image <span>＋</span></button>
      <input type="file" id="roomFile" accept="image/png,image/jpeg,image/webp" hidden />
      <div class="file-meta" id="fileMeta">JPG, PNG or WEBP · up to 30 MB</div>
    </section>
    <div class="section-head"><div><span class="eyebrow">FURNISH YOUR ROOM</span><h2>Furniture library</h2></div><span class="count-pill" id="itemCount">1,000</span></div>
    <div class="catalog-meta"><span>1,000 curated variations</span><span>·</span><span>Live price estimates</span></div><div class="search-wrap"><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg><input id="searchItems" placeholder="Find something lovely..." /></div>
    <div class="category-row" id="categories"><button class="category active" data-category="All">All</button><button class="category" data-category="Seating">Seating</button><button class="category" data-category="Tables">Tables</button><button class="category" data-category="Lighting">Lighting</button><button class="category" data-category="Decor">Decor</button><button class="category" data-category="Bedroom">Bedroom</button><button class="category" data-category="Storage">Storage</button><button class="category" data-category="Dining">Dining</button></div>
    <div class="catalog-grid" id="catalogGrid"></div>
    <div class="panel-tip"><span class="tip-icon">✳</span><span><strong>A little tip</strong> Drag a piece into your room, or tap <b>＋</b> to add it.</span></div>
  </aside>
  <section class="stage-column">
    <div class="stage-toolbar"><div class="stage-title"><span class="eyebrow">LIVE PREVIEW</span><strong>Room perspective</strong><span class="view-tag"><i></i> 3D VIEW</span></div><div class="stage-tools"><button class="tool-button active" id="orbitMode" title="Orbit view"><svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-15-3M4 4v4h4M4 13a8 8 0 0 0 15 3m1 4v-4h-4"/></svg></button><button class="tool-button" id="gridToggle" title="Toggle floor grid"><svg viewBox="0 0 24 24"><path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18m6-18v18"/></svg></button><span class="tool-separator"></span><button class="tool-button" id="resetCamera" title="Reset camera"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8m0-5v5h5"/></svg></button><button class="tool-button" id="fullscreen" title="Fullscreen"><svg viewBox="0 0 24 24"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg></button></div></div>
    <div class="stage-wrap" id="stageWrap"><div id="threeStage"></div><div class="stage-hint" id="stageHint"><span class="mouse-glyph">⌖</span><span><b>Explore your space</b><br>Drag to orbit · Scroll to zoom · Right-drag to pan</span></div><div class="mode-dock" role="toolbar" aria-label="Studio modes">
  <button class="mode-chip active" data-mode="orbit" title="Orbit camera (1)"><span>◉</span> Orbit</button>
  <button class="mode-chip" data-mode="top" title="Top-down plan (2)"><span>▦</span> Plan</button>
  <button class="mode-chip" data-mode="front" title="Front elevation (3)"><span>▤</span> Elevation</button>
  <button class="mode-chip" data-mode="walk" title="Walkthrough (4)"><span>⌖</span> Walk</button>
  <button class="mode-chip" data-mode="measure" title="Measure room distances (5)"><span>↔</span> Measure</button>
  <button class="mode-chip" data-mode="light" title="Toggle studio lighting (L)"><span>☼</span> Lighting</button>
  <button class="mode-chip" data-mode="present" title="Presentation mode (P)"><span>⛶</span> Present</button>
</div>
<div class="stage-bottom"><span class="scene-chip"><i></i> YOUR SPACE, IN 3D</span><span class="dimension-chip" id="dimensions">6.0m × 5.0m</span></div><div class="loading-cover" id="loadingCover"><div class="loading-mark">P.</div><span>Preparing your space</span></div></div>
    <div class="stage-footer"><div class="footer-left"><span class="status-check">✓</span><span id="statusText">Your room is ready to furnish</span></div><div class="footer-right"><span>SCENE UNITS · METRES</span><span class="footer-divider"></span><span>PREMAT STUDIO 01</span></div></div>
  </section>
  <aside class="right-panel">
    <div class="panel-heading right-heading"><div><span class="eyebrow">ROOM DETAILS</span><h2>Fine-tune your space</h2></div><button class="tiny-icon" id="settingsReset" title="Reset settings">↺</button></div>
    <section class="settings-section"><div class="setting-title"><span>Room dimensions</span><span class="setting-value" id="dimensionValue">30 m²</span></div><div class="dimension-control"><label for="roomWidth">Width <b id="widthValue">6.0 m</b></label><input type="range" id="roomWidth" min="3" max="10" step="0.5" value="6" /></div><div class="dimension-control"><label for="roomDepth">Depth <b id="depthValue">5.0 m</b></label><input type="range" id="roomDepth" min="3" max="10" step="0.5" value="5" /></div></section>
    <section class="settings-section"><div class="setting-title">Wall finish</div><div class="swatch-row" id="wallSwatches"><button class="swatch selected" data-color="#e9e4db" style="--swatch:#e9e4db" aria-label="Limestone"></button><button class="swatch" data-color="#d7d0c4" style="--swatch:#d7d0c4" aria-label="Warm stone"></button><button class="swatch" data-color="#c5c9b9" style="--swatch:#c5c9b9" aria-label="Sage"></button><button class="swatch" data-color="#d9c2ae" style="--swatch:#d9c2ae" aria-label="Clay"></button><button class="swatch" data-color="#9d9b91" style="--swatch:#9d9b91" aria-label="Mushroom"></button><button class="swatch" data-color="#eeeae2" style="--swatch:#eeeae2" aria-label="Chalk"></button></div></section>
    <section class="settings-section"><div class="setting-title">Floor finish</div><div class="swatch-row" id="floorSwatches"><button class="swatch selected" data-color="#b99673" style="--swatch:#b99673" aria-label="Natural oak"></button><button class="swatch" data-color="#8b674c" style="--swatch:#8b674c" aria-label="Walnut"></button><button class="swatch" data-color="#c6b9a5" style="--swatch:#c6b9a5" aria-label="Pale oak"></button><button class="swatch" data-color="#aaa69c" style="--swatch:#aaa69c" aria-label="Stone"></button><button class="swatch" data-color="#6f7065" style="--swatch:#6f7065" aria-label="Smoked"></button><button class="swatch" data-color="#d8cfc0" style="--swatch:#d8cfc0" aria-label="Limestone"></button></div></section>
    <section class="selected-section" id="selectedPanel"><div class="empty-selection"><div class="select-orbit">✳</div><strong>Make it yours</strong><span>Select a piece in your room to adjust its position, rotation and finish.</span></div></section>
    <div class="room-summary"><div class="summary-top"><span>YOUR DESIGN</span><span class="saved-indicator"><i></i> Session workspace</span></div><div class="summary-stats"><div><strong id="summaryItems">0</strong><span>Pieces</span></div><div><strong id="summaryArea">30</strong><span>Square metres</span></div><div><strong id="summaryCost">£0</strong><span>Est. value</span></div></div><button class="button button-dark full-button" id="downloadScene">Download your design <svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></svg></button></div>
  </aside>
</main>
<div class="toast" id="toast" role="status"></div>
<div class="command-backdrop" id="commandBackdrop" hidden><section class="command-panel" role="dialog" aria-modal="true" aria-label="Command menu"><div class="command-search"><span>⌕</span><input id="commandSearch" placeholder="Search actions…" autocomplete="off"/><kbd>ESC</kbd></div><div id="commandList" class="command-list"></div><div class="command-foot">Navigate with your keyboard <span>↵ to run</span></div></section></div>
<div class="modal-backdrop" id="exportModal" hidden><div class="export-modal"><button class="modal-close" id="closeModal">×</button><span class="eyebrow">TAKE IT WITH YOU</span><h2>Your space, wherever you need it.</h2><p>Export a beautiful still of your room, or a self-contained HTML5 scene you can reopen and explore in a browser.</p><div class="export-options"><button class="export-option" id="modalPng"><span class="export-icon">▧</span><span><b>Room image</b><small>6K PNG · up to 6144px wide</small></span><span class="export-arrow">↗</span></button><button class="export-option" id="modalHtml"><span class="export-icon">⌘</span><span><b>Interactive HTML5</b><small>Interactive room · orbit, zoom and inspect</small></span><span class="export-arrow">↗</span></button></div><div class="modal-note">Your furniture placements and room finishes are included.</div></div></div>
<div class="home-screen" id="homeScreen" aria-label="PreMat home">
  <div class="home-top"><a class="home-brand" href="#"><span class="brand-mark"><svg viewBox="0 0 42 42" fill="none"><path d="M5 14.5 21 5l16 9.5v13L21 37 5 27.5v-13Z" stroke="currentColor" stroke-width="1.6"/><path d="m5.5 14.5 15.5 9 15.5-9M21 24v12.5M13 10l16 9.5v7" stroke="currentColor" stroke-width="1.3"/></svg></span>PreMat<span class="brand-dot">.</span></a><span class="home-edition">INTERIOR STUDIO · 3.0</span><button class="home-open" id="homeOpenStudio">Open studio <span>↗</span></button></div>
  <section class="home-hero"><div class="home-copy"><span class="eyebrow">A SPACE TO MAKE YOURS</span><h1>Make room for<br/><em>better living.</em></h1><p>Shape your space, explore the details and bring your ideas to life in an intuitive 3D interior studio.</p><div class="home-actions"><button class="button button-dark" id="homeStart">Start a new design <span>↗</span></button><button class="button button-outline" id="homeUpload">Use a room photo</button></div><div class="home-proof"><span>✳ 1,000 catalogue variations</span><span>◉ 7 studio modes</span><span>↗ 6K export</span></div></div><div class="home-art"><img src="/assets/arch-banner.png" alt="PreMat architectural arch artwork"/><div class="home-art-caption"><span>01 / THE ART OF SPACE</span><strong>Considered spaces.<br/>Beautifully composed.</strong></div></div></section>
  <section class="home-bottom"><div class="home-section-title"><div><span class="eyebrow">START WITH A DIRECTION</span><h2>Choose your first space</h2></div><button class="text-action" id="homeOpenProject">Open a saved project ↗</button></div><div class="template-grid">
    <button class="template-card" data-template="living"><img src="/assets/sofa.png" alt="Living room furniture"/><span><small>01 · LIVING</small><strong>Calm living room</strong><em>Soft textures · Warm walnut</em></span><b>↗</b></button>
    <button class="template-card" data-template="work"><img src="/assets/desk.png" alt="Walnut desk"/><span><small>02 · WORKSPACE</small><strong>Focused workspace</strong><em>Natural materials · Quiet focus</em></span><b>↗</b></button>
    <button class="template-card" data-template="bedroom"><img src="/assets/bed.png" alt="Neutral bedroom"/><span><small>03 · BEDROOM</small><strong>Restful retreat</strong><em>Linen layers · Olive accents</em></span><b>↗</b></button>
  </div><div class="home-footer"><span>PREMAT STUDIO</span><span>DESIGN WITH INTENTION · BUILD IN 3D</span><span>VERSION 3.0.0</span></div></section>
</div>
`;

let scene, camera, renderer, controls, roomGroup, furnitureGroup, floor, wallBack, wallLeft, wallRight, gridHelper, raycaster, pointer, selectedOutline, resizeObserver;
let catalogLimit = 60;
const material = (color, roughness = 0.78, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });

function initScene() {
  const mount = $('#threeStage');
  scene = new THREE.Scene(); scene.background = new THREE.Color('#e6e1d8');
  camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100); camera.position.set(8.4, 6.5, 9.6);
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true }); }
  catch (error) { $('#loadingCover').innerHTML = '<strong>3D preview unavailable</strong><span>Enable WebGL or open PreMat in a modern browser.</span>'; $('#statusText').textContent = 'This browser could not initialise WebGL'; console.error('PreMat WebGL initialisation failed:', error); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
  mount.appendChild(renderer.domElement);
  controls = new OrbitControls(camera, renderer.domElement); controls.target.set(0, 1.05, 0); controls.enableDamping = true; controls.dampingFactor = 0.065; controls.maxPolarAngle = Math.PI * 0.485; controls.minDistance = 4.5; controls.maxDistance = 24;
  scene.userData.ambient = new THREE.HemisphereLight('#fff8ed', '#837565', 2.0); scene.add(scene.userData.ambient);
  const key = new THREE.DirectionalLight('#fff2db', 3.2); scene.userData.keyLight = key; key.position.set(-4, 9, 6); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.left = -12; key.shadow.camera.right = 12; key.shadow.camera.top = 12; key.shadow.camera.bottom = -12; key.shadow.bias = -0.0002; scene.add(key);
  const fill = new THREE.DirectionalLight('#d9e3e2', 1.2); fill.position.set(6, 5, -5); scene.userData.fillLight = fill; scene.add(fill);
  roomGroup = new THREE.Group(); furnitureGroup = new THREE.Group(); scene.add(roomGroup, furnitureGroup);
  raycaster = new THREE.Raycaster(); pointer = new THREE.Vector2();
  buildRoom();
  renderer.domElement.addEventListener('pointerdown', onScenePointerDown);
  renderer.domElement.addEventListener('pointermove', onScenePointerMove);
  renderer.domElement.addEventListener('pointerup', onScenePointerUp);
  renderer.domElement.addEventListener('dblclick', focusSelected);
  resizeObserver = new ResizeObserver(resizeRenderer); resizeObserver.observe($('#stageWrap'));
  resizeRenderer(); animate();
  $('#loadingCover').classList.add('hidden');
}

function clearGroup(group) {
  group.traverse(object => {
    object.geometry?.dispose();
    if (object.material) {
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for (const entry of materials) { entry.map?.dispose(); entry.dispose(); }
    }
  });
  group.clear();
}

function buildRoom() {
  if (!roomGroup) return;
  clearGroup(roomGroup);
  const w = state.roomWidth, d = state.roomDepth, h = 3.05;
  const floorMat = material(state.floorColor); floorMat.side = THREE.DoubleSide;
  floor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), floorMat); floor.rotation.x = -Math.PI / 2; floor.position.y = 0; floor.receiveShadow = true; floor.name = 'floor'; roomGroup.add(floor);
  const wallMat = material(state.wallColor); wallMat.side = THREE.DoubleSide;
  wallBack = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallMat); wallBack.position.set(0, h/2, -d/2); wallBack.receiveShadow = true; roomGroup.add(wallBack);
  wallLeft = new THREE.Mesh(new THREE.PlaneGeometry(d, h), wallMat.clone()); wallLeft.rotation.y = Math.PI/2; wallLeft.position.set(-w/2, h/2, 0); wallLeft.receiveShadow = true; roomGroup.add(wallLeft);
  wallRight = new THREE.Mesh(new THREE.PlaneGeometry(d, h), wallMat.clone()); wallRight.rotation.y = -Math.PI/2; wallRight.position.set(w/2, h/2, 0); wallRight.receiveShadow = true; roomGroup.add(wallRight);
  const trimMat = material('#c8b9a5');
  for (const [x,z,length,alongX] of [[0,-d/2+0.025,w,true],[-w/2+0.025,0,d,false],[w/2-0.025,0,d,false]]) {
    const trim = new THREE.Mesh(new THREE.BoxGeometry(alongX?length:0.045,0.12,alongX?0.045:length),trimMat); trim.position.set(x,0.06,z); roomGroup.add(trim);
  }
  const ceilingLine = new THREE.Mesh(new THREE.BoxGeometry(w,0.035,0.035), material('#d0c6b8')); ceilingLine.position.set(0,h-0.02,-d/2+0.025); roomGroup.add(ceilingLine);
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(200,200), material('#e5e0d7')); backdrop.rotation.x=-Math.PI/2; backdrop.position.y=-0.14; roomGroup.add(backdrop);
  gridHelper = new THREE.GridHelper(Math.max(w,d)*2, Math.max(w,d)*2, '#a99c8b', '#c9bfb1'); gridHelper.position.y=0.008; gridHelper.material.transparent=true; gridHelper.material.opacity=0.28; gridHelper.visible=state.showGrid; roomGroup.add(gridHelper);
  if (state.roomImage) applyRoomImage();
  updateDimensions();
}

function applyRoomImage() {
  if (!state.roomImage || !wallBack) return;
  new THREE.TextureLoader().load(state.roomImage, texture => {
    texture.colorSpace = THREE.SRGBColorSpace;
    const photo = new THREE.Mesh(new THREE.PlaneGeometry(state.roomWidth*0.78, 1.65), new THREE.MeshBasicMaterial({ map:texture }));
    photo.position.set(0,1.58,-state.roomDepth/2+0.012); photo.name='room-reference'; roomGroup.add(photo);
  }, undefined, () => showToast('The room image could not be applied.'));
}

function createFurniture(type, id, position = null) {
  const product = catalog.find(p => p.type === type);
  const modelType = product?.baseType || type;
  const root = new THREE.Group(); root.name = `furniture-${id}`; root.userData = { id, type, isFurniture:true };
  const wood = material('#76513a'), darkWood=material('#49392e'), fabric=material('#d9cdbb'), accent=material('#a99b87'), brass=material('#b18a4e',0.32,0.72), leaf=material('#667653'), pot=material('#c5b8a5');
  const box=(w,h,d,mat,x,y,z, parent=root)=>{ const geo=new THREE.BoxGeometry(w,h,d); const mesh=new THREE.Mesh(geo,mat); mesh.position.set(x,y,z); mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh); return mesh; };
  const cyl=(rt,rb,h,mat,x,y,z,segments=24)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,segments),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;root.add(m);return m;};
  const sphere=(r,mat,x,y,z,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;root.add(m);return m;};
  if(modelType==='sofa'){
    box(2.25,.28,.88,fabric,0,.42,0); box(2.25,.65,.24,fabric,0,.84,-.32); box(2.48,.52,.22,accent,0,.69,-.42);
    for(const x of [-.73,0,.73]){box(.7,.23,.72,fabric,x,.69,.02);box(.68,.12,.12,material('#e7ded0'),x,.86,-.23);}
    for(const x of [-1.02,1.02]){box(.24,.58,.85,fabric,x,.67,0);box(.23,.13,.72,accent,x,.95,0);}
    for(const x of [-.9,.9])for(const z of [-.28,.28])cyl(.055,.055,.16,brass,x,.08,z,12);
  } else if(modelType==='armchair'){
    box(.92,.25,.82,accent,0,.42,.02);box(.92,.68,.2,accent,0,.79,-.28);box(.84,.18,.64,fabric,0,.65,.03);
    for(const x of [-.49,.49]){box(.2,.53,.82,accent,x,.66,0);box(.18,.12,.7,fabric,x,.94,0);}
    for(const x of [-.34,.34])for(const z of [-.27,.28])cyl(.045,.045,.2,brass,x,.1,z,12);
  } else if(modelType==='desk'){
    box(1.65,.12,.76,wood,0,.78,0);box(1.56,.05,.67,material('#8e684b'),0,.86,0);
    for(const x of [-.69,.69]){box(.09,.72,.09,darkWood,x,.39,-.27);box(.09,.72,.09,darkWood,x,.39,.27);}
    box(.72,.28,.65,wood,0,.58,-.02);box(.68,.025,.6,brass,0,.72,.02);
    box(.42,.035,.28,material('#eee9df'),.26,.92,-.05);box(.28,.04,.2,material('#333a33'),-.28,.94,-.1);
  } else if(modelType==='coffee-table'){
    const top=new THREE.Mesh(new THREE.CylinderGeometry(.65,.65,.12,48),wood);top.scale.z=.63;top.position.y=.53;top.castShadow=true;root.add(top);
    cyl(.24,.28,.48,darkWood,-.26,.26,0,24);cyl(.24,.28,.48,darkWood,.26,.26,0,24);
    const book=box(.38,.035,.27,material('#eee8dd'),.18,.62,-.06);book.rotation.y=.18;
    cyl(.11,.11,.09,brass,-.23,.65,.03,32);
  } else if(modelType==='floor-lamp'){
    cyl(.25,.25,.07,brass,0,.05,0,32);cyl(.025,.025,1.65,brass,0,.88,0,16);
    const shade=new THREE.Mesh(new THREE.CylinderGeometry(.24,.36,.42,32,1,true),material('#eee1c9',.9));shade.position.set(0,1.85,0);root.add(shade);
    const bulb=new THREE.PointLight('#ffe4b2',16,4,2);bulb.position.set(0,1.75,0);root.add(bulb);
  } else if(modelType==='olive-tree'){
    const trunk=cyl(.055,.1,1.05,material('#806044'),0,.55,0,12);trunk.rotation.z=-.08;
    cyl(.025,.06,.56,material('#806044'),-.17,.96,0,10).rotation.z=.45;
    for(let i=0;i<24;i++){const a=i*2.399, y=.72+(i%6)*.22, r=.22+(i%4)*.07;sphere(.13,leaf,Math.cos(a)*r,y,Math.sin(a)*r,.72,1.25,.7);}
    const planter=new THREE.Mesh(new THREE.CylinderGeometry(.24,.18,.38,32),pot);planter.position.y=.19;planter.castShadow=true;root.add(planter);
  } else if(modelType==='bed'){
    box(1.9,.24,2.2,wood,0,.34,0);box(1.94,.65,.12,wood,0,.68,-1.02);box(1.78,.22,2.02,fabric,0,.53,0);
    box(1.8,.18,1.3,material('#e8e1d5'),0,.68,.28);box(1.8,.11,.52,material('#d1c5b4'),0,.79,-.48);
    for(const x of [-.55,.55]){box(.62,.17,.34,material('#f2eee6'),x,.86,-.67);box(.64,.08,.36,material('#b3a38e'),x,.96,-.68);}
    box(1.82,.045,.55,material('#68735b'),0,.83,.76);
  } else if(modelType==='bookcase'||modelType==='wardrobe'){
    const width=modelType==='wardrobe'?1.35:1.55, height=modelType==='wardrobe'?2.25:2.0;
    box(width,height,.12,wood,0,height/2,0);box(.08,height,.14,darkWood,-width/2+.04,height/2,.03);box(.08,height,.14,darkWood,width/2-.04,height/2,.03);
    for(let y=.42;y<height-.12;y+=.42)box(width-.12,.055,.42,wood,0,y,.12);
    if(modelType==='wardrobe')box(.035,.12,.035,brass,width*.34,1.05,.1);
  } else if(modelType==='sideboard'||modelType==='tv-console'){
    const width=modelType==='tv-console'?1.9:1.55;box(width,.58,.48,wood,0,.42,0);box(width+.04,.08,.52,darkWood,0,.74,0);
    for(const x of [-.48,-.16,.16,.48])box(.025,.36,.015,brass,x,.43,.25);
    for(const x of [-.68,.68])box(.06,.16,.06,darkWood,x,.08,0);
  } else if(modelType==='dining-chair'){
    box(.48,.12,.48,accent,0,.48,0);box(.48,.65,.09,accent,0,.82,-.2);
    for(const x of [-.19,.19])for(const z of [-.18,.18])box(.045,.46,.045,wood,x,.23,z);
  } else if(modelType==='dining-table'){
    box(1.9,.12,1.05,wood,0,.78,0);for(const x of [-.78,.78])for(const z of [-.39,.39])box(.09,.72,.09,darkWood,x,.38,z);
  } else if(modelType==='rug'){
    const rug=box(2.3,.035,1.65,accent,0,.025,0);rug.material=material(product?.color||'#c8b9a5',.98);
    for(let i=-5;i<=5;i++)box(.012,.008,1.58,material('#eee9df'),i*.19,.047,0);
  } else if(modelType==='ottoman'){
    const seat=new THREE.Mesh(new THREE.CylinderGeometry(.48,.44,.42,40),fabric);seat.position.y=.35;seat.castShadow=true;root.add(seat);cyl(.035,.035,.16,brass,-.28,.08,-.25,12);cyl(.035,.035,.16,brass,.28,.08,-.25,12);
  } else if(modelType==='mirror'){
    box(.12,1.95,.12,wood,-.54,1,0);box(.12,1.95,.12,wood,.54,1,0);box(1.2,.12,.12,wood,0,1.97,0);box(1.2,.12,.12,wood,0,.03,0);
    const glass=box(1.0,1.7,.025,material('#9da9a6',.18,.25),0,1,0);
  } else if(modelType==='pendant'){
    cyl(.018,.018,1.1,darkWood,0,1.55,0,12);const shade=new THREE.Mesh(new THREE.CylinderGeometry(.12,.42,.34,32,1,true),brass);shade.position.y=.94;root.add(shade);
  } else if(modelType==='wall-art'){
    box(1.15,.82,.07,wood,0,1.25,0);box(1.02,.69,.025,material(product?.color||'#a99b87'),0,1.25,.05);
    const art=box(.5,.25,.012,material('#d9cdbb'),-.08,1.28,.07);art.rotation.z=-.32;
  } else if(modelType==='side-table'){
    const top=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.1,32),wood);top.position.y=.55;root.add(top);cyl(.12,.16,.5,darkWood,0,.27,0,20);
  } else if(modelType==='bench'){
    box(1.35,.16,.42,accent,0,.48,0);box(1.35,.12,.42,fabric,0,.62,0);for(const x of [-.55,.55])for(const z of [-.14,.14])box(.06,.42,.06,wood,x,.22,z);
  }
  if (product) { root.scale.setScalar(product.scale); root.traverse(object => { if (object.isMesh && object.material?.color && ['sofa','armchair','desk','coffee-table','bed','bookcase','sideboard','dining-chair','dining-table','tv-console','wardrobe','ottoman','mirror','wall-art','side-table','rug'].includes(modelType)) { object.material = object.material.clone(); object.material.color.set(product.color); } }); }
  if(position)root.position.copy(position); else root.position.set((Math.random()-.5)*1.4,0,(Math.random()-.5)*1.4);
  root.traverse(o=>{if(o.isMesh){o.userData.parentFurniture=root;}});
  return root;
}

function addItem(type, position = null, record = true) {
  if (!furnitureGroup) { showToast('3D rendering is unavailable in this browser.'); return; }
  const product=catalog.find(p=>p.type===type); if(!product)return;
  if(record) pushHistory();
  const id=state.nextId++; const root=createFurniture(type,id,position);
  const count=state.items.filter(x=>x.type===type).length; if(!position)root.position.set(((count%3)-1)*.95,0,((Math.floor(count/3)%3)-1)*.85);
  root.position.x=THREE.MathUtils.clamp(root.position.x,-state.roomWidth/2+0.65,state.roomWidth/2-0.65);
  root.position.z=THREE.MathUtils.clamp(root.position.z,-state.roomDepth/2+0.65,state.roomDepth/2-0.65);
  furnitureGroup.add(root); state.items.push({id,type,x:root.position.x,z:root.position.z,rotation:0}); selectItem(id); updateSummary(); scheduleAutosave(); showToast(`${product.name} added to your room`);
}

function pushHistory(){state.history.push(serializeState());if(state.history.length>40)state.history.shift();state.redo=[];updateUndoButtons();scheduleAutosave();}
function serializeState(){return {items:state.items.map(x=>({...x})),nextId:state.nextId,wallColor:state.wallColor,floorColor:state.floorColor,roomWidth:state.roomWidth,roomDepth:state.roomDepth,roomImage:state.roomImage,roomName:state.roomName};}
function restoreState(s){state.items=s.items.map(x=>({...x}));state.nextId=s.nextId;state.wallColor=s.wallColor;state.floorColor=s.floorColor;state.roomWidth=s.roomWidth;state.roomDepth=s.roomDepth;state.roomImage=s.roomImage;state.roomName=s.roomName;$('#projectName').value=state.roomName;$('#stageHint').classList.toggle('hidden',Boolean(state.roomImage));$('#fileMeta').textContent=state.roomImage?'Room reference restored':'JPG, PNG or WEBP · up to 30 MB';buildRoom();rebuildFurniture();syncControls();updateSummary();selectItem(null);}
function rebuildFurniture(){if(!furnitureGroup)return;clearGroup(furnitureGroup);for(const item of state.items){item.x=THREE.MathUtils.clamp(item.x,-state.roomWidth/2+.5,state.roomWidth/2-.5);item.z=THREE.MathUtils.clamp(item.z,-state.roomDepth/2+.5,state.roomDepth/2-.5);const root=createFurniture(item.type,item.id,new THREE.Vector3(item.x,0,item.z));root.rotation.y=item.rotation;furnitureGroup.add(root);}}
function undo(){if(!state.history.length)return;state.redo.push(serializeState());restoreState(state.history.pop());updateUndoButtons();showToast('Last change undone');}
function redo(){if(!state.redo.length)return;state.history.push(serializeState());restoreState(state.redo.pop());updateUndoButtons();showToast('Change restored');}
function updateUndoButtons(){$('#undoBtn').disabled=!state.history.length;$('#redoBtn').disabled=!state.redo.length;}

function selectItem(id){state.selected=id;const item=state.items.find(x=>x.id===id);const panel=$('#selectedPanel');
  if(!item){panel.innerHTML='<div class="empty-selection"><div class="select-orbit">✳</div><strong>Make it yours</strong><span>Select a piece in your room to adjust its position, rotation and finish.</span></div>';updateSummary();return;}
  const p=catalog.find(x=>x.type===item.type);
  panel.innerHTML=`<div class="selected-header"><div><span class="eyebrow">SELECTED PIECE</span><h3>${p.name}</h3></div><button class="delete-button" id="deleteSelected" title="Remove item">⌫</button></div><div class="position-control"><label>Horizontal position <b id="posXLabel">${item.x.toFixed(1)} m</b></label><input id="posX" type="range" min="${-state.roomWidth/2+0.5}" max="${state.roomWidth/2-0.5}" step="0.1" value="${item.x}" /></div><div class="position-control"><label>Depth position <b id="posZLabel">${item.z.toFixed(1)} m</b></label><input id="posZ" type="range" min="${-state.roomDepth/2+0.5}" max="${state.roomDepth/2-0.5}" step="0.1" value="${item.z}" /></div><div class="position-control"><label>Rotation <b id="rotationLabel">${Math.round(THREE.MathUtils.radToDeg(item.rotation))}°</b></label><input id="rotation" type="range" min="0" max="360" step="5" value="${Math.round(THREE.MathUtils.radToDeg(item.rotation))}" /></div><div class="selected-actions"><button id="rotateLeft">↶ Rotate</button><button id="duplicateItem">＋ Duplicate</button></div>`;
  $('#deleteSelected').addEventListener('click',()=>removeItem(id));
  $('#duplicateItem').addEventListener('click',()=>{const root=getRoot(id);if(root){const pos=root.position.clone().add(new THREE.Vector3(.5,0,.45));addItem(item.type,pos);}});
  $('#rotateLeft').addEventListener('click',()=>{pushHistory();const root=getRoot(id);root.rotation.y-=Math.PI/4;item.rotation=root.rotation.y;selectItem(id);});
  for(const [idInput,key,label] of [['posX','x','posXLabel'],['posZ','z','posZLabel']]){$(`#${idInput}`).addEventListener('pointerdown',()=>pushHistory());$(`#${idInput}`).addEventListener('input',e=>{const v=Number(e.target.value);item[key]=v;const root=getRoot(id);if(root)root.position[key==='x'?'x':'z']=v;$( `#${label}`).textContent=`${v.toFixed(1)} m`;scheduleAutosave();});}
  $('#rotation').addEventListener('pointerdown',()=>pushHistory());$('#rotation').addEventListener('input',e=>{const deg=Number(e.target.value);item.rotation=THREE.MathUtils.degToRad(deg);const root=getRoot(id);if(root)root.rotation.y=item.rotation;$('#rotationLabel').textContent=`${deg}°`;scheduleAutosave();});
  updateSummary();
}
function getRoot(id){return furnitureGroup?.children.find(x=>x.userData.id===id);}
function removeItem(id){pushHistory();const root=getRoot(id);if(root)furnitureGroup.remove(root);state.items=state.items.filter(x=>x.id!==id);selectItem(null);updateSummary();showToast('Piece removed');}
function updateSummary(){const total=state.items.reduce((sum,item)=>sum+(Number(catalog.find(p=>p.type===item.type)?.price)||0),0);$('#summaryItems').textContent=state.items.length;$('#summaryArea').textContent=(state.roomWidth*state.roomDepth).toFixed(0);$('#summaryCost').textContent=`£${total.toLocaleString('en-GB')}`;$('#itemCount').textContent=catalog.length.toLocaleString('en-GB');}
function updateDimensions(){$('#dimensions').textContent=`${state.roomWidth.toFixed(1)}m × ${state.roomDepth.toFixed(1)}m`;$('#dimensionValue').textContent=`${(state.roomWidth*state.roomDepth).toFixed(0)} m²`;$('#widthValue').textContent=`${state.roomWidth.toFixed(1)} m`;$('#depthValue').textContent=`${state.roomDepth.toFixed(1)} m`;$('#roomWidth').value=state.roomWidth;$('#roomDepth').value=state.roomDepth;updateSummary();}
function syncControls(){for(const [id,val] of [['roomWidth',state.roomWidth],['roomDepth',state.roomDepth]])$( `#${id}`).value=val;$$('#wallSwatches .swatch').forEach(x=>x.classList.toggle('selected',x.dataset.color===state.wallColor));$$('#floorSwatches .swatch').forEach(x=>x.classList.toggle('selected',x.dataset.color===state.floorColor));updateDimensions();}

function onScenePointerDown(e){if(e.button!==0)return;const rect=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(furnitureGroup.children,true);const hit=hits.find(h=>h.object.userData.parentFurniture);if(hit){const root=hit.object.userData.parentFurniture;pushHistory();state.dragging=root.userData.id;controls.enabled=false;renderer.domElement.setPointerCapture(e.pointerId);selectItem(state.dragging);e.preventDefault();return;}state.pointerStart={x:e.clientX,y:e.clientY};}
function intersectFloor(e){if(!floor||!renderer)return null;const rect=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObject(floor)[0];return hit?.point||null;}
function onScenePointerMove(e){if(state.dragging){const p=intersectFloor(e);if(p){const root=getRoot(state.dragging);if(root){root.position.x=THREE.MathUtils.clamp(p.x,-state.roomWidth/2+.5,state.roomWidth/2-.5);root.position.z=THREE.MathUtils.clamp(p.z,-state.roomDepth/2+.5,state.roomDepth/2-.5);const item=state.items.find(x=>x.id===state.dragging);item.x=root.position.x;item.z=root.position.z;}}}}
function onScenePointerUp(e){if(state.dragging!==null){const id=state.dragging;state.dragging=null;controls.enabled=true;selectItem(id);scheduleAutosave();return;}if(!state.pointerStart)return;const moved=Math.hypot(e.clientX-state.pointerStart.x,e.clientY-state.pointerStart.y);state.pointerStart=null;if(moved>5)return;if(state.mode==='measure'){const point=intersectFloor(e);if(!point)return;if(!state.measureStart){state.measureStart=point.clone();showToast(`Start point · ${point.x.toFixed(2)}m, ${point.z.toFixed(2)}m`);}else{const distance=state.measureStart.distanceTo(point);showToast(`Measured distance · ${distance.toFixed(2)} m`);state.measureStart=null;}return;}const rect=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(furnitureGroup.children,true);const hit=hits.find(h=>h.object.userData.parentFurniture);const root=hit?.object.userData.parentFurniture||null;selectItem(root?.userData.id??null);}
function focusSelected(){const root=getRoot(state.selected);if(root){controls.target.copy(root.position);}}
function resizeRenderer(){if(!renderer)return;const el=$('#threeStage');const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
function animate(){requestAnimationFrame(animate);controls?.update();if(renderer)renderer.render(scene,camera);}

function renderCatalog(){const q=$('#searchItems').value.toLowerCase();const matches=catalog.filter(p=>(state.category==='All'||p.category===state.category)&&`${p.name} ${p.category} ${p.finish} ${p.sku}`.toLowerCase().includes(q));const list=matches.slice(0,catalogLimit);$('#catalogGrid').innerHTML=list.map(p=>`<article class="product-card" draggable="true" data-type="${p.type}"><div class="product-image"><img src="${ASSET+p.image}" alt="${p.name}"/><button class="add-product" data-add="${p.type}" aria-label="Add ${p.name}">＋</button></div><div class="product-info"><span>${p.category}</span><strong>${p.name}</strong><small>£${p.price.toLocaleString('en-GB')} · ${p.finish || 'Studio finish'}</small></div></article>`).join('')||'<div class="no-results">No pieces found. Try another search.</div>';
  if(matches.length>list.length)$('#catalogGrid').insertAdjacentHTML('beforeend',`<button class="catalog-more" id="loadMoreItems">Load more · ${matches.length-list.length} remaining</button>`);
  $('#loadMoreItems')?.addEventListener('click',()=>{catalogLimit+=60;renderCatalog();});
  $$('.add-product').forEach(btn=>btn.addEventListener('click',e=>{e.stopPropagation();addItem(btn.dataset.add);}));$$('.product-card').forEach(card=>{card.addEventListener('dragstart',e=>{state.draggingType=card.dataset.type;e.dataTransfer.setData('text/plain',card.dataset.type);e.dataTransfer.effectAllowed='copy';});card.addEventListener('dragend',()=>state.draggingType=null);});
}

function showToast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>el.classList.remove('show'),2300);}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
function safeFilename(name){return (name||'premat-design').trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'premat-design';}
function exportPng(){
  if(!renderer){showToast('3D rendering is unavailable in this browser.');return;}
  const canvas=renderer.domElement;
  const rect=$('#threeStage').getBoundingClientRect();
  const aspect=rect.width/Math.max(rect.height,1);
  const width=6144, height=Math.round(width/aspect);
  const gl=renderer.getContext();
  const max=Math.min(renderer.capabilities.maxTextureSize, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
  const scale=Math.min(1,max/width,max/height);
  if(scale<1)showToast(`GPU limit reached. Exporting at ${Math.floor(width*scale)}px wide.`);
  const targetWidth=Math.max(1,Math.floor(width*scale)), targetHeight=Math.max(1,Math.floor(height*scale));
  const previous={width:canvas.width,height:canvas.height,pixelRatio:renderer.getPixelRatio()};
  try {
    renderer.setPixelRatio(1); renderer.setSize(targetWidth,targetHeight,false);
    camera.aspect=targetWidth/targetHeight; camera.updateProjectionMatrix();
    renderer.render(scene,camera);
    canvas.toBlob(blob=>{
      renderer.setPixelRatio(previous.pixelRatio);
      renderer.setSize(rect.width,rect.height,false);
      camera.aspect=rect.width/Math.max(rect.height,1); camera.updateProjectionMatrix();
      if(!blob){showToast('Could not create the high-resolution room image.');return;}
      downloadBlob(blob,`${safeFilename(state.roomName)}-6k.png`);
      showToast(`High-resolution image exported · ${targetWidth} × ${targetHeight}px`);
    },'image/png');
  } catch(error) {
    renderer.setPixelRatio(previous.pixelRatio); renderer.setSize(rect.width,rect.height,false);
    camera.aspect=aspect; camera.updateProjectionMatrix();
    console.error('PreMat high-resolution export failed:',error); showToast('High-resolution export failed on this device.');
  }
}

function exportHtml(){const data={name:state.roomName,width:state.roomWidth,depth:state.roomDepth,wallColor:state.wallColor,floorColor:state.floorColor,roomImage:state.roomImage,items:state.items.map(x=>({...x,baseType:catalog.find(p=>p.type===x.type)?.baseType||x.type,scale:catalog.find(p=>p.type===x.type)?.scale||1,color:catalog.find(p=>p.type===x.type)?.color||'#d9cdbb'}))};const json=JSON.stringify(data).replace(/</g,'\\u003c');const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(state.roomName)} — PreMat</title><style>*{box-sizing:border-box}body{margin:0;background:#f1eee8;color:#292820;font:14px Arial,sans-serif}.bar{height:64px;padding:0 24px;display:flex;align-items:center;justify-content:space-between;background:#fbfaf7;border-bottom:1px solid #e5e0d8}.brand{font-size:21px;font-weight:700;letter-spacing:-1px}.brand i{color:#9c7955}button{border:0;background:#292b25;color:white;border-radius:8px;padding:10px 15px;cursor:pointer}#view{height:calc(100vh - 64px);min-height:400px}small{color:#858074}</style><script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}</script></head><body><header class="bar"><div class="brand">PreMat<i>.</i> <small> / ${escapeHtml(state.roomName)}</small></div><button onclick="location.reload()">Reset view</button></header><div id="view"></div><script type="module">import * as THREE from 'three';import{OrbitControls}from'three/addons/controls/OrbitControls.js';const data=${json};const mount=document.querySelector('#view');const scene=new THREE.Scene();scene.background=new THREE.Color('#e6e1d8');const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(8.4,6.5,9.6);const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;mount.appendChild(renderer.domElement);const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1.05,0);controls.enableDamping=true;scene.add(new THREE.HemisphereLight('#fff8ed','#837565',2));const light=new THREE.DirectionalLight('#fff2db',3.2);light.position.set(-4,9,6);light.castShadow=true;scene.add(light);const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.78});const room=new THREE.Group();scene.add(room);const wallMaterial=mat(data.wallColor);wallMaterial.side=THREE.DoubleSide;const floor=new THREE.Mesh(new THREE.PlaneGeometry(data.width,data.depth),mat(data.floorColor));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;room.add(floor);for(const [w,h,x,y,z,ry]of[[data.width,3.05,0,1.525,-data.depth/2,0],[data.depth,3.05,-data.width/2,1.525,0,Math.PI/2],[data.depth,3.05,data.width/2,1.525,0,-Math.PI/2]]){const wall=new THREE.Mesh(new THREE.PlaneGeometry(w,h),wallMaterial);wall.position.set(x,y,z);wall.rotation.y=ry;room.add(wall)}const fg=new THREE.Group();scene.add(fg);function box(g,w,h,d,c,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m)}function cyl(g,rt,rb,h,c,x,y,z){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,24),mat(c));m.position.set(x,y,z);m.castShadow=true;g.add(m)}function add(it){const g=new THREE.Group();g.position.set(it.x,0,it.z);g.rotation.y=it.rotation;g.scale.setScalar(it.scale||1);fg.add(g);const wood='#76513a',fabric='#d9cdbb',accent='#a99b87',brass='#b18a4e',leaf='#667653';switch(it.baseType||it.type){case'sofa':box(g,2.25,.28,.88,fabric,0,.42,0);box(g,2.25,.65,.24,fabric,0,.84,-.32);box(g,2.48,.52,.22,accent,0,.69,-.42);for(const x of[-.73,0,.73])box(g,.7,.23,.72,fabric,x,.69,.02);for(const x of[-1.02,1.02])box(g,.24,.58,.85,fabric,x,.67,0);break;case'armchair':box(g,.92,.25,.82,accent,0,.42,.02);box(g,.92,.68,.2,accent,0,.79,-.28);box(g,.84,.18,.64,fabric,0,.65,.03);for(const x of[-.49,.49])box(g,.2,.53,.82,accent,x,.66,0);break;case'desk':box(g,1.65,.12,.76,wood,0,.78,0);for(const x of[-.69,.69])for(const z of[-.27,.27])box(g,.09,.72,.09,'#49392e',x,.39,z);box(g,.72,.28,.65,wood,0,.58,-.02);break;case'coffee-table':cyl(g,.65,.65,.12,wood,0,.53,0);cyl(g,.24,.28,.48,'#49392e',-.26,.26,0);cyl(g,.24,.28,.48,'#49392e',.26,.26,0);break;case'floor-lamp':cyl(g,.25,.25,.07,brass,0,.05,0);cyl(g,.025,.025,1.65,brass,0,.88,0);const sh=new THREE.Mesh(new THREE.CylinderGeometry(.24,.36,.42,32),mat('#eee1c9'));sh.position.y=1.85;g.add(sh);break;case'olive-tree':cyl(g,.055,.1,1.05,'#806044',0,.55,0);for(let i=0;i<24;i++){const a=i*2.399,y=.72+(i%6)*.22,r=.22+(i%4)*.07;const m=new THREE.Mesh(new THREE.SphereGeometry(.13,16,12),mat(leaf));m.position.set(Math.cos(a)*r,y,Math.sin(a)*r);m.scale.set(.72,1.25,.7);g.add(m)}cyl(g,.24,.18,.38,'#c5b8a5',0,.19,0);break;case'bed':box(g,1.9,.24,2.2,wood,0,.34,0);box(g,1.94,.65,.12,wood,0,.68,-1.02);box(g,1.78,.22,2.02,fabric,0,.53,0);box(g,1.8,.18,1.3,'#e8e1d5',0,.68,.28);box(g,1.82,.045,.55,'#68735b',0,.83,.76);break;case'bookcase':case'wardrobe':box(g,1.4,2,.14,wood,0,1,0);for(let y=.4;y<1.9;y+=.4)box(g,1.3,.05,.4,wood,0,y,.1);break;case'sideboard':case'tv-console':box(g,1.7,.6,.5,wood,0,.4,0);break;case'dining-chair':box(g,.5,.12,.5,accent,0,.48,0);box(g,.5,.65,.1,accent,0,.82,-.2);break;case'dining-table':box(g,1.9,.12,1.05,wood,0,.78,0);for(const x of[-.78,.78])for(const z of[-.39,.39])box(g,.09,.72,.09,wood,x,.38,z);break;case'rug':box(g,2.3,.035,1.65,accent,0,.025,0);break;case'ottoman':cyl(g,.48,.44,.42,fabric,0,.35,0);break;case'mirror':box(g,1.1,1.9,.1,wood,0,1,0);break;case'pendant':cyl(g,.3,.12,.34,brass,0,.95,0);break;case'wall-art':box(g,1.15,.82,.07,wood,0,1.25,0);break;case'side-table':cyl(g,.42,.42,.1,wood,0,.55,0);break;case'bench':box(g,1.35,.16,.42,accent,0,.48,0);for(const x of[-.55,.55])for(const z of[-.14,.14])box(g,.06,.42,.06,wood,x,.22,z);break;} }if(data.roomImage){new THREE.TextureLoader().load(data.roomImage,t=>{t.colorSpace=THREE.SRGBColorSpace;const photo=new THREE.Mesh(new THREE.PlaneGeometry(data.width*.78,1.65),new THREE.MeshBasicMaterial({map:t}));photo.position.set(0,1.58,-data.depth/2+.012);room.add(photo)})}data.items.forEach(it=>{add(it);fg.children.at(-1).traverse(o=>{if(o.isMesh&&o.material?.color&&it.color&&!['olive-tree','floor-lamp','pendant'].includes(it.baseType||it.type))o.material.color.set(it.color)})});function resize(){const w=mount.clientWidth,h=mount.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)}new ResizeObserver(resize).observe(mount);resize();function loop(){requestAnimationFrame(loop);controls.update();renderer.render(scene,camera)}loop();<\/script></body></html>`;downloadBlob(new Blob([html],{type:'text/html'}),`${safeFilename(state.roomName)}.html`);showToast('Interactive HTML5 room exported');}
function saveProject(){
  const payload={format:'premat-project',version:3,createdAt:new Date().toISOString(),...serializeState()};
  downloadBlob(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),`${safeFilename(state.roomName)}.premat.json`);
  showToast('Editable PreMat project saved');
}
function loadProject(file){
  if(file.size>45*1024*1024){showToast('Project files must be smaller than 45 MB.');return;}
  const reader=new FileReader();
  reader.onerror=()=>showToast('The project file could not be read.');
  reader.onload=()=>{
    let data;
    try{data=JSON.parse(reader.result);}catch(error){showToast('That file is not valid project JSON.');return;}
    const valid=data?.format==='premat-project'&&[2,3].includes(data.version)&&Array.isArray(data.items)&&data.items.length<=500&&Number.isFinite(data.roomWidth)&&Number.isFinite(data.roomDepth)&&data.roomWidth>=3&&data.roomWidth<=10&&data.roomDepth>=3&&data.roomDepth<=10&&data.items.every(x=>catalog.some(p=>p.type===x.type)&&Number.isFinite(x.x)&&Number.isFinite(x.z)&&Number.isFinite(x.rotation));
    if(!valid){showToast('This is not a supported PreMat project.');return;}
    pushHistory();restoreState(data);showToast('Project opened successfully');
  };
  reader.readAsText(file);
}

function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

function bindEvents(){
  $('#uploadBtn').addEventListener('click',()=>$('#roomFile').click());$('#uploadCard').addEventListener('dragover',e=>{e.preventDefault();$('#uploadCard').classList.add('dragover')});$('#uploadCard').addEventListener('dragleave',()=>$('#uploadCard').classList.remove('dragover'));$('#uploadCard').addEventListener('drop',e=>{e.preventDefault();$('#uploadCard').classList.remove('dragover');const file=e.dataTransfer.files[0];if(file)loadRoomFile(file)});
  $('#roomFile').addEventListener('change',e=>{const file=e.target.files[0];if(file)loadRoomFile(file);e.target.value='';});
  $('#projectName').addEventListener('input',e=>{state.roomName=e.target.value||'Untitled room'});
  $('#searchItems').addEventListener('input',()=>{catalogLimit=60;renderCatalog();});
  $$('#categories .category').forEach(btn=>btn.addEventListener('click',()=>{state.category=btn.dataset.category;catalogLimit=60;$$('#categories .category').forEach(x=>x.classList.toggle('active',x===btn));renderCatalog();}));
  $('#roomWidth').addEventListener('pointerdown',()=>pushHistory());$('#roomWidth').addEventListener('input',e=>{state.roomWidth=Number(e.target.value);buildRoom();rebuildFurniture();updateDimensions();if(state.selected!==null)selectItem(state.selected);});
  $('#roomDepth').addEventListener('pointerdown',()=>pushHistory());$('#roomDepth').addEventListener('input',e=>{state.roomDepth=Number(e.target.value);buildRoom();rebuildFurniture();updateDimensions();if(state.selected!==null)selectItem(state.selected);});
  for(const [container,key] of [['wallSwatches','wallColor'],['floorSwatches','floorColor']])$$(`.swatch`, $(`#${container}`)).forEach(btn=>btn.addEventListener('click',()=>{pushHistory();state[key]=btn.dataset.color;$$(`#${container} .swatch`).forEach(x=>x.classList.toggle('selected',x===btn));buildRoom();rebuildFurniture();}));
  $('#gridToggle').addEventListener('click',()=>{state.showGrid=!state.showGrid;if(gridHelper)gridHelper.visible=state.showGrid;$('#gridToggle').classList.toggle('active',state.showGrid)});
  $('#orbitMode').addEventListener('click',()=>{if(!controls){showToast('3D rendering is unavailable in this browser.');return;}state.viewMode=state.viewMode==='pan'?'orbit':'pan';controls.mouseButtons.LEFT=state.viewMode==='pan'?THREE.MOUSE.PAN:THREE.MOUSE.ROTATE;controls.mouseButtons.RIGHT=state.viewMode==='pan'?THREE.MOUSE.ROTATE:THREE.MOUSE.PAN;$('#orbitMode').classList.toggle('active',state.viewMode==='orbit');$('#orbitMode').title=state.viewMode==='orbit'?'Orbit view — left-drag to rotate':'Pan view — left-drag to move the camera';showToast(state.viewMode==='orbit'?'Orbit mode':'Pan mode');});
  $('#resetCamera').addEventListener('click',()=>{if(!controls)return;camera.position.set(8.4,6.5,9.6);controls.target.set(0,1.05,0);controls.update();});
  $('#fullscreen').addEventListener('click',()=>{const el=$('#stageWrap');if(!document.fullscreenElement)el.requestFullscreen?.();else document.exitFullscreen?.();});
  bindStudioModes(); bindCommandPalette(); bindHomeScreen();
  $('#undoBtn').addEventListener('click',undo);$('#redoBtn').addEventListener('click',redo);
  $('#saveProject').addEventListener('click',saveProject);$('#loadProject').addEventListener('click',()=>$('#projectFile').click());$('#projectFile').addEventListener('change',e=>{const file=e.target.files[0];if(file)loadProject(file);e.target.value='';});
  $('#exportImage').addEventListener('click',()=>{$('#exportModal').hidden=false});$('#exportHtml').addEventListener('click',exportHtml);$('#downloadScene').addEventListener('click',()=>{$('#exportModal').hidden=false});$('#modalPng').addEventListener('click',()=>{exportPng();$('#exportModal').hidden=true});$('#modalHtml').addEventListener('click',()=>{exportHtml();$('#exportModal').hidden=true});$('#closeModal').addEventListener('click',()=>$('#exportModal').hidden=true);$('#exportModal').addEventListener('click',e=>{if(e.target.id==='exportModal')$('#exportModal').hidden=true});
  $('#newProject').addEventListener('click',()=>{pushHistory();state.items=[];state.roomImage=null;state.roomName='Untitled living room';$('#projectName').value=state.roomName;$('#fileMeta').textContent='JPG, PNG or WEBP · up to 30 MB';$('#stageHint').classList.remove('hidden');buildRoom();if(furnitureGroup)clearGroup(furnitureGroup);selectItem(null);updateSummary();$('#statusText').textContent='Your room is ready to furnish';showToast('A fresh room is ready');});
  $('#settingsReset').addEventListener('click',()=>{pushHistory();state.roomWidth=6;state.roomDepth=5;state.wallColor='#e9e4db';state.floorColor='#b99673';buildRoom();rebuildFurniture();syncControls();});
  const stage=$('#stageWrap');stage.addEventListener('dragover',e=>{if(state.draggingType){e.preventDefault();stage.classList.add('drop-active')}});stage.addEventListener('dragleave',()=>stage.classList.remove('drop-active'));stage.addEventListener('drop',e=>{if(!state.draggingType)return;e.preventDefault();stage.classList.remove('drop-active');const fake={clientX:e.clientX,clientY:e.clientY};const point=intersectFloor(fake);addItem(state.draggingType,point||new THREE.Vector3(0,0,0));state.draggingType=null;});
  window.addEventListener('keydown',handleStudioKeys);
  window.addEventListener('beforeunload',persistAutosave);
}
function loadRoomFile(file){if(!/^image\/(png|jpeg|webp)$/.test(file.type)){showToast('Choose a JPG, PNG or WEBP image.');return;}if(file.size>30*1024*1024){showToast('That image is over the 30 MB limit.');return;}const reader=new FileReader();reader.onerror=()=>showToast('The selected image could not be read.');reader.onload=()=>{pushHistory();state.roomImage=reader.result;buildRoom();$('#fileMeta').textContent=`${file.name} · ${(file.size/1024/1024).toFixed(1)} MB`;$('#stageHint').classList.add('hidden');$('#statusText').textContent='Room reference added to your 3D space';showToast('Room reference added to your 3D space');};reader.readAsDataURL(file);}


function bindHomeScreen(){
  const home=$('#homeScreen');
  const close=()=>{home.classList.add('home-hidden');document.body.classList.remove('home-open');};
  const open=()=>{home.classList.remove('home-hidden');document.body.classList.add('home-open');};
  window.openPreMatHome=open;
  $('.brand').addEventListener('click',e=>{e.preventDefault();open();});
  $('.home-brand').addEventListener('click',e=>{e.preventDefault();close();});
  $('#homeOpenStudio').addEventListener('click',close);
  $('#homeStart').addEventListener('click',()=>{close();showToast('Your blank studio is ready');});
  $('#homeUpload').addEventListener('click',()=>{close();$('#roomFile').click();});
  $('#homeOpenProject').addEventListener('click',()=>{close();$('#projectFile').click();});
  $$('.template-card').forEach(card=>card.addEventListener('click',()=>{startTemplate(card.dataset.template);close();}));
  open();
}
function startTemplate(kind){
  pushHistory();state.items=[];if(furnitureGroup)clearGroup(furnitureGroup);selectItem(null);
  const layouts={
    living:[['sofa',0, -.65],['coffee-table',0,.72],['floor-lamp',-2, -.8],['olive-tree',2,-1.45],['armchair',1.65,.85]],
    work:[['desk',0,-.7],['armchair',0,.55],['floor-lamp',-1.75,-.55],['bookcase',2,-1.65],['olive-tree',2,1.45]],
    bedroom:[['bed',0,-.45],['side-table',-1.55,-.25],['side-table',1.55,-.25],['olive-tree',2,1.45],['rug',0,1.25]]
  };
  for(const [base,x,z] of layouts[kind]||layouts.living){const product=catalog.find(item=>item.baseType===base);if(product)addItem(product.type,new THREE.Vector3(x,0,z),false);}
  state.history=[];state.redo=[];updateUndoButtons();updateSummary();scheduleAutosave();$('#statusText').textContent='Template loaded · make it yours';showToast('Your room template is ready to edit');
}

const studioCommands = [
  {label:'Add a sofa',hint:'Catalogue · seating',run:()=>addItem(catalog.find(x=>x.baseType==='sofa').type)},
  {label:'Add a desk',hint:'Catalogue · workspace',run:()=>addItem(catalog.find(x=>x.baseType==='desk').type)},
  {label:'Add a plant',hint:'Catalogue · decor',run:()=>addItem(catalog.find(x=>x.baseType==='olive-tree').type)},
  {label:'Top-down plan',hint:'Camera mode',run:()=>setStudioMode('top')},
  {label:'Front elevation',hint:'Camera mode',run:()=>setStudioMode('front')},
  {label:'Walkthrough',hint:'Camera mode · WASD',run:()=>setStudioMode('walk')},
  {label:'Measurement mode',hint:'Measure floor distances',run:()=>setStudioMode('measure')},
  {label:'Toggle studio lighting',hint:'Lighting',run:()=>setStudioMode('light')},
  {label:'Presentation mode',hint:'Focus on the room',run:()=>setStudioMode('present')},
  {label:'Undo last change',hint:'Edit history',run:undo},
  {label:'Redo change',hint:'Edit history',run:redo},
  {label:'Save project',hint:'Download editable project',run:saveProject},
  {label:'Export high-resolution image',hint:'6K PNG',run:exportPng},
  {label:'Export interactive HTML5',hint:'Standalone scene',run:exportHtml},
  {label:'Reset camera',hint:'Camera',run:()=>$('#resetCamera').click()}
];
function bindCommandPalette(){
  const backdrop=$('#commandBackdrop'),input=$('#commandSearch'),list=$('#commandList');
  const draw=()=>{const q=input.value.trim().toLowerCase();const matches=studioCommands.filter(c=>(c.label+' '+c.hint).toLowerCase().includes(q));list.innerHTML=matches.map((c,i)=>`<button class="command-row" data-command="${studioCommands.indexOf(c)}"><span>${escapeHtml(c.label)}</span><small>${escapeHtml(c.hint)}</small><kbd>${i===0?'↵':''}</kbd></button>`).join('')||'<div class="command-empty">No matching actions</div>';list.querySelectorAll('[data-command]').forEach(b=>b.addEventListener('click',()=>{close();studioCommands[Number(b.dataset.command)].run();}));};
  const open=()=>{backdrop.hidden=false;input.value='';draw();requestAnimationFrame(()=>input.focus());};
  const close=()=>{backdrop.hidden=true;};
  window.openPreMatCommands=open; window.closePreMatCommands=close;
  input.addEventListener('input',draw);backdrop.addEventListener('click',e=>{if(e.target===backdrop)close();});input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();list.querySelector('.command-row')?.click();}if(e.key==='ArrowDown'){e.preventDefault();list.querySelector('.command-row')?.focus();}});
}
function bindStudioModes(){
  $$('.mode-chip').forEach(button=>button.addEventListener('click',()=>setStudioMode(button.dataset.mode)));
}
function setStudioMode(mode){
  if(!renderer||!controls){showToast('3D preview is unavailable.');return;}
  if(mode==='light'){
    state.lighting=state.lighting==='studio'?'daylight':'studio';
    scene.userData.ambient.intensity=state.lighting==='daylight'?2.7:2.0;
    scene.userData.keyLight.intensity=state.lighting==='daylight'?4.1:3.2;
    scene.userData.fillLight.intensity=state.lighting==='daylight'?1.7:1.2;
    scene.background.set(state.lighting==='daylight'?'#e9edf0':'#e6e1d8');
    showToast(state.lighting==='daylight'?'Daylight studio lighting':'Warm studio lighting');return;
  }
  if(mode==='present'){
    document.body.classList.toggle('presentation-mode');
    const active=document.body.classList.contains('presentation-mode');
    if(active){state.mode='present';}else{state.mode='orbit';}
    $$('.mode-chip').forEach(b=>b.classList.toggle('active',b.dataset.mode===(active?'present':'orbit')));
    resizeRenderer();showToast(active?'Presentation mode · press Esc to exit':'Studio editing restored');return;
  }
  state.mode=mode;
  controls.enabled=true;
  controls.mouseButtons.LEFT=THREE.MOUSE.ROTATE;controls.mouseButtons.RIGHT=THREE.MOUSE.PAN;
  if(mode==='orbit'){camera.position.set(8.4,6.5,9.6);controls.target.set(0,1.05,0);}
  if(mode==='top'){camera.position.set(0,Math.max(state.roomWidth,state.roomDepth)*1.85,0.001);controls.target.set(0,0,0);controls.maxPolarAngle=Math.PI/2;}
  if(mode==='front'){camera.position.set(0,3.1,state.roomDepth*1.9);controls.target.set(0,1.25,0);}
  if(mode==='walk'){camera.position.set(0,1.65,state.roomDepth*.34);controls.target.set(0,1.55,0);controls.minDistance=.2;controls.maxDistance=state.roomDepth*2;controls.maxPolarAngle=Math.PI*.88;showToast('Walkthrough · use W A S D to move, mouse to look');}
  if(mode==='measure'){showToast('Measurement mode · click two points on the floor');state.measureStart=null;state.measureEnd=null;}
  if(mode!=='walk'){controls.minDistance=4.5;controls.maxDistance=24;controls.maxPolarAngle=Math.PI*.485;}
  controls.update();$$('.mode-chip').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));
}
function handleStudioKeys(e){
  const typing=['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName);
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();window.openPreMatCommands?.();return;}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!typing){e.preventDefault();e.shiftKey?redo():undo();return;}
  if(e.key==='Escape'){if(!$('#commandBackdrop').hidden)window.closePreMatCommands?.();else if(document.body.classList.contains('presentation-mode'))setStudioMode('present');else $('#exportModal').hidden=true;return;}
  if(typing)return;
  if(e.key==='Delete'&&state.selected!==null){removeItem(state.selected);return;}
  const modes={'1':'orbit','2':'top','3':'front','4':'walk','5':'measure','p':'present'};
  if(modes[e.key.toLowerCase()]){setStudioMode(modes[e.key.toLowerCase()]);return;}
  if(e.key.toLowerCase()==='l'){setStudioMode('light');return;}
  if(state.mode==='walk'&&renderer){const step=.22;const forward=new THREE.Vector3();camera.getWorldDirection(forward);forward.y=0;forward.normalize();const right=new THREE.Vector3().crossVectors(forward,camera.up).normalize();if(e.key.toLowerCase()==='w')camera.position.addScaledVector(forward,step);if(e.key.toLowerCase()==='s')camera.position.addScaledVector(forward,-step);if(e.key.toLowerCase()==='a')camera.position.addScaledVector(right,-step);if(e.key.toLowerCase()==='d')camera.position.addScaledVector(right,step);controls.target.copy(camera.position).add(forward);}
}
let autosaveTimer;
function scheduleAutosave(){clearTimeout(autosaveTimer);autosaveTimer=setTimeout(persistAutosave,350);}
function persistAutosave(){try{localStorage.setItem('premat-autosave-v3',JSON.stringify({format:'premat-project',version:3,...serializeState()}));}catch(error){console.warn('PreMat autosave skipped:',error.message);}}
function restoreAutosave(){try{const raw=localStorage.getItem('premat-autosave-v3');if(!raw)return;const data=JSON.parse(raw);if(data?.format==='premat-project'&&[2,3].includes(data.version)&&Array.isArray(data.items)&&data.items.length<=500&&data.items.every(x=>catalog.some(p=>p.type===x.type)&&Number.isFinite(x.x)&&Number.isFinite(x.z)&&Number.isFinite(x.rotation))&&Number.isFinite(data.roomWidth)&&data.roomWidth>=3&&data.roomWidth<=10&&Number.isFinite(data.roomDepth)&&data.roomDepth>=3&&data.roomDepth<=10){restoreState(data);$('#statusText').textContent='Restored your last local session';}}catch(error){console.warn('PreMat autosave could not be restored:',error.message);}}

renderCatalog();bindEvents();initScene();updateUndoButtons();updateSummary();
restoreAutosave();
