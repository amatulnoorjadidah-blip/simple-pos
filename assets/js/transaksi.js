/* transaksi.js - keranjang dan total (kerangka, diisi di branch feature-transaksi) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./diskon.js'));
  else root.Transaksi = factory(root.Diskon);
})(typeof self !== 'undefined' ? self : this, function (Diskon) {
  'use strict';

  function init(cfg) { /* TODO: dikerjakan di feature-transaksi */ }

  return { init };
});
