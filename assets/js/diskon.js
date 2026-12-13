/* diskon.js - perhitungan diskon */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Diskon = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function hitungDiskon(subtotal) {
    // TODO: aturan diskon belum diimplementasikan
    return 0;
  }

  return { hitungDiskon };
});
