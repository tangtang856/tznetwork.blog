/**
 * SEO Audit Script
 * Verifies Titles, Meta Descriptions, H1s, Canonicals, Robots, Schemas & Unreplaced Variables
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DOMAIN = 'https://tznetwork.blog';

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
console.log(`🔎 Performing Technical SEO Audit across ${htmlFiles.length} HTML files...\n`);

const titlesMap = new Map();
let auditErrors = [];
let passCount = 0;

for (const filePath of htmlFiles) {
  const content = fs.readFileSync(filePath, 'utf8');
  const relPath = path.relative(ROOT_DIR, filePath).replace(/\\/g, '/');

  // 1. Check Empty Page
  if (content.trim().length < 200) {
    auditErrors.push(`[EMPTY PAGE] ${relPath} has content length under 200 bytes`);
  }

  // 2. Check Unreplaced variables
  if (/\{\{[^}]+\}\}/.test(content)) {
    auditErrors.push(`[UNREPLACED VARIABLE] ${relPath} contains unresolved mustache tag`);
  }

  // 3. Title Check
  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    auditErrors.push(`[MISSING TITLE] ${relPath} is missing <title> tag`);
  } else {
    const titleText = titleMatch[1].trim();
    if (titlesMap.has(titleText)) {
      auditErrors.push(`[DUPLICATE TITLE] "${titleText}" found in both ${titlesMap.get(titleText)} and ${relPath}`);
    } else {
      titlesMap.set(titleText, relPath);
    }
  }

  // 4. Meta Description Check
  const descMatch = content.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  if (!descMatch || !descMatch[1].trim()) {
    auditErrors.push(`[MISSING DESCRIPTION] ${relPath} is missing meta description`);
  }

  // 5. Canonical Check
  const canonMatch = content.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i);
  if (!canonMatch || !canonMatch[1].startsWith(DOMAIN)) {
    auditErrors.push(`[INVALID CANONICAL] ${relPath} canonical is missing or doesn't start with ${DOMAIN}`);
  }

  // 6. H1 Count Check (exactly one H1 per page)
  const h1Matches = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi);
  if (!h1Matches || h1Matches.length === 0) {
    auditErrors.push(`[MISSING H1] ${relPath} has no <h1> element`);
  } else if (h1Matches.length > 1) {
    auditErrors.push(`[MULTIPLE H1] ${relPath} contains ${h1Matches.length} <h1> tags`);
  }

  // 7. Robots Meta Check
  if (!/<meta\s+name=["']robots["']/i.test(content)) {
    auditErrors.push(`[MISSING ROBOTS] ${relPath} has no robots meta tag`);
  }

  // 8. Schema Check
  if (!/<script\s+type=["']application\/ld\+json["']/i.test(content)) {
    auditErrors.push(`[MISSING SCHEMA] ${relPath} is missing JSON-LD structured data`);
  }

  passCount++;
}

// Check Sitemap
const sitemapPath = path.join(ROOT_DIR, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  auditErrors.push('[MISSING SITEMAP] sitemap.xml does not exist at root');
} else {
  const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  if (!sitemapContent.includes(DOMAIN)) {
    auditErrors.push('[INVALID SITEMAP] sitemap.xml missing official domain entries');
  }
}

// Check Robots.txt
const robotsPath = path.join(ROOT_DIR, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  auditErrors.push('[MISSING ROBOTS.TXT] robots.txt does not exist at root');
}

console.log(`📊 Audit complete on ${passCount} pages.`);

if (auditErrors.length > 0) {
  console.error(`\n❌ Found ${auditErrors.length} SEO Audit issues:`);
  auditErrors.forEach(e => console.error('  ' + e));
  process.exit(1);
} else {
  console.log(`✅ PASS: All ${passCount} pages passed Title, Description, Canonical, Single-H1, Robots, Schema, and Variable validations!`);
}
