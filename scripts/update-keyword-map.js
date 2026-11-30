const fs = require('fs');
const guides = require('../src/data/guides.json');
const articles = require('../src/data/articles.json');

let content = fs.readFileSync('docs/keyword-map.csv', 'utf8');

// Append guides
guides.forEach(g => {
  const url = 'https://tznetwork.blog/guides/' + g.slug + '/index.html';
  if (!content.includes(url)) {
    const cleanTitle = (g.title || '').replace(/,/g, '，');
    const cleanH1 = (g.h1 || '').replace(/,/g, '，');
    content += `${g.client}使用教程,Educational / Informational,${url},Guide Page,P2,${cleanTitle},${cleanH1}\n`;
  }
});

// Append articles
articles.forEach(a => {
  const url = 'https://tznetwork.blog/blog/' + a.slug + '/index.html';
  if (!content.includes(url)) {
    const cleanTitle = (a.title || '').replace(/,/g, '，');
    const cleanH1 = (a.h1 || '').replace(/,/g, '，');
    const kw = cleanH1.slice(0, 15);
    content += `${kw},Informational / Technical,${url},Blog Article,P2,${cleanTitle},${cleanH1}\n`;
  }
});

fs.writeFileSync('docs/keyword-map.csv', content, 'utf8');
console.log('Keyword map updated! Total rows:', content.trim().split('\n').length);
