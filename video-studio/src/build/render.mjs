// Renders frames with the canvas player in headless Chromium (parallel workers) and encodes with ffmpeg.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };

export function serve(root) {
  const srv = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    let f = path.join(root, url === '/' ? '/src/player/index.html' : url);
    if (url.startsWith('/player/')) f = path.join(root, 'src', url);
    if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((r) => srv.listen(0, '127.0.0.1', () => r({ srv, port: srv.address().port })));
}

async function openPlayer(browser, port, ep) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', (e) => console.error('player error:', e.message));
  await page.goto(`http://127.0.0.1:${port}/player/index.html?ep=${ep}`);
  const duration = await page.evaluate(() => window.ready);
  return { page, duration };
}

// Render specific timestamps to PNG stills (quick review).
export async function renderStills({ root, ep, times, outDir }) {
  fs.mkdirSync(outDir, { recursive: true });
  const { srv, port } = await serve(root);
  const browser = await chromium.launch();
  const { page } = await openPlayer(browser, port, ep);
  const files = [];
  for (const [i, T] of times.entries()) {
    const data = await page.evaluate(async (T) => { await window.P.renderFrame(T); return window.P.frameJpeg(0.92); }, T);
    const f = path.join(outDir, `still_${String(i).padStart(3, '0')}.jpg`);
    fs.writeFileSync(f, Buffer.from(data.split(',')[1], 'base64')); files.push(f);
  }
  await browser.close(); srv.close();
  return files;
}

export async function renderVideo({ root, ep, fps, duration, out, workers = 4, from = 0, to = duration, crf = 18 }) {
  const { srv, port } = await serve(root);
  const total = Math.ceil((to - from) * fps);
  const per = Math.ceil(total / workers);
  const segDir = path.join(path.dirname(out), 'segments'); fs.mkdirSync(segDir, { recursive: true });
  let done = 0; const t0 = Date.now();
  const tick = setInterval(() => { const el = (Date.now() - t0) / 1000; console.log(`  frames ${done}/${total}  ${(done / el).toFixed(1)} fps  eta ${((total - done) / Math.max(1, done / el) / 60).toFixed(1)} min`); }, 15000);

  const segs = await Promise.all(Array.from({ length: workers }, async (_, w) => {
    const a = w * per, b = Math.min(total, a + per); if (a >= b) return null;
    const seg = path.join(segDir, `seg${w}.mp4`);
    const browser = await chromium.launch({ args: ['--disable-gpu'] });
    const { page } = await openPlayer(browser, port, ep);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-r', String(fps), seg], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = a; f < b; f++) {
      const data = await page.evaluate(async (T) => { await window.P.renderFrame(T); return window.P.frameJpeg(0.93); }, from + f / fps);
      const buf = Buffer.from(data.split(',')[1], 'base64');
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      done++;
    }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r));
    await browser.close();
    return seg;
  }));
  clearInterval(tick); srv.close();
  const list = path.join(segDir, 'list.txt');
  fs.writeFileSync(list, segs.filter(Boolean).map((s) => `file '${path.resolve(s)}'`).join('\n'));
  const { execFileSync } = await import('node:child_process');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', out]);
  console.log(`video: ${out} (${((Date.now() - t0) / 60000).toFixed(1)} min)`);
  return out;
}
