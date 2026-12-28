import { renderToString } from 'react-dom/server';
import { expect, test } from 'vitest';
import { App } from './App.tsx';

test('the page warns that it does not reach real help', () => {
  expect(renderToString(<App />)).toContain('It does not reach real help.');
});
