# Agent instructions

## Make local changes only; the user owns git

Edit files in this checkout and leave every git operation to the user, who
reviews and commits your changes. Unless the user explicitly asks for a
specific operation:

- Do not stage, commit, push, pull, merge, rebase, stash, reset, or switch
  branches.
- Do not create branches or git worktrees, including an agent's own worktree
  or isolation mode. Work in the main checkout, on the branch the user has
  checked out.
- Do not open, update, merge, or close pull requests, or create tags or
  releases.
- Do not run commands that publish to or propose changes on GitHub or Hugging
  Face: `npm run publish -- --apply`, `npm run gilde -- --apply`,
  `npm run sync-pr`, `npm run caselaw -- publish ... --apply`, or a workflow
  dispatch. The same commands without `--apply` only preview, and are fine.

Read-only git commands such as `git status`, `git diff`, and `git log` are
fine. When you finish, list the files you changed so the user can review and
commit them.

Worktrees are a particular problem here. The catalogs make this a very large
checkout, so each worktree duplicates tens of thousands of files, and stray
worktrees and branches are left for someone to find and clean up.
