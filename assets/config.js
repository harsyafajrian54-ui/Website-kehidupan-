/* =========================================================
   Konfigurasi Kompas Hidup
   Isi `sheetWebhookUrl` dengan URL Web App Google Apps Script
   agar data pendaftaran otomatis tersimpan ke Google Sheet.
   Panduan lengkap ada di README.md.
   ========================================================= */
window.KH_CONFIG = {
  // Contoh: 'https://script.google.com/macros/s/AKfycb.../exec'
  sheetWebhookUrl: '',

  // Opsional: samakan dengan Script Property 'SECRET' di Apps Script.
  sheetSecret: '',

  // Kirim juga data setiap kali pengguna login (selain saat daftar)?
  sendOnLogin: false,
};
