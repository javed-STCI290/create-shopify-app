/**
 * Jest config for native ESM (the web package is "type": "module").
 * Run with:  npm test   (sets NODE_OPTIONS=--experimental-vm-modules)
 * No Babel/transform — tests run as real ESM. Mock ESM deps with
 * jest.unstable_mockModule(...) before dynamically importing the unit under test.
 */
export default {
  testEnvironment: "node",
  transform: {}, // native ESM, no transpile
  testMatch: ["**/__tests__/**/*.test.js"],
  // Don't load the app's real DB/SQS on import — tests mock what they need.
  clearMocks: true,
};
