# CHANGELOG v1.6.0

## Added

- 12개 실사용 스타일 카테고리
- 총 72개 큐레이션 프리셋
- `client/src/data/preset-catalog.json`
- 프리셋용 큐레이션 SREF 70개 (`data/imports/2026-11-15-curated-presets.txt`)
- `scripts/test-presets.mjs` 빌드 검증
- 프리셋 태그 / 출처 / 근거 링크 / 확인 버전 표시
- `PRESET_SOURCES.md`

## Changed

- 기존 6개 카테고리 × 2개 예제 프리셋 제거
- 하드코딩 예제 숫자 기반 프리셋을 근거 기반 데이터 카탈로그로 교체
- `pnpm build`, `pnpm dev`, `pnpm check`에 프리셋 검증 단계 추가
- 프리셋 UI를 12개 카테고리에 맞게 2/3/4열 반응형 구조로 확장
- 프리셋 탭 최대 폭을 2xl → 5xl로 확대
- package version 1.5.0 → 1.6.0

## Safety / data integrity

- 모든 프리셋 코드는 빌드 직전 생성된 SREF DB에 존재해야 함
- 누락 코드, 중복 ID, 빈 태그, 잘못된 출처 URL이 있으면 검증 실패
- SREF 스타일은 Midjourney 버전과 프롬프트에 따라 달라질 수 있다는 안내 추가
