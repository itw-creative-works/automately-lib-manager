/**
 * The package hands out the native part of this computer, with every function automately calls.
 * No case moves the mouse, types a key or reads the screen: each would act on the real desktop.
 */
const assert = require('node:assert/strict');
const path = require('node:path');
const { describe, test } = require('workkit-core/test');

const ROOT = path.join(__dirname, '..');
const FUNCTIONS = [
  'captureScreen', 'dragMouse', 'getMousePos', 'getScreenSize', 'getXDisplayName', 'keyTap', 'keyToggle',
  'mouseClick', 'mouseToggle', 'moveMouse', 'scrollMouse', 'setKeyboardDelay', 'setMouseDelay', 'setXDisplayName',
  'typeString', 'typeStringDelayed', 'getWindows', 'getActiveWindow', 'getWindowRect', 'getWindowTitle',
];

describe('automately-lib-manager', { skip: process.platform !== 'darwin' && 'checked on the Mac it is released from' }, () => {
  test('hands out the native part with every function', () => {
    const libnut = require(ROOT);
    assert.deepStrictEqual(FUNCTIONS.filter((name) => typeof libnut[name] !== 'function'), []);
    assert.strictEqual(typeof libnut.screen.capture, 'function');
    assert.strictEqual(typeof libnut.screen.highlight, 'function');
  });

  test('getWindows() answers the open windows', () => {
    const windows = require(ROOT).getWindows();
    assert.ok(Array.isArray(windows));
    assert.ok(windows.every((handle) => typeof handle === 'number'));
  });
});
