# The Midnight Ledger

A text adventure and shop-management game set in Fenmere.

## Host it yourself

Publish the contents of `dist/` on any static web server. The entry point is `index.html`. No build step, backend, dependencies, API keys, or ChatGPT login are required. The GitHub visibility setting and the visibility of the hosted site are separate.

To test locally:

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000. On iPhone, open your host's HTTPS URL in Safari. The game saves in the browser; saves from a different domain or device do not transfer automatically.

## Tests

```sh
node tests/check.cjs && node tests/town.cjs
```
