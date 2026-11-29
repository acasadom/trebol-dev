// The code view's tokens (editor/trebol-mode.js), read line by line as CodeMirror reads them: the mode's token
// is called on its own, not as a method of the mode.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { StringStream } from '@codemirror/language';
import { trebolMode } from '../editor/trebol-mode.js';

function tokens(text, words = {}) {
  const mode = trebolMode(words);
  const token = mode.token;
  let state = mode.startState();
  const out = [];
  for (const line of text.split('\n')) {
    const s = new StringStream(line, 4, 4);
    while (!s.eol()) {
      s.start = s.pos;
      const kind = token(s, state);
      if (kind) out.push([kind, s.current()]);
    }
    state = mode.copyState(state);
  }
  return out;
}

test('a braced string on one line is one string', () => {
  assert.deepEqual(tokens('text {Hello} x'), [['word', 'text'], ['string', '{Hello}'], ['word', 'x']]);
});

test('a braced string over lines is string to its closing brace, braces inside counted', () => {
  assert.deepEqual(tokens('text {Write {to} us,\n    we answer.} x'),
    [['word', 'text'], ['string', '{Write {to} us,'], ['string', '    we answer.}'], ['word', 'x']]);
});

test('the dialect words given are coloured as styles and flags', () => {
  assert.deepEqual(tokens('panel bold', { panel: 'style', bold: 'flag' }), [['style', 'panel'], ['flag', 'bold']]);
});
