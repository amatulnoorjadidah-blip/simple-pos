/* Konfigurasi TESTING - dipakai saat menjalankan pengujian otomatis. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.APP_CONFIG = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  return {
    env: 'testing',
    appName: 'Simple POS (TEST)',
    debug: true,
    storageKey: 'simplepos_test',
    apiBaseUrl: 'http://localhost:4000/api',  // server tiruan (mock) untuk pengujian
    // Data tetap supaya hasil pengujian selalu bisa diulang
    produkAwal: [
      { id: 'P001', nama: 'Beras 5 kg', harga: 68000 },
      { id: 'P002', nama: 'Minyak Goreng 1 L', harga: 18000 },
      { id: 'P003', nama: 'Gula Pasir 1 kg', harga: 17000 },
      { id: 'P004', nama: 'Telur Ayam 1 kg', harga: 28000 },
      { id: 'P005', nama: 'Mie Instan', harga: 3500 },
      { id: 'P006', nama: 'Kopi Sachet', harga: 2000 }
    ]
  };
});
