# PreMat — Estúdio de interiores

**Crie uma divisão em 3D. Personalize cada detalhe.**

PreMat é um estúdio de design de interiores no navegador, criado com Three.js e Vite. Combina um catálogo procedural de móveis, uma divisão 3D editável, fotografias de referência, projetos e exportações de alta resolução.

## Funcionalidades

Crie divisões com dimensões, paredes e pavimentos ajustáveis. Adicione uma fotografia como referência visual; uma única imagem não reconstrói a geometria oculta. Explore 1.000 SKUs gerados a partir de 20 modelos procedurais e 20 acabamentos. Arraste móveis, selecione, mova, rode, duplique ou elimine. Anule/refaça até 40 alterações. Guarde projetos `.premat.json`, restaure a gravação local e exporte PNG até 6K ou cenas HTML5 interativas.

## Modos do estúdio

Órbita: rode, amplie e desloque a câmara. Planta: vista superior. Alçado: vista frontal. Passeio: use W/A/S/D e o rato. Medir: clique em dois pontos no chão para medir em metros. Iluminação: luz quente ou luz do dia. Apresentação: oculta os painéis; prima Escape para regressar.

## Instalação

Python 3.10+ para o servidor estático; Node.js 20+ e npm para Vite. Extraia a pasta, execute `python3 server.py` (Windows: `py server.py`) e abra `http://127.0.0.1:4173`. Desenvolvimento: `npm install`, `npm run dev`. Verificação e compilação: `npm run check`, `npm run build`, `npm run preview`.

## Atalhos

1 órbita · 2 planta · 3 alçado · 4 passeio · 5 medir · L iluminação · P apresentação · Ctrl/⌘+K comandos · Ctrl/⌘+Z anular · Ctrl/⌘+Shift+Z refazer · Delete eliminar · Escape fechar.

## Projetos e exportação

Guardar projeto descarrega um JSON editável. Abrir projeto valida o formato antes de carregar. A gravação automática usa o armazenamento local do navegador; descarregue o projeto para manter uma cópia. O PNG aponta para 6.144 píxeis de largura, limitado pela GPU. HTML5 inclui os dados da cena e carrega Three.js de um CDN, exigindo Internet. Fotos PNG/JPEG/WEBP até 30 MB.

## Resolução de problemas

Se a vista 3D estiver vazia, ative WebGL e atualize os controladores gráficos. Se os módulos não carregarem, verifique jsDelivr ou use Vite. Se a porta 4173 estiver ocupada, liberte-a. Se o PNG grande falhar, feche separadores que usem muita GPU. O armazenamento local pode rejeitar fotografias grandes; descarregue o projeto.

## Nota técnica

A divisão e os móveis são malhas Three.js procedurais. Os 1.000 SKUs são variantes de acabamento, escala e preço de 20 modelos, não 1.000 ficheiros GLB independentes. A fotografia é uma textura de referência; reconstrução por IA, importação GLB/GLTF, loja ligada e sincronização na nuvem não estão incluídas.

---

[English master guide](../../README.md) · PreMat Interior Studio 3.0.0
