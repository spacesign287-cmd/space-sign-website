const fs = require('fs');
const path = require('path');

const appDir = path.resolve(__dirname, '../app');
const componentsDir = path.resolve(__dirname, '../components');
const outputDir = path.resolve(__dirname, 'output');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Stop words list to filter out boilerplate/common words
const stopwords = new Set([
  'use', 'client', 'export', 'default', 'function', 'const', 'return', 'import', 'from', 'to', 'icon', 'title', 'description',
  'color', 'items', 'bg', 'text', 'font', 'px', 'py', 'md', 'lg', 'h', 'w', 'div', 'section', 'motion', 'className',
  'transition', 'duration', 'delay', 'opacity', 'y', 'initial', 'animate', 'svg', 'path', 'circle', 'true', 'false',
  'null', 'undefined', 'components', 'lucide', 'react', 'framer', 'image', 'link', 'container', 'mx', 'my', 'pt', 'pb',
  'align', 'justify', 'items', 'flex', 'grid', 'col', 'row', 'gap', 'rounded', 'shadow', 'border', 'padding', 'margin',
  'hover', 'active', 'focus', 'group', 'ease', 'in', 'out', 'scale', 'x', 'y', 'the', 'and', 'for', 'with', 'you', 'your',
  'our', 'their', 'this', 'that', 'with', 'from', 'into', 'onto', 'upon', 'about', 'above', 'below', 'a', 'an', 'is', 'are',
  'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'but', 'if', 'or', 'because', 'as', 'until', 'while',
  'of', 'at', 'by', 'on', 'for', 'about', 'against', 'between', 'into', 'through', 'during', 'before', 'after', 'above',
  'below', 'to', 'from', 'up', 'down', 'in', 'out', 'on', 'off', 'over', 'under', 'again', 'further', 'then', 'once'
]);

function extractText(content) {
    // Remove comments
    content = content.replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ');
    content = content.replace(/\/\*[\s\S]*?\*\//g, ' ');
    content = content.replace(/\/\/.*$/gm, ' ');

    // Remove imports
    content = content.replace(/import\s+[\s\S]*?from\s+['"].*?['"];?/g, ' ');

    // Remove SVG
    content = content.replace(/<svg[\s\S]*?<\/svg>/g, ' ');

    // Remove tags and structural syntax attributes
    content = content.replace(/className\s*=\s*(\{[\s\S]*?\}|'[^']*'|"[^"]*")/gi, ' ');
    content = content.replace(/(?:initial|animate|transition|variants|whileHover|whileInView|viewport)\s*=\s*\{[\s\S]*?\}/gi, ' ');
    content = content.replace(/<[^>]*>/g, ' ');
    content = content.replace(/[{}\[\]()::,;"'`\-]/g, ' ');
    content = content.replace(/\s+/g, ' ').trim();

    return content;
}

function tokenize(text) {
    return text.split(/\s+/)
        .map(w => w.toLowerCase())
        .filter(w => w.length > 2 && !stopwords.has(w) && !/^\d+$/.test(w));
}

function computeJaccard(wordsA, wordsB) {
    const setA = new Set(wordsA);
    const setB = new Set(wordsB);
    if (setA.size === 0 && setB.size === 0) return 0;
    const intersection = new Set([...setA].filter(x => setB.has(x)));
    const union = new Set([...setA, ...setB]);
    return intersection.size / union.size;
}

// Find all industry page.tsx files
const industriesDir = path.join(appDir, 'industries');
const industryPages = [];

if (fs.existsSync(industriesDir)) {
    const list = fs.readdirSync(industriesDir);
    list.forEach(dir => {
        const fullDirPath = path.join(industriesDir, dir);
        if (fs.statSync(fullDirPath).isDirectory()) {
            const pagePath = path.join(fullDirPath, 'page.tsx');
            if (fs.existsSync(pagePath)) {
                industryPages.push({ dir, pagePath });
            }
        }
    });
}

const auditData = [];

industryPages.forEach(p => {
    const pageContent = fs.readFileSync(p.pagePath, 'utf8');
    const importMatch = pageContent.match(/import\s+\w+\s+from\s+['"]@\/components\/([^'"]+)['"]/);
    if (!importMatch) return;
    
    let componentFile = importMatch[1];
    if (!componentFile.endsWith('.tsx') && !componentFile.endsWith('.ts')) {
        componentFile += '.tsx';
    }
    
    const componentPath = path.join(componentsDir, componentFile);
    if (!fs.existsSync(componentPath)) {
        console.log(`Warning: Component file not found at ${componentPath}`);
        return;
    }
    
    const componentContent = fs.readFileSync(componentPath, 'utf8');
    const rawText = extractText(componentContent);
    const cleanWords = tokenize(rawText);
    const rawWordCount = rawText.split(/\s+/).filter(Boolean).length;
    
    auditData.push({
        slug: p.dir,
        componentName: componentFile,
        rawWordCount,
        words: cleanWords
    });
});

// Pairs similarity computation
const similarityPairs = [];
for (let i = 0; i < auditData.length; i++) {
    for (let j = i + 1; j < auditData.length; j++) {
        const p1 = auditData[i];
        const p2 = auditData[j];
        const score = computeJaccard(p1.words, p2.words);
        similarityPairs.push({
            slugA: p1.slug,
            slugB: p2.slug,
            score
        });
    }
}

// Sort by similarity descending
similarityPairs.sort((a, b) => b.score - a.score);

// Generate report markdown
let markdown = `# Content Similarity Audit Report (Phase 3)

Generated on: ${new Date().toISOString()}

---

## 1. High Risk Duplicate Content (>70% Similarity)
These pages are highly likely to be indexed as duplicate/templated content by search engines.

| Industry A | Industry B | Similarity Score | Status |
|---|---|---|---|
`;

let highRiskPairs = similarityPairs.filter(p => p.score > 0.70);
if (highRiskPairs.length === 0) {
    markdown += `| None | None | - | PASS |\n`;
} else {
    highRiskPairs.forEach(p => {
        markdown += `| /industries/${p.slugA} | /industries/${p.slugB} | ${(p.score * 100).toFixed(1)}% | 🚨 HIGH RISK |\n`;
    });
}

markdown += `
## 2. Moderate Risk Duplicate Content (50-70% Similarity)

| Industry A | Industry B | Similarity Score | Status |
|---|---|---|---|
`;

let modRiskPairs = similarityPairs.filter(p => p.score >= 0.50 && p.score <= 0.70);
if (modRiskPairs.length === 0) {
    markdown += `| None | None | - | PASS |\n`;
} else {
    modRiskPairs.forEach(p => {
        markdown += `| /industries/${p.slugA} | /industries/${p.slugB} | ${(p.score * 100).toFixed(1)}% | ⚠️ MODERATE RISK |\n`;
    });
}

markdown += `
## 3. Thin Content Pages (<300 words of raw body text)
Search engines filter out thin pages from search results.

| Industry Page | Raw Word Count | Status |
|---|---|---|
`;

let thinPages = auditData.filter(d => d.rawWordCount < 300);
if (thinPages.length === 0) {
    markdown += `| None | - | PASS |\n`;
} else {
    thinPages.forEach(p => {
        markdown += `| /industries/${p.slug} | ${p.rawWordCount} words | ❌ THIN CONTENT |\n`;
    });
}

markdown += `
## 4. All Evaluated Pages

| Industry | Component File | Raw Word Count | Cleaned Content Words |
|---|---|---|---|
`;

auditData.forEach(p => {
    markdown += `| /industries/${p.slug} | ${p.componentName} | ${p.rawWordCount} | ${p.words.length} |\n`;
});

const reportPath = path.join(outputDir, 'content-similarity-report.md');
fs.writeFileSync(reportPath, markdown, 'utf8');

console.log(`Audit complete. Report written to: ${reportPath}`);
