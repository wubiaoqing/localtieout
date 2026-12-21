const CACHE = "lt-herodemo-20261221";
const SCOPE = new URL("./", self.location.href).pathname; // e.g. "/localtieout/"
const ASSETS = ["./","./_headers","./analytics-config.js","./analytics.js","./assets/index-I4TxZWkV.css","./assets/hero-demo.css","./assets/index-fOysIY6x.js","./assets/pdf.worker.min-yatZIOMy.mjs","./bank-statement-pdf-to-csv.html","./bank-statement-pdf-to-excel.html","./bank-statement-to-qbo.html","./credit-card-statement-to-excel.html","./favicon.svg","./hero-demo.js","./feedback-config.js","./feedback.js","./index.html","./og.png","./privacy.html","./robots.txt","./samples/sample-credit-card.pdf","./samples/sample-eu-konto.pdf","./samples/sample-uk-current.pdf","./samples/sample-us-checking.pdf","./sitemap.xml"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("lt-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // never touch third-party requests
  if (!url.pathname.startsWith(SCOPE)) return; // never intercept other sites on the same origin
  e.respondWith(caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true })).then(hit => hit || fetch(req).then(res => { if (res.ok && res.type === "basic") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; }).catch(() => req.mode === "navigate" ? caches.open(CACHE).then(c => c.match(url.pathname.endsWith("privacy.html") ? "./privacy.html" : "./")) : Response.error())));
});
