import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, "..");
const catalogPath = path.join(rootDir, "client", "src", "data", "preset-catalog.json");
const dbPath = path.join(rootDir, "client", "src", "data", "sref-database.json");

const [catalog, database] = await Promise.all([
  fs.readFile(catalogPath, "utf8").then(JSON.parse),
  fs.readFile(dbPath, "utf8").then(JSON.parse),
]);

assert.equal(catalog.schemaVersion, 1, "Unsupported preset catalog schema");
assert.equal(catalog.meta.version, "1.6.0", "Preset catalog version must match v1.6.0");
assert.equal(catalog.categories.length, 12, "v1.6.0 must expose 12 practical categories");

const dbCodes = new Set(database.codes.map((record) => record.code));
const categoryIds = new Set();
const presetIds = new Set();
let presetCount = 0;
let codeReferenceCount = 0;

for (const category of catalog.categories) {
  assert.ok(category.id && category.name && category.description, "Category metadata is incomplete");
  assert.ok(!categoryIds.has(category.id), `Duplicate category id: ${category.id}`);
  categoryIds.add(category.id);
  assert.ok(category.presets.length >= 6, `${category.name} must contain at least 6 presets`);

  for (const preset of category.presets) {
    presetCount += 1;
    assert.ok(preset.id && preset.name && preset.description, `Incomplete preset in ${category.name}`);
    assert.ok(!presetIds.has(preset.id), `Duplicate preset id: ${preset.id}`);
    presetIds.add(preset.id);
    assert.ok(Array.isArray(preset.codes) && preset.codes.length > 0, `${preset.id} has no codes`);
    assert.ok(Array.isArray(preset.tags) && preset.tags.length > 0, `${preset.id} has no tags`);
    assert.ok(/^https:\/\//.test(preset.sourceUrl), `${preset.id} needs an evidence URL`);

    for (const code of preset.codes) {
      codeReferenceCount += 1;
      assert.match(code, /^\d+$/, `${preset.id} has invalid SREF code: ${code}`);
      assert.ok(dbCodes.has(code), `${preset.id} references code missing from DB: ${code}`);
    }
  }
}

assert.equal(presetCount, 72, "Expected 72 curated presets");

console.log(
  `[PRESETS] ${catalog.categories.length} categories / ${presetCount} presets / ` +
    `${codeReferenceCount} code references verified against ${dbCodes.size.toLocaleString()} DB codes`
);
