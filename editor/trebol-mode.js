// Trebol's tokens for the code view (editor/trebol-code.js), as editors/vscode/syntaxes/trebol.tmLanguage.json
// reads them: a CodeMirror stream mode. words = {style-word: kind}, coloured as the dialect's.
import { tags as t } from '@lezer/highlight';

const DELIM = /[\s\[\](){}";]/;
const CONTROL = new Set('if either unless case switch while until loop repeat foreach forall forskip forever break continue return exit throw catch try attempt do func function does has make'.split(' '));
const CONSTANT = new Set(['true', 'false', 'none', 'yes', 'no', 'on', 'off']);
const OPERATOR = new Set(['+', '-', '*', '**', '/', '//', '%', '%%', '=', '==', '<>', '!=', '<', '>', '<=', '>=', '=?', 'and', 'or', 'xor']);

export function trebolMode(words) {
  return {
    name: 'trebol',
    startState: () => ({ braces: 0 }),
    copyState: s => ({ braces: s.braces }),
    token: function token(stream, state) {
      // a {braced} string runs over lines, with braces inside it
      if (state.braces > 0) {
        while (!stream.eol()) {
          const c = stream.next();
          if (c === '^') stream.next();
          else if (c === '{') state.braces++;
          else if (c === '}' && --state.braces === 0) break;
        }
        return 'string';
      }
      if (stream.eatSpace()) return null;
      const c = stream.peek();
      if (c === ';') { stream.skipToEnd(); return 'comment'; }
      if (c === '"') {
        stream.next();
        while (!stream.eol()) {
          const d = stream.next();
          if (d === '^') stream.next();
          else if (d === '"') break;
        }
        return 'string';
      }
      if (c === '{') { stream.next(); state.braces = 1; return token(stream, state) ?? 'string'; }
      if (c === '[' || c === ']' || c === '(' || c === ')') { stream.next(); return 'bracket'; }
      if (stream.match(/^#"(?:\^.|[^"])"/)) return 'char';
      if (stream.match(/^<[A-Za-z/!?][^>]*>/)) return 'tag';
      // one value: up to the next delimiter
      let v = '';
      while (!stream.eol() && !DELIM.test(stream.peek())) v += stream.next();
      if (v === '') { stream.next(); return null; }
      if (/^#/.test(v)) return 'issue';
      if (/^%/.test(v)) return 'file';
      if (/^[A-Za-z][A-Za-z0-9+.\-]*:[^:]/.test(v) && !v.endsWith(':')) return 'url';
      if (/^[+-]?(?:[A-Za-z]{3})?\$|^[+-]?[\d.,]/.test(v) && /\d/.test(v)) return 'number';
      if (v.endsWith(':')) return 'setWord';
      if (v.startsWith(':')) return 'getWord';
      if (v.startsWith("'")) return 'litWord';
      if (v.startsWith('/')) return OPERATOR.has(v) ? 'operator' : 'refinement';
      if (v.endsWith('!')) return 'datatype';
      const w = v.split('/')[0].toLowerCase();
      if (OPERATOR.has(w)) return 'operator';
      if (CONSTANT.has(w)) return 'constant';
      const k = words[w];
      if (k === 'style') return 'style';
      if (k === 'flag') return 'flag';
      if (CONTROL.has(w)) return 'control';
      return 'word';
    },
    tokenTable: {
      comment: t.lineComment, string: t.string, bracket: t.bracket, char: t.character, tag: t.tagName,
      issue: t.atom, file: t.special(t.string), url: t.url, number: t.number, setWord: t.definition(t.variableName),
      getWord: t.variableName, litWord: t.atom, refinement: t.attributeName, datatype: t.typeName,
      operator: t.operator, constant: t.bool, style: t.keyword, flag: t.modifier, control: t.controlKeyword,
      word: t.name,
    },
  };
}
