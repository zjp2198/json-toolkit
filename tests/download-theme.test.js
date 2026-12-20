// Tests for the Download .json button and the dark-mode toggle.
// Same approach as sort-keys.test.js: run the real <script> from
// index.html against a minimal DOM stub and click the actual buttons.
// Run with: node --test
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

function loadPage(opts = {}) {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const script = html.match(/<script>([\s\S]*)<\/script>/)[1];

  const elements = {};
  function element(id) {
    if (!elements[id]) {
      elements[id] = {
        id,
        value: id === "indent" ? "2" : "",
        checked: false,
        textContent: "",
        innerHTML: "",
        className: "",
        handlers: {},
        addEventListener(event, fn) { this.handlers[event] = fn; },
        click() { this.handlers.click(); },
      };
    }
    return elements[id];
  }
  ["input", "output", "status", "indent", "sort-keys", "btn-format",
   "btn-minify", "btn-tree", "btn-copy", "btn-clear", "btn-sample",
   "btn-download", "btn-theme",
  ].forEach(element);

  const rootAttrs = {};
  const store = Object.assign({}, opts.storage);
  const downloads = [];
  const sandbox = {
    document: {
      getElementById: element,
      documentElement: {
        setAttribute(k, v) { rootAttrs[k] = v; },
        getAttribute(k) { return rootAttrs[k]; },
      },
      createElement() {
        return {
          href: "", download: "",
          click() { downloads.push({ href: this.href, download: this.download }); },
        };
      },
      body: { appendChild() {}, removeChild() {} },
    },
    navigator: {},
    console,
    localStorage: {
      getItem(k) { return k in store ? store[k] : null; },
      setItem(k, v) { store[k] = String(v); },
    },
    matchMedia(q) { return { matches: !!opts.osDark && q.includes("dark") }; },
    Blob: class { constructor(parts, o) { this.parts = parts; this.type = o.type; } },
    URL: {
      createObjectURL(blob) { downloads.blob = blob; return "blob:stub"; },
      revokeObjectURL() {},
    },
  };
  vm.runInNewContext(script, sandbox);
  return { elements, rootAttrs, store, downloads };
}

test("download saves formatted JSON as output.json", () => {
  const { elements, downloads } = loadPage();
  elements.input.value = '{"b":1,"a":2}';
  elements["sort-keys"].checked = true;
  elements["btn-download"].click();
  assert.equal(downloads.length, 1);
  assert.equal(downloads[0].download, "output.json");
  assert.equal(downloads.blob.type, "application/json");
  assert.equal(
    downloads.blob.parts.join(""),
    JSON.stringify({ a: 2, b: 1 }, null, 2)
  );
  assert.equal(elements.status.textContent, "Downloaded output.json.");
});

test("download refuses invalid JSON instead of saving garbage", () => {
  const { elements, downloads } = loadPage();
  elements.input.value = "{not json";
  elements["btn-download"].click();
  assert.equal(downloads.length, 0);
  assert.match(elements.status.textContent, /^Invalid JSON:/);
});

test("theme toggle flips data-theme, label and saved choice", () => {
  const { elements, rootAttrs, store } = loadPage();
  assert.equal(rootAttrs["data-theme"], "light");
  assert.equal(elements["btn-theme"].textContent, "Dark mode");
  elements["btn-theme"].click();
  assert.equal(rootAttrs["data-theme"], "dark");
  assert.equal(elements["btn-theme"].textContent, "Light mode");
  assert.equal(store["json-toolkit-theme"], "dark");
  elements["btn-theme"].click();
  assert.equal(rootAttrs["data-theme"], "light");
  assert.equal(store["json-toolkit-theme"], "light");
});

test("saved theme wins, otherwise OS preference applies", () => {
  assert.equal(
    loadPage({ storage: { "json-toolkit-theme": "dark" } }).rootAttrs["data-theme"],
    "dark"
  );
  assert.equal(loadPage({ osDark: true }).rootAttrs["data-theme"], "dark");
  assert.equal(
    loadPage({ osDark: true, storage: { "json-toolkit-theme": "light" } })
      .rootAttrs["data-theme"],
    "light"
  );
});
