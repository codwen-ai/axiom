---
"@codwen/axiom-apply": major
"@codwen/axiom-axm": major
"@codwen/axiom-axm-lsp": major
"@codwen/axiom-canon": major
"@codwen/axiom-checks": major
"@codwen/axiom-emitters-web": major
"@codwen/axiom-hook-darwin-arm64": major
"@codwen/axiom-hook-darwin-x64": major
"@codwen/axiom-hook-linux-arm64": major
"@codwen/axiom-hook-linux-x64": major
"@codwen/axiom-hook-win32-x64": major
"@codwen/axiom-mcp": major
"@codwen/axiom-plan": major
"@codwen/axiom-schema": major
---

Renamed the package scope from `@codai/axiom-*` to `@codwen/axiom-*` (the Codwen republish).
The `@codai` listings on npm stay published under the old scope; the first `@codwen` release
publishes these packages under the new scope (enable npm trusted publishing for the new names
first: `scripts/npm-trust-all.ps1`). Supersedes D-07.
