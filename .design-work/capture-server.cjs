const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../public');
const files = ['CodeMastery.png', 'ResumeCraftAI.png', 'StockInsights.png'];
http.createServer((req, res) => {
  if (req.url.startsWith('/assets/')) {
    const file = path.resolve(root, '.' + decodeURIComponent(req.url.split('?')[0]));
    if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    res.setHeader('Content-Type', 'image/png');
    fs.createReadStream(file).on('error', () => res.end()).pipe(res);
    return;
  }
  res.setHeader('Content-Type', 'text/html');
  res.end(`<!doctype html><html><head><script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async></script></head><body style="background:#090909;color:white;font:16px sans-serif"><h1>Yash portfolio source assets</h1>${files.map(n => `<h2>${n}</h2><img width="560" src="/assets/${n}">`).join('')}</body></html>`);
}).listen(5180, '0.0.0.0', () => console.log('Asset capture ready at http://localhost:5180'));
