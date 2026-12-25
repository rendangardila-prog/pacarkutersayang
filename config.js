// SEMUA TEKS, FOTO, DAN LAGU DIUBAH DI FILE INI.
const CONFIG = {
  warningStart: "Warning: may cause butterflies, overthinking, and smiles for no reason!",
  studio: "© 2026 our love story studios",

  players: [
    { tab: "YOU", id: "ELLIEHART", role: "The Overthinker", photo: "asssets/ulisku.jpeg",
      // Ganti angka sesuai keinginan (0-100)
      stats: { Clinginess: 82, Jealousy: 71, Communication: 64, Patience: 53, Overthinking: 100 } },
    { tab: "ME", id: "OLIVERJ", role: "The Comfort Zone", photo: "asssets/lukman.jpeg",
      stats: { Clinginess: 74, Jealousy: 82, Communication: 58, Patience: 76, Overthinking: 89 } }
  ],

  // Tulis kalimat pembuka Anda sendiri di sini
  openingNotes: ["Tulis momen pertama kalian di sini.", "Lalu hal kecil yang selalu kamu ingat.", "Dan alasan kamu memilih dia."],
  dedicationLines: [
    "Aku bangga memilikimu di sisiku, saat mudah maupun sulit.",
    "Terima kasih selalu setia, saling percaya, dan memilih kita.",
    "Bersamamu, aku merasa diterima, didukung, dan dihargai.",
    "Aku ingin terus menjadi pasangan yang bisa kamu banggakan."
  ],
  dedicationPhotos: [
    "asssets/animasi/download.jpeg",
    "asssets/animasi/download (1).jpeg",
    "asssets/animasi/download (2).jpeg",
    "asssets/animasi/download (3).jpeg",
    "asssets/animasi/download (4).jpeg",
    "asssets/animasi/download (5).jpeg"
  ],

  story: [
    [
      ["asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.17 (3).jpeg", "Jujur, aku tak menyangka kamu akan sepenting ini bagiku.\nAwalnya, kita hanya sesekali berbincang, tanpa rencana apa pun."],
      ["asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.16.jpeg", "Entah bagaimana, obrolan kita makin lama.\nSatu balasan berubah jadi berjam-jam, hingga berbincang denganmu menjadi bagian dari hariku."],
      ["asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.17 (1).jpeg", "Aku cepat terbiasa dengan hadirmu.\nPesan-pesan kecilmu dan caramu selalu meluangkan waktu sebelum tidur menjadi hal yang kurindukan."],
      ["asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.17 (2).jpeg", "Aku suka karena semuanya terasa alami.\nBersamamu, aku tak perlu berpura-pura; semuanya terasa mudah."]
    ],
    [
      ["asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.17 (3).jpeg", "Suatu hari, aku sadar selalu mencarimu—di setiap notifikasi, larut malam, dan momen kecil yang ingin kubagi lebih dulu."],
      ["asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.16.jpeg", "Di antara obrolan panjang dan hal-hal sederhana, tanpa kusadari kamu menjadi orang favoritku."],
      ["asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.17 (1).jpeg", "Tak ada satu momen besar atau dramatis.\nHanya hal-hal kecil yang perlahan tumbuh menjadi sesuatu yang istimewa."],
      ["asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.17 (2).jpeg", "Yang paling kusukai dari kita: semua berjalan tanpa paksaan.\nKita terus memilih satu sama lain, lagi dan lagi."]
    ]
  ],
  memoryVideo: "asssets/story/WhatsApp Video 2026-12-25 at 00.05.25 (1).mp4",

  missions: [["Lewati masa canggung",350],["Panggilan larut malam pertama",400],["Mengenal kebiasaan satu sama lain",250],["Mengatasi kesalahpahaman",300],["Bertahan di hari-hari sulit",450],["Tumbuh bersama perlahan",210]],
  sideQuests: ["Pesan selamat malam","Daftar putar bersama","Telepon penghibur","Kabar setiap hari","Waktu berkualitas bersama"],

  letters: [
    ["Tentang Dirimu", "Dulu aku tak mengerti mengapa seseorang bisa terus menyebut orang yang sama dalam setiap percakapan—sampai aku mengenalmu. Entah bagaimana, apa pun topiknya, pikiranku selalu menemukan cara untuk mengaitkannya denganmu. Agak memalukan, sebenarnya. Orang bisa saja membahas makanan, film, kemacetan, atau apa pun, dan aku tetap berpikir, \"Ini mengingatkanku padamu.\"\n\nLebih lucu lagi, sepertinya aku tak sengaja melakukannya. Kamu sudah menjadi bagian dari caraku memandang banyak hal. Bukan dengan cara yang berlebihan—hanya saja, semuanya terasa lebih seru ketika aku tahu bisa menceritakannya kepadamu nanti."],
    ["Masa Depan Kita", "Masa depan terasa jauh lebih ringan saat aku membayangkanmu di dalamnya. Aku belum tahu seperti apa hidup kita beberapa tahun lagi, dan rasanya kita tak perlu buru-buru mencari jawabannya. Yang aku tahu, masih banyak hal yang ingin kita lakukan, tertawakan, temukan, dan kenang bersama.\n\nUntuk sekarang, itu sudah cukup. Mengetahui masih ada banyak bab yang belum kita jalani membuatku bersemangat menyambut cerita selanjutnya. Semoga, saat bab-bab itu terbuka, kamu tetap ada di sisiku."]
  ],
  favorites: [
    "asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.16.jpeg",
    "asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.17 (1).jpeg",
    "asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.17 (2).jpeg",
    "asssets/sayang/WhatsApp Image 2026-12-25 at 00.07.17 (3).jpeg"
  ],

  // File MP3 playlist disimpan di folder audio/lagu
  songs: [
    ["Wajahmu Mengalihkan Duniaku", "audio/lagu/Afgan - Wajahmu Mengalihkan Duniaku (Official MusicVideo) [Z_17woj3JNE].mp3", "3:12"],
    ["Lesung Pipi", "audio/lagu/Raim Laode - Lesung Pipi ( video lirik official ) [mJE0ROBWPvY].mp3", "3:46"],
    ["Teh Hijau", "audio/lagu/Teh Hijau Tulus Lirik [WcvjQE_jmuk].mp3", "3:32"]
  ],

  ending: ["So, if you're up for it", "Let's keep unlocking new chapters together", "We made it this far!"]
};
