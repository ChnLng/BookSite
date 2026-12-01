const assetManifest = {"files":["ARPHICPL.TXT","aged-bamboo.jpg","assets/Scene-CmxA5IC6.js","assets/index-CuZLwsFv.js","assets/index-DHrjaV2J.css","assets/vision_bundle-BzklevH3.js","assets/vosk-FkOIPX_2.js","cinnabar-weave.jpg","courtyard.jpg","folk-toys.webp","go-board-grain.webp","hanzi.html","hsk-kai.woff2","index.html","ink-lantern-paper.jpg","ink-mountains.jpg","jianzi.webp","lantern.svg","lion-dance.webp","lobby.hdr","microphone.js","red-silk-lining.jpg","rice-sack-lining.jpg","scholars-objects.webp","speech-worker-local.js","vocabulaire.html"],"version":"06d0ed3fca49"}
const scope = self.registration.scope
const prefix = 'lantern-offline-'
const shell = prefix + assetManifest.version
const handAssets = 'lantern-hand-assets'
const modelCache = 'lantern-mandarin-0.22'
const modelUrl = new URL('models/mandarin-0.22.tar.gz', scope).href
const files = new Set(assetManifest.files.map((file) => new URL(file, scope).href))
const entryPaths = new Set(['', 'index.html', 'hanzi.html', 'vocabulaire.html'].map((file) => new URL(file, scope).pathname))

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(shell)
    await cache.addAll([...files].map((url) => new Request(url, { cache: 'reload' })))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter((name) => name.startsWith(prefix) && name !== shell).map((name) => caches.delete(name)))
    await self.clients.claim()
  })())
})

async function cachedAsset(cacheName, request) {
  const cache = await caches.open(cacheName).catch(() => undefined)
  const previous = await cache?.match(request).catch(() => undefined)
  if (previous) return previous
  const response = await fetch(request)
  if (cache && response.ok && !response.headers.get('content-type')?.includes('text/html')) {
    await cache.put(request, response.clone()).catch(() => {})
  }
  return response
}

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (!request.url.startsWith(scope)) return
  if (request.method === 'HEAD' && request.url === modelUrl) {
    event.respondWith(new Response(null, { status: 204, headers: { 'X-Lantern-Model': '0.22' } }))
    return
  }
  if (request.method !== 'GET') return
  const path = new URL(request.url).pathname
  if (request.url === modelUrl) {
    event.respondWith(mandarinArchive())
  } else if (request.mode === 'navigate' && entryPaths.has(path)) {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(shell)
      const fallback = path === new URL(scope).pathname ? new URL('index.html', scope) : new URL(path, scope)
      return (await cache.match(fallback)) ?? Response.error()
    }))
  } else if (files.has(request.url)) {
    event.respondWith(cachedAsset(shell, request))
  } else if (request.url.startsWith(new URL('vision/', scope).href) || request.url === new URL('models/hand_landmarker.task', scope).href) {
    event.respondWith(cachedAsset(handAssets, request))
  }
})

async function mandarinArchive() {
  const parts = []
  async function readPart(part) {
    const request = new Request(new URL(`models/mandarin-0.22.part${part}.bin`, scope))
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await cachedAsset(modelCache, request)
        if (!response.ok || response.headers.get('content-type')?.includes('text/html')) throw new Error('Model part unavailable')
        return await response.blob()
      } catch (error) {
        if (attempt === 2) throw error
      }
    }
  }
  for (const group of [[1, 2], [3, 4]]) parts.push(...await Promise.all(group.map(readPart)))
  const archive = new Blob(parts, { type: 'application/gzip' })
  return new Response(archive, {
    headers: { 'Content-Type': archive.type, 'Content-Length': String(archive.size) },
  })
}
