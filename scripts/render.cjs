// Lataa WordPress-kuvat ja renderöi jokaisen sarjan mainoskuvat PNG:ksi Playwrightilla.
// Käyttö: node scripts/render.cjs [--force] [--id SARJAN_ID]
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const FORCE = args.includes('--force');
const ONLY = args.includes('--id') ? args[args.indexOf('--id') + 1] : null;
const SIZES = { facebook: [1200, 628], instagram: [1080, 1350], story: [1080, 1920] };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

async function download(url, dest) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) return true;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
    console.log('ladattu', url);
    return true;
  } catch (e) {
    console.warn('kuvan lataus epäonnistui, käytetään etäosoitetta:', url, e.message);
    return false;
  }
}

function serve() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
      if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' });
      fs.createReadStream(p).pipe(res);
    }).listen(0, () => resolve(srv));
  });
}

(async () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/series.json'), 'utf8'));
  await download(data.brand.avatar.url, path.join(ROOT, data.brand.avatar.local));
  const srv = await serve();
  const base = `http://127.0.0.1:${srv.address().port}/`;
  const browser = await chromium.launch();
  let made = 0;
  for (const s of data.series) {
    if (ONLY && s.id !== ONLY) continue;
    const localOk = await download(s.image.url, path.join(ROOT, s.image.local));
    for (const [f, [w, h]] of Object.entries(SIZES)) {
      const out = path.join(ROOT, s.assets[f]);
      if (!FORCE && fs.existsSync(out)) continue;
      fs.mkdirSync(path.dirname(out), { recursive: true });
      const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
      await page.goto(`${base}render.html?id=${encodeURIComponent(s.id)}&f=${f}${localOk ? '' : '&remote=1'}`);
      await page.waitForSelector('body[data-ready="1"]', { timeout: 30000 });
      await page.screenshot({ path: out, clip: { x: 0, y: 0, width: w, height: h } });
      await page.close();
      console.log('renderöity', s.assets[f]);
      made++;
    }
  }
  await browser.close();
  srv.close();
  console.log(`Valmis: ${made} kuvaa.`);
})().catch((e) => { console.error(e); process.exit(1); });
