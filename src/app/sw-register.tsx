'use client'

import { useEffect } from 'react'

export default function SWRegister() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return

    // Unregister any existing service workers first to prevent conflicts
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      registrations.forEach((registration) => {
        registration.unregister()
      })
    }).then(() => {
      // Register new service worker
      return navigator.serviceWorker.register('/sw.js', { 
        updateViaCache: 'none',
        scope: '/' 
      })
    }).then((registration) => {
      // Check for updates on page load
      registration.update()
      
      // Listen for updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'activated') {
              // New service worker activated, reload to use it
              window.location.reload()
            }
          })
        }
      })
    }).catch((error) => {
      console.error('Service Worker registration failed:', error)
    })
  }, [])

  return null
}

