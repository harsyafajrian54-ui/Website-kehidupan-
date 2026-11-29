# Kompas Hidup

Ruang refleksi interaktif berisi skenario **pilihan kehidupan**: pilih jawabanmu, baca tanggapannya, dan temukan peta enam dimensi nilaimu. Gratis untuk publik, tanpa server dan tanpa iklan.

## Fitur

- Login email + kata sandi (data tersimpan lokal di peramban, tanpa server).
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

## Struktur

- `index.html` — seluruh halaman (landing, masuk, dasbor, kuis, hasil).
- `assets/styles.css` — desain tema aurora (gelap/terang).
- `assets/data.js` — konten: kategori, skenario, tanggapan, dimensi, kutipan.
- `assets/app.js` — autentikasi, router, logika kuis, dan hasil.
