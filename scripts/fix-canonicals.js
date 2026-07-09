const fs = require('fs');
const path = require('path');

const appDir = path.resolve(__dirname, '../app');
const targetDirs = ['de', 'ja-jp', 'chinese'];

let summary = {
    total: 0,
    patched: 0,
    skippedAlreadyHasAlternates: 0,
    skippedDynamicRoute: 0,
    skippedNoMetadata: 0,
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

targetDirs.forEach(subDir => {
    const dirPath = path.join(appDir, subDir);
    if (!fs.existsSync(dirPath)) {
        console.log(`Directory ${dirPath} does not exist.`);
        return;
    }
    const files = getFilesRecursively(dirPath);
    files.forEach(filePath => {
        summary.total++;
        const relativePath = path.relative(appDir, filePath).replace(/\\/g, '/');
        
        // Skip any path containing "["
        if (relativePath.includes('[')) {
            console.log(`SKIPPED: ${relativePath} - dynamic route`);
            summary.skippedDynamicRoute++;
            return;
        }

        const content = fs.readFileSync(filePath, 'utf8');

        // Skip any file that already has an alternates: block
        if (content.includes('alternates:')) {
            console.log(`SKIPPED: ${relativePath} - already has alternates block`);
            summary.skippedAlreadyHasAlternates++;
            return;
        }

        // Skip any file with no export const metadata object
        // Match both 'export const metadata = {' and 'export const metadata: Metadata = {'
        const metadataRegex = /(export\s+const\s+metadata(?:\s*:\s*\w+)?\s*=\s*\{)/;
        if (!metadataRegex.test(content)) {
            console.log(`SKIPPED: ${relativePath} - NO export const metadata object (FLAG FOR MANUAL REVIEW)`);
            summary.skippedNoMetadata++;
            return;
        }

        // Compute canonical path: e.g. de/aboutus/page.tsx -> /de/aboutus
        let canonicalPath = '/' + relativePath.replace(/\/page\.(tsx|ts|jsx|js)$/, '');
        if (canonicalPath.endsWith('/')) {
            canonicalPath = canonicalPath.slice(0, -1);
        }

        const alternatesBlock = `\n    alternates: {\n        canonical: '${canonicalPath}',\n    },`;
        const updatedContent = content.replace(metadataRegex, `$1${alternatesBlock}`);

        fs.writeFileSync(filePath, updatedContent, 'utf8');
        console.log(`PATCHED: ${relativePath} -> ${canonicalPath}`);
        summary.patched++;
    });
});

console.log('\n--- SUMMARY ---');
console.log(`Total files found: ${summary.total}`);
console.log(`Patched: ${summary.patched}`);
console.log(`Skipped (dynamic route): ${summary.skippedDynamicRoute}`);
console.log(`Skipped (already has alternates): ${summary.skippedAlreadyHasAlternates}`);
console.log(`Skipped (no metadata object): ${summary.skippedNoMetadata}`);
