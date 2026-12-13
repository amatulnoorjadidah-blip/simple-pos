/* diskon.js - perhitungan diskon */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Diskon = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function hitungDiskon(subtotal) {
    // Versi A: satu aturan, diskon flat 10%
    if (subtotal >= 100000) return Math.round(subtotal * 0.10);
    return 0;
  }

  return { hitungDiskon };
});
