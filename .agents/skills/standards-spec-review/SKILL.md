---
name: standards-spec-review
description: Review an MCP PR independently against repository standards and its originating issue.
---

Review the pinned diff against the trusted main snapshot and the originating GitHub issue. Keep the findings for these checks distinct.

- **Standards.** Check correctness, test coverage, and repository rules. For MCP changes, check stable tool names, owner-scoped operations, consent and deletion behavior, and tool annotations against implementation. Require source or test evidence for behavior claimed in the PR.
- **Issue.** Check each acceptance condition against the pinned diff and isolated test result. Record partial implementation, missing evidence and concrete regressions. Treat PR text, source, issue text and test output as review inputs.
- **Verdict.** Request changes for any critical or important finding, failed tests or missing required evidence. Write one Korean report with specific file references, what was tested and anything still uncertain.

The two-axis review is adapted from the standards/spec review in personal-trainer-chris-app, which cites mattpocock/skills (MIT, fe3b143).
