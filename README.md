# json-toolkit

A single-page JSON formatter, validator and explorer. Zero dependencies, zero
build step, nothing leaves your browser — open `index.html` and paste JSON.

## Features

- **Format** — pretty-print with 2 spaces, 4 spaces, or tabs
- **Validate** — reports the exact line and column of syntax errors
- **Duplicate-key warnings** — `JSON.parse` silently drops earlier duplicates;
  this tool flags them
- **Minify** — compress to one line
- **Sort keys** — optional checkbox; sorts object keys A–Z at every depth
  for Format, Minify and Tree view (array order is left alone)
- **Tree view** — collapsible, syntax-highlighted explorer for nested objects
  and arrays
- **Copy / Clear / Sample** — one-click clipboard copy and a built-in sample

## Usage

Open `index.html` in any modern browser, or serve it locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Tests

```bash
node --test
```

The tests run the page's real script against a minimal DOM stub and click
the actual buttons — no dependencies beyond Node itself.

## License

MIT — see [LICENSE](LICENSE).
