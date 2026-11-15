/**
 * Curated style preset catalog.
 *
 * v1.6.0 rules:
 * - Preset data lives in client/src/data/preset-catalog.json.
 * - Every preset code must exist in the generated SREF database.
 * - scripts/test-presets.mjs enforces the relationship during build/check.
 */

import presetCatalogJson from "@/data/preset-catalog.json";

export interface StyleCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  presets: StylePreset[];
}

export interface StylePreset {
  id: string;
  name: string;
  description: string;
  codes: string[];
  weights?: number[];
  tags?: string[];
  sourceLabel: string;
  sourceUrl: string;
  testedVersion?: string;
}

export interface PresetCatalogDocument {
  schemaVersion: number;
  meta: {
    version: string;
    curation: string;
    note: string;
  };
  categories: StyleCategory[];
}

export const PRESET_CATALOG = presetCatalogJson as PresetCatalogDocument;
export const PRESET_CATALOG_META = PRESET_CATALOG.meta;
export const styleCategories = PRESET_CATALOG.categories;
export const STYLE_PRESET_COUNT = styleCategories.reduce(
  (total, category) => total + category.presets.length,
  0
);

/** Get category by ID. */
export function getCategoryById(id: string): StyleCategory | undefined {
  return styleCategories.find((cat) => cat.id === id);
}

/** Get all category IDs. */
export function getAllCategoryIds(): string[] {
  return styleCategories.map((cat) => cat.id);
}

/** Get preset by category and preset ID. */
export function getPresetByCategoryAndId(
  categoryId: string,
  presetId: string
): StylePreset | undefined {
  const category = getCategoryById(categoryId);
  return category?.presets.find((preset) => preset.id === presetId);
}
