'use strict';

const TRUE_RULE_NAME = 'json-boolean-highlighting:true';
const FALSE_RULE_NAME = 'json-boolean-highlighting:false';
const TRUE_SCOPE = 'constant.language.boolean.true.json';
const FALSE_SCOPE = 'constant.language.boolean.false.json';
const MARKDOWN_INLINE_TRUE_SCOPE = 'markup.inline.raw.string.markdown.boolean.true';
const MARKDOWN_INLINE_FALSE_SCOPE = 'markup.inline.raw.string.markdown.boolean.false';

function normalizeColor(value) {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim();
}

function buildUpdatedTokenColorCustomizations(
  existing,
  trueColor,
  falseColor,
  highlightMarkdownInlineCode = true
) {
  const base = existing && typeof existing === 'object' ? { ...existing } : {};
  const existingRules = Array.isArray(base.textMateRules) ? base.textMateRules : [];

  const preservedRules = existingRules.filter(
    (rule) => rule && rule.name !== TRUE_RULE_NAME && rule.name !== FALSE_RULE_NAME
  );

  const managedRules = [];
  const normalizedTrue = normalizeColor(trueColor);
  const normalizedFalse = normalizeColor(falseColor);

  const trueScope = highlightMarkdownInlineCode
    ? [TRUE_SCOPE, MARKDOWN_INLINE_TRUE_SCOPE]
    : TRUE_SCOPE;
  const falseScope = highlightMarkdownInlineCode
    ? [FALSE_SCOPE, MARKDOWN_INLINE_FALSE_SCOPE]
    : FALSE_SCOPE;

  if (normalizedTrue) {
    managedRules.push({
      name: TRUE_RULE_NAME,
      scope: trueScope,
      settings: { foreground: normalizedTrue }
    });
  }

  if (normalizedFalse) {
    managedRules.push({
      name: FALSE_RULE_NAME,
      scope: falseScope,
      settings: { foreground: normalizedFalse }
    });
  }

  const nextRules = [...preservedRules, ...managedRules];
  const next = { ...base };

  if (nextRules.length > 0) {
    next.textMateRules = nextRules;
  } else {
    delete next.textMateRules;
  }

  const changed = JSON.stringify(base) !== JSON.stringify(next);
  return { value: next, changed };
}

async function syncColors(vscode) {
  const config = vscode.workspace.getConfiguration('jsonBooleanHighlighting');
  const trueColor = config.get('trueColor', '#70bf56');
  const falseColor = config.get('falseColor', '#f06b73');
  const highlightMarkdownInlineCode = config.get('highlightMarkdownInlineCode', true);

  const editorConfig = vscode.workspace.getConfiguration('editor');
  const inspected = editorConfig.inspect('tokenColorCustomizations');
  const currentGlobal = inspected ? inspected.globalValue : undefined;

  const { value, changed } = buildUpdatedTokenColorCustomizations(
    currentGlobal,
    trueColor,
    falseColor,
    highlightMarkdownInlineCode
  );

  if (changed) {
    await editorConfig.update(
      'tokenColorCustomizations',
      Object.keys(value).length > 0 ? value : undefined,
      vscode.ConfigurationTarget.Global
    );
  }
}

function activate(context) {
  const vscode = require('vscode');
  syncColors(vscode);

  const disposable = vscode.workspace.onDidChangeConfiguration((event) => {
    if (event.affectsConfiguration('jsonBooleanHighlighting')) {
      syncColors(vscode);
    }
  });

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
  buildUpdatedTokenColorCustomizations,
  TRUE_RULE_NAME,
  FALSE_RULE_NAME,
  TRUE_SCOPE,
  FALSE_SCOPE,
  MARKDOWN_INLINE_TRUE_SCOPE,
  MARKDOWN_INLINE_FALSE_SCOPE
};
