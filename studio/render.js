// Renders a Three.js scene page frame by frame in headless Chromium and pipes JPEG frames to ffmpeg.
// Usage: node render.js <scene.html> <out.mp4> [fps] [startSec] [endSec]
const http = require('http'), fs = require('fs'), path = require('path');
const { spawn } = require('child_process');
let chromium; try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('playwright-core')); }

const [, , page_, out, fpsArg, startArg, endArg] = process.argv;
const fps = Number(fpsArg || 30);
const root = __dirname;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };

const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(root) || !fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});

server.listen(0, async () => {
  const port = server.address().port;
  // JT_GPU_FLAGS: on Colab T4 use "--no-sandbox --use-gl=angle --use-angle=gl-egl" (Vulkan gives black frames)
  const flags = (process.env.JT_GPU_FLAGS || '--use-angle=swiftshader --enable-unsafe-swiftshader').split(/\s+/).filter(Boolean);
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: [...flags, '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: Number(process.env.VW || 1080), height: Number(process.env.VH || 1920) } });
  page.on('console', m => { if (m.type() === 'error') console.error('page:', m.text()); });
  page.on('pageerror', e => console.error('pageerror:', e.message));
  await page.goto(`http://127.0.0.1:${port}/${page_}`);
  await page.waitForFunction('window.READY === true', null, { timeout: 60000 });
  const dur = await page.evaluate('window.DURATION');
  const start = Number(startArg || 0), end = Number(endArg || dur);
  const n = Math.round((end - start) * fps);
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'ignore', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const t = start + i / fps;
    const data = await page.evaluate(t => { window.renderFrame(t); return document.querySelector('canvas').toDataURL('image/jpeg', 0.93); }, t);
    const ok = ff.stdin.write(Buffer.from(data.split(',')[1], 'base64'));
    if (!ok) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 60 === 0) process.stdout.write(`frame ${i}/${n} (${((Date.now() - t0) / (i + 1)).toFixed(0)} ms/frame)\n`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close(); server.close();
  console.log(`done ${out} ${n} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
});
