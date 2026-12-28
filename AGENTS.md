# automately-lib-manager

- Hands out the native part of the system it runs on: `automately-lib-darwin`, `-linux` or `-win32`. A public npm package, and the one `automately` calls.
- The family of five packages, what git does not hold, and the order of a release: [automately's AGENTS.md](https://github.com/itw-creative-works/automately/blob/main/AGENTS.md).

## How it works

- [index.js](index.js) is the whole package: one `switch` on `process.platform`. [index.d.ts](index.d.ts) types what the native parts answer.
- A release of the native parts reaches an app only through this package, so it asks for each new version of them.

## Tests

- `npm test` runs `workkit test`: [test/index.test.js](test/index.test.js) checks every function `automately` calls, and lists the open windows.
- It skips off macOS. The native part of Linux needs `libX11` and `libXtst`, which the check on GitHub does not install.
