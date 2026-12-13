# Hasil Pengujian

Perintah: `npm test` (Node.js 18 atau lebih baru)

| ID | Fungsi | Skenario | Langkah | Hasil diharapkan | Hasil aktual | Status |
|----|--------|----------|---------|------------------|--------------|--------|
| T1 | hitungSubtotal | Mie x4 + Kopi x3 | Jalankan test skenario 1 | 20.000 |  20.000 | Lulus |
| T2 | hitungDiskon | Subtotal tepat 100.000 | Jalankan test kasus batas | 5.000 | (isi) | Lulus|
| T3 | hitungTotal | Beras x3 + Minyak x2 | Jalankan test skenario 3 | subtotal 240.000, diskon 24.000, total 216.000 | subtotal 240.000, diskon 24.000, total 216.000 | Lulus |
| T4 | hitungTotal | Beras x8 | Jalankan test skenario 4 | total 462.400 | total 462.400 | Lulus |

### Bug 1: sisa tanda konflik Git (ditemukan lewat pengujian)

| Item | Isi |
|------|-----|
| Gejala | `npm test` gagal sebelum test berjalan dengan pesan `SyntaxError: Unexpected token '<<'`. Aplikasi juga tidak bisa dimuat karena `diskon.js` tidak valid. |
| Penyebab | Tanda konflik Git (`<<<<<<<`, `=======`, `>>>>>>>`) masih tertinggal di `assets/js/diskon.js` setelah penyelesaian merge conflict. |
| Perbaikan | Menghapus tanda konflik dan memakai versi diskon bertingkat. Commit: `5f8042f` |
| Hasil setelah perbaikan | 11 test lulus (`pass 11`, `fail 0`). |

### Bug 2: batas diskon (demonstrasi terkontrol)

| Item | Isi |
|------|-----|
| Gejala | Dua test gagal (T2 dan skenario 2): belanja tepat Rp100.000 tidak mendapat diskon (diskon 0, seharusnya 5.000). |
| Penyebab | Operator `>=` sengaja diubah menjadi `>` pada `hitungDiskon` sebagai bug buatan untuk demonstrasi. |
| Perbaikan | Dibatalkan dengan `git revert`. Commit bug: (isi hash), commit revert: (isi hash) |
| Hasil setelah perbaikan | 11 test lulus kembali. |
