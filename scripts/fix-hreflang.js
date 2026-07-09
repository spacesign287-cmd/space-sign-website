const fs = require('fs');
const path = require('path');

const { getHreflangSet } = require('../lib/hreflangMap');

const appDir = path.resolve(__dirname, '../app');

let summary = {
    total: 0,
    patched: 0,
    skippedAlreadyHasLanguages: 0,
    skippedDynamicRoute: 0,
    skippedDuplicate: 0,
    skippedNoCanonical: 0,
    skippedApiRoute: 0,
};

function getFilesRecursively(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat && stat.isDirectory()) {
            results = results.concat(getFilesRecursively(fullPath));
        } else if (file === 'page.tsx') {
            results.push(fullPath);
        }
    });
    return results;
}

const files = getFilesRecursively(appDir);
files.forEach(filePath => {
    summary.total++;
    const relativePath = path.relative(appDir, filePath).replace(/\\/g, '/');

    // Skip API routes
    if (relativePath.startsWith('api/')) {
        summary.skippedApiRoute++;
        return;
    }

    // Skip any path containing "["
    if (relativePath.includes('[')) {
        console.log(`SKIPPED: ${relativePath} - dynamic route`);
        summary.skippedDynamicRoute++;
        return;
    }

    const content = fs.readFileSync(filePath, 'utf8');

    // Skip if already contains languages: block
    if (content.includes('languages:')) {
        console.log(`SKIPPED: ${relativePath} - already has languages block`);
        summary.skippedAlreadyHasLanguages++;
        return;
    }

    // Match the alternates canonical definition
    const alternatesRegex = /alternates:\s*\{\s*canonical:\s*['"]([^'"]+)['"]\s*,?\s*\}/;
    const match = content.match(alternatesRegex);
    if (!match) {
        console.log(`SKIPPED: ${relativePath} - no alternates.canonical found`);
        summary.skippedNoCanonical++;
        return;
    }

    const canonical = match[1];

    // Special check for duplicate page
    if (canonical === '/de/digitale-signatur-software') {
        console.log(`SKIPPED: ${relativePath} - duplicate content page (FLAG FOR MANUAL REVIEW)`);
        summary.skippedDuplicate++;
        return;
    }

    const hreflangSet = getHreflangSet(canonical);
    const baseUrl = 'https://space-sign.ai';
    const getFullUrl = (p) => p === '/' ? baseUrl : `${baseUrl}${p}`;

    const replacement = `alternates: {
        canonical: '${canonical}',
        languages: {
            'en': '${getFullUrl(hreflangSet.en)}',
            'de': '${getFullUrl(hreflangSet.de)}',
            'ja': '${getFullUrl(hreflangSet.ja)}',
            'zh': '${getFullUrl(hreflangSet.zh)}',
            'x-default': '${getFullUrl(hreflangSet.en)}',
        },
    }`;

    const updatedContent = content.replace(alternatesRegex, replacement);
    fs.writeFileSync(filePath, updatedContent, 'utf8');
    console.log(`PATCHED: ${relativePath} (Canonical: ${canonical})`);
    summary.patched++;
});

console.log('\n--- SUMMARY ---');
console.log(`Total files scanned: ${summary.total}`);
console.log(`Patched: ${summary.patched}`);
console.log(`Skipped (dynamic route): ${summary.skippedDynamicRoute}`);
console.log(`Skipped (already has languages): ${summary.skippedAlreadyHasLanguages}`);
console.log(`Skipped (no alternates.canonical): ${summary.skippedNoCanonical}`);
console.log(`Skipped (duplicate content page - flagged): ${summary.skippedDuplicate}`);
console.log(`Skipped (API route): ${summary.skippedApiRoute}`);
