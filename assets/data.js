/* =========================================================
   Kompas Hidup — Data konten
   Dimensi nilai, kategori, 24 skenario pilihan hidup,
   dan kutipan harian. Semua teks berbahasa Indonesia.
   ========================================================= */

// Enam dimensi nilai yang dipakai untuk memetakan "tanggapan" tiap pilihan.
const TRAITS = {
  courage: {
    label: 'Keberanian',
    icon: '🔥',
    color: '#ff7a59',
    desc: 'Kamu berani melangkah meski belum yakin sepenuhnya. Keberanianmu membuka pintu yang orang lain takut menyentuhnya.',
  },
  wisdom: {
    label: 'Kebijaksanaan',
    icon: '🦉',
    color: '#8ea2ff',
    desc: 'Kamu menimbang konsekuensi jauh ke depan sebelum bertindak. Kebijaksanaan membuat keputusanmu kokoh dan tenang.',
  },
  empathy: {
    label: 'Empati',
    icon: '💗',
    color: '#ff86c8',
    desc: 'Kamu peka pada perasaan dan kebutuhan orang lain. Empati membuat orang merasa aman berada di dekatmu.',
  },
  perseverance: {
    label: 'Ketekunan',
    icon: '⛰️',
    color: '#ffc24d',
    desc: 'Kamu gigih dan tidak mudah menyerah. Ketekunanmu yang mengubah hal-hal sulit menjadi mungkin.',
  },
  balance: {
    label: 'Keseimbangan',
    icon: '🌿',
    color: '#4fe3c1',
    desc: 'Kamu menjaga harmoni antara kerja, istirahat, dan orang tersayang. Keseimbangan membuatmu bertahan lama.',
  },
  integrity: {
    label: 'Integritas',
    icon: '🧭',
    color: '#79d1ff',
    desc: 'Kamu menjunjung kejujuran bahkan saat tak ada yang melihat. Integritas adalah kompas batinmu.',
  },
};

const CATEGORIES = [
  { id: 'karier',    label: 'Karier & Tujuan',          icon: '💼', color: '#ff8a5b', blurb: 'Pilihan tentang pekerjaan, ambisi, dan arah tujuan hidup.' },
  { id: 'hubungan',  label: 'Hubungan & Keluarga',      icon: '💞', color: '#ff86c8', blurb: 'Keputusan menyangkut orang-orang yang kita cintai.' },
  { id: 'keuangan',  label: 'Keuangan',                 icon: '🪙', color: '#ffc24d', blurb: 'Mengelola uang, kebutuhan, dan masa depan.' },
  { id: 'kesehatan', label: 'Kesehatan & Keseimbangan', icon: '🌿', color: '#4fe3c1', blurb: 'Menjaga tubuh, pikiran, dan ritme hidup.' },
  { id: 'diri',      label: 'Pertumbuhan Diri',         icon: '🌱', color: '#8ea2ff', blurb: 'Bertumbuh, berubah, dan mengenal diri sendiri.' },
  { id: 'etika',     label: 'Etika & Integritas',       icon: '⚖️', color: '#79d1ff', blurb: 'Menentukan yang benar saat tak ada yang melihat.' },
];

// Setiap opsi memiliki: text (pilihan), response (tanggapan/refleksi), traits (bobot nilai).
const QUESTIONS = [
  /* ================= KARIER & TUJUAN ================= */
  {
    id: 'kar1', cat: 'karier', title: 'Dua tawaran',
    scenario: 'Kamu mendapat dua tawaran. Pekerjaan A bergengsi dan bergaji besar, tetapi bidangnya tidak membuatmu bersemangat. Pekerjaan B bergaji lebih kecil, namun selaras dengan minat dan nilai-nilaimu. Apa yang kamu pilih?',
    options: [
      { text: 'Ambil pekerjaan A — keamanan finansial lebih dulu, minat bisa menyusul.', response: 'Prioritas stabilitas adalah pilihan yang sah. Namun hati-hati: bekerja hanya demi uang dalam waktu lama dapat memicu kejenuhan. Pastikan kamu tetap menyisakan waktu untuk hal-hal yang membuatmu hidup.', traits: { perseverance: 2, wisdom: 1 } },
      { text: 'Pilih pekerjaan B — mengejar hal yang bermakna lebih penting.', response: 'Mengikuti panggilan hati butuh keberanian, terutama jika penghasilan menurun. Buatlah rencana keuangan sederhana sebagai jaring pengaman agar keberanianmu bertahan lama.', traits: { courage: 2, wisdom: 1 } },
      { text: 'Jalani keduanya sebagai proyek percobaan 3–6 bulan.', response: 'Menguji sebelum memutuskan adalah strategi matang. Tetapkan kriteria evaluasi sejak awal agar kamu bisa memutuskan dengan kepala dingin, bukan karena sudah terlanjur jalan.', traits: { wisdom: 2, balance: 1 } },
      { text: 'Tunda dulu dan cari tahu lebih dalam tentang budaya kerja keduanya.', response: 'Riset sebelum melompat adalah tanda kedewasaan. Bicaralah dengan orang di dalamnya dan tanyakan hal-hal yang jarang terlihat di iklan lowongan.', traits: { wisdom: 2, courage: 1 } },
    ],
    insight: 'Tidak ada jawaban tunggal. Yang membedakan bukan besar kecilnya gaji, melainkan seberapa cocok pilihan itu dengan nilai, kebutuhan, dan rencana panjangmu.',
  },
  {
    id: 'kar2', cat: 'karier', title: 'Waktu untuk belajar',
    scenario: 'Proyek impianmu menuntut keterampilan baru, tetapi jadwal harianmu sudah padat oleh pekerjaan dan tanggung jawab lain. Bagaimana kamu menyikapinya?',
    options: [
      { text: 'Sisihkan 30 menit setiap pagi secara konsisten.', response: 'Konsistensi kecil yang rutin sering mengalahkan usaha besar yang sporadis. Kamu sedang membangun kebiasaan, bukan sekadar mengejar hasil instan.', traits: { perseverance: 2, balance: 1 } },
      { text: 'Ikut kelas intensif akhir pekan sampai selesai.', response: 'Belajar terfokus punya hasil cepat, tetapi pastikan tubuh dan pikiranmu tetap punya ruang untuk memulihkan diri agar tidak kelelahan.', traits: { courage: 1, perseverance: 2 } },
      { text: 'Tunda sampai pekerjaan lebih longgar.', response: 'Menunggu waktu sempurna berisiko tidak pernah datang. Bisa jadi lebih baik mulai kecil sekarang daripada menunda tanpa batas.', traits: { wisdom: 1, balance: 1 } },
      { text: 'Cari mentor agar belajar lebih efisien.', response: 'Bertanya pada yang lebih berpengalaman memangkas jalan berliku. Hubungan yang baik juga menjadi bekal jangka panjang.', traits: { wisdom: 2, empathy: 1 } },
    ],
    insight: 'Ambisius itu baik. Namun belajar paling lestari ketika dijalankan dengan ritme yang bisa kamu pertahankan.',
  },
  {
    id: 'kar3', cat: 'karier', title: 'Rasa belum siap',
    scenario: 'Atasan mempercayaimu memimpin sebuah tim, padahal kamu merasa belum siap. Apa reaksimu?',
    options: [
      { text: 'Terima, lalu belajar sambil berjalan.', response: 'Rasa siap sering datang setelah memulai, bukan sebelumnya. Terima dengan sikap rendah hati dan minta dukungan saat kamu membutuhkannya.', traits: { courage: 2 } },
      { text: 'Tolak dengan sopan dan tawarkan diri sebagai pendukung.', response: 'Mengenal batas diri adalah kebijaksanaan. Namun pastikan bukan rasa takut yang berbicara — tanyakan jujur pada dirimu sendiri.', traits: { wisdom: 2 } },
      { text: 'Terima di bawah bimbingan seorang mentor.', response: 'Mengambil peran sekaligus memiliki tempat bertanya adalah kompromi yang matang dan aman.', traits: { wisdom: 1, courage: 1, balance: 1 } },
      { text: 'Minta waktu untuk menyusun rencana dan menetapkan target dulu.', response: 'Bersedia memimpin asal punya rencana jelas menunjukkan pengelolaan diri yang baik dan bertanggung jawab.', traits: { wisdom: 2, integrity: 1 } },
    ],
    insight: 'Kepemimpinan tumbuh dari keberanian mencoba dan kejujuran mengakui batas.',
  },
  {
    id: 'kar4', cat: 'karier', title: 'Target yang belum tercapai',
    scenario: 'Setahun berlalu dan target besarmu belum tercapai. Kamu merasa gagal. Apa langkahmu?',
    options: [
      { text: 'Evaluasi apa yang berhasil dan apa yang tidak, lalu susun ulang.', response: 'Menilai diri tanpa menghakimi diri adalah keterampilan berharga. Kegagalan adalah data, bukan vonis.', traits: { wisdom: 2, perseverance: 1 } },
      { text: 'Coba lagi dengan strategi yang berbeda.', response: 'Ketekunan yang disertai perubahan cara jauh lebih kuat daripada memaksa dengan cara yang sama berulang kali.', traits: { perseverance: 2 } },
      { text: 'Beri diri jeda sejenak untuk pulih.', response: 'Beristirahat bukan menyerah. Kadang jeda justru memulihkan kejernihan untuk melangkah lagi.', traits: { balance: 2, empathy: 1 } },
      { text: 'Cari dukungan dan perspektif dari orang yang kamu percaya.', response: 'Berbagi beban membuat jalan terasa lebih ringan, dan sudut pandang lain sering membuka jalan baru.', traits: { empathy: 2, wisdom: 1 } },
    ],
    insight: 'Cara kita menyikapi kegagalan menentukan seberapa jauh kita bisa melangkah setelahnya.',
  },

  /* ================= HUBUNGAN & KELUARGA ================= */
  {
    id: 'hub1', cat: 'hubungan', title: 'Luka yang belum tersampaikan',
    scenario: 'Seorang sahabat melakukan sesuatu yang menyakitimu, dan ia belum menyadarinya. Bagaimana kamu bersikap?',
    options: [
      { text: 'Sampaikan perasaanmu langsung dan terbuka.', response: 'Kejujuran yang disampaikan dengan lembut menjaga hubungan tetap utuh. Menyimpan sakit hati justru menggerogoti dari dalam.', traits: { integrity: 2, courage: 1 } },
      { text: 'Diamkan dulu, beri waktu sampai hatimu tenang.', response: 'Memberi ruang untuk menenangkan diri itu wajar, asal tidak berubah menjadi menghindar tanpa batas.', traits: { balance: 2 } },
      { text: 'Maafkan dalam hati dan lanjutkan tanpa membahasnya.', response: 'Memaafkan itu mulia, tapi luka yang tak pernah dibicarakan bisa berulang. Penting menyeimbangkan memaafkan dan menegaskan batas.', traits: { empathy: 2 } },
      { text: 'Cari sudut pandang ketiga sebelum mengambil sikap.', response: 'Memahami dulu sebelum menuduh adalah tanda kedewasaan emosional.', traits: { wisdom: 2, empathy: 1 } },
    ],
    insight: 'Hubungan yang sehat bukan yang bebas konflik, melainkan yang mampu membicarakannya dengan jujur dan penuh hormat.',
  },
  {
    id: 'hub2', cat: 'hubungan', title: 'Dua kota, satu hati',
    scenario: 'Orang yang kamu cintai ingin pindah kota, sementara karier dan lingkaran hidupmu ada di tempat sekarang. Apa keputusanmu?',
    options: [
      { text: 'Pindah bersama dan membangun hidup baru di sana.', response: 'Relokasi demi orang tersayang menunjukkan komitmen, namun pastikan kamu juga punya rencana untuk tumbuh di tempat baru.', traits: { courage: 2, empathy: 1 } },
      { text: 'Diskusikan kompromi, misalnya menjalani jarak jauh dulu.', response: 'Mencari jalan tengah menjaga dua kebutuhan tetap hidup. Kompromi butuh komunikasi rutin dan kesepakatan yang jelas.', traits: { balance: 2, wisdom: 1 } },
      { text: 'Tetap di sini dan menjaga karier.', response: 'Memilih dirimu sendiri bukan tindakan egois. Yang penting, sampaikan dengan jujur agar tidak menyisakan luka.', traits: { integrity: 2, courage: 1 } },
      { text: 'Menunda keputusan sambil mengumpulkan informasi.', response: 'Menunda boleh, asal punya tenggat. Tanpa batas waktu, menunda bisa berubah menjadi pelarian.', traits: { wisdom: 2 } },
    ],
    insight: 'Keputusan besar dalam hubungan tidak menuntut satu pihak mengorbankan segalanya, melainkan kejujuran tentang apa yang bisa dan tidak bisa kamu berikan.',
  },
  {
    id: 'hub3', cat: 'hubungan', title: 'Teman yang menguras energi',
    scenario: 'Seorang teman hampir selalu mengeluh dan mulai menguras energimu. Apa yang kamu lakukan?',
    options: [
      { text: 'Tetap mendengarkan, tapi tetapkan batas waktu dan energi.', response: 'Peduli tanpa kehilangan diri sendiri adalah bentuk kasih yang berkelanjutan. Menetapkan batas bukan berarti meninggalkan.', traits: { balance: 2, empathy: 1 } },
      { text: 'Terus menampung semua keluhannya tanpa batas.', response: 'Kebaikan yang tanpa batas cepat habis dan berubah menjadi kelelahan. Kamu juga perlu merawat dirimu.', traits: { empathy: 2 } },
      { text: 'Bicarakan secara jujur dan tawarkan bantuan konkret.', response: 'Mengubah peran dari penampung menjadi pendamping yang membantu mencari solusi sering lebih bermanfaat bagi keduanya.', traits: { wisdom: 2, integrity: 1 } },
      { text: 'Menjaga jarak perlahan demi kesehatan mentalmu.', response: 'Menjaga jarak itu sah bila diperlukan. Lakukan dengan hormat, bukan dengan meninggalkan tanpa penjelasan.', traits: { balance: 2, courage: 1 } },
    ],
    insight: 'Empati bukan berarti menyerap semua beban orang lain. Merawat diri membuatmu mampu merawat sesama lebih lama.',
  },
  {
    id: 'hub4', cat: 'hubungan', title: 'Kebenaran yang menyakitkan',
    scenario: 'Kejujuran bisa melukai perasaan seseorang yang kamu sayangi. Apa yang kamu pilih?',
    options: [
      { text: 'Sampaikan kebenaran dengan cara yang paling lembut.', response: 'Kejujuran dan kelembutan bisa berjalan bersama. Yang menentukan bukan apakah disampaikan, melainkan bagaimana caranya.', traits: { integrity: 2, empathy: 1 } },
      { text: 'Pilih diam agar tidak menyakiti.', response: 'Menghindari rasa sakit sesaat bisa menimbulkan masalah lebih besar nanti. Kebenaran yang ditunda sering menjadi lebih pahit.', traits: { empathy: 2 } },
      { text: 'Sampaikan langsung, apa adanya.', response: 'Ketegasan itu baik, tapi perhatikan bahwa cara penyampaian menentukan apakah pesanmu diterima atau justru ditolak.', traits: { courage: 2, integrity: 1 } },
      { text: 'Bantu ia menemukan kebenaran itu sendiri.', response: 'Menuntun orang menemukan kesadaran sendiri adalah seni yang menuntut kesabaran dan kepekaan.', traits: { wisdom: 2, empathy: 1 } },
    ],
    insight: 'Cara kita menyampaikan kebenaran sama pentingnya dengan kebenaran itu sendiri.',
  },

  /* ================= KEUANGAN ================= */
  {
    id: 'fin1', cat: 'keuangan', title: 'Rezeki tak terduga',
    scenario: 'Kamu menerima sejumlah uang yang tak terduga. Apa yang kamu lakukan?',
    options: [
      { text: 'Sisihkan sebagian besar untuk dana darurat.', response: 'Dana darurat adalah fondasi ketenangan. Uang yang tersimpan bisa menjadi pelindung saat hal tak terduga datang.', traits: { wisdom: 2, balance: 1 } },
      { text: 'Lunasi utang yang membebani lebih dulu.', response: 'Melunasi utang sering menjadi langkah paling menguntungkan, baik secara emosional maupun finansial.', traits: { wisdom: 2, perseverance: 1 } },
      { text: 'Belanjakan untuk sesuatu yang selama ini kamu impikan.', response: 'Menikmati hasil kerja itu wajar, asal tidak menghabiskan seluruhnya. Sepuluh persen untuk kebahagiaan bisa lebih dari cukup.', traits: { balance: 1, courage: 1 } },
      { text: 'Pelajari dulu pilihan investasinya sebelum bertindak.', response: 'Belajar sebelum berinvestasi melindungimu dari keputusan gegabah.', traits: { wisdom: 2 } },
    ],
    insight: 'Uang adalah alat, bukan tujuan. Yang menentukan kualitas hidupmu adalah bagaimana kamu mengarahkannya.',
  },
  {
    id: 'fin2', cat: 'keuangan', title: 'Pinjaman yang lewat tenggat',
    scenario: 'Seorang teman meminjam uang cukup besar dan sudah lewat batas waktu janji. Bagaimana kamu bersikap?',
    options: [
      { text: 'Ingatkan dengan sopan dan bicarakan kesepakatan baru.', response: 'Menagih dengan hormat menjaga hubungan sekaligus keadilan. Kesepakatan baru yang jelas lebih baik daripada keheningan yang menyakitkan.', traits: { integrity: 1, wisdom: 2 } },
      { text: 'Diam saja agar tidak merusak pertemanan.', response: 'Menghindari konflik jangka pendek bisa menumbuhkan kebencian jangka panjang. Bicara baik-baik justru menghormati hubungan.', traits: { empathy: 1 } },
      { text: 'Relakan saja uang itu.', response: 'Merelakan itu mulia, tapi pastikan itu keputusan sadar, bukan pelarian dari percakapan yang sulit.', traits: { empathy: 2 } },
      { text: 'Tetapkan aturan jelas untuk peminjaman berikutnya.', response: 'Belajar menetapkan batas melindungi hubungan dan dompetmu di masa depan.', traits: { wisdom: 2, courage: 1 } },
    ],
    insight: 'Uang sering menguji hubungan. Kejelasan di awal menyelamatkan banyak persahabatan.',
  },
  {
    id: 'fin3', cat: 'keuangan', title: 'Kelebihan gaji',
    scenario: 'Kamu punya sedikit kelebihan gaji setiap bulan. Apa prioritasmu?',
    options: [
      { text: 'Perbesar tabungan dan dana darurat.', response: 'Menabung memang tak selalu terlihat hasilnya, namun ia membangun ketenangan yang tak bisa dibeli.', traits: { wisdom: 2, perseverance: 1 } },
      { text: 'Mulai berinvestasi untuk jangka panjang.', response: 'Investasi menuntut kesabaran. Mulai lebih awal memberimu waktu — kekuatan terbesar dalam berinvestasi.', traits: { wisdom: 2 } },
      { text: 'Tingkatkan kualitas hidup sekarang.', response: 'Menaikkan gaya hidup seiring pendapatan itu manusiawi, tapi hati-hati "inflasi gaya hidup" yang menggerogoti masa depan.', traits: { balance: 1 } },
      { text: 'Gunakan untuk belajar dan mengembangkan diri.', response: 'Investasi pada diri sendiri sering memberi imbal hasil terbaik dalam jangka panjang.', traits: { courage: 1, wisdom: 1, perseverance: 1 } },
    ],
    insight: 'Kebiasaan kecil dengan uang, bila konsisten, membentuk masa depan yang besar.',
  },
  {
    id: 'fin4', cat: 'keuangan', title: 'Keinginan yang mendesak',
    scenario: 'Kamu melihat barang yang sudah lama diinginkan, tapi harganya membuatmu ragu. Apa yang kamu lakukan?',
    options: [
      { text: 'Tunggu tiga hari sebelum memutuskan.', response: 'Jeda singkat memisahkan keinginan sesaat dari kebutuhan nyata. Aturan tunggu sederhana namun ampuh.', traits: { wisdom: 2, balance: 1 } },
      { text: 'Beli sekarang selama masih mampu.', response: 'Menikmati hidup itu penting, asal anggarannya sudah kamu siapkan sebelumnya.', traits: { courage: 1, balance: 1 } },
      { text: 'Bandingkan harga dan nilai jangka panjangnya lebih dulu.', response: 'Menimbang nilai, bukan hanya harga, adalah kebiasaan finansial yang sehat.', traits: { wisdom: 2 } },
      { text: 'Tanyakan pada diri: ini kebutuhan atau keinginan?', response: 'Kejujuran pada diri sendiri adalah alat anggaran paling murah dan paling efektif.', traits: { integrity: 2, wisdom: 1 } },
    ],
    insight: 'Keputusan finansial yang baik lahir dari kesadaran, bukan dari dorongan sesaat.',
  },

  /* ================= KESEHATAN & KESEIMBANGAN ================= */
  {
    id: 'kes1', cat: 'kesehatan', title: 'Tubuh yang minta berhenti',
    scenario: 'Tenggat pekerjaan menumpuk, tetapi tubuhmu sudah memberi sinyal lelah berlebih. Apa yang kamu lakukan?',
    options: [
      { text: 'Tetap paksa maju sampai semuanya beres.', response: 'Memaksa tubuh melewati batas bisa berujung pada kejatuhan yang jauh lebih mahal daripada jeda singkat.', traits: { perseverance: 2 } },
      { text: 'Ambil jeda singkat untuk memulihkan diri.', response: 'Istirahat adalah bagian dari kerja, bukan lawannya. Otak yang pulih bekerja lebih tajam.', traits: { balance: 2, wisdom: 1 } },
      { text: 'Bicarakan beban dengan pihak terkait.', response: 'Meminta penyesuaian bukan tanda lemah, melainkan pengelolaan yang bertanggung jawab.', traits: { integrity: 1, courage: 1, balance: 1 } },
      { text: 'Kurangi hal yang tak penting dan fokus pada yang utama.', response: 'Memilah prioritas menyelamatkan energi untuk hal yang benar-benar berarti.', traits: { wisdom: 2 } },
    ],
    insight: 'Tubuhmu bukan mesin tanpa batas. Merawatnya adalah investasi, bukan pemborosan waktu.',
  },
  {
    id: 'kes2', cat: 'kesehatan', title: 'Terpaku pada layar',
    scenario: 'Sulit sekali melepas layar meski tahu waktumu terbuang. Bagaimana kamu mengatasinya?',
    options: [
      { text: 'Tetapkan batas waktu harian dan zona bebas layar.', response: 'Aturan yang jelas memindahkan keputusan dari kemauan sesaat ke sistem yang lebih kuat.', traits: { perseverance: 2, wisdom: 1 } },
      { text: 'Ganti kebiasaan dengan aktivitas yang lebih bermakna.', response: 'Mengganti lebih mudah daripada sekadar melarang. Isi kekosongan dengan hal yang kamu nikmati.', traits: { wisdom: 2, balance: 1 } },
      { text: 'Sadari pemicunya dan atur ulang lingkunganmu.', response: 'Lingkungan sering lebih kuat daripada tekad. Mengubah sekitarmu mempermudah perubahan dirimu.', traits: { wisdom: 2 } },
      { text: 'Biarkan saja selama tidak mengganggu pekerjaan.', response: 'Waspadalah: banyak hal yang tampak "tidak mengganggu" perlahan menggerogoti kualitas hidup.', traits: { balance: 1 } },
    ],
    insight: 'Fokus dan perhatian adalah sumber daya paling berharga di zaman ini. Lindungi keduanya.',
  },
  {
    id: 'kes3', cat: 'kesehatan', title: 'Konsistensi hidup sehat',
    scenario: 'Kamu ingin hidup lebih sehat, tetapi sulit konsisten. Apa pendekatanmu?',
    options: [
      { text: 'Mulai dari perubahan kecil yang bisa kamu pertahankan.', response: 'Perubahan kecil yang konsisten mengalahkan perubahan besar yang tak bertahan lama.', traits: { perseverance: 2, wisdom: 1 } },
      { text: 'Buat jadwal ketat dan target tinggi.', response: 'Target tinggi bisa memotivasi, namun bila terlalu berat ia justru memicu menyerah di tengah jalan.', traits: { perseverance: 2, courage: 1 } },
      { text: 'Cari teman agar saling mengingatkan.', response: 'Akuntabilitas sosial meningkatkan peluang bertahan. Berjalan bersama sering lebih mudah.', traits: { empathy: 1, perseverance: 1, balance: 1 } },
      { text: 'Fokus pada alasan di baliknya, bukan hanya targetnya.', response: 'Tujuan yang bermakna bertahan lebih lama daripada sekadar angka di timbangan.', traits: { wisdom: 2, integrity: 1 } },
    ],
    insight: 'Kesehatan dibangun dari kebiasaan harian, bukan dari usaha heroik sesekali.',
  },
  {
    id: 'kes4', cat: 'kesehatan', title: 'Waktu luang sejenak',
    scenario: 'Kamu punya waktu luang sebentar di antara kesibukan. Apa yang kamu lakukan?',
    options: [
      { text: 'Beristirahat penuh tanpa merasa bersalah.', response: 'Istirahat yang sungguh-sungguh memulihkan tenaga. Rasa bersalah saat beristirahat justru merusak manfaatnya.', traits: { balance: 2, empathy: 1 } },
      { text: 'Isi dengan kegiatan produktif lain.', response: 'Produktif itu baik, tapi tanpa jeda, mesin sekalipun cepat aus.', traits: { perseverance: 1 } },
      { text: 'Habiskan waktu dengan orang tersayang.', response: 'Waktu bersama orang terdekat mengisi ulang energi yang tak bisa digantikan hal lain.', traits: { empathy: 2, balance: 1 } },
      { text: 'Lakukan hal yang membuatmu benar-benar senang.', response: 'Kebahagiaan sederhana adalah bahan bakar penting untuk kembali fokus.', traits: { balance: 1, wisdom: 1, courage: 1 } },
    ],
    insight: 'Keseimbangan bukan membagi waktu secara sama, melainkan memberi tempat pada hal yang membuatmu hidup.',
  },

  /* ================= PERTUMBUHAN DIRI ================= */
  {
    id: 'diri1', cat: 'diri', title: 'Kritik yang tajam',
    scenario: 'Seseorang memberi kritik tajam atas pekerjaanmu. Bagaimana reaksimu?',
    options: [
      { text: 'Dengarkan dulu tanpa membela diri.', response: 'Mendengar sebelum menjawab membuka peluang belajar yang sering ditutup oleh ego.', traits: { wisdom: 2, empathy: 1 } },
      { text: 'Tanyakan bagian mana yang perlu diperbaiki.', response: 'Mencari detail membuat kritik berubah dari serangan menjadi peta perbaikan.', traits: { wisdom: 2, integrity: 1 } },
      { text: 'Bela diri dan jelaskan alasanmu.', response: 'Menjelaskan itu wajar, tapi hati-hati agar tidak berubah menjadi menolak masukan yang sebenarnya berguna.', traits: { courage: 2 } },
      { text: 'Renungkan nanti setelah emosinya mereda.', response: 'Menunda reaksi emosional sering menghasilkan respons yang lebih jernih.', traits: { balance: 2, wisdom: 1 } },
    ],
    insight: 'Kritik adalah cermin. Kita bebas memilih: marah pada pantulannya, atau memperbaiki apa yang terlihat.',
  },
  {
    id: 'diri2', cat: 'diri', title: 'Keluar dari zona nyaman',
    scenario: 'Kamu nyaman dengan keadaan sekarang, tapi ada mimpi yang menuntutmu keluar dari zona nyaman. Apa yang kamu lakukan?',
    options: [
      { text: 'Ambil langkah kecil keluar dari zona nyaman secara bertahap.', response: 'Pertumbuhan terjadi tepat di batas antara nyaman dan takut. Bertahap membuatnya lestari.', traits: { courage: 2, perseverance: 1 } },
      { text: 'Tetap di tempat nyaman dan bersyukur.', response: 'Rasa syukur itu berharga, namun pastikan ia tidak berubah menjadi alasan untuk berhenti tumbuh.', traits: { balance: 2 } },
      { text: 'Susun rencana dan mulai melangkah berani.', response: 'Keberanian yang disertai perencanaan punya peluang jauh lebih besar untuk berhasil.', traits: { courage: 2, wisdom: 1 } },
      { text: 'Cari tahu dulu apa yang sebenarnya menghambatmu.', response: 'Memahami rasa takut lebih dulu membuat langkahmu lebih terarah.', traits: { wisdom: 2 } },
    ],
    insight: 'Zona nyaman memang tenang, tetapi tidak ada yang tumbuh di sana.',
  },
  {
    id: 'diri3', cat: 'diri', title: 'Kebiasaan baru',
    scenario: 'Kamu ingin memulai kebiasaan baru, namun sering gagal di minggu pertama. Apa langkahmu?',
    options: [
      { text: 'Mulai dari versi paling kecil dari kebiasaan itu.', response: 'Memulai kecil menghilangkan alasan untuk menunda dan membangun rasa percaya diri.', traits: { perseverance: 2, wisdom: 1 } },
      { text: 'Tempelkan pada rutinitas yang sudah ada.', response: 'Menempelkan kebiasaan baru pada kebiasaan lama memanfaatkan kekuatan kebiasaan yang sudah terbentuk.', traits: { wisdom: 2 } },
      { text: 'Umumkan agar ada dorongan dari luar.', response: 'Komitmen publik membantu, tapi pastikan motivasimu tetap datang dari dalam.', traits: { courage: 1, empathy: 1 } },
      { text: 'Ukur dan rayakan kemajuan kecil.', response: 'Merayakan kemajuan menjaga semangat dan membuat kebiasaan terasa menyenangkan.', traits: { perseverance: 1, balance: 1, wisdom: 1 } },
    ],
    insight: 'Kebiasaan baik yang kecil tapi rutin mengalahkan niat besar yang hanya sesaat.',
  },
  {
    id: 'diri4', cat: 'diri', title: 'Hidup tanpa arah',
    scenario: 'Kamu merasa hidup berjalan tanpa arah yang jelas. Apa yang kamu lakukan?',
    options: [
      { text: 'Luangkan waktu untuk menuliskan hal-hal yang paling penting bagimu.', response: 'Kejelasan lahir dari refleksi. Menuliskan nilai membuat arah lebih terlihat.', traits: { wisdom: 2, integrity: 1 } },
      { text: 'Coba berbagai hal baru untuk menemukan yang cocok.', response: 'Arah sering ditemukan lewat pengalaman, bukan hanya lewat perenungan.', traits: { courage: 2 } },
      { text: 'Bicarakan dengan orang yang kamu kagumi.', response: 'Perspektif orang yang telah melewatinya memberi peta yang tidak bisa kamu buat sendiri.', traits: { empathy: 1, wisdom: 2 } },
      { text: 'Mulai dari tujuan kecil untuk minggu ini.', response: 'Arah besar dibangun dari langkah-langkah kecil yang konsisten.', traits: { perseverance: 2, balance: 1 } },
    ],
    insight: 'Arah hidup bukan sesuatu yang ditemukan sekali, melainkan sesuatu yang dibentuk setiap hari.',
  },

  /* ================= ETIKA & INTEGRITAS ================= */
  {
    id: 'eti1', cat: 'etika', title: 'Dompet di jalan',
    scenario: 'Kamu menemukan dompet berisi uang dan identitas di jalan. Tidak ada yang melihatmu. Apa yang kamu lakukan?',
    options: [
      { text: 'Berusaha mengembalikannya ke pemiliknya.', response: 'Kejujuran yang tak terlihat adalah ukuran sebenarnya dari integritas.', traits: { integrity: 2, empathy: 1 } },
      { text: 'Serahkan ke pihak berwenang atau tempat yang aman.', response: 'Menitipkan pada jalur yang tepat memastikan dompet kembali ke pemiliknya.', traits: { integrity: 2, wisdom: 1 } },
      { text: 'Ambil sebagian karena tak ada yang tahu.', response: 'Kesempatan yang tak terlihat justru menguji siapa dirimu saat tak ada yang menonton.', traits: { integrity: 0 } },
      { text: 'Diamkan saja dan lanjutkan jalan.', response: 'Membiarkan berarti, secara tidak langsung, ikut andil dalam kerugian orang lain.', traits: { empathy: 1 } },
    ],
    insight: 'Integritas adalah apa yang kamu lakukan ketika tak ada seorang pun yang melihat.',
  },
  {
    id: 'eti2', cat: 'etika', title: 'Jalan pintas',
    scenario: 'Ada cara cepat mencapai hasil dengan sedikit melanggar aturan. Rekanmu melakukannya. Apa sikapmu?',
    options: [
      { text: 'Tetap pada jalur yang benar meski lebih lambat.', response: 'Hasil yang diraih dengan cara benar memberi ketenangan yang tidak dimiliki jalan pintas.', traits: { integrity: 2, perseverance: 1 } },
      { text: 'Ingatkan rekanmu dengan hormat.', response: 'Mengajak orang lain kembali ke jalur benar menuntut keberanian sekaligus kepedulian.', traits: { courage: 2, empathy: 1, integrity: 1 } },
      { text: 'Ikuti juga karena semua melakukannya.', response: 'Kebiasaan yang umum belum tentu benar. Standar yang kamu pegang menentukan siapa dirimu.', traits: { integrity: 0 } },
      { text: 'Cari cara sah yang tetap efisien.', response: 'Menolak berkompromi sambil mencari solusi kreatif adalah puncak integritas yang cerdas.', traits: { wisdom: 2, integrity: 1 } },
    ],
    insight: 'Aturan mungkin bisa dilanggar tanpa ketahuan, tapi hati nurani selalu mencatatnya.',
  },
  {
    id: 'eti3', cat: 'etika', title: 'Rahasia yang berat',
    scenario: 'Seorang teman mempercayakan rahasia besar kepadamu, tapi rahasia itu bisa menyakiti orang lain jika dibiarkan. Apa yang kamu lakukan?',
    options: [
      { text: 'Simpan rahasia itu, tapi dorong temanmu melakukan hal yang benar.', response: 'Menjaga kepercayaan sambil mendorong kebaikan adalah keseimbangan yang bijak.', traits: { integrity: 2, empathy: 1 } },
      { text: 'Bocorkan demi melindungi orang lain.', response: 'Membocorkan kepercayaan punya konsekuensinya. Lakukan hanya jika keselamatan benar-benar terancam.', traits: { courage: 1, integrity: 1 } },
      { text: 'Diamkan sepenuhnya.', response: 'Kerahasiaan itu penting, namun keheningan yang membiarkan bahaya juga punya harga.', traits: { empathy: 2 } },
      { text: 'Cari nasihat dari pihak yang bijak dan tepercaya.', response: 'Meminta pandangan dari orang bijak membantu memutuskan dengan lebih matang.', traits: { wisdom: 2, empathy: 1 } },
    ],
    insight: 'Menjaga kepercayaan dan melindungi kebaikan kadang harus berjalan seiring. Temukan titik seimbangnya.',
  },
  {
    id: 'eti4', cat: 'etika', title: 'Benar tapi tidak populer',
    scenario: 'Kamu dihadapkan pada pilihan yang benar tetapi tidak populer, dan kamu akan sendirian. Apa keputusanmu?',
    options: [
      { text: 'Tetap lakukan yang benar, walau sendiri.', response: 'Melakukan yang benar meski sendirian adalah definisi sejati dari keberanian moral.', traits: { courage: 2, integrity: 2 } },
      { text: 'Cari sekutu yang sepaham dulu.', response: 'Mempertahankan prinsip itu benar, tapi berjuang bersama sering lebih kuat daripada berjuang sendiri.', traits: { wisdom: 2, empathy: 1 } },
      { text: 'Ikuti mayoritas agar tak tersisih.', response: 'Kadang kita mengalah demi kedamaian, tapi pastikan itu bukan pengkhianatan pada nilai yang kamu yakini.', traits: { balance: 1 } },
      { text: 'Ubah pendekatan agar lebih banyak orang menerima.', response: 'Menyampaikan kebenaran dengan cara yang diterima lebih berdampak daripada menegakkannya dengan keras kepala.', traits: { wisdom: 2, empathy: 1 } },
    ],
    insight: 'Popularitas cepat berlalu, tetapi keputusan yang sesuai nurani akan menemanimu seumur hidup.',
  },
];

const QUOTES = [
  'Hidup adalah jumlah dari pilihan-pilihan kecil yang kita buat setiap hari.',
  'Kita tidak selalu bisa memilih situasinya, tetapi kita selalu bisa memilih sikap kita.',
  'Setiap pilihan menutup satu pintu dan membuka pintu yang lain.',
  'Bukan jalan yang memilih kita, tetapi kita yang memilih jalan.',
  'Kebahagiaan lebih sering datang dari pilihan yang konsisten daripada pilihan yang sempurna.',
  'Keberanian bukan berarti tidak takut, tetapi memilih melangkah meski takut.',
  'Orang bijak belajar dari pilihan orang lain; orang bijaksana belajar dari pilihan sendiri.',
  'Masa depanmu dibentuk oleh apa yang kamu lakukan hari ini, bukan besok.',
  'Pilihan yang sulit sering kali justru pilihan yang benar.',
  'Kita menjadi apa yang kita pilih untuk diulang setiap hari.',
];

// Ekspos ke window agar bisa dipakai app.js (file script terpisah).
window.KH = { TRAITS, CATEGORIES, QUESTIONS, QUOTES };
