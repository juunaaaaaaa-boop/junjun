/* =========================================
   AFTERPLAY — CENTRAL GAME DATABASE
========================================= */

const GAMES_DATA = [

  {
    id: "memory",
    number: "01",
    title: "Memory Matrix",
    category: "puzzle",
    icon: "▦",
    description: "Temukan semua pasangan kartu sebelum waktunya habis.",
    how: "Klik dua kartu untuk membuka simbol di dalamnya. Temukan semua pasangan yang sama. Semakin sedikit langkah dan semakin cepat waktu penyelesaian, semakin baik hasilmu.",
    message: "Fokus dan ingatan bukan kemampuan yang selalu datang secara instan. Keduanya dapat diasah melalui latihan dan perhatian terhadap detail.",
    lesson: "Jangan selalu mengandalkan ingatan tanpa memperhatikan keadaan. Biasakan fokus pada satu hal sebelum berpindah ke hal lainnya.",
    rating: [
      "NEEDS PRACTICE",
      "GOOD MEMORY",
      "MEMORY MASTER"
    ]
  },

  {
    id: "snake",
    number: "02",
    title: "Neon Snake",
    category: "arcade",
    icon: "⌁",
    description: "Tumbuh lebih panjang tanpa menabrak diri sendiri.",
    how: "Gerakkan ular menggunakan tombol panah, WASD, atau kontrol layar. Makan titik untuk mendapatkan skor. Hindari dinding dan tubuh ular sendiri.",
    message: "Pertumbuhan membawa tanggung jawab dan risiko. Semakin besar sesuatu yang kita bangun, semakin banyak hal yang perlu kita kendalikan.",
    lesson: "Jangan hanya mengejar pertumbuhan. Perhatikan keputusan dan kebiasaanmu sendiri agar keberhasilan tidak berubah menjadi hambatan.",
    rating: [
      "KEEP GROWING",
      "SURVIVOR",
      "SNAKE LEGEND"
    ]
  },

  {
    id: "tictactoe",
    number: "03",
    title: "Tactical X",
    category: "strategy",
    icon: "⊞",
    description: "Uji strategi melawan kecerdasan buatan.",
    how: "Kamu bermain sebagai X. Pilih salah satu dari sembilan kotak. Buat tiga simbol berurutan secara horizontal, vertikal, atau diagonal sebelum AI melakukannya.",
    message: "Setiap langkah dapat membuka peluang sekaligus memberikan kesempatan kepada lawan.",
    lesson: "Sebelum mengambil keputusan, pikirkan dampak langkahmu sendiri dan kemungkinan respons dari orang lain.",
    rating: [
      "KEEP THINKING",
      "TACTICAL PLAYER",
      "STRATEGY MASTER"
    ]
  },

  {
    id: "guess-number",
    number: "04",
    title: "Hidden Number",
    category: "puzzle",
    icon: "?#",
    description: "Temukan angka rahasia dengan petunjuk.",
    how: "Tebak angka rahasia antara 1 sampai 100. Setiap percobaan memberikan petunjuk apakah angka rahasia lebih tinggi atau lebih rendah.",
    message: "Kesalahan bukan selalu akhir dari proses. Feedback dapat menjadi petunjuk untuk memperbaiki pendekatan berikutnya.",
    lesson: "Evaluasi hasil setiap percobaan. Jangan mengulangi cara yang sama tanpa memahami mengapa sebelumnya gagal.",
    rating: [
      "KEEP TRYING",
      "SMART THINKER",
      "NUMBER EXPERT"
    ]
  },

  {
    id: "reaction",
    number: "05",
    title: "Reflex Protocol",
    category: "skill",
    icon: "ϟ",
    description: "Ukur kecepatan reaksimu dalam hitungan milidetik.",
    how: "Tekan tombol mulai dan tunggu sampai indikator berubah menjadi hijau. Klik atau sentuh layar secepat mungkin. Jangan menekan sebelum perubahan terjadi.",
    message: "Kecepatan bukan berarti harus selalu terburu-buru. Mengetahui kapan harus menunggu juga merupakan bagian dari kesiapan.",
    lesson: "Latih kemampuan memperhatikan situasi. Respons yang tepat sering kali lebih penting daripada respons yang sekadar cepat.",
    rating: [
      "NEEDS PRACTICE",
      "QUICK REFLEX",
      "LIGHTNING FAST"
    ]
  },

  {
    id: "whack-mole",
    number: "06",
    title: "Target Rush",
    category: "arcade",
    icon: "✳",
    description: "Tangkap target yang muncul sebelum menghilang.",
    how: "Klik target yang muncul di papan permainan sebelum menghilang. Hindari mengklik area kosong. Raih skor sebanyak mungkin sebelum waktu berakhir.",
    message: "Distraksi dapat membuat perhatian terbagi. Tidak semua hal yang muncul di hadapan kita layak mendapatkan respons.",
    lesson: "Belajar menentukan prioritas. Kenali mana yang penting, mana yang hanya mengganggu fokus.",
    rating: [
      "STAY FOCUSED",
      "SHARP PLAYER",
      "TARGET MASTER"
    ]
  },

  {
    id: "flappy",
    number: "07",
    title: "Gravity Run",
    category: "arcade",
    icon: "◉",
    description: "Lewati rintangan dengan mengatur momentum.",
    how: "Tekan layar, klik mouse, atau tombol spasi untuk membuat karakter melompat. Lewati celah rintangan tanpa menabraknya. Setiap rintangan yang dilewati menambah skor.",
    message: "Kegagalan merupakan bagian dari proses belajar. Satu percobaan buruk tidak menentukan hasil dari seluruh perjalanan.",
    lesson: "Perhatikan kesalahan, sesuaikan strategi, lalu coba lagi. Konsistensi lebih berguna daripada menyerah setelah satu kegagalan.",
    rating: [
      "FIRST ATTEMPT",
      "PERSISTENT",
      "FLIGHT MASTER"
    ]
  },

  {
    id: "typing",
    number: "08",
    title: "Type Velocity",
    category: "skill",
    icon: "⌨",
    description: "Uji kecepatan dan ketepatan mengetik.",
    how: "Ketik kalimat yang ditampilkan seakurat mungkin. Timer berjalan ketika kamu mulai mengetik. Skor dihitung berdasarkan kecepatan dan ketepatan.",
    message: "Kemampuan besar sering terbentuk dari latihan sederhana yang dilakukan berulang kali.",
    lesson: "Tidak perlu langsung sempurna. Sisihkan waktu untuk berlatih secara konsisten dan perhatikan perkembangan kecil.",
    rating: [
      "WARMING UP",
      "FAST TYPER",
      "KEYBOARD MASTER"
    ]
  },

  {
    id: "tower-stack",
    number: "09",
    title: "Tower Architect",
    category: "skill",
    icon: "▤",
    description: "Bangun menara setinggi mungkin dengan presisi.",
    how: "Klik atau sentuh layar untuk menjatuhkan balok yang bergerak. Balok yang tidak sejajar akan terpotong. Pertahankan keseimbangan untuk membangun menara setinggi mungkin.",
    message: "Pencapaian tinggi tidak hanya ditentukan oleh seberapa cepat kita membangun, tetapi juga seberapa kuat pondasi yang kita buat.",
    lesson: "Jangan mengabaikan detail kecil. Dasar yang kuat dan keputusan yang teliti membantu mempertahankan hasil jangka panjang.",
    rating: [
      "BUILDING UP",
      "SOLID BUILDER",
      "MASTER ARCHITECT"
    ]
  },

  {
    id: "life-quiz",
    number: "10",
    title: "Decision Theory",
    category: "strategy",
    icon: "◇",
    description: "Hadapi skenario dan tentukan pilihanmu.",
    how: "Baca setiap situasi dan pilih keputusan yang menurutmu paling tepat. Setiap pilihan memiliki konsekuensi. Kumpulkan poin dari keputusan yang mempertimbangkan dampak jangka panjang.",
    message: "Tidak semua keputusan memiliki hasil yang sempurna. Setiap pilihan membawa konsekuensi yang perlu dipahami.",
    lesson: "Pertimbangkan fakta, dampak, dan tanggung jawab sebelum mengambil keputusan. Jangan hanya memilih sesuatu karena terlihat paling mudah.",
    rating: [
      "STILL LEARNING",
      "THOUGHTFUL",
      "WISE DECISION MAKER"
    ]
  }

];
