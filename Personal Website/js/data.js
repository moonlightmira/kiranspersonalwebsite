/* ==========================================================
   CONTENT FILE — edit everything about the site here.
   Items marked [PLACEHOLDER] / DUMMY are meant to be replaced.
   ========================================================== */
window.SITE = {
  profile: {
    photo: "assets/images/profile.jpg",
    tagline: "Learning, Creating, and Questioning.",
    intro: "Saya percaya bahwa rasa ingin tahu adalah salah satu hal terbaik yang bisa dimiliki seseorang. Dari angka hingga teknologi, dari kata-kata hingga ide-ide sederhana, selalu ada sesuatu yang menarik untuk dipelajari. Sebagai mahasiswa D4 Komputerisasi Akuntansi di Politeknik Negeri Semarang, saya sedang menikmati perjalanan untuk terus belajar, menciptakan sesuatu, menemukan minat baru, dan memahami lebih banyak hal tentang dunia.",
    location: "Semarang, Indonesia"
  },
  bunnyLines: ["Hi! Welcome to my little corner ✿", "Have you had your pistachio today?", "Curiosity looks good on you", "Psst… peek at what I'm into lately", "Keep wondering ✦"],
  about: {
    paragraphs: [
      "Saat ini saya sedang menempuh pendidikan D4 Komputerisasi Akuntansi di Politeknik Negeri Semarang, sebuah bidang yang mempertemukan ketelitian akuntansi dengan perkembangan teknologi informasi.",
      "Saya memiliki ketertarikan yang cukup luas, terutama pada akuntansi, teknologi, komunikasi, jurnalistik, dan dunia kreatif. Saya menikmati proses mengubah ide menjadi sesuatu yang nyata, baik melalui tulisan, desain, maupun proyek yang melibatkan pemecahan masalah.",
      "Saya percaya bahwa perspektif terbaik sering kali datang dari mempelajari sesuatu di luar bidang yang kita tekuni. Karena itu, saya selalu terbuka terhadap pengalaman, pengetahuan, dan kemungkinan baru."
    ],
    factsTitle: "A few things worth knowing",
    facts: [
      { label: "CURRENT RABBIT HOLE", text: "The intersection of science, philosophy, and the universe." },
      { label: "SOUNDTRACK OF MY LIFE", title: "Ultraviolence", artist: "Lana Del Rey", text: "An album I keep coming back to.", cover: "assets/images/ultraviolence.jpg" },
      { label: "A RECURRING THOUGHT", text: "“There is always more than one way to understand something.”" }
    ]
  },
  education: [{
    period: "2024 – Present",
    school: "Politeknik Negeri Semarang",
    program: "D4 Komputerisasi Akuntansi",
    summary: "Mempelajari perpaduan akuntansi dan teknologi informasi untuk mendukung pengelolaan serta pengolahan informasi keuangan.",
    groups: [
      { title: "Relevant Coursework", items: ["Akuntansi Keuangan Lanjutan", "Perpajakan (Tax)", "Aplikasi Spreadsheet Keuangan", "Sistem Informasi Akuntansi"] },
      { title: "Academic Activities", items: ["Praktik pengolahan transaksi dan penyusunan laporan keuangan.", "Analisis proses bisnis dan perancangan sistem informasi.", "Penggunaan software akuntansi dan spreadsheet dalam simulasi bisnis."] },
      { title: "Campus Experiences", items: ["Volunteer – PESIMA 2025: Berpartisipasi sebagai relawan dalam kegiatan PESIMA 2025.", "Documentation & Decoration Committee – Seminar Nasional Journalistic Fair 2026."] }
    ]
  }],
  skills: {
    "Technical Skills": ["Microsoft Excel", "Google Sheets", "Odoo ERP", "Accounting", "Financial Administration", "Data Processing"],
    "Professional Skills": ["Problem Solving", "Analytical Thinking", "Communication", "Time Management", "Attention to Detail"],
    "Personal Interests": ["Writing", "Journalism", "Creative Design", "Science", "Philosophy", "Technology"]
  },
  projectCategories: ["Accounting Projects", "Financial Management", "Spreadsheet Projects", "Business Management Systems", "Digital Business", "Creative Projects"],
  /* image: optional file in assets/images/ (else an icon tile is shown). tools: [] if none. goal/result = text in the popup. */
  projects: [
    { title: "Financial Statement Analysis", category: "Accounting Projects", desc: "Analisis kinerja perusahaan menggunakan rasio keuangan.", goal: "Menganalisis kondisi dan kinerja keuangan perusahaan berdasarkan laporan keuangan menggunakan berbagai rasio keuangan.", result: "Menghasilkan analisis rasio likuiditas, solvabilitas, aktivitas, dan profitabilitas untuk mengevaluasi kinerja perusahaan.", tools: [], image: "", link: "" },
    { title: "Accounting Cycle Simulation", category: "Accounting Projects", desc: "Simulasi pencatatan transaksi hingga penyusunan laporan keuangan.", goal: "Memahami dan menerapkan siklus akuntansi perusahaan jasa melalui simulasi pencatatan transaksi keuangan.", result: "Menghasilkan pencatatan jurnal, buku besar, neraca saldo, jurnal penyesuaian, hingga laporan keuangan.", tools: [], image: "", link: "" },
    { title: "Loan Amortization Schedule", category: "Financial Management", desc: "Perhitungan angsuran pinjaman, bunga, dan pokok pinjaman.", goal: "Mempelajari perhitungan pinjaman dengan sistem angsuran tetap berdasarkan tingkat bunga dan jangka waktu pinjaman.", result: "Menghasilkan tabel amortisasi pinjaman yang mencakup saldo awal, angsuran bulanan, bunga, pokok pinjaman, dan saldo akhir.", tools: [], image: "", link: "" },
    { title: "Investment & Savings Analysis", category: "Financial Management", desc: "Simulasi perencanaan keuangan menggunakan konsep nilai waktu uang.", goal: "Menerapkan konsep nilai waktu uang (Time Value of Money) untuk perencanaan tabungan dan investasi.", result: "Menghasilkan simulasi perhitungan nilai sekarang, nilai masa depan, dan angsuran berkala sebagai dasar perencanaan keuangan.", tools: [], image: "", link: "" },
    { title: "Time Series Analysis", category: "Spreadsheet Projects", desc: "Analisis tren dan peramalan data menggunakan metode semi-average dan least squares.", goal: "Menganalisis pola perubahan data dari waktu ke waktu dan melakukan peramalan menggunakan metode statistik.", result: "Menghasilkan analisis tren dan prediksi data menggunakan metode semi-average dan least squares.", tools: [], image: "", link: "" },
    { title: "Budget & Financial Tracker", category: "Spreadsheet Projects", desc: "Spreadsheet untuk pencatatan dan pemantauan anggaran.", goal: "Membuat sistem pencatatan keuangan sederhana untuk memantau pemasukan, pengeluaran, dan anggaran.", result: "Menghasilkan spreadsheet pencatatan keuangan untuk memantau saldo, pengeluaran, dan penggunaan anggaran.", tools: [], image: "", link: "" },
    { title: "KiRent – Car Rental Management", category: "Business Management Systems", desc: "Simulasi pengelolaan bisnis rental mobil menggunakan Odoo.", goal: "Merancang simulasi pengelolaan bisnis rental mobil dengan mengintegrasikan proses operasional dan pencatatan keuangan menggunakan Odoo.", result: "Menghasilkan simulasi sistem pengelolaan rental mobil yang mencakup manajemen armada, penyewaan kendaraan, transaksi penjualan, dan pencatatan akuntansi.", tools: ["Odoo ERP", "Rental", "Fleet", "Sales", "Accounting"], image: "assets/images/kirent.jpg", link: "" },
    { title: "Ihkan – Restaurant Management", category: "Business Management Systems", desc: "Simulasi pengelolaan operasional restoran menggunakan Odoo.", goal: "Menerapkan sistem ERP untuk mengelola kegiatan operasional restoran secara terintegrasi menggunakan Odoo.", result: "Menghasilkan simulasi pengelolaan restoran yang mencakup POS, pengelolaan pesanan, meja, pembayaran, dan pencatatan transaksi.", tools: ["Odoo ERP", "POS", "Inventory", "Sales"], image: "assets/images/ihkan.jpg", link: "" },
    { title: "Your Dream Hair – Manufacturing", category: "Business Management Systems", desc: "Simulasi pengelolaan proses bisnis manufaktur menggunakan Odoo.", goal: "Memahami dan menerapkan proses bisnis manufaktur melalui pengelolaan bahan baku, produksi, dan persediaan menggunakan Odoo.", result: "Menghasilkan simulasi proses manufaktur yang mencakup pengelolaan bahan baku, Bill of Materials (BoM), proses produksi, dan perhitungan biaya persediaan.", tools: ["Odoo ERP", "Manufacturing", "BoM", "Inventory"], image: "assets/images/dreamhair.jpg", link: "" },
    { title: "WashFlow – Vehicle Wash Management", category: "Digital Business", desc: "Konsep aplikasi manajemen operasional usaha cuci kendaraan.", goal: "Mengembangkan konsep aplikasi digital untuk membantu pengelolaan operasional usaha cuci kendaraan.", result: "Menghasilkan rancangan aplikasi manajemen usaha cuci kendaraan yang berfokus pada pengelolaan operasional dan administrasi bisnis.", tools: [], image: "", link: "" },
    { title: "Journalistic Fair – Event Publication", category: "Creative Projects", desc: "Desain publikasi dan dokumentasi kegiatan jurnalistik.", goal: "Mendukung publikasi dan dokumentasi kegiatan Journalistic Fair melalui desain visual yang informatif dan menarik.", result: "Menghasilkan materi publikasi dan dokumentasi visual untuk mendukung penyampaian informasi serta branding kegiatan jurnalistik.", tools: [], image: "", link: "" }
  ],
  /* Journal: add  date: "2026-12-16"  (YYYY-MM-DD) to an article to show its publish date. body = one string per paragraph. */
  journal: [
    { title: "Perjalanan Menuju Mythic Immortal", date: "", category: "Experiences", summary: "Perjalanan menuju Mythic Immortal bukanlah perjalanan yang mudah. Dimulai dari kekalahan demi kekalahan, bintang yang naik turun, hingga bertemu rekan satu tim dengan berbagai macam tingkah laku.", body: ["Perjalanan menuju Mythic Immortal bukanlah perjalanan yang mudah. Dimulai dari kekalahan demi kekalahan, bintang yang naik turun, hingga bertemu rekan satu tim dengan berbagai macam tingkah laku. Ada kalanya kemenangan terasa begitu dekat, tetapi justru berakhir dengan kekalahan yang menyakitkan.", "Namun, setiap pertandingan menjadi pelajaran untuk terus memperbaiki strategi, meningkatkan kerja sama, dan mengasah kemampuan. Perjalanan ini bukan sekadar tentang menaikkan rank, melainkan juga tentang kesabaran, konsistensi, dan mental yang kuat.", "Karena pada akhirnya, Mythic Immortal bukan hanya sebuah pencapaian, tetapi bukti bahwa setiap perjuangan, sekecil apa pun, tidak pernah sia-sia."] },
    { title: "The Beginning of Something Greater", date: "", category: "Personal Reflections", summary: "Setiap perjalanan memiliki titik awal, dan Polines menjadi salah satu bagian penting dari cerita ini.", body: ["Setiap perjalanan memiliki titik awal, dan Polines menjadi salah satu bagian penting dari cerita ini. Ada banyak hal yang harus dilewati sebelum akhirnya sampai di sini. Mulai dari harapan sederhana, usaha yang tidak selalu terlihat, hingga doa yang terus menyertai.", "Perjalanan ini belum selesai. Justru, inilah awal dari cerita yang lebih besar, tentang tumbuh, belajar, dan menjadi versi terbaik dari diri sendiri."] },
    { title: "One Day, Somewhere", date: "", category: "Personal Reflections", summary: "Ada banyak hal yang ingin dicapai, banyak tempat yang ingin dikunjungi, dan banyak versi diri yang ingin diwujudkan suatu hari nanti.", body: ["Ada banyak hal yang ingin dicapai, banyak tempat yang ingin dikunjungi, dan banyak versi diri yang ingin diwujudkan suatu hari nanti. Saat ini, mungkin semuanya masih sebatas angan-angan yang tersimpan dalam kepala. Masih ada perjalanan panjang, tantangan yang harus dihadapi, dan kesempatan yang perlu diperjuangkan.", "Aku ingin suatu hari nanti bisa melihat kembali perjalanan ini dengan bangga, menyadari bahwa setiap keputusan, kegagalan, dan langkah kecil ternyata membawaku lebih dekat pada kehidupan yang selama ini kuimpikan. Entah di mana, entah kapan, tetapi aku percaya akan ada satu hari di suatu tempat ketika semua usaha ini menemukan maknanya.", "Sampai saat itu tiba, aku akan terus berjalan, belajar, dan mencoba hal-hal baru."] }
  ],
  noteCategories: ["Listening", "Reading", "Learning", "Quotes"],
  notes: [
    { q: "Lana Del Rey – Ultraviolence", cat: "Listening", note: "An album I keep coming back to." },
    { q: "Babel – R.F. Kuang", cat: "Reading", note: "Currently reading." },
    { q: "How to Be Rich", cat: "Learning", note: "Currently learning." },
    { q: "There is always more than one way to understand something.", cat: "Quotes", note: "A recurring thought." }
  ],
  /* Moments gallery: src = file in assets/images/gallery/. alt = short description for screen readers (not shown). */
  gallery: [
    { src: "assets/images/gallery/journalistic-fair.jpg", alt: "Team posing in front of the Journalistic Fair 2026 backdrop" },
    { src: "assets/images/gallery/dimensi-crew.jpg", alt: "Five people in black Dimensi shirts posing together" },
    { src: "assets/images/gallery/temple-visit.jpg", alt: "Group photo in front of a stone temple gate" },
    { src: "assets/images/gallery/sunset.jpg", alt: "Group photo on a beach at sunset" },
    { src: "assets/images/gallery/ka-class.jpg", alt: "Class group photo in red shirts in front of the Komputerisasi Akuntansi screen" },
    { src: "assets/images/gallery/training-centre.jpg", alt: "Seven friends holding laptops in front of the Training Centre wall" }
  ],
  contact: {
    closing: "Thanks for stopping by. There's always more to explore.",
    email: "kirana.44124316@mhs.polines.ac.id",
    links: []   // optional: add { label: "Instagram", url: "https://..." } here
  }
};
