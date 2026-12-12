# PreMat — 인테리어 스튜디오

**공간을 3D로 디자인하고 모든 디테일을 취향에 맞게 꾸며보세요.**

PreMat은 Three.js와 Vite로 만든 브라우저 기반 인테리어 디자인 스튜디오입니다. 절차적 가구 카탈로그, 편집 가능한 3D 공간, 사진 참조, 프로젝트 파일 및 고해상도 내보내기를 제공합니다.

## 주요 기능

크기, 벽 색상, 바닥 마감을 조정해 방을 만드세요. 사진은 시각적 참조로 배치되며 한 장의 사진으로 보이지 않는 공간 구조를 복원하지는 않습니다. 20개 절차적 모델과 20개 마감으로 생성된 1,000개 SKU를 검색할 수 있습니다. 가구 추가, 드래그 이동, 회전, 복제, 삭제를 지원합니다. 최대 40단계 실행 취소/다시 실행, `.premat.json` 저장, 로컬 자동 저장 복원, 최대 6K 목표 PNG 및 인터랙티브 HTML5 내보내기를 제공합니다.

## 스튜디오 모드

Orbit: 회전·확대·이동. Plan: 평면도. Elevation: 정면도. Walk: W/A/S/D와 마우스로 이동. Measure: 바닥의 두 점을 클릭해 미터 단위 거리 측정. Lighting: 따뜻한 조명과 주광 전환. Present: 편집 패널 숨기기; Escape로 복귀.

## 설치

정적 서버에는 Python 3.10 이상, Vite에는 Node.js 20 이상과 npm이 필요합니다. 폴더 압축을 풀고 `python3 server.py`(Windows는 `py server.py`)를 실행한 뒤 `http://127.0.0.1:4173`을 여세요. 개발: `npm install`, `npm run dev`. 검사 및 빌드: `npm run check`, `npm run build`, `npm run preview`.

## 단축키

1 Orbit · 2 Plan · 3 Elevation · 4 Walk · 5 Measure · L Lighting · P Present · Ctrl/⌘+K 명령 · Ctrl/⌘+Z 실행 취소 · Ctrl/⌘+Shift+Z 다시 실행 · Delete 삭제 · Escape 닫기.

## 프로젝트 및 내보내기

Save project는 편집 가능한 JSON 파일을 다운로드합니다. Open project는 불러오기 전에 형식을 검증합니다. 자동 저장은 브라우저 로컬 저장소를 사용합니다. 보관용 사본은 프로젝트를 다운로드하세요. PNG는 GPU 한도 내에서 너비 6,144픽셀을 목표로 합니다. HTML5에는 장면 데이터가 포함되며 Three.js를 CDN에서 불러오므로 인터넷이 필요합니다. PNG/JPEG/WEBP 사진은 최대 30MB입니다.

## 문제 해결

3D 화면이 비어 있으면 WebGL을 활성화하고 그래픽 드라이버를 업데이트하세요. 모듈이 로드되지 않으면 jsDelivr 연결을 확인하거나 Vite를 사용하세요. 4173 포트가 사용 중이면 비우세요. 대형 PNG 내보내기에 실패하면 GPU 사용량이 높은 탭을 닫으세요. 로컬 저장소 용량이 부족하면 큰 사진이 저장되지 않을 수 있습니다.

## 기술 참고

방과 가구는 절차적으로 생성된 Three.js 메시입니다. 1,000개 SKU는 20개 모델의 마감·크기·가격 변형이며 각각 별도로 제작한 GLB 파일 1,000개가 아닙니다. 사진은 참조 텍스처입니다. AI 공간 재구성, GLB/GLTF 가져오기, 연결된 쇼핑몰 및 클라우드 동기화는 포함되지 않습니다.

---

[English master guide](../../README.md) · PreMat Interior Studio 3.0.0
