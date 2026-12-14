# JSON Boolean Highlighting

A lightweight VS Code extension that highlights JSON `true` and `false` literals in distinct, configurable colors—without affecting strings, object keys, comments, or prose.

### Standalone `.json` / `.jsonc` files

![Standalone JSONC example](./images/jsonc-example.png)

### Markdown fenced JSON / JSONC blocks & inline code

![Markdown fenced JSONC and inline code example](./images/markdown-example.png)

## Where it works

Works out of the box in both **standalone files** and **Markdown**:

- Standalone `.json`, `.jsonc`, `.jsonl`, and `.code-snippets` files
- Markdown fenced ```` ```json ````, ```` ```jsonc ````, and ```` ```jsonl ```` code blocks
- Markdown inline code spans containing `` `true` `` or `` `false` `` (enabled by default; toggleable via `jsonBooleanHighlighting.highlightMarkdownInlineCode`), while plain prose words stay untouched

VS Code's built-in JSON grammar assigns `true`, `false`, and `null` the same TextMate scope (`constant.language.json`), making it impossible to color them differently with settings alone. This extension injects a minimal TextMate grammar that splits them into `constant.language.boolean.true.json` and `constant.language.boolean.false.json`.

## Configuration

Customize the colors and behavior directly in VS Code Settings (`settings.json`):

```jsonc
{
  "jsonBooleanHighlighting.trueColor": "#70bf56",
  "jsonBooleanHighlighting.falseColor": "#f06b73",
  "jsonBooleanHighlighting.highlightMarkdownInlineCode": true
}
```

| Setting | Default | Description |
| --- | --- | --- |
| `jsonBooleanHighlighting.trueColor` | `"#70bf56"` | Foreground hex color for JSON `true` literals. Set to `""` to disable automatic rule management. |
| `jsonBooleanHighlighting.falseColor` | `"#f06b73"` | Foreground hex color for JSON `false` literals. Set to `""` to disable automatic rule management. |
| `jsonBooleanHighlighting.highlightMarkdownInlineCode` | `true` | Highlight Markdown inline code spans containing only `` `true` `` or `` `false` ``. |

### Per-theme colors (optional)

If you switch between light and dark themes and want different colors for each, set `trueColor` and `falseColor` to `""` and target the injected scopes in `editor.tokenColorCustomizations`:

```jsonc
{
  "jsonBooleanHighlighting.trueColor": "",
  "jsonBooleanHighlighting.falseColor": "",
  "editor.tokenColorCustomizations": {
    "[Ayu Dark Bordered]": {
      "textMateRules": [
        {
          "scope": [
            "constant.language.boolean.true.json",
            "markup.inline.raw.string.markdown.boolean.true"
          ],
          "settings": { "foreground": "#70bf56" }
        },
        {
          "scope": [
            "constant.language.boolean.false.json",
            "markup.inline.raw.string.markdown.boolean.false"
          ],
          "settings": { "foreground": "#f06b73" }
        }
      ]
    },
    "[Ayu Light Bordered]": {
      "textMateRules": [
        {
          "scope": [
            "constant.language.boolean.true.json",
            "markup.inline.raw.string.markdown.boolean.true"
          ],
          "settings": { "foreground": "#6cbf43" }
        },
        {
          "scope": [
            "constant.language.boolean.false.json",
            "markup.inline.raw.string.markdown.boolean.false"
          ],
          "settings": { "foreground": "#e65050" }
        }
      ]
    }
  }
}
```

## Development

### Examples

Sample files are included in [examples/](./examples):

- [examples/example.jsonc](./examples/example.jsonc) — standalone JSONC with booleans, arrays, boolean-named keys, strings, and comments
- [examples/example.md](./examples/example.md) — Markdown document with a fenced ```` ```jsonc ```` block and inline boolean code spans

### Build & Install Locally

```bash
npm test
npm run package
code --install-extension json-boolean-highlighting-0.1.0.vsix
```

### Publishing to the VS Code Marketplace

First-time setup requires a Marketplace publisher (`royathan`) and an Azure DevOps PAT with the **Marketplace → Manage** scope:

```bash
npx @vscode/vsce login royathan
npx @vscode/vsce publish
```

For future updates, run `npx @vscode/vsce publish patch` (or `minor` / `major`) to bump `package.json`, create a git commit + tag, and publish in one command (then `git push --follow-tags`).
