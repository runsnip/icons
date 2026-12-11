import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ICON_NAMES, iconName } from "../names";

const here = new URL("..", import.meta.url);
const icons = JSON.parse(readFileSync(new URL("icons.json", here), "utf8")) as { file: string; set: string }[];
const glossary = JSON.parse(readFileSync(new URL("names-glossary.json", here), "utf8")) as {
  terms: Record<string, { en: string; vi: string; status: string; source?: string }>;
};

/* The sets whose icons a person picks (Insert › Icons and its likes); brand, app and file-kind marks are names of their own. */
const UNNAMED = new Set(["files", "brand", "app"]);

test("every icon a person picks has an English and a Vietnamese name, and only those icons", () => {
  const pickable = [...new Set(icons.filter((i) => !UNNAMED.has(i.set)).map((i) => i.file))].sort();
  assert.deepEqual(Object.keys(ICON_NAMES).sort(), pickable);
  for (const [file, n] of Object.entries(ICON_NAMES)) {
    assert.ok(n.en.trim() && n.vi.trim(), file);
    assert.equal(n.en, n.en.trim(), file);
    assert.equal(n.vi, n.vi.trim(), file);
  }
});

test("the glossary holds each Vietnamese name as names.ts has it, verified only with a source", () => {
  assert.deepEqual(Object.keys(glossary.terms).sort(), Object.keys(ICON_NAMES).sort());
  for (const [file, t] of Object.entries(glossary.terms)) {
    assert.deepEqual([t.en, t.vi], [ICON_NAMES[file].en, ICON_NAMES[file].vi], file);
    assert.ok(t.status === "unverified" || (t.status === "verified" && !!t.source), file);
  }
});

test("a name in a language, English for any other, the file name for an icon not named", () => {
  assert.equal(iconName("arrow-right"), "Arrow right");
  assert.equal(iconName("arrow-right", "vi"), "Mũi tên phải");
  assert.equal(iconName("arrow-right", "xx"), "Arrow right");
  assert.equal(iconName("no-such-icon", "vi"), "no such icon");
  assert.equal(iconName("constructor", "vi"), "constructor");
});
