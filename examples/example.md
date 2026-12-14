# API Response Example

Boolean literals are highlighted inside fenced `json` / `jsonc` blocks and inline code like `true` or `false`, while plain prose words (true / false) stay untouched.

```jsonc
{
  "characteristics": {
    "prepaid": true, // comments mentioning false are ignored
    "promo": false,
    "true": "false"
  }
}
```
