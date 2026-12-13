/* diskon.js - perhitungan diskon */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Diskon = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function hitungDiskon(subtotal) {
    // Versi B: tiga tingkat diskon
    if (subtotal >= 500000) return Math.round(subtotal * 0.15);
    if (subtotal >= 200000) return Math.round(subtotal * 0.10);
    if (subtotal >= 100000) return Math.round(subtotal * 0.05);
    return 0;
  }

  return { hitungDiskon };
});
