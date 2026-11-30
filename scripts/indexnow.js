/**
 * IndexNow Submission Utility for Bing & Search Engines
 * Supports single/batch URL submission, HTTP response logging, and retries
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(ROOT_DIR, 'indexnow.json');

if (!fs.existsSync(CONFIG_PATH)) {
  console.error('Error: indexnow.json not found!');
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));

// Verify key file exists
const keyFilePath = path.join(ROOT_DIR, `${config.key}.txt`);
if (!fs.existsSync(keyFilePath)) {
  console.error(`Error: Key file ${config.key}.txt does not exist at root!`);
  process.exit(1);
}

console.log('🔍 IndexNow Key File verified:', `${config.key}.txt`);
console.log('🌐 Target Host:', config.host);
console.log(`📤 Preparing to submit ${config.urlList.length} URLs to Bing IndexNow API...`);

const payload = JSON.stringify({
  host: config.host,
  key: config.key,
  keyLocation: config.keyLocation,
  urlList: config.urlList
});

function submitIndexNow(retryCount = 0) {
  const options = {
    hostname: 'api.indexnow.org',
    port: 443,
    path: '/IndexNow',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload)
    }
  };

  const req = https.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
      console.log(`\n📥 Bing IndexNow Response Status: ${res.statusCode} ${res.statusMessage}`);
      if (res.statusCode === 200 || res.statusCode === 202) {
        console.log('✅ Success: URLs successfully submitted to IndexNow endpoint.');
        console.log('   Note: IndexNow submission alerts Bing to re-crawl; actual indexing depends on Bing Webmaster crawl policies.');
      } else {
        console.warn(`⚠️ API Response (${res.statusCode}):`, body || 'No response body returned.');
      }
    });
  });

  req.on('error', (err) => {
    console.error(`❌ Network error while submitting IndexNow: ${err.message}`);
    if (retryCount < 2) {
      console.log(`🔄 Retrying submission (${retryCount + 1}/2)...`);
      setTimeout(() => submitIndexNow(retryCount + 1), 2000);
    } else {
      console.error('❌ IndexNow submission failed after 2 retries.');
    }
  });

  req.write(payload);
  req.end();
}

submitIndexNow();
