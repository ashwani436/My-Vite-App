/* eslint-disable no-undef */
// Polyfill for TextEncoder/TextDecoder in jsdom environment
if (typeof global.TextEncoder === 'undefined') {
  const { TextEncoder, TextDecoder } = require('util');
  global.TextEncoder = TextEncoder;
  global.TextDecoder = TextDecoder;
}

require('@testing-library/jest-dom');