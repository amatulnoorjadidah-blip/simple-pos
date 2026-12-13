/* util.js - fungsi bantu yang dipakai bersama */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Util = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function formatRupiah(angka) {
    return 'Rp' + Math.round(angka).toLocaleString('id-ID');
  }

  function simpan(kunci, nilai) {
    try { localStorage.setItem(kunci, JSON.stringify(nilai)); } catch (e) { /* abaikan */ }
  }

  function muat(kunci, cadangan) {
    try {
      const mentah = localStorage.getItem(kunci);
      return mentah === null ? cadangan : JSON.parse(mentah);
    } catch (e) { return cadangan; }
  }

  // Membuat elemen dengan textContent (aman dari injeksi HTML)
  function el(tag, teks, kelas) {
    const e = document.createElement(tag);
    if (teks !== undefined) e.textContent = teks;
    if (kelas) e.className = kelas;
    return e;
  }

  return { formatRupiah, simpan, muat, el };
});
