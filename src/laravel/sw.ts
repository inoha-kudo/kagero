/// <reference lib="webworker" />

import app from './service-worker';

declare const self: ServiceWorkerGlobalScope;

self.addEventListener('install', () => {
    void self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
    if (
        (event.request.mode === 'navigate' && event.request.method === 'GET') ||
        event.request.headers.has('X-Inertia')
    ) {
        event.respondWith(app.fetch(event.request));
    }
});
