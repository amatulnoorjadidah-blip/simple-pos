/* produk.js - modul daftar produk: tampil, tambah, hapus, simpan di localStorage */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Produk = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const PRODUK_CONTOH = [
    { id: 'P001', nama: 'Beras 5 kg', harga: 68000 },
    { id: 'P002', nama: 'Minyak Goreng 1 L', harga: 18000 },
    { id: 'P003', nama: 'Gula Pasir 1 kg', harga: 17000 },
    { id: 'P004', nama: 'Telur Ayam 1 kg', harga: 28000 },
    { id: 'P005', nama: 'Mie Instan', harga: 3500 },
    { id: 'P006', nama: 'Kopi Sachet', harga: 2000 }
  ];

  let daftar = [];
  let kunciSimpan = 'simplepos_default:produk';

  function semua() { return daftar.slice(); }

  function cari(id) { return daftar.find(function (p) { return p.id === id; }) || null; }

  function idBerikut() {
    const maks = daftar.reduce(function (m, p) {
      return Math.max(m, parseInt(p.id.slice(1), 10) || 0);
    }, 0);
    return 'P' + String(maks + 1).padStart(3, '0');
  }

  function tambah(nama, harga) {
    const namaBersih = String(nama || '').trim();
    const hargaAngka = Number(harga);
    if (!namaBersih) throw new Error('Nama produk wajib diisi.');
    if (!Number.isInteger(hargaAngka) || hargaAngka <= 0) {
      throw new Error('Harga harus berupa bilangan bulat lebih dari 0.');
    }
    const baru = { id: idBerikut(), nama: namaBersih, harga: hargaAngka };
    daftar.push(baru);
    simpanKeStorage();
    return baru;
  }

  function hapus(id) {
    daftar = daftar.filter(function (p) { return p.id !== id; });
    simpanKeStorage();
  }

  function simpanKeStorage() {
    Util.simpan(kunciSimpan, daftar);
  }

  function render() {
    const body = document.getElementById('body-produk');
    body.textContent = '';
    daftar.forEach(function (p) {
      const tr = document.createElement('tr');
      tr.appendChild(Util.el('td', p.id));
      tr.appendChild(Util.el('td', p.nama));
      tr.appendChild(Util.el('td', Util.formatRupiah(p.harga), 'angka'));

      const aksi = document.createElement('td');
      aksi.className = 'angka';
      const btnPilih = Util.el('button', 'Tambah ke keranjang', 'btn btn-kecil');
      btnPilih.type = 'button';
      btnPilih.addEventListener('click', function () {
        document.dispatchEvent(new CustomEvent('produk:pilih', { detail: { id: p.id } }));
      });
      const btnHapus = Util.el('button', 'Hapus', 'btn btn-kecil btn-bahaya');
      btnHapus.type = 'button';
      btnHapus.addEventListener('click', function () { hapus(p.id); render(); });
      aksi.appendChild(btnPilih);
      aksi.appendChild(document.createTextNode(' '));
      aksi.appendChild(btnHapus);
      tr.appendChild(aksi);
      body.appendChild(tr);
    });
  }

  function init(cfg) {
    cfg = cfg || {};
    kunciSimpan = (cfg.storageKey || 'simplepos_default') + ':produk';
    const awal = Array.isArray(cfg.produkAwal) ? cfg.produkAwal : PRODUK_CONTOH;
    daftar = Util.muat(kunciSimpan, null) || awal.slice();

    const form = document.getElementById('form-produk');
    const pesan = document.getElementById('pesan-produk');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      try {
        const p = tambah(document.getElementById('input-nama').value,
                         document.getElementById('input-harga').value);
        pesan.textContent = 'Produk "' + p.nama + '" ditambahkan.';
        pesan.className = 'pesan';
        form.reset();
        render();
      } catch (err) {
        pesan.textContent = err.message;
        pesan.className = 'pesan galat';
      }
    });
    render();
  }

  return { init, semua, cari, tambah, hapus, PRODUK_CONTOH };
});
