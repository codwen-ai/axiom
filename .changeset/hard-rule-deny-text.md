---
"@codai/axiom-mcp": patch
---

The deny text of a hard code now ends with `— hard rule: denied in every mode; no override,
ticket or user approval unlocks it`. The reason of `house.forcePush` still read "ask the user
first", so an agent asked for an approval that could not unlock anything.

`house.forcePush` also carries a `fix`: push a new commit instead of rewriting, and delete a
remote branch with plain `git push <remote> --delete <branch>` (no force or lease flag, no word
starting with `+`). Which commands the rule matches is unchanged.
