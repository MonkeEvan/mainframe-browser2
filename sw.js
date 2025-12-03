importScripts('https://cdn.jsdelivr.net/npm/@titaniumnetwork-dev/ultraviolet@2.0.0/dist/uv.bundle.js');

const uv = new Ultraviolet({
    prefix: '/uv/',
    bare: 'https://bare.publicworker.com/',
    encodeUrl: Ultraviolet.codec.xor.encode,
    decodeUrl: Ultraviolet.codec.xor.decode,
});

self.addEventListener('fetch', (event) => {
    if (uv.route(event.request)) {
        return event.respondWith(uv.fetch(event.request));
    }
    return event.respondWith(fetch(event.request));
});
