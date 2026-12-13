/* app.js - titik masuk aplikasi. Membaca konfigurasi aktif (window.APP_CONFIG). */
(function () {
  'use strict';
  const cfg = window.APP_CONFIG || {
    env: 'default',
    appName: 'Simple POS',
    storageKey: 'simplepos_default',
    debug: false
  };

  document.title = cfg.appName;
  document.getElementById('app-title').textContent = cfg.appName;
  document.getElementById('env-badge').textContent = cfg.env;

  Produk.init(cfg);
  Transaksi.init(cfg);

  if (cfg.debug) console.log('[Simple POS] konfigurasi aktif:', cfg);
})();
