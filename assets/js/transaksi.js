/* transaksi.js - keranjang, perhitungan subtotal/total, dan laporan transaksi */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./diskon.js'));
  else root.Transaksi = factory(root.Diskon);
})(typeof self !== 'undefined' ? self : this, function (Diskon) {
  'use strict';

  // ---------- Logika murni (diuji di test/) ----------

  function periksaItem(item) {
    if (!item || typeof item.harga !== 'number' || item.harga < 0) {
      throw new Error('Harga item tidak valid.');
    }
    if (!Number.isInteger(item.qty) || item.qty <= 0) {
      throw new Error('Qty item harus bilangan bulat lebih dari 0.');
    }
  }

  function hitungSubtotal(items) {
    return items.reduce(function (jumlah, item) {
      periksaItem(item);
      return jumlah + item.harga * item.qty;
    }, 0);
  }

  function hitungTotal(items) {
    const subtotal = hitungSubtotal(items);
    const diskon = Diskon.hitungDiskon(subtotal);
    return { subtotal: subtotal, diskon: diskon, total: subtotal - diskon };
  }

  // ---------- Bagian antarmuka ----------

  let keranjang = [];
  let riwayat = [];
  let kunciRiwayat = 'simplepos_default:riwayat';

  function tambahItem(produk) {
    if (!produk) return;
    const ada = keranjang.find(function (i) { return i.id === produk.id; });
    if (ada) ada.qty += 1;
    else keranjang.push({ id: produk.id, nama: produk.nama, harga: produk.harga, qty: 1 });
    render();
  }

  function ubahQty(id, selisih) {
    const item = keranjang.find(function (i) { return i.id === id; });
    if (!item) return;
    item.qty += selisih;
    if (item.qty <= 0) keranjang = keranjang.filter(function (i) { return i.id !== id; });
    render();
  }

  function kosongkan() { keranjang = []; render(); }

  function selesaikan() {
    if (keranjang.length === 0) return;
    const hasil = hitungTotal(keranjang);
    riwayat.unshift({
      waktu: new Date().toLocaleString('id-ID'),
      subtotal: hasil.subtotal, diskon: hasil.diskon, total: hasil.total
    });
    Util.simpan(kunciRiwayat, riwayat);
    keranjang = [];
    render();
  }

  function render() {
    const body = document.getElementById('body-keranjang');
    body.textContent = '';
    keranjang.forEach(function (item) {
      const tr = document.createElement('tr');
      tr.appendChild(Util.el('td', item.nama));

      const tdQty = Util.el('td', '', 'angka');
      const kurang = Util.el('button', '-', 'btn btn-kecil');
      const tambah = Util.el('button', '+', 'btn btn-kecil');
      kurang.type = 'button'; tambah.type = 'button';
      kurang.setAttribute('aria-label', 'Kurangi ' + item.nama);
      tambah.setAttribute('aria-label', 'Tambah ' + item.nama);
      kurang.addEventListener('click', function () { ubahQty(item.id, -1); });
      tambah.addEventListener('click', function () { ubahQty(item.id, 1); });
      tdQty.appendChild(kurang);
      tdQty.appendChild(document.createTextNode(' ' + item.qty + ' '));
      tdQty.appendChild(tambah);
      tr.appendChild(tdQty);

      tr.appendChild(Util.el('td', Util.formatRupiah(item.harga * item.qty), 'angka'));
      tr.appendChild(document.createElement('td'));
      body.appendChild(tr);
    });

    document.getElementById('keranjang-kosong').hidden = keranjang.length > 0;
    const hasil = hitungTotal(keranjang);
    document.getElementById('out-subtotal').textContent = Util.formatRupiah(hasil.subtotal);
    document.getElementById('out-diskon').textContent = '-' + Util.formatRupiah(hasil.diskon);
    document.getElementById('out-total').textContent = Util.formatRupiah(hasil.total);
    renderRiwayat();
  }

  function renderRiwayat() {
    const body = document.getElementById('body-riwayat');
    body.textContent = '';
    riwayat.forEach(function (r) {
      const tr = document.createElement('tr');
      tr.appendChild(Util.el('td', r.waktu));
      tr.appendChild(Util.el('td', Util.formatRupiah(r.subtotal), 'angka'));
      tr.appendChild(Util.el('td', Util.formatRupiah(r.diskon), 'angka'));
      tr.appendChild(Util.el('td', Util.formatRupiah(r.total), 'angka'));
      body.appendChild(tr);
    });
    const pendapatan = riwayat.reduce(function (s, r) { return s + r.total; }, 0);
    document.getElementById('out-ringkas-laporan').textContent = riwayat.length === 0
      ? 'Belum ada transaksi selesai.'
      : riwayat.length + ' transaksi, total pendapatan ' + Util.formatRupiah(pendapatan) + '.';
  }

  function init(cfg) {
    cfg = cfg || {};
    kunciRiwayat = (cfg.storageKey || 'simplepos_default') + ':riwayat';
    riwayat = Util.muat(kunciRiwayat, []);
    document.addEventListener('produk:pilih', function (e) {
      tambahItem(globalThis.Produk ? globalThis.Produk.cari(e.detail.id) : null);
    });
    document.getElementById('btn-selesai').addEventListener('click', selesaikan);
    document.getElementById('btn-kosongkan').addEventListener('click', kosongkan);
    render();
  }

  return { init, hitungSubtotal, hitungTotal };
});
