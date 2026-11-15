# v1.6.0 검증 결과

검증일: 2026-11-15

## 프리셋 카탈로그

- 카테고리: 12개
- 프리셋: 72개
- 프리셋 코드 참조: 72회
- 큐레이션 고유 코드: 70개
- 카테고리당 최소 프리셋: 6개
- 중복 category id: 0
- 중복 preset id: 0
- 출처 URL 누락: 0
- 태그 누락: 0

## DB 관계

로컬 v1.5.0 기준 데이터에 큐레이션 TXT를 추가해 검증:

- 생성 DB: 907개 고유 코드
- 프리셋 72회 코드 참조가 모두 생성 DB에 존재: 통과
- SREF 파서 회귀 테스트: 통과

2026-11-15 현재 GitHub `data/imports` 5개 TXT를 같은 파싱 규칙으로 재집계한 결과:

- 기존 고유 코드: 1,256개
- 큐레이션 고유 코드: 70개
- 기존 데이터와 큐레이션 중복: 0개
- 현재 GitHub에 업데이트를 덮어쓴 뒤 예상 고유 코드: 1,326개

실제 Vercel 빌드에서는 `[SREF DB]` 로그가 최종 수량을 다시 계산하므로 이 숫자가 최종 기준입니다.

## 소스 검사

- `scripts/build-sref-db.mjs`: Node 구문 검사 통과
- `scripts/test-presets.mjs`: Node 구문 검사 및 실행 통과
- `scripts/test-sref-pipeline.mjs`: 실행 통과
- client TS/TSX 78개 파일 TypeScript 구문 변환 검사: 오류 0개
- 현재 작업 컨테이너에는 프로젝트 `node_modules`가 없어 의존성까지 포함한 전체 `tsc` / Vite bundle은 실행하지 못함

## 배포 시 확인할 로그

```text
[SREF DB] ... unique codes / ... occurrences / ... TXT files
[PRESETS] 12 categories / 72 presets / 72 code references verified against ... DB codes
vite ... building...
```
