---
"@codwen/axiom-apply": patch
"@codwen/axiom-mcp": patch
---

Security refresh after the 2026-12-31 audit:

- `writeJournal` opens its tmp file with `wx` and a random suffix, matching the write path in
  `write.ts`; a predictable `<target>.tmp-<pid>` name could be pre-planted inside
  `.axiom/journal/` by another same-user process.
- Dependency catalog and overrides lifted to the patched release for every open advisory
  (cross-spawn, undici, hono, @hono/node-server, zod copies, happy-dom, dompurify, minimatch,
  glob, semver, ws, qs, body-parser, fast-uri, css-what, domutils, parse5, ip-address,
  launch-editor, @azure/msal-node), plus @modelcontextprotocol/server and client 2.6.0,
  astro 7.5.5, starlight 0.43.4, vitest 5.1.2, sigstore 5.0.3, tsdown 0.23.13, tsx, chevrotain
  and @vscode/vsce. The conformance suite stays on 0.1.16: its `baseline.yml` and test are
  written for that suite line, and 0.2.0 adds SEP scenario families this server does not
  implement yet (a separate feature project, not a security fix).
- `pnpm` pinned to 12.31.0 (GHSA-jg5c-8mvg-5wph wants >= 12.10.0).
