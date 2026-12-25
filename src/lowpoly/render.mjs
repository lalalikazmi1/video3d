// node src/lowpoly/render.mjs <song> <out.mp4> [--fps 24] [--stills t1,t2] [--scale 0.4]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn } from 'child_process';
const [song, out] = process.argv.slice(2);
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const W = +arg('--w', 1080), H = +arg('--h', 1920), fps = +arg('--fps', 24), t0s = +arg('--start', 0), t1s = arg('--end', null), stills = arg('--stills', null), scale = +arg('--scale', 1);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: scale });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto(`http://localhost:8765/src/lowpoly/player.html?song=${song}&w=${W}&h=${H}`);
await p.waitForFunction('window.__ready === true', null, { timeout: 60000 });
const el = await p.$('#wrap');
if (stills) {
  for (const t of stills.split(',')) { await p.evaluate((t) => window.renderAt(t), +t); await el.screenshot({ path: `${out}/still_${t}.png` }); }
} else {
  const dur = t1s ? +t1s - t0s : (await p.evaluate(() => window.DURATION)) - t0s; const n = Math.round(dur * fps);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < n; f++) {
    await p.evaluate((t) => window.renderAt(t), t0s + f / fps);
    ff.stdin.write(await el.screenshot({ type: 'jpeg', quality: 92 }));
    if (f % 48 === 0) console.log(`${f}/${n} frames ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
}
await b.close();
