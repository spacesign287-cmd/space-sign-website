const https = require('https');
const fs = require('fs');
const path = require('path');

// IndexNow configuration
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || 'your-indexnow-key-here';
const DOMAIN = process.env.SITE_URL || 'https://yoursite.com';
const SITEMAP_PATH = path.join(__dirname, '../public/sitemap.xml');

// IndexNow API endpoint
const INDEXNOW_ENDPOINT = 'api.indexnow.org';

function pingIndexNow() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.log('⚠️  Sitemap not found at:', SITEMAP_PATH);
    console.log('Skipping IndexNow ping.');
    return;
  }

  if (INDEXNOW_KEY === 'your-indexnow-key-here') {
    console.log('⚠️  INDEXNOW_KEY not set in environment variables.');
    console.log('Skipping IndexNow ping. Set INDEXNOW_KEY to enable.');
    return;
  }

  const sitemapUrl = `${DOMAIN}/sitemap.xml`;
  
  const postData = JSON.stringify({
    host: new URL(DOMAIN).hostname,
    key: INDEXNOW_KEY,
    keyLocation: `${DOMAIN}/indexnow-key.txt`,
    urlList: [sitemapUrl]
  });

  const options = {
    hostname: INDEXNOW_ENDPOINT,
    path: '/indexnow',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  console.log('📡 Pinging IndexNow with sitemap...');

  const req = https.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      if (res.statusCode === 200 || res.statusCode === 202) {
        console.log('✅ IndexNow ping successful!');
      } else {
        console.log(`⚠️  IndexNow responded with status: ${res.statusCode}`);
        console.log('Response:', data);
      }
    });
  });

  req.on('error', (error) => {
    console.error('❌ Error pinging IndexNow:', error.message);
  });

  req.write(postData);
  req.end();
}

pingIndexNow();
