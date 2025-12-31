// Minimal service worker - only for PWA installation
// No aggressive caching to prevent stale content issues

const CACHE_NAME = 'show-up-everyday-v3'

self.addEventListener('install', (event) => {
  // Skip waiting to activate immediately
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  // Clear all old caches
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => caches.delete(cacheName))
      )
    })
  )
  // Take control immediately
  return self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  // Always fetch from network first, no caching
  // This ensures users always get the latest version
  event.respondWith(
    fetch(event.request).catch(() => {
      // Only use cache as fallback if network completely fails
      return caches.match(event.request)
    })
  )
})

