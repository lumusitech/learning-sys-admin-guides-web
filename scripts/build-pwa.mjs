import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { SITE_BASE } from '../src/lib/site.mjs';

const DIST = 'dist';
const BASE = SITE_BASE.endsWith('/') ? SITE_BASE : `${SITE_BASE}/`;
const POLICY = process.env.UPDATE_POLICY === 'required' ? 'required' : 'optional';

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(path));
    } else if (entry.isFile()) {
      files.push(path);
    }
  }
  return files;
}

function gitSha() {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA.slice(0, 7);
  try {
    return execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
  } catch {
    return 'dev';
  }
}

const allFiles = walk(DIST).sort();
const payloadFiles = allFiles.filter((file) => {
  const rel = relative(DIST, file).split(sep).join('/');
  return rel !== 'sw.js' && rel !== 'version.json' && !rel.endsWith('.map');
});

const hash = createHash('sha256');
for (const file of payloadFiles) {
  hash.update(relative(DIST, file).split(sep).join('/'));
  hash.update(readFileSync(file));
}
hash.update(POLICY);
const version = `${gitSha()}-${hash.digest('hex').slice(0, 8)}`;

const urls = new Set();
for (const file of payloadFiles) {
  const rel = relative(DIST, file).split(sep).join('/');
  if (rel.endsWith('/index.html')) {
    urls.add(`${BASE}${rel.slice(0, -'index.html'.length)}`);
  } else if (rel === 'index.html') {
    urls.add(BASE);
  } else {
    urls.add(`${BASE}${rel}`);
  }
}

const precache = [...urls].sort();

const serviceWorker = `/* Generado por scripts/build-pwa.mjs. No editar a mano. */
const VERSION = ${JSON.stringify(version)};
const CACHE = \`sysadmin-docs-\${VERSION}\`;
const BASE = ${JSON.stringify(BASE)};
const PRECACHE = ${JSON.stringify(precache, null, 2)};

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname === \`\${BASE}version.json\`) {
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(request, { ignoreSearch: true });
      if (hit) return hit;
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch {
        return (await cache.match(BASE)) || (await cache.match(\`\${BASE}index.html\`)) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(request);
    if (hit) return hit;
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch {
      return new Response('', { status: 504, statusText: 'Offline' });
    }
  })());
});
`;

writeFileSync(join(DIST, 'sw.js'), serviceWorker);
writeFileSync(
  join(DIST, 'version.json'),
  `${JSON.stringify({ version, policy: POLICY, builtAt: new Date().toISOString() }, null, 2)}\n`,
);

console.log(`PWA: ${precache.length} URLs precacheadas, versión ${version}, política ${POLICY}.`);
