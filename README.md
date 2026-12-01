# Kompas Hidup

Ruang refleksi interaktif berisi skenario **pilihan kehidupan**: pilih jawabanmu, baca tanggapannya, dan temukan peta enam dimensi nilaimu. Gratis untuk publik dan bisa di-host secara statis (GitHub Pages).

## Fitur

- Login email + kata sandi (progres tersimpan lokal di peramban).
- 24 skenario pilihan hidup dalam 6 kategori: Karier, Hubungan, Keuangan, Kesehatan, Pertumbuhan Diri, Etika.
- Tanggapan/refleksi untuk setiap pilihan + catatan.
- Peta 6 dimensi nilai: Keberanian, Kebijaksanaan, Empati, Ketekunan, Keseimbangan, Integritas.
- Mode campuran (acak) atau per kategori.
- Dasbor dengan statistik, kutipan harian, dan riwayat sesi.
- Bagikan, unduh (.txt), cetak, serta tema terang/gelap.
- Responsif dan statis — cukup di-host tanpa build.

## Menjalankan secara lokal

```bash
python3 -m http.server 5173
# buka http://localhost:5173
```

## Deploy ke GitHub Pages (domain gratis)

1. Push folder ini ke repositori GitHub (branch `main`).
2. Buka **Settings → Pages** pada repo, lalu pada **Build and deployment → Source** pilih **GitHub Actions**.
3. Setiap push ke `main` akan otomatis dideploy oleh workflow [deploy-pages.yml](.github/workflows/deploy-pages.yml).
4. Situs tersedia di `https://<username>.github.io/<repo>/`.

### Alternatif

- **Netlify Drop**: tarik folder ini ke <https://app.netlify.com/drop>.
- **Cloudflare Pages** / **Vercel**: impor repo tanpa pengaturan build.

## Data pendaftar & Excel

Saat pengguna **pertama kali masuk** (akun dibuat otomatis dari email + kata sandi), situs menyimpan **nama, email, waktu, dan sumber**. Kata sandi **tidak pernah** dikirim ke mana pun. Ada dua cara penyimpanan:

### Opsi 2 — Tanpa setup (aktif secara bawaan)

Data disimpan ke layanan JSON gratis (lihat `publicStore` di [`assets/config.js`](assets/config.js)). Untuk melihatnya sebagai Excel:

1. Masuk/daftar di situs, buka **Dasbor**.
2. Klik **⬇️ Unduh pendaftar (Excel)** — file `.csv` akan terunduh dan bisa dibuka di Excel/Google Sheets.

> ⚠️ **Privasi:** penyimpanan publik ini bisa dibaca siapa pun yang mengetahui `binId`. Cocok untuk sekadar rekap. Untuk data privat, pakai **Opsi 1** di bawah.

### Opsi 1 — Google Sheet pribadi (disarankan)

Setiap pendaftaran dikirim ke Google Sheet milikmu sendiri (bisa langsung diunduh sebagai `.xlsx`).

**Setup sekali saja:**

1. Buat Google Sheet baru di <https://sheets.new>.
2. Menu **Extensions ▸ Apps Script**.
3. Hapus isi `Code.gs` bawaan, tempel seluruh isi file [`google-apps-script/Code.gs`](google-apps-script/Code.gs), lalu simpan.
4. (Opsional) **Project Settings ▸ Script properties** → tambahkan properti `SECRET` dengan nilai acak; samakan nilainya di `assets/config.js` (`sheetSecret`) agar endpoint tidak mudah disalahgunakan.
5. **Deploy ▸ New deployment ▸ Web app** dengan:
   - **Execute as:** Me
   - **Who has access:** Anyone
6. Salin **URL Web App** (berakhiran `/exec`).
7. Buka [`assets/config.js`](assets/config.js), tempel URL ke `sheetWebhookUrl` (dan `sheetSecret` bila memakai langkah 4).
8. Commit & push. Uji dengan mendaftar akun baru — baris akan otomatis muncul di Sheet.

**Mengunduh sebagai Excel:** di Google Sheet pilih **File ▸ Download ▸ Microsoft Excel (.xlsx)**.

> `sheetWebhookUrl` kosong = data hanya masuk ke penyimpanan publik (Opsi 2). Bila diisi = data masuk ke **keduanya**.

## Struktur

- `index.html` — seluruh halaman (landing, masuk, dasbor, kuis, hasil).
- `assets/styles.css` — desain tema aurora (gelap/terang).
- `assets/data.js` — konten: kategori, skenario, tanggapan, dimensi, kutipan.
- `assets/app.js` — autentikasi, router, logika kuis, hasil, dan rekap pendaftar.
- `assets/config.js` — konfigurasi penyimpanan pendaftar (Google Sheet & penyimpanan publik).
- `google-apps-script/Code.gs` — kode webhook Google Sheet (Opsi 1).
