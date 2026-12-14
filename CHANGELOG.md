# Changelog

## 0.1.0

- Initial release: splits JSON `true` and `false` into distinct TextMate scopes (`constant.language.boolean.true.json` and `constant.language.boolean.false.json`) across `.json`, `.jsonc`, `.jsonl`, snippets, and Markdown fenced JSON code blocks.
- Added `jsonBooleanHighlighting.trueColor`, `jsonBooleanHighlighting.falseColor`, and `jsonBooleanHighlighting.highlightMarkdownInlineCode` (enabled by default for `` `true` `` / `` `false` `` inline code spans) settings.
