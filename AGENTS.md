# 센트럴 문진 개발 지침

## GitHub PR 검토와 병합

- PR과 GitHub CI 상태는 GitHub CLI의 `gh` 스킬을 사용해 확인합니다. PR 번호, 대상 브랜치, HEAD SHA를 확인하고 변경 내용 및 검사 로그를 그 커밋에 연결합니다.
- 독립 검증에는 `verification-before-completion`을 적용합니다. 결과를 주장하기 전에 같은 커밋의 실제 테스트 결과를 확인합니다. 하네스가 실행한 호스트 검증 결과를 사용하고, 인수 조건과 관련한 누락을 별도로 검토합니다.
- 리뷰 보완에는 `receiving-code-review`를 적용합니다. 지적 사항을 실제 코드나 재현 사례와 대조하고 근거가 확인되면 수정한 뒤 동일 사례를 다시 실행합니다.
- PR 게시와 병합에는 `finishing-a-development-branch`의 검증 및 통합 순서를 적용합니다. 하네스가 PR 작성, 갱신, 병합을 담당합니다. 독립 검증과 GitHub `CI / verify`가 통과하고, PR HEAD가 검증한 커밋과 일치할 때 기존 권한과 GitHub 병합 규칙에 따라 병합합니다. CI 실패 시 해당 커밋의 검사 로그에서 실패한 단계와 재현 결과를 기록합니다.
- Cloud Shell의 사용자 스킬은 GitHub `cli/cli`의 `761ea6d`와 `obra/superpowers`의 `22f0b46` 버전에서 설치합니다.

## 보호자 MCP 개발

기존 하네스의 PR 게시·병합 규칙은 M 마일스톤에 적용합니다. 보호자 MCP 마일스톤은 별도 Herdr 워크플로를 사용합니다.

- 같은 워크스페이스의 `plan-build` 탭에서는 이슈마다 최신 `origin/main`에서 별도 worktree와 브랜치를 만듭니다. 테스트를 먼저 작성하고 예상한 이유로 실패하는지 확인한 뒤 구현합니다. PR을 열고 번호를 `review-merge` 탭에 전달합니다. 병합과 배포는 `plan-build` 역할에 포함되지 않습니다.
- `review-merge`의 main 체크아웃에서는 요청마다 [fresh-review](.agents/skills/fresh-review/SKILL.md)를 실행합니다. PR head마다 새 Codex가 검토합니다. `review-merge` 자체는 코드를 수정하거나 리뷰 판정을 작성하지 않습니다. 현재 head에 APPROVE가 있을 때만 `--squash --match-head-commit`으로 병합합니다. 검토한 SHA와 판정 코멘트 URL을 Herdr로 전달합니다.
- 배포가 승인되면 PR이 병합된 최신 main에서 실행합니다.
- 문진 응답의 의미 판정은 `resolveQuestionAnswer`로, 제출 검증은 `validateIntake`로 처리합니다.
- MCP 도구 목록을 고정합니다. 새 기능은 `expose: "feature"`로 등록합니다. 읽기 전용 도구에만 `readOnlyHint`를 붙이고, 삭제 도구에는 `destructiveHint`를 붙입니다.
- 보호자 개인정보 수집을 최소화하며 테스트와 리뷰에는 합성 데이터만 씁니다.
