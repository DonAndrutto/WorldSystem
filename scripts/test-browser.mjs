// Build a fresh Pages directory, run the Chromium suites against those files
// and leave that exact directory for the upload step when CI supplies a path.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { copyFile, mkdir, mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { plan } from './build-sw.cjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = process.env.WORLDSYSTEM_PAGES_DIR;
const site = output || await mkdtemp(join(tmpdir(), 'worldsystem-'));
const types = {
  '.html':'text/html', '.js':'text/javascript', '.css':'text/css',
  '.webmanifest':'application/manifest+json', '.woff2':'font/woff2',
  '.mp4':'video/mp4', '.webp':'image/webp', '.png':'image/png', '.ico':'image/x-icon', '.md':'text/markdown'
};
const suites = [
  'entry', 'cosmic-cycle', 'reliability', 'game-history', 'game-display', 'main-fixes',
  'architecture-audio', 'sound-effects'
];

async function stage() {
  const { files, worker, source } = await plan();
  if (source !== await readFile(worker, 'utf8')) throw new Error('Stale sw.js. Run npm run build:offline.');
  // Keep the separate model study reachable, with the vendored notices.
  const paths = new Set([...files, 'sw.js', 'CNAME',
    'sculpture-preview.html', 'sculpture-robe-detail.js', 'sculpture-anatomy-detail.js',
    'assets/fonts/OFL-EB-Garamond.txt', 'assets/fonts/OFL-IBM-Plex-Mono.txt',
    'vendor/astronomy-engine@2.1.19/NOTICE.md', 'vendor/three@0.184.0/LICENSE'
  ]);
  if (output) await mkdir(site); // refuse to mix releases or overwrite an existing folder
  for (const name of paths) {
    const target = join(site, name);
    await mkdir(dirname(target), {recursive:true});
    await copyFile(join(root, name), target);
  }
  console.log('Staged', paths.size, 'files for Pages.');
  return paths;
}

const server = createServer();
try {
  const paths = await stage();
  server.on('request', async (request, response) => {
    try {
      const path = new URL(request.url, 'http://localhost').pathname;
      const name = decodeURIComponent(path.slice(1)) || 'index.html';
      if (!paths.has(name)) return response.writeHead(404).end();
      const data = await readFile(join(site, name));
      response.writeHead(200, {
        'Content-Type': types[extname(name)] || 'text/plain',
        'Cache-Control': 'no-store'
      }).end(data);
    } catch { response.writeHead(500).end(); }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const url = 'http://127.0.0.1:' + server.address().port + '/';
  const failures = [];
  for (const name of suites) {
    const file = 'tests/browser-' + name + '.mjs';
    console.log('\nRunning ' + file);
    const child = spawn(process.execPath, [file], {
      cwd:root, stdio:'inherit', timeout:600000,
      env:{
        ...process.env, WORLDSYSTEM_URL:url,
        WORLDSYSTEM_CHANNEL:process.env.WORLDSYSTEM_CHANNEL || 'chromium',
        ...(name === 'game-display' ? {WORLDSYSTEM_BOARD_ONLY:'1'} : {}),
        ...(name === 'main-fixes' ? {WORLDSYSTEM_LANGUAGE_ONLY:'1', WORLDSYSTEM_WIDTH:'390'} : {})
      }
    });
    const [code, signal] = await once(child, 'close');
    if (code !== 0) failures.push(file + ' (' + (signal || code) + ')');
  }
  if (failures.length) throw new Error('Failed browser checks: ' + failures.join(', '));
} finally {
  server.close();
  if (!output) await rm(site, {recursive:true, force:true});
}
