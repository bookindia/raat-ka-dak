/**
 * tests/listings.test.js
 *
 * Property-based schema tests for data/listings.json.
 * Plain Node, no test-runner dependency.
 * Run: node tests/listings.test.js
 *
 * Properties P1–P12 as defined in .kiro/specs/raat-ka-dak/design.md
 */

'use strict';

const assert = require('assert');
const path   = require('path');
const fs     = require('fs');

// ── Load data ───────────────────────────────────────────────────
const dataPath = path.resolve(__dirname, '..', 'data', 'listings.json');
let listings;
try {
  listings = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
} catch (e) {
  console.error('FAIL Could not read data/listings.json:', e.message);
  process.exit(1);
}

// ── Test runner ─────────────────────────────────────────────────
let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${err.message}`);
    failed++;
  }
}

console.log('\nRaat Ka Dak — listings.json property tests\n');

// ── P1 · Exactly 12 listings ────────────────────────────────────
test('P1  Exactly 12 listings', () => {
  assert.strictEqual(listings.length, 12,
    `Expected 12 listings, got ${listings.length}`);
});

// ── P2 · All IDs unique ─────────────────────────────────────────
test('P2  All IDs unique', () => {
  const ids = listings.map(l => l.id);
  const unique = new Set(ids);
  assert.strictEqual(unique.size, 12,
    `Duplicate IDs found: ${ids.filter((id, i) => ids.indexOf(id) !== i)}`);
});

// ── P3 · All required fields present and non-empty ──────────────
test('P3  All required fields present and non-empty', () => {
  const topLevel = ['id', 'name', 'state', 'town', 'era', 'type', 'fear_level',
    'folklore', 'travel_tips', 'lat', 'lng', 'google_maps_url', 'booking_note'];
  const imageLevel = ['file', 'alt', 'credit', 'license', 'license_detail', 'source_url'];

  const errors = [];

  listings.forEach((l, i) => {
    const label = l.id || `index ${i}`;

    topLevel.forEach(key => {
      const v = l[key];
      if (v === undefined || v === null) {
        errors.push(`[${label}] missing field: ${key}`);
      } else if (typeof v === 'string' && v.trim() === '') {
        errors.push(`[${label}] empty string: ${key}`);
      }
    });

    if (!l.image || typeof l.image !== 'object') {
      errors.push(`[${label}] missing image object`);
    } else {
      imageLevel.forEach(key => {
        const v = l.image[key];
        if (v === undefined || v === null) {
          errors.push(`[${label}] missing field: image.${key}`);
        } else if (typeof v === 'string' && v.trim() === '') {
          errors.push(`[${label}] empty string: image.${key}`);
        }
      });
    }
  });

  assert.strictEqual(errors.length, 0,
    `Required-field violations:\n    ${errors.join('\n    ')}`);
});

// ── P4 · fear_level ∈ {1,2,3,4,5} ──────────────────────────────
test('P4  fear_level is integer 1–5', () => {
  const errors = listings
    .filter(l => !Number.isInteger(l.fear_level) || l.fear_level < 1 || l.fear_level > 5)
    .map(l => `${l.id}: fear_level=${JSON.stringify(l.fear_level)}`);

  assert.strictEqual(errors.length, 0,
    `Invalid fear_level:\n    ${errors.join('\n    ')}`);
});

// ── P5 · lat within India bounding box ─────────────────────────
test('P5  lat within India (8.0 – 37.5)', () => {
  const errors = listings
    .filter(l => typeof l.lat !== 'number' || l.lat < 8.0 || l.lat > 37.5)
    .map(l => `${l.id}: lat=${l.lat}`);

  assert.strictEqual(errors.length, 0,
    `Out-of-bounds lat:\n    ${errors.join('\n    ')}`);
});

// ── P6 · lng within India bounding box ─────────────────────────
test('P6  lng within India (68.0 – 97.5)', () => {
  const errors = listings
    .filter(l => typeof l.lng !== 'number' || l.lng < 68.0 || l.lng > 97.5)
    .map(l => `${l.id}: lng=${l.lng}`);

  assert.strictEqual(errors.length, 0,
    `Out-of-bounds lng:\n    ${errors.join('\n    ')}`);
});

// ── P7 · google_maps_url well-formed ───────────────────────────
test('P7  google_maps_url starts with https://www.google.com/maps/', () => {
  const pattern = /^https:\/\/www\.google\.com\/maps\//;
  const errors = listings
    .filter(l => !pattern.test(l.google_maps_url))
    .map(l => `${l.id}: ${l.google_maps_url}`);

  assert.strictEqual(errors.length, 0,
    `Invalid google_maps_url:\n    ${errors.join('\n    ')}`);
});

// ── P8 · image.license in allowed set ──────────────────────────
test('P8  image.license is one of allowed values', () => {
  const allowed = ['public-domain', 'CC-BY', 'CC-BY-SA', 'CC0'];
  const errors = listings
    .filter(l => !allowed.includes(l.image && l.image.license))
    .map(l => `${l.id}: image.license=${JSON.stringify(l.image && l.image.license)}`);

  assert.strictEqual(errors.length, 0,
    `Invalid image.license:\n    ${errors.join('\n    ')}`);
});

// ── P9 · type in allowed set ───────────────────────────────────
test('P9  type is one of allowed values', () => {
  const allowed = ['dak_bungalow', 'circuit_house', 'forest_rest_house'];
  const errors = listings
    .filter(l => !allowed.includes(l.type))
    .map(l => `${l.id}: type=${JSON.stringify(l.type)}`);

  assert.strictEqual(errors.length, 0,
    `Invalid type:\n    ${errors.join('\n    ')}`);
});

// ── P10 · era is a non-empty string (not built_year integer) ────
test('P10 era is a non-empty string', () => {
  const errors = listings
    .filter(l => typeof l.era !== 'string' || l.era.trim() === '')
    .map(l => `${l.id}: era=${JSON.stringify(l.era)}`);

  assert.strictEqual(errors.length, 0,
    `Invalid era:\n    ${errors.join('\n    ')}`);

  // Also confirm no built_year field exists
  const withYear = listings.filter(l => 'built_year' in l).map(l => l.id);
  assert.strictEqual(withYear.length, 0,
    `Listings still have deprecated built_year: ${withYear.join(', ')}`);
});

// ── P11 · At least 6 distinct states ───────────────────────────
test('P11 At least 6 distinct states', () => {
  const states = new Set(listings.map(l => l.state));
  assert(states.size >= 6,
    `Only ${states.size} distinct state(s): ${[...states].join(', ')}`);
});

// ── P12 · No duplicate lat+lng pairs ───────────────────────────
test('P12 No duplicate lat+lng coordinates', () => {
  const seen = new Set();
  const duplicates = [];
  listings.forEach(l => {
    const key = `${l.lat},${l.lng}`;
    if (seen.has(key)) duplicates.push(`${l.id}: (${l.lat}, ${l.lng})`);
    seen.add(key);
  });
  assert.strictEqual(duplicates.length, 0,
    `Duplicate coordinates:\n    ${duplicates.join('\n    ')}`);
});

// ── Summary ─────────────────────────────────────────────────────
console.log(`\n${passed + failed} tests: ${passed} passed, ${failed} failed\n`);

if (failed > 0) {
  process.exit(1);
}
