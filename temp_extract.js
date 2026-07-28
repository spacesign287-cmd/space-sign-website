const fs = require('fs');
const c = fs.readFileSync('app/blog/blogData.ts', 'utf8');
const lines = c.split('\n');
let posts = [];
let currentSlug = null;
for (let line of lines) {
  let m = line.match(/^\s+\"([a-z0-9-]+)\":\s*\{/);
  if (m) currentSlug = m[1];
  m = line.match(/date:\s*\"([^\"]+)\"/);
  if (m && currentSlug) {
    posts.push({slug: currentSlug, date: m[1]});
  }
}
function parseDate(d) {
  let p = Date.parse(d);
  if (!isNaN(p)) return p;
  return 0;
}
posts.sort((a,b) => parseDate(b.date) - parseDate(a.date));
console.log('Total posts:', posts.length);
console.log('');
posts.forEach((p,i) => console.log((i+1) + '. ' + p.date.padEnd(28) + p.slug));
