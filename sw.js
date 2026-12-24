// التطبيق القديم اتنقل للمنصة: بنمسح نسخته المتخزنة ونلغي الـ service worker، فالصفحة تيجي دايمًا من الشبكة (تحويل).
const OLD = /^ajdad-sales-/; // الكاش مشترك بين كل صفحات الدومين، فبنمسح بتاع التطبيق ده بس
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => OLD.test(x)).map(x => caches.delete(x)))).then(() => self.registration.unregister())));
