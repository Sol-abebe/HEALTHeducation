const CACHE_NAME = 'obgyn-guideline-cache-v1';
const FILES_TO_CACHE = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/icons/logo-left.png',
  '/icons/logo-right.png',
  '/icons/dark-mode-icon.png',
  '/manifest.json',
  // Add all guideline HTML or JS content files here if any
];

self.addEventListener('install', (event) => {
    console.log('Service Worker installing...');
    event.waitUntil(
      caches.open('my-cache').then((cache) => {
        return cache.addAll([
          '/',
          '/index.html',
          '/styles.css',
          '/script.js',
        ]);
      })
    );
  });
  
  self.addEventListener('activate', (event) => {
    console.log('Service Worker activated...');
  });
  