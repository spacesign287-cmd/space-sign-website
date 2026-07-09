const http = require('http');

const urls = [
    'http://localhost:3000/aboutus',
    'http://localhost:3000/de/aboutus',
    'http://localhost:3000/ja-jp/aboutus',
    'http://localhost:3000/chinese/aboutus',
    'http://localhost:3000/de/online-notar-dienste',
    'http://localhost:3000/de/elektronische-signatur-software',
    'http://localhost:3000/de/digitale-signatur-software',
    'http://localhost:3000/blog/beyond-construction-intelligence-ecosystem',
    'http://localhost:3000/de/blog/why-open-source-e-signatures-matter'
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

async function verify() {
    console.log('Starting verification of canonical and hreflang alternate tags...\n');
    for (const url of urls) {
        try {
            const html = await fetchPage(url);
            
            // Search for alternates (canonical + languages)
            const canonicalRegex = /<link[^>]*rel="canonical"[^>]*>/gi;
            const alternateRegex = /<link[^>]*rel="alternate"[^>]*hreflang="[^"]+"[^>]*>/gi;
            
            const canonicals = html.match(canonicalRegex) || [];
            const alternates = html.match(alternateRegex) || [];
            
            console.log(`URL: ${url}`);
            console.log(`- Canonical links: ${canonicals.length}`);
            canonicals.forEach(c => console.log(`    ${c}`));
            console.log(`- Alternate hreflang links: ${alternates.length}`);
            alternates.forEach(a => console.log(`    ${a}`));
            console.log('--------------------------------------------------\n');
        } catch (e) {
            console.error(`Error fetching ${url}: ${e.message}\n`);
        }
    }
}

// Give server 2 seconds to start fully before running
setTimeout(verify, 2000);
