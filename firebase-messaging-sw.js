
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyA2Mp9koYefjfYb6TMhy6SmTWS2VA1xji0",
  authDomain: "hy-gifts.firebaseapp.com",
  projectId: "hy-gifts",
  storageBucket: "hy-gifts.firebasestorage.app",
  messagingSenderId: "688040104124",
  appId: "1:688040104124:web:258600872353c6f7ca00b9"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  const n = payload.notification || {};

  self.registration.showNotification(n.title || 'HY GIFTS', {
    body: n.body || 'You have an order update.',
    icon: '/favicon.ico',
    badge: '/favicon.ico',
    data: {
      url: (payload.fcmOptions && payload.fcmOptions.link) || 'https://hystoreofficial.com/'
    }
  });
});

self.addEventListener('notificationclick', event => {
  event.notification.close();

  const url = (event.notification.data && event.notification.data.url) || 'https://hystoreofficial.com/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) {
        if ('focus' in c) {
          c.navigate(url);
          return c.focus();
        }
      }
      return clients.openWindow(url);
    })
  );
});
