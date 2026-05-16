// ── KING FF ADMIN · Service Worker ──
const CACHE_NAME = 'kingff-admin-v1';

self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(clients.claim());
});

// ── RECEBE MENSAGEM DO ADMIN.HTML ──
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'NOVO_PEDIDO') {
    const nome = e.data.nome || 'Cliente';

    self.registration.showNotification('🔔 Novo Pedido — King FF', {
      body: `${nome} quer Comprar! Clique em Confirmar ou Cancelar.`,
      icon: 'https://cdn-icons-png.flaticon.com/512/1041/1041916.png',
      badge: 'https://cdn-icons-png.flaticon.com/512/1041/1041916.png',
      vibrate: [200, 100, 200],
      requireInteraction: true, // Notificação fica na tela até o usuário interagir
      tag: 'novo-pedido-' + Date.now(),
      data: { url: self.location.origin + self.location.pathname }
    });
  }
});

// ── CLIQUE NA NOTIFICAÇÃO → ABRE O ADMIN ──
self.addEventListener('notificationclick', (e) => {
  e.notification.close();

  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // Se o admin já está aberto, foca nele
      for (const client of clientList) {
        if (client.url.includes('admin') && 'focus' in client) {
          return client.focus();
        }
      }
      // Senão abre uma nova janela
      if (clients.openWindow) {
        return clients.openWindow(e.notification.data.url || '/admin.html');
      }
    })
  );
});
