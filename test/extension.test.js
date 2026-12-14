'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const {
  buildUpdatedTokenColorCustomizations,
  TRUE_RULE_NAME,
  FALSE_RULE_NAME,
  TRUE_SCOPE,
  FALSE_SCOPE
} = require('../extension');

test('adds true and false rules when tokenColorCustomizations is empty', () => {
  const { value, changed } = buildUpdatedTokenColorCustomizations(
    undefined,
    '#70bf56',
    '#f06b73'
  );

  assert.equal(changed, true);
  assert.deepEqual(value.textMateRules, [
    {
      name: TRUE_RULE_NAME,
      scope: TRUE_SCOPE,
      settings: { foreground: '#70bf56' }
    },
    {
      name: FALSE_RULE_NAME,
      scope: FALSE_SCOPE,
      settings: { foreground: '#f06b73' }
    }
  ]);
});

test('preserves unrelated textMateRules and per-theme overrides', () => {
  const existing = {
    '[Ayu Dark Bordered]': {
      textMateRules: [{ scope: 'comment', settings: { fontStyle: 'italic' } }]
    },
    textMateRules: [
      { name: 'User rule', scope: 'keyword', settings: { fontStyle: 'italic' } },
      { name: TRUE_RULE_NAME, scope: TRUE_SCOPE, settings: { foreground: '#00ff00' } }
    ]
  };

  const { value, changed } = buildUpdatedTokenColorCustomizations(
    existing,
    '#70bf56',
    '#f06b73'
  );

  assert.equal(changed, true);
  assert.deepEqual(value['[Ayu Dark Bordered]'], existing['[Ayu Dark Bordered]']);
  assert.equal(value.textMateRules.length, 3);
  assert.equal(value.textMateRules[0].name, 'User rule');
  assert.equal(value.textMateRules[1].settings.foreground, '#70bf56');
  assert.equal(value.textMateRules[2].settings.foreground, '#f06b73');
});

test('reports unchanged when rules already match', () => {
  const first = buildUpdatedTokenColorCustomizations(undefined, '#70bf56', '#f06b73');
  const second = buildUpdatedTokenColorCustomizations(first.value, '#70bf56', '#f06b73');

  assert.equal(second.changed, false);
});

test('removes managed rules when colors are cleared', () => {
  const initial = buildUpdatedTokenColorCustomizations(undefined, '#70bf56', '#f06b73');
  const cleared = buildUpdatedTokenColorCustomizations(initial.value, '', '   ');

  assert.equal(cleared.changed, true);
  assert.deepEqual(cleared.value, {});
});

test('injection grammar covers standalone JSON and Markdown embedded JSON blocks', () => {
  const grammarPath = path.join(__dirname, '..', 'syntaxes', 'json-booleans.tmLanguage.json');
  const grammar = JSON.parse(fs.readFileSync(grammarPath, 'utf8'));

  assert.match(grammar.injectionSelector, /L:source\.json - \(string, comment\)/);
  assert.match(grammar.injectionSelector, /L:meta\.embedded\.block\.json - \(string, comment\)/);
  assert.match(grammar.injectionSelector, /L:meta\.embedded\.block\.jsonc - \(string, comment\)/);
  assert.match(grammar.injectionSelector, /L:meta\.embedded\.block\.jsonl - \(string, comment\)/);
  assert.deepEqual(
    grammar.patterns.map((p) => p.name),
    [TRUE_SCOPE, FALSE_SCOPE]
  );
});
