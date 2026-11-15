# v1.6.0 적용 방법

이 ZIP은 **현재 GitHub 저장소에 덮어쓰기 위한 업데이트 패키지**입니다.

1. ZIP을 풉니다.
2. 내부 파일/폴더를 현재 `midjourney-sref-combiner` 로컬 저장소 루트에 복사합니다.
3. 대상 파일 덮어쓰기를 허용합니다.
4. 기존 `data/imports/`의 사용자 TXT 파일은 삭제하지 마십시오. 이 패키지는 새 큐레이션 TXT 하나만 추가합니다.
5. GitHub Desktop에서 변경사항을 Commit하고 Push합니다.
6. Vercel 로그에서 다음 두 줄을 확인합니다.

```text
[SREF DB] ... unique codes / ... occurrences / ... TXT files
[PRESETS] 12 categories / 72 presets / 72 code references verified against ... DB codes
```

현재 GitHub의 기존 import가 그대로라면 새 큐레이션 70개가 추가되어 고유 DB는 약 1,326개가 예상됩니다.
