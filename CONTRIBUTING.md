# Contributing

Thanks for helping improve json-toolkit. The project is deliberately tiny:
one HTML file, no dependencies, no build step. Contributions that keep it
that way are the most likely to be merged.

## Ground rules

- **Privacy first.** Nothing may send user input anywhere — no analytics,
  no remote fonts, no CDN scripts. Everything runs locally.
- **No dependencies.** Plain HTML/CSS/JS in `index.html` only.
- **Tests for behaviour changes.** Add or update a test in `tests/` and make
  sure `node --test` passes before opening a pull request.

## Reporting bugs

Open an issue with the JSON input that triggers the problem (scrub anything
sensitive first), what you expected, and what happened instead. Your browser
and OS help too.

## Suggesting features

Open an issue describing the workflow the feature would help with. Small,
focused tools beat kitchen sinks — if it fits in a button, it has a chance.

## Pull requests

1. Fork and branch from `main`.
2. Make the change in `index.html` (and tests in `tests/`).
3. Run `node --test`.
4. Open the PR with a short description of what changed and why.
