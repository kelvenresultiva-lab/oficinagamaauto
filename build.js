// Reembute a página editável (assets/jrlautomotiva.com.br/index.html) no index.html da raiz. Uso: node build.js
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'assets/jrlautomotiva.com.br/index.html'));
const idx = path.join(__dirname, 'index.html');
let txt = fs.readFileSync(idx, 'utf8'), n = 0;
txt = txt.replace(/(<script type="application\/octet-stream" data-wd3-b="doc">)[^<]*(<\/script>)/, (m, a, b) => (n++, a + src.toString('base64') + b));
if (n !== 1) throw new Error('bloco doc não encontrado');
fs.writeFileSync(idx, txt);
console.log('ok', src.length, 'bytes');
