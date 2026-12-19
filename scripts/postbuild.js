const fs = require('fs');
const src = 'docs/public/home/index.html';
const dst = 'docs/.vitepress/dist/index.html';
if (fs.existsSync(src)) fs.copyFileSync(src, dst);
console.log('glass homepage applied to dist/index.html');
