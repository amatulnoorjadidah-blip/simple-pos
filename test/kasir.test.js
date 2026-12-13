const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const Transaksi = require('../assets/js/transaksi.js');
const Diskon = require('../assets/js/diskon.js');

// Harga mengikuti produk contoh di config/testing.js
const BERAS = { id: 'P001', harga: 68000 };
const MINYAK = { id: 'P002', harga: 18000 };
const TELUR = { id: 'P004', harga: 28000 };
const MIE = { id: 'P005', harga: 3500 };
const KOPI = { id: 'P006', harga: 2000 };

const item = (produk, qty) => ({ ...produk, nama: produk.id, qty });

// Skenario transaksi
const S1 = [item(MIE, 4), item(KOPI, 3)];                       // 20.000 (tanpa diskon)
const S2 = [item(BERAS, 1), item(TELUR, 1), item(KOPI, 2)];     // 100.000 (tepat batas diskon)
const S3 = [item(BERAS, 3), item(MINYAK, 2)];                   // 240.000 (diskon tingkat 2)
const S4 = [item(BERAS, 8)];                                    // 544.000 (diskon tingkat 3)

test('hitungSubtotal: tiga skenario transaksi', () => {
  assert.equal(Transaksi.hitungSubtotal(S1), 20000);
  assert.equal(Transaksi.hitungSubtotal(S2), 100000);
  assert.equal(Transaksi.hitungSubtotal(S3), 240000);
});

test('hitungSubtotal: keranjang kosong bernilai 0', () => {
  assert.equal(Transaksi.hitungSubtotal([]), 0);
});

test('hitungSubtotal: qty tidak valid ditolak', () => {
  assert.throws(() => Transaksi.hitungSubtotal([item(MIE, 0)]));
  assert.throws(() => Transaksi.hitungSubtotal([item(MIE, -2)]));
});

test('hitungDiskon: di bawah batas tidak mendapat diskon', () => {
  assert.equal(Diskon.hitungDiskon(99999), 0);
  assert.equal(Diskon.hitungDiskon(20000), 0);
});

test('hitungDiskon: tepat Rp100.000 mendapat diskon 5% (kasus batas)', () => {
  assert.equal(Diskon.hitungDiskon(100000), 5000);
});

test('hitungDiskon: tingkat 2 dan 3', () => {
  assert.equal(Diskon.hitungDiskon(240000), 24000);   // 10%
  assert.equal(Diskon.hitungDiskon(544000), 81600);   // 15%
});

test('hitungTotal: skenario 1, belanja kecil tanpa diskon', () => {
  assert.deepEqual(Transaksi.hitungTotal(S1), { subtotal: 20000, diskon: 0, total: 20000 });
});

test('hitungTotal: skenario 2, tepat di batas diskon', () => {
  assert.deepEqual(Transaksi.hitungTotal(S2), { subtotal: 100000, diskon: 5000, total: 95000 });
});

test('hitungTotal: skenario 3, diskon 10%', () => {
  assert.deepEqual(Transaksi.hitungTotal(S3), { subtotal: 240000, diskon: 24000, total: 216000 });
});

test('hitungTotal: skenario 4, diskon 15%', () => {
  assert.deepEqual(Transaksi.hitungTotal(S4), { subtotal: 544000, diskon: 81600, total: 462400 });
});

test('konfigurasi: tiga environment tersedia dan tidak memuat kredensial', () => {
  for (const nama of ['development', 'testing', 'production']) {
    const berkas = path.join(__dirname, '..', 'config', nama + '.js');
    const cfg = require(berkas);
    assert.equal(cfg.env, nama);
    const teks = fs.readFileSync(berkas, 'utf8');
    assert.doesNotMatch(teks, /(password|secret|api[_-]?key)\s*[:=]\s*['"][^'"]+['"]/i);
  }
  assert.equal(require('../config/production.js').debug, false);
});
