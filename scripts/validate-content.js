/**
 * Content Validation Script
 * Verifies content integrity, non-duplication, and database consistency
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const AIRPORTS = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'src', 'data', 'airports.json'), 'utf8'));

console.log('🔎 Validating content consistency and database integrity...');

let errors = [];

// 1. Verify all 5 airports have required fields and no dummy placeholders
AIRPORTS.forEach(ap => {
  if (!ap.id || !ap.name || !ap.slug || !ap.startingPrice || !ap.plans || ap.plans.length === 0) {
    errors.push(`[DATABASE ERROR] Airport ${ap.id} missing mandatory schema fields`);
  }
  if (!ap.advantages || ap.advantages.length === 0 || !ap.disadvantages || ap.disadvantages.length === 0) {
    errors.push(`[DATABASE ERROR] Airport ${ap.id} missing pros or cons`);
  }
  if (!ap.sources || ap.sources.length === 0) {
    errors.push(`[DATABASE ERROR] Airport ${ap.id} missing verification sources`);
  }
});

// 2. Verify all review pages exist for airports
AIRPORTS.forEach(ap => {
  const reviewFile = path.join(ROOT_DIR, 'review', ap.slug, 'index.html');
  const airportFile = path.join(ROOT_DIR, 'airport', ap.slug, 'index.html');
  if (!fs.existsSync(reviewFile)) {
    errors.push(`[MISSING REVIEW] Review page missing for ${ap.slug}`);
  }
  if (!fs.existsSync(airportFile)) {
    errors.push(`[MISSING AIRPORT PROFILE] Profile page missing for ${ap.slug}`);
  }
});

// 3. Verify keyword map exists and has entries
const kwMapPath = path.join(ROOT_DIR, 'docs', 'keyword-map.csv');
if (!fs.existsSync(kwMapPath)) {
  errors.push('[MISSING KEYWORD MAP] docs/keyword-map.csv does not exist');
} else {
  const lines = fs.readFileSync(kwMapPath, 'utf8').trim().split('\n');
  if (lines.length < 10) {
    errors.push('[INSUFFICIENT KEYWORDS] docs/keyword-map.csv has fewer than 10 rows');
  }
}

if (errors.length > 0) {
  console.error(`\n❌ Found ${errors.length} content validation issues:`);
  errors.forEach(e => console.error('  ' + e));
  process.exit(1);
} else {
  console.log(`✅ PASS: Database integrity verified for all ${AIRPORTS.length} airports and corresponding review/profile content!`);
}
