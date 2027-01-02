/**
 * Self-contained LSP entry shipped inside the .vsix (`dist/server.cjs`). It is the
 * `axm-lsp` bin of `@codwen/axiom-axm` (`@codwen/axiom-axm/lsp/main`, merged from the deprecated
 * `@codwen/axiom-axm-lsp` in 3.0) bundled together with `vscode-languageserver*`, because vsce does
 * not follow pnpm's symlinked `node_modules` and a .vsix must not depend on an npm install.
 */
import "@codwen/axiom-axm/lsp/main";
