/**
 * Check Links Script
 * Validates that all internal links & asset paths are relative and resolve to real files
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

function getAllHtmlFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === '.git' || file === 'docs') continue;
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getAllHtmlFiles(fullPath, fileList);
    } else if (file.endsWith('.html')) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

const htmlFiles = getAllHtmlFiles(ROOT_DIR);
console.log(`🔎 Auditing internal links and asset paths across ${htmlFiles.length} HTML files...\n`);

let totalLinksChecked = 0;
let errors = [];

const hrefSrcRegex = /(?:href|src)=["']([^"']+)["']/g;

for (const filePath of htmlFiles) {
  const content = fs.readFileSync(filePath, 'utf8');
  const relToFile = path.relative(ROOT_DIR, filePath);
  let match;

  while ((match = hrefSrcRegex.exec(content)) !== null) {
    const rawTarget = match[1].trim();

    // Ignore anchors on the same page, mailto, tel, schema, external protocols
    if (rawTarget.startsWith('#') || rawTarget.startsWith('mailto:') || rawTarget.startsWith('tel:') || rawTarget.startsWith('http://') || rawTarget.startsWith('https://')) {
      continue;
    }

    totalLinksChecked++;

    // Strict relative path check
    if (rawTarget.startsWith('/')) {
      errors.push(`[ABSOLUTE PATH ERROR] ${relToFile} contains leading slash: "${rawTarget}"`);
      continue;
    }

    // Strip hash and query params
    const cleanTarget = rawTarget.split('#')[0].split('?')[0];
    if (!cleanTarget) continue;

    // Resolve target path relative to current html file
    const fileDir = path.dirname(filePath);
    const resolvedPath = path.resolve(fileDir, cleanTarget);

    if (!fs.existsSync(resolvedPath)) {
      errors.push(`[BROKEN LINK] In ${relToFile}: "${rawTarget}" -> target not found at ${path.relative(ROOT_DIR, resolvedPath)}`);
    }
  }
}

console.log(`📊 Total internal links and asset references checked: ${totalLinksChecked}`);

if (errors.length > 0) {
  console.error(`\n❌ Found ${errors.length} link errors:`);
  errors.forEach(e => console.error('  ' + e));
  process.exit(1);
} else {
  console.log(`\n✅ PASS: All ${totalLinksChecked} links are strictly relative and 100% resolvable on disk!`);
}
