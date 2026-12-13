/* Konfigurasi DEVELOPMENT - dipakai saat mengembangkan di komputer sendiri. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.APP_CONFIG = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  return {
    env: 'development',
    appName: 'Simple POS (DEV)',
    debug: true,                              // log detail ke console
    storageKey: 'simplepos_dev',              // data lokal terpisah dari environment lain
    apiBaseUrl: 'http://localhost:3000/api',  // server lokal (contoh, belum dipakai)
    produkAwal: undefined                     // undefined = pakai produk contoh bawaan
  };
});
