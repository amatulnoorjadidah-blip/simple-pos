/* Konfigurasi PRODUCTION - dipakai toko yang sebenarnya.
   Nilai rahasia (API key, password) TIDAK ditulis di sini. Isi lewat environment
   variable atau file lokal yang diabaikan Git (lihat .gitignore dan docs/KONFIGURASI.md). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.APP_CONFIG = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  return {
    env: 'production',
    appName: 'Simple POS',
    debug: false,                             // tidak ada log detail
    storageKey: 'simplepos_prod',
    apiBaseUrl: 'https://api.contoh-toko.invalid/api', // placeholder, bukan alamat asli
    produkAwal: []                            // mulai kosong, produk diisi oleh pemilik toko
  };
});
