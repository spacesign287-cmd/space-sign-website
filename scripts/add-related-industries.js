const fs = require('fs');
const path = require('path');

const componentsDir = path.resolve(__dirname, '../components');

const componentToSlug = {
    'AccountingTaxSection.tsx': 'accounting-and-tax',
    'ConstructionSection.tsx': 'construction',
    'Defense.tsx': 'defense',
    'Education.tsx': 'education',
    'government.tsx': 'government',
    'Healthcare.tsx': 'healthcare',
    'Hospitality.tsx': 'hospitality',
    'Infrastructure.tsx': 'infrastructure',
    'Insurance.tsx': 'insurance',
    'ITOperations.tsx': 'it-operations',
    'Legal.tsx': 'legal',
    'LifeScience.tsx': 'life-sciences',
    'Marine.tsx': 'marine',
    'Nonprofit.tsx': 'nonprofit',
    'OilandGas.tsx': 'oil-and-gas',
    'Procurement.tsx': 'procurement',
    'RealEstate.tsx': 'real-estate',
    'Transportation.tsx': 'transportation'
};

const relatedMap = {
  'accounting-and-tax': ['legal', 'it-operations', 'insurance'],
  'construction': ['real-estate', 'infrastructure', 'procurement'],
  'defense': ['government', 'legal', 'it-operations'],
  'education': ['nonprofit', 'government', 'hospitality'],
  'government': ['defense', 'legal', 'nonprofit'],
  'healthcare': ['life-sciences', 'insurance', 'legal'],
  'hospitality': ['real-estate', 'transportation', 'nonprofit'],
  'infrastructure': ['construction', 'real-estate', 'procurement'],
  'insurance': ['legal', 'accounting-and-tax', 'healthcare'],
  'it-operations': ['procurement', 'legal', 'accounting-and-tax'],
  'legal': ['accounting-and-tax', 'insurance', 'government'],
  'life-sciences': ['healthcare', 'legal', 'it-operations'],
  'marine': ['transportation', 'oil-and-gas', 'procurement'],
  'nonprofit': ['education', 'government', 'legal'],
  'oil-and-gas': ['infrastructure', 'marine', 'procurement'],
  'procurement': ['it-operations', 'construction', 'accounting-and-tax'],
  'real-estate': ['construction', 'infrastructure', 'hospitality'],
  'transportation': ['marine', 'procurement', 'oil-and-gas']
};

Object.keys(componentToSlug).forEach(fileName => {
    const filePath = path.join(componentsDir, fileName);
    if (!fs.existsSync(filePath)) {
        console.log(`Warning: File not found: ${filePath}`);
        return;
    }

    const slug = componentToSlug[fileName];
    const relatedSlugs = relatedMap[slug];
    if (!relatedSlugs) return;

    let content = fs.readFileSync(filePath, 'utf8');

    // Skip if already contains RelatedIndustries
    if (content.includes('RelatedIndustries')) {
        console.log(`Skipped: ${fileName} already has RelatedIndustries`);
        return;
    }

    // Insert import at the top (after use client or first import)
    const importStatement = `import RelatedIndustries from './RelatedIndustries';\n`;
    if (content.includes("'use client';")) {
        content = content.replace("'use client';", `'use client';\n${importStatement}`);
    } else if (content.includes('"use client";')) {
        content = content.replace('"use client";', `"use client";\n${importStatement}`);
    } else {
        content = importStatement + content;
    }

    // Insert RelatedIndustries before <Integrations />
    const integrationsRegex = /<Integrations\s*\/>/gi;
    if (integrationsRegex.test(content)) {
        const replacement = `<RelatedIndustries relatedSlugs={${JSON.stringify(relatedSlugs)}} />\n      <Integrations />`;
        content = content.replace(integrationsRegex, replacement);
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Patched: ${fileName} -> Added relatedSlugs: ${relatedSlugs.join(', ')}`);
    } else {
        console.log(`Error: <Integrations /> tag not found in ${fileName}`);
    }
});
