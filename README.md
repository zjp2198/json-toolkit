# json-toolkit

A single-page JSON formatter, validator and explorer that runs **entirely in
your browser**. Zero dependencies, zero build step, and — unlike hosted JSON
tools — **nothing you paste is ever uploaded**. Safe for tokens, config files
and customer payloads you would never send to a server.

**▶ Try it live: https://zjp2198.github.io/json-toolkit/**

## Why another JSON tool?

Most online formatters POST your JSON to their backend. When the payload
contains API keys, session tokens or personal data, that is a real risk.
json-toolkit is one static HTML file: parsing, formatting and exploring all
happen locally, and it works offline once loaded. You can also just save
`index.html` and open it from disk.

## Features

| Feature | What it does |
| --- | --- |
| **Format** | Pretty-print with 2 spaces, 4 spaces, or tabs |
| **Validate** | Reports the exact line and column of syntax errors |
| **Duplicate-key warnings** | `JSON.parse` silently drops earlier duplicates; this tool flags them |
| **Minify** | Compress to a single line |
| **Sort keys** | Optional; sorts object keys A–Z at every depth for Format, Minify, Tree view and Download (array order is left alone) |
| **Tree view** | Collapsible, syntax-highlighted explorer for nested objects and arrays |
| **Download .json** | Save the formatted result as `output.json` |
| **Dark mode** | Toggle in the toolbar; remembers your choice, defaults to your OS setting |
| **Copy / Clear / Sample** | One-click clipboard copy and a built-in sample |

## Usage

Use the [live demo](https://zjp2198.github.io/json-toolkit/), or run it
yourself — there is nothing to install:

```bash
git clone https://github.com/zjp2198/json-toolkit.git
cd json-toolkit
python3 -m http.server 8000
# then visit http://localhost:8000
```

Opening `index.html` directly in any modern browser works too.

## Tests

```bash
node --test
```

The tests run the page's real script against a minimal DOM stub and click
the actual buttons — no dependencies beyond Node itself.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md)
for the (short) guidelines. If this tool saved you from pasting a secret into
a hosted formatter, a ⭐ star helps other developers find it.

## License

MIT — see [LICENSE](LICENSE).
