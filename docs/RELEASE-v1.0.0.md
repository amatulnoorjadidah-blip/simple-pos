# Release v1.0.0

Rilis pertama aplikasi Simple POS.

## Fitur
- Daftar produk: tampil, tambah, hapus.
- Transaksi: keranjang, ubah jumlah, subtotal, total bayar, laporan transaksi.
- Diskon bertingkat: 5% (mulai Rp100.000), 10% (mulai Rp200.000), 15% (mulai Rp500.000).
- Tiga konfigurasi: development, testing, production.

## Perbaikan
- Menghapus sisa tanda konflik Git di `assets/js/diskon.js` yang membuat aplikasi tidak bisa dimuat (commit `5f8042f`).

## Pengujian
- Semua test lulus lewat `npm test`.

## Catatan
- Dua versi diskon (flat dan bertingkat) digabung lewat penyelesaian merge conflict.
- Perubahan batas diskon (`>=` menjadi `>`) dibatalkan dengan `git revert`: commit bug `7a6ed19`, commit revert `c55b473`.
