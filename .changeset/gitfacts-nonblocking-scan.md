---
"@codai/axiom-mcp": patch
---

The clean-tree check (`git.cleanTreeFor`) no longer stalls the gate daemon:

- `gitDirtyPaths` decides an index entry from its `lstat` when its size and mtime match the index
  and it is not racy, as `git status` does, and opens the file only when the content has to be
  compared (through a descriptor whose inode is checked against that `lstat`). On a 25 488-entry
  checkout that is ~0.45 s instead of ~2.1 s, so a clean tree is proven inside the 2 s budget
  instead of failing closed on every mutating deploy.
- The scan hands the event loop back every 10 ms. In `axiom serve --hook` one mutating deploy
  command blocked every other agent's gate call for up to the whole budget (1.1-1.9 s measured),
  past the clients' 1.5 s timeout.
