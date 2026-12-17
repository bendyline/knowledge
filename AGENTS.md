# Agent instructions

## Do not use git worktrees

Work in the main checkout of this repository. Do not create git worktrees
(`git worktree add`, or an agent's own worktree or isolation mode).

The catalogs make this a very large checkout, so every worktree duplicates tens
of thousands of files. Worktrees also leave behind branches and folders that
someone then has to find and clean up.

If you need a separate branch, create it in the main checkout. When its pull
request is merged or closed, delete the branch locally and on `origin`.
