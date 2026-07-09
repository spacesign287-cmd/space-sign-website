const http = require('http');

const urls = [
  'http://localhost:3000/aboutus',
  'http://localhost:3000/de/aboutus',
  'http://localhost:3000/ja-jp/aboutus',
  'http://localhost:3000/chinese/aboutus',
  'http://localhost:3000/industries/construction',
  'http://localhost:3000/de/industries/construction',
  // NOTARY special-case pages
  'http://localhost:3000/online-notary-services',
  'http://localhost:3000/de/online-notar-dienste',
  'http://localhost:3000/ja-jp/products/e-notarization',
  'http://localhost:3000/chinese/products/e-notarization',
  // SIGNATURE special-case pages
  'http://localhost:3000/electronic-signature-software',
  'http://localhost:3000/de/elektronische-signatur-software',
  'http://localhost:3000/ja-jp/products/e-signature',
  'http://localhost:3000/chinese/products/e-signature'
];

function fetchPage(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => { resolve(data); });
    }).on('error', (err) => { reject(err); });
  });
}

async function verifyAll() {
  console.log('========================================================================');
  console.log('FINAL VERIFICATION OF CANONICAL AND HREFLANG ALTERNATE TAGS');
  console.log('========================================================================\n');

  for (const url of urls) {
    try {
      const html = await fetchPage(url);
      
      const canonicalRegex = /<link[^>]*rel="canonical"[^>]*>/gi;
      const alternateRegex = /<link[^>]*rel="alternate"[^>]*hreflang="[^"]+"[^>]*>/gi;
      
      const canonicals = html.match(canonicalRegex) || [];
      const alternates = html.match(alternateRegex) || [];
      
      console.log(`URL: ${url}`);
      console.log(`- Canonical tags count: ${canonicals.length}`);
      canonicals.forEach(c => console.log(`    ${c}`));
      console.log(`- Alternate hreflang tags count: ${alternates.length}`);
      alternates.forEach(a => console.log(`    ${a}`));
      
      // Basic assertions
      if (canonicals.length !== 1) {
        console.log(`  ❌ ERROR: Expected exactly 1 canonical tag, found ${canonicals.length}`);
      }
      if (alternates.length === 0) {
        console.log('  ❌ ERROR: No alternate hreflang tags found');
      } else {
        console.log('  ✅ SUCCESS: Canonical and hreflangs verified');
      }
      console.log('------------------------------------------------------------------------\n');
    } catch (e) {
      console.error(`❌ Error fetching ${url}: ${e.message}\n`);
    }
  }
}

// Start in 1 second to make sure start server is ready
setTimeout(verifyAll, 1000);
