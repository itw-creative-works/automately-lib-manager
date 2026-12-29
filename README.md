# automately-lib-manager

- Hands out the native part of [`automately`](https://github.com/itw-creative-works/automately) for the system it runs on:

| System | Package |
|---|---|
| macOS | [`automately-lib-darwin`](https://github.com/itw-creative-works/automately-lib-darwin) |
| Linux | [`automately-lib-linux`](https://github.com/itw-creative-works/automately-lib-linux) |
| Windows | [`automately-lib-win32`](https://github.com/itw-creative-works/automately-lib-win32) |

- To automate the mouse, keyboard or screen in an app, install `automately`. It brings this package and has the simpler calls.

## Install

```shell
npm install automately-lib-manager
```

- An install brings all three native parts.

## Use

```js
const libnut = require('automately-lib-manager');

console.log(libnut.getScreenSize()); // { width: 1920, height: 1080 }
console.log(libnut.getMousePos()); // { x: 500, y: 500 }
```

- [index.d.ts](index.d.ts) holds the types of its calls.

## Build and test

```shell
npm install
npm test
```

- There is nothing to build: [index.js](index.js) is the whole package.
- The test runs on macOS and skips elsewhere. It checks that every call `automately` needs is there, and lists the open windows. It never moves the mouse and never types.
