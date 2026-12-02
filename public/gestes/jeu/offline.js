const assetManifest = {"files":["ARPHICPL.TXT","aged-bamboo.jpg","assets/Scene-CPUOkIp_.js","assets/index-3ord9omR.js","assets/index-D1r9FLKD.css","assets/pack-0-Bpig6rk9.bin","assets/pack-1-CmqjYcDl.bin","assets/pack-10-DNLrh32a.bin","assets/pack-11-C5HA88_x.bin","assets/pack-12-C-OpZr3O.bin","assets/pack-13-DTdJqJCd.bin","assets/pack-14-BKhui5AK.bin","assets/pack-15-yI6b_liB.bin","assets/pack-16-DiVAkaul.bin","assets/pack-2-Hh-V9diX.bin","assets/pack-3-D2GcHWXO.bin","assets/pack-4-BZ6NWtAv.bin","assets/pack-5-DbVzbvAS.bin","assets/pack-6-BhCcxKNp.bin","assets/pack-7-CJ9R36hm.bin","assets/pack-8-D0tJevf2.bin","assets/pack-9-B7Hjo5r9.bin","assets/vision_bundle-BzklevH3.js","assets/vosk-BwvXwgL9.js","cinnabar-weave.jpg","courtyard.jpg","fanlihua-rolled.webp","folk-toys.webp","go-board-grain.webp","hanzi.html","index.html","ink-lantern-paper.jpg","ink-mountains.jpg","jianzi.webp","lantern-kai.woff2","lantern.svg","lion-dance.webp","lobby.hdr","microphone.js","red-silk-lining.jpg","rice-sack-lining.jpg","scholars-objects.webp","speech-worker-local.js","tanghua.webp","vocabulaire.html","voix-apache.txt","voix.txt"],"version":"37dafa9de701"}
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
    const pending = [...files]
    const fill = async () => {
      for (let url; (url = pending.shift());) {
        const hashed = new URL(url).pathname.includes('/assets/')
        const previous = hashed ? await caches.match(url) : undefined
        if (previous) await cache.put(url, previous)
        else await cache.add(new Request(url, { cache: hashed ? 'force-cache' : 'no-cache', priority: 'low' }))
      }
    }
    await Promise.all([fill(), fill(), fill()])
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
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    event.respondWith(new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } }))
    return
  }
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
