// Tests for the "Sort keys" option. They run the real <script> from
// index.html against a minimal DOM stub, then click the actual buttons.
// Run with: node --test
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

function loadPage() {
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

  // Pre-create every element the page has, so tests can set values
  // (e.g. the checkbox) before the script first touches them.
  ["input", "output", "status", "indent", "sort-keys", "btn-format",
   "btn-minify", "btn-tree", "btn-copy", "btn-clear", "btn-sample",
   "btn-download", "btn-theme",
  ].forEach(element);

  const rootAttrs = {};
  const sandbox = {
    document: {
      getElementById: element,
      documentElement: {
        setAttribute(k, v) { rootAttrs[k] = v; },
        getAttribute(k) { return rootAttrs[k]; },
      },
    },
    navigator: {},
    console,
  };
  vm.runInNewContext(script, sandbox);
  return elements;
}

const UNSORTED = '{"z":1,"a":{"y":2,"b":3},"m":[{"d":4,"c":5},3,1]}';
const SORTED = { a: { b: 3, y: 2 }, m: [{ c: 5, d: 4 }, 3, 1], z: 1 };

test("format sorts keys at every depth when the box is checked", () => {
  const el = loadPage();
  el.input.value = UNSORTED;
  el["sort-keys"].checked = true;
  el["btn-format"].click();
  assert.equal(el.output.textContent, JSON.stringify(SORTED, null, 2));
});

test("format keeps the original key order when unchecked", () => {
  const el = loadPage();
  el.input.value = UNSORTED;
  el["btn-format"].click();
  assert.equal(
    el.output.textContent,
    JSON.stringify(JSON.parse(UNSORTED), null, 2)
  );
});

test("minify sorts keys and preserves array order", () => {
  const el = loadPage();
  el.input.value = UNSORTED;
  el["sort-keys"].checked = true;
  el["btn-minify"].click();
  // Array [ {..}, 3, 1 ] must stay in that order; only object keys move.
  assert.equal(el.output.textContent, JSON.stringify(SORTED));
});

test("tree view lists keys in sorted order", () => {
  const el = loadPage();
  el.input.value = '{"z":1,"a":2}';
  el["sort-keys"].checked = true;
  el["btn-tree"].click();
  assert.ok(el.output.innerHTML.indexOf('"a"') < el.output.innerHTML.indexOf('"z"'));
});

test("sorting leaves scalars and top-level arrays untouched", () => {
  const el = loadPage();
  el["sort-keys"].checked = true;
  el.input.value = "[3,1,2]";
  el["btn-minify"].click();
  assert.equal(el.output.textContent, "[3,1,2]");
  el.input.value = "null";
  el["btn-format"].click();
  assert.equal(el.output.textContent, "null");
});
