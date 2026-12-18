const assetManifest = {"files":["ARPHICPL.TXT","aged-bamboo.jpg","assets/Scene-gestes-locale-v1.js","assets/fr-chapter-2-DTzu_SH4.js","assets/fr-chapter-3-CcZTBEza.js","assets/fr-chapter-4-CzRm2T6P.js","assets/fr-chapter-5-6DxPB7Vn.js","assets/fr-chapter-6-DwGSCoOW.js","assets/fr-chapter-7-BCuv1AL1.js","assets/fr-chapter-8-h4WUalUE.js","assets/fr-chapter-9-DMvhqkAD.js","assets/glosses-de-BksoMQME.js","assets/glosses-en-DLQ1RNIq.js","assets/glosses-es-8_TQeUA_.js","assets/glosses-it-D4daQ_kJ.js","assets/glosses-ja-BaMG-JuP.js","assets/glosses-ko-KnwzMEw0.js","assets/glosses-ru-C2ZdqMku.js","assets/index-C2al0b4o.css","assets/index-gestes-locale-v1.js","assets/pack-0-Bpig6rk9.bin","assets/pack-1-Cg29RXqT.bin","assets/pack-10-DNLrh32a.bin","assets/pack-11-gHjd3CAw.bin","assets/pack-12-C-OpZr3O.bin","assets/pack-13-DTdJqJCd.bin","assets/pack-14-BKhui5AK.bin","assets/pack-15-yI6b_liB.bin","assets/pack-16-DiVAkaul.bin","assets/pack-17-C44x2p4X.bin","assets/pack-18-CEwfLYVC.bin","assets/pack-19-By7ip90p.bin","assets/pack-2-Hh-V9diX.bin","assets/pack-20-C6djVr1a.bin","assets/pack-21-BJW2jEI9.bin","assets/pack-22-BzgwuRii.bin","assets/pack-23-DDwfH7df.bin","assets/pack-24-Dial1Sz7.bin","assets/pack-25-F_Vb1cIr.bin","assets/pack-26-DJKaWXH-.bin","assets/pack-27-BK7dKg9K.bin","assets/pack-28-Wf_XM9lI.bin","assets/pack-29-D0lXjYbS.bin","assets/pack-3-D2GcHWXO.bin","assets/pack-30-Ct-IFBbu.bin","assets/pack-31-C5DFPxPH.bin","assets/pack-32-B33jeb7p.bin","assets/pack-33-Bivp20_f.bin","assets/pack-34-DgY57mcf.bin","assets/pack-35-B1S7BnDG.bin","assets/pack-36-BOWqBB-Y.bin","assets/pack-37-D7dGnuFn.bin","assets/pack-38-LF5JXEkP.bin","assets/pack-39-C0nmfg25.bin","assets/pack-4-BZ6NWtAv.bin","assets/pack-40-BsfnUQIv.bin","assets/pack-41-CqxJZvpz.bin","assets/pack-42-Bpdx8l5A.bin","assets/pack-43-CcHIvIq4.bin","assets/pack-44-D-oFhizL.bin","assets/pack-45-CK3fLeQG.bin","assets/pack-46-C43eJprf.bin","assets/pack-47-BgJcdDOt.bin","assets/pack-48-D6A-rdnS.bin","assets/pack-49-Bd6a7l32.bin","assets/pack-5-DR7Nwd5c.bin","assets/pack-50-Cw0jDMNn.bin","assets/pack-51-ICW88EaJ.bin","assets/pack-52-CTboi04H.bin","assets/pack-53-BNVGT0BG.bin","assets/pack-54-DCnHjZJl.bin","assets/pack-6-DjyJgXtC.bin","assets/pack-7-CJ9R36hm.bin","assets/pack-8-D0tJevf2.bin","assets/pack-9-B7Hjo5r9.bin","assets/vision_bundle-BzklevH3.js","assets/voices-BTaFLZ9R.js","assets/vosk-gestes-locale-v1.js","cinnabar-weave.jpg","courtyard.jpg","fanlihua-rolled.webp","folk-toys.webp","go-board-grain.webp","hanzi.html","index.html","ink-lantern-paper.jpg","ink-mountains.jpg","jianzi.webp","lantern-kai-extended.woff2","lantern-kai.woff2","lantern.svg","lexique.txt","lion-dance.webp","lobby.hdr","microphone.js","red-silk-lining.jpg","rice-sack-lining.jpg","scholars-objects.webp","speech-worker-local.js?protocol=2","tanghua.webp","vocabulaire.html","voix-apache.txt","voix.txt"],"version":"98e98b462a32"}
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
    event.respondWith(fetch(request, { cache: 'no-cache' }).catch(async () => {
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
