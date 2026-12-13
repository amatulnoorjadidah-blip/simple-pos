# Dokumentasi Konfigurasi

Aplikasi memiliki tiga konfigurasi di folder `config/`. Hanya **satu** yang dimuat
pada satu waktu, lewat tag `<script>` di `index.html`.

## Perbedaan antar environment

| Pengaturan   | development               | testing                  | production                     |
|--------------|---------------------------|--------------------------|--------------------------------|
| `env`        | development               | testing                  | production                     |
| `appName`    | Simple POS (DEV)          | Simple POS (TEST)        | Simple POS                     |
| `debug`      | true                      | true                     | false                          |
| `storageKey` | simplepos_dev             | simplepos_test           | simplepos_prod                 |
| `apiBaseUrl` | http://localhost:3000/api | http://localhost:4000/api| placeholder (diisi saat deploy)|
| `produkAwal` | produk contoh bawaan      | data tetap (6 produk)    | kosong                         |

## Cara berpindah environment

Ubah satu baris di `index.html`:

```html
<script src="config/development.js"></script>   <!-- atau testing.js / production.js -->
```

## Aturan keamanan

- Tidak ada password, API key, atau kredensial asli di repository.
- Nilai rahasia disimpan di `.env` (diabaikan Git). Contohnya ada di `.env.example`.
- `config/*.local.js` juga diabaikan Git, untuk pengaturan pribadi.

## Catatan .gitignore

| Pola                 | Alasan                                          |
|----------------------|-------------------------------------------------|
| `node_modules/`      | Dependensi bisa dipasang ulang, ukurannya besar |
| `.env`, `.env.*`     | Berisi kredensial asli                          |
| `!.env.example`      | Pengecualian: contoh tanpa nilai asli boleh masuk|
| `config/*.local.js`  | Konfigurasi pribadi per komputer                |
| `*.log`              | Log tidak perlu dilacak                         |
| `.DS_Store`, `Thumbs.db` | Berkas sampah sistem operasi                |

## Riwayat perubahan konfigurasi

| Tanggal | Perubahan | Commit |
|---------|-----------|--------|
| 2026-12-13   | Membuat config development, testing, production | 3db3dd4 |
| 2026-12-13  | Menambah `.gitignore` dan `.env.example`        | 3db3dd4 |
