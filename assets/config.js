/* =========================================================
   Konfigurasi Kompas Hidup
   ========================================================= */
window.KH_CONFIG = {
  /* --- Opsi 1 (paling aman & privat): Google Sheet otomatis ---
     Isi sheetWebhookUrl dengan URL Web App Google Apps Script (/exec).
     Bila diisi, setiap pendaftaran dikirim ke Sheet milikmu sendiri.
     Kode + panduan lengkap ada di folder google-apps-script/ dan README.md. */
  sheetWebhookUrl: '',
  sheetSecret: '',        // samakan dengan Script Property 'SECRET' (opsional)
  sendOnLogin: false,     // kirim juga saat pengguna login?

  /* --- Opsi 2 (tanpa setup apa pun): penyimpanan JSON publik ---
     Pendaftaran otomatis disimpan ke layanan gratis ini, lalu bisa kamu
     unduh sebagai Excel dari tombol di dasbor.
     PENTING: data (nama & email) dapat dibaca siapa pun yang mengetahui
     ID di bawah. Jangan dipakai untuk data sensitif.
     Set enabled:false untuk mematikan. */
  publicStore: {
    enabled: true,
    apiBase: 'https://extendsclass.com/api/json-storage/bin',
    binId: 'bcbfcfe',
  },
};
