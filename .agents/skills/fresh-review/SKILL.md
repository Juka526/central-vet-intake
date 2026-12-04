---
name: fresh-review
description: Review and merge one MCP pull request with a fresh Codex at its exact head.
---

From the review-merge Herdr tab, update the clean main checkout to origin/main. Cache the Node 22 bookworm-slim Docker image before review.

```bash
.agents/skills/fresh-review/run.sh <pr-number> <issue-number>
```

Use `--review-only` when testing a review followed by a push. Start a fresh run after a push. The dispatcher fetches the exact PR head, creates a detached worktree and launches one new Codex session in a dedicated Herdr tab. It reads standards from origin/main and passes the pinned diff, issue and test evidence to Codex.

The reviewer has a read-only sandbox, no shell tool, no user-configured tools, hooks or delegated agents, and no approval prompts. Its test process uses a read-only container with a read-only checkout and no network or host credentials. The review-merge dispatcher alone posts the reviewer's Korean verdict for that SHA. It merges only after an APPROVE and a final head check using `--squash --match-head-commit`. The script cleans the reviewer tab and checkout when it exits.

Keep the review and merge process in the dedicated tab and use the same local repository for all runs. The runner locks each PR across its local worktrees and rechecks that its own published approval is still the latest verdict for the reviewed head before merging. Send the PR number, reviewed SHA and verdict comment URL to plan-build. If origin/main lacks the trusted runner or standards, stop and report that the first trusted revision is required.
