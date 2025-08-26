const CACHE_NAME = 'hamster-accounting-v1';
const urlsToCache = [
  '/',
  '/index_en.html',
  '/index_zh.html',
  '/hamster-avatar.png',
  '/nut.png',
  '/nut-shell.png',
  '/skins/basic/default-book-hamster.png',
  '/skins/sport/yoga-hamster.png',
  '/skins/sport/tennis-hamster.png',
  '/skins/season/winter-hamster.png',
  '/skins/season/summer-hamster.png',
  '/skins/season/rainy-hamster.png',
  '/skins/special/birthday-hamster.png',
  '/skins/holiday/thanksgiving-hamster.png',
  '/skins/holiday/christmas-hamster.png',
  '/skins/special/space-hamster.png',
  '/skins/special/golden-hamster.png'
];

// 安装Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// 拦截网络请求
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // 如果缓存中有，返回缓存
        if (response) {
          return response;
        }
        
        // 否则从网络获取
        return fetch(event.request).then(
          response => {
            // 检查响应是否有效
            if(!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // 克隆响应
            const responseToCache = response.clone();

            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });

            return response;
          }
        );
      })
  );
});

// 更新缓存
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
