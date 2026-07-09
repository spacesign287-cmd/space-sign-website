const http = require('http');

const urls = [
    'http://localhost:3000/de/aboutus',
    'http://localhost:3000/de/blog/why-open-source-e-signatures-matter',
    'http://localhost:3000/ja-jp/aboutus',
    'http://localhost:3000/chinese/aboutus'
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
    console.log('Starting verification of canonical tags...\n');
    for (const url of urls) {
        try {
            const html = await fetchPage(url);
            // Search for rel="canonical" links
            const canonicalRegex = /<link[^>]*rel="canonical"[^>]*>/gi;
            const matches = html.match(canonicalRegex) || [];
            
            console.log(`URL: ${url}`);
            console.log(`Found ${matches.length} canonical link(s):`);
            matches.forEach(m => console.log(`  ${m}`));
            if (matches.length === 1) {
                console.log('Result: PASS\n');
            } else {
                console.log('Result: FAIL (Expected exactly 1)\n');
            }
        } catch (e) {
            console.error(`Error fetching ${url}: ${e.message}\n`);
        }
    }
}

// Give server 2 seconds to start fully before running
setTimeout(verify, 2000);
