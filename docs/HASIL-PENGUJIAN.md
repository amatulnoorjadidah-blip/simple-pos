# Hasil Pengujian

Perintah: `npm test` (Node.js 18 atau lebih baru)

| ID | Fungsi | Skenario | Langkah | Hasil diharapkan | Hasil aktual | Status |
|----|--------|----------|---------|------------------|--------------|--------|
| T1 | hitungSubtotal | Mie x4 + Kopi x3 | Jalankan test skenario 1 | 20.000 | (isi) | (Lulus/Gagal) |
| T2 | hitungDiskon | Subtotal tepat 100.000 | Jalankan test kasus batas | 5.000 | (isi) | (isi) |
| T3 | hitungTotal | Beras x3 + Minyak x2 | Jalankan test skenario 3 | subtotal 240.000, diskon 24.000, total 216.000 | (isi) | (isi) |
| T4 | hitungTotal | Beras x8 | Jalankan test skenario 4 | total 462.400 | (isi) | (isi) |

## Temuan bug


| Item | Isi |
|------|-----|
| Gejala | Dua test gagal (T2 dan skenario 2): belanja tepat Rp100.000 tidak mendapat diskon (diskon 0, seharusnya 5.000). |
| Penyebab | Operator `>=` sengaja diubah menjadi `>` pada `hitungDiskon` sebagai bug buatan untuk demonstrasi. |
| Perbaikan | Dibatalkan dengan `git revert`. Commit bug: `7a6ed19`, commit revert: `c55b473` |
| Hasil setelah perbaikan | 11 test lulus kembali. |
