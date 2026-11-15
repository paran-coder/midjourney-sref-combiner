# Midjourney SREF Combiner

검수된 Midjourney SREF 코드와 임의 코드를 DB·랜덤·혼합 방식으로 조합하고, 근거가 확인된 스타일 프리셋을 제공하는 웹 애플리케이션입니다.

## v1.6.0 핵심 변경

기존의 6개 카테고리 × 2개 샘플 프리셋을 폐기했습니다. v1.6.0은 **12개 실사용 카테고리 × 각 6개 = 72개 프리셋**을 제공합니다.

- 시네마틱 / 필름
- 패션 / 에디토리얼
- 인물 / 뷰티
- 아날로그 / 빈티지
- 일러스트 / 그래픽
- 애니 / Niji
- 판타지 / 초현실
- 제품 / 광고
- 건축 / 인테리어
- 미니멀 / 디자인
- 3D / CGI
- 파인아트 / 회화

프리셋에 쓰는 코드는 `data/imports/2026-11-15-curated-presets.txt`를 통해 일반 DB 파이프라인에 편입됩니다. `scripts/test-presets.mjs`가 빌드 전에 모든 프리셋 코드가 실제 생성 DB에 존재하는지 검사합니다.

## 데이터 관리 구조

```text
data/imports/*.txt
        ↓
scripts/build-sref-db.mjs
        ↓
client/src/data/sref-database.json
        ↓
웹앱 + Excel 자동 생성
```

프리셋은 별도 카탈로그로 관리합니다.

```text
client/src/data/preset-catalog.json
        ↓
scripts/test-presets.mjs ── DB 코드 존재 여부 검증
        ↓
스타일 프리셋 UI
```

### 새 SREF 추가 방법

1. `data/imports/`에 `.txt` 파일을 추가합니다.
2. GitHub에 Commit/Push 합니다.
3. Vercel 빌드가 모든 TXT를 읽어 DB를 다시 생성합니다.
4. 신규 코드 수는 화면에 자동 반영됩니다.

예시:

```text
--sref 3186922520
--sref 1636187491 2354286329
--sref 2921367196 --niji 7
--sref 1235558871::1 --niji 7
--sref 4371870492 --profile op2hwq1
```

## 프리셋 근거와 주의사항

프리셋은 공개 SREF 라이브러리에서 스타일 특성을 확인한 코드를 사용합니다. 상세 출처는 `PRESET_SOURCES.md`에 기록했습니다.

SREF 결과는 프롬프트와 Midjourney/Niji 모델 버전에 따라 달라질 수 있습니다. 카탈로그의 스타일명은 해당 공개 레퍼런스의 태그·설명을 바탕으로 한 탐색용 분류입니다.

## 주요 기능

- DB 전용 / 완전 랜덤 / 혼합 3가지 생성 모드
- TXT 자동 import와 중복 제거
- SREF 가중치 / Niji / 버전 / Profile 메타데이터 보존
- 12개 카테고리 / 72개 검증 프리셋
- 프리셋별 출처 표시와 원클릭 복사
- 키워드 추천
- 히스토리 및 즐겨찾기
- Excel 자동 생성

## 실행

```bash
pnpm install
pnpm dev
```

프로덕션 빌드:

```bash
pnpm build
```

빌드는 다음 순서로 실행됩니다.

```text
SREF DB 생성 → 프리셋/DB 관계 검증 → Vite build
```

프리셋 검증만 실행:

```bash
pnpm test:presets
```

## 직접 수정하지 않는 파일

- `client/src/data/sref-database.json`
- `data/generated/sref-database.json`
- `data/generated/midjourney_sref_database.xlsx`

위 파일은 빌드 결과물입니다. SREF 원본은 `data/imports/*.txt`입니다.

## 기술 스택

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- pnpm
