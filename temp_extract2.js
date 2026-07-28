const fs = require('fs');
const c = fs.readFileSync('app/blog/blogData.ts', 'utf8');
// Find all slug keys that are blog post objects (have title, description, content)
const matches = c.matchAll(/(?:^|,\n)\s+\"([a-z0-9-]+)\":\s*\{[\s\S]*?(?=\n\s+\"(?:[a-z0-9-]+)\":\s*\{|\n\};|$)/g);
const slugs = [...c.matchAll(/^\s+\"([a-z0-9-]+)\":\s*\{/gm)].map(m => m[1]);
console.log('All blog post slugs in blogData.ts:');
console.log(slugs.join('\n'));
console.log('\nTotal:', slugs.length);
