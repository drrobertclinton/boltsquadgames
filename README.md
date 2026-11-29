# boltsquadgames
## Releasing a new version

`index.html` has `const BUILD='...'` and the page checks `version.json` (a few bytes) to know when a newer version is live. Keep them the same: run `node tools/bump-build.js` before each release (it updates both). `node tools/bump-build.js --check` verifies they match.

Fonts are served from `vendor/` (same files the native app build uses). The native build is unchanged: `cd app && npm run www`.
