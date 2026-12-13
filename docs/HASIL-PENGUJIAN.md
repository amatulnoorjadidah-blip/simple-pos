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
| Gejala | (contoh: test T2 gagal, diskon 0 padahal subtotal tepat 100.000) |
| Penyebab | (contoh: operator `>` seharusnya `>=`) |
| Perbaikan | (hash commit perbaikan) |
| Hasil setelah perbaikan | (semua test lulus) |
