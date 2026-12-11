export type GuideSection = { heading: string; body: string[] };
export type Guide = {
  slug: string;
  title: string;
  short: string;
  keywords: string;
  toolSlug: string;
  toolName: string;
  intro: string;
  sections: GuideSection[];
};

export const guides: Guide[] = [
  {
    slug: "how-to-decode-a-jwt",
    title: "Cara Decode JWT (JSON Web Token)",
    short: "Apa itu JWT, cara membaca header dan payload-nya, dan cara memeriksa apakah token sudah kedaluwarsa.",
    keywords: "cara decode jwt, jwt decoder, json web token dijelaskan, jwt payload, decode jwt online",
    toolSlug: "jwt-decoder",
    toolName: "Decoder JWT",
    intro:
      "JSON Web Token (JWT) adalah cara ringkas dan aman-URL untuk menyampaikan klaim antara dua pihak — paling umum, server memberi tahu browser Anda siapa Anda setelah Anda login. Token ini terlihat seperti tiga blok huruf acak yang dipisah titik, tapi dua blok pertama hanyalah JSON yang di-encode Base64. Siapa pun bisa men-decode-nya; hanya server yang bisa memverifikasi tanda tangannya.",
    sections: [
      {
        heading: "Tiga bagian JWT",
        body: [
          "Header — objek JSON yang menyebutkan algoritma penandatanganan (alg, biasanya HS256 atau RS256) dan jenis token (typ: JWT).",
          "Payload — klaimnya: token ini untuk siapa (sub), siapa yang menerbitkannya (iss), kapan diterbitkan (iat), dan kapan kedaluwarsa (exp). Payload juga bisa membawa klaim kustom seperti peran atau izin.",
          "Signature — hash dari header + payload yang dibuat dengan secret key (HS256) atau private key (RS256). Inilah yang membuktikan token tidak diubah.",
        ],
      },
      {
        heading: "Cara decode JWT langkah demi langkah",
        body: [
          "1. Salin token lengkap — ketiga bagian yang dipisah titik.",
          "2. Tempel ke decoder JWT. Header dan payload di-decode secara lokal di browser Anda.",
          "3. Baca klaim exp dan konversi dari timestamp Unix ke tanggal. Kalau sudah lewat, token kedaluwarsa dan server harus menolaknya.",
          "4. Periksa klaim alg. Token dengan alg: none tidak ditandatangani dan tidak boleh dipercaya di production.",
        ],
      },
      {
        heading: "Decode bukan verifikasi",
        body: [
          "Decoding hanya membaca token. Verifikasi menghitung ulang tanda tangan dengan secret atau public key dan menolak token yang sudah diubah. API Anda harus selalu memverifikasi; decoding hanya untuk debugging.",
          "Jangan pernah menaruh secret, password, atau data pribadi sensitif di payload JWT — siapa pun yang memegang token bisa membacanya. Perlakukan JWT seperti password: kalau bocor, token bisa dipakai sampai kedaluwarsa, jadi buat masa berlaku singkat dan dukung pencabutan (revocation).",
        ],
      },
      {
        heading: "Masalah JWT yang umum",
        body: [
          "“Invalid signature” biasanya berarti secret atau key di server tidak cocok dengan yang dipakai untuk menandatangani token, atau token tersalin dengan karakter yang hilang.",
          "“Token expired” berarti exp sudah lewat. Solusinya login lagi untuk mendapat token baru, atau memakai alur refresh token.",
          "Token yang berfungsi lokal tapi gagal di production sering menunjuk ke secret yang berbeda antar environment, atau jam server yang tidak sinkron — periksa apakah jam server sudah diselaraskan.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-mx-records",
    title: "Cara Cek MX Record (dan Memperbaiki Email yang Tidak Masuk)",
    short: "Apa itu MX record, cara mencarinya, dan apa yang harus dilakukan saat email berhenti masuk.",
    keywords: "cara cek mx record, mx record lookup, email tidak masuk, mx record dijelaskan, cek mx record",
    toolSlug: "mx-record-check",
    toolName: "Pemeriksa MX Record",
    intro:
      "Saat seseorang mengirim email ke Anda, server mail mereka mencari MX record (mail exchange) domain Anda untuk menemukan server mana yang harus menerimanya. Kalau record itu hilang, salah, atau mengarah ke server yang mati, email Anda terpental atau lenyap. Memeriksa MX record adalah langkah pertama di hampir setiap penyelidikan “saya tidak menerima email”.",
    sections: [
      {
        heading: "Seperti apa MX record itu",
        body: [
          "Setiap MX record punya prioritas (angka) dan hostname server mail. Pengirim mencoba prioritas terendah dulu — contohnya, 10 mail.example.com — dan beralih ke angka yang lebih tinggi seperti 20 atau 30 kalau server itu tidak bisa dijangkau.",
          "Satu domain bisa punya beberapa MX record untuk redundansi. Google Workspace, misalnya, memublikasikan lima: aspmx.l.google.com di prioritas 1 dan empat server alt di 5, 10, 10, dan 10.",
        ],
      },
      {
        heading: "Cara cek MX record langkah demi langkah",
        body: [
          "1. Masukkan domain Anda di tool pencari MX — tanpa @ atau alamat email, cukup domainnya.",
          "2. Pastikan minimal ada satu MX record. Kalau tidak ada sama sekali, domain tidak bisa menerima email.",
          "3. Periksa prioritasnya sesuai dengan yang disuruh penyedia Anda, dan pastikan hostname-nya tidak ada salah ketik.",
          "4. Periksa juga SPF dan DMARC: SPF mendaftar server mana yang boleh mengirim email untuk domain Anda, dan DMARC memberi tahu penerima apa yang harus dilakukan saat pemeriksaan gagal. SPF yang hilang adalah penyebab paling umum email sah masuk spam.",
        ],
      },
      {
        heading: "Masalah MX yang umum dan solusinya",
        body: [
          "Tidak ada MX record: tambahkan di penyedia DNS Anda persis seperti yang ditentukan penyedia mail Anda, lalu tunggu propagasi — perubahan DNS bisa memakan waktu beberapa menit sampai beberapa jam tergantung TTL.",
          "Prioritas salah: kalau server cadangan punya angka lebih rendah daripada server utama, email masuk ke server cadangan dulu. Angka yang lebih rendah menang.",
          "Record lama tertinggal setelah ganti penyedia: hapus MX record penyedia lama, atau email masih bisa masuk ke inbox lama.",
          "Email berfungsi untuk sebagian pengirim tapi tidak untuk yang lain: biasanya masalah propagasi atau caching. Periksa record dari resolver publik dan bandingkan dengan yang ditampilkan panel DNS Anda.",
        ],
      },
      {
        heading: "MX, SPF, DKIM, dan DMARC — gambaran lengkapnya",
        body: [
          "MX mengontrol ke mana email masuk. SPF dan DKIM mengautentikasi email keluar, dan DMARC mengikat semuanya dengan sebuah kebijakan. Untuk pengiriman yang andal, Anda butuh keempatnya: MX record yang benar, record SPF yang mendaftar pengirim Anda, penandatanganan DKIM, dan record DMARC (mulai dengan p=none untuk memantau, lalu naik ke quarantine atau reject).",
        ],
      },
    ],
  },
  {
    slug: "cron-expression-examples",
    title: "Contoh Ekspresi Cron: Jadwal Sehari-hari Dijelaskan",
    short: "Sintaks cron dijelaskan dengan contoh praktis — harian, mingguan, bulanan, dan setiap beberapa menit.",
    keywords: "contoh cron expression, contoh jadwal cron, sintaks cron dijelaskan, contoh crontab, cron indonesia",
    toolSlug: "cron-expression-generator",
    toolName: "Generator Ekspresi Cron",
    intro:
      "Ekspresi cron adalah lima field — menit, jam, tanggal, bulan, hari — yang menjelaskan kapan sebuah job berjalan. Begitu Anda bisa membaca lima field itu, Anda bisa membaca jadwal apa pun. Panduan ini menjelaskan sintaksnya dan memberi contoh siap salin untuk jadwal yang paling sering dipakai.",
    sections: [
      {
        heading: "Lima field cron",
        body: [
          "Menit (0–59), jam (0–23), tanggal (1–31), bulan (1–12), hari (0–7, di mana 0 dan 7 sama-sama Minggu).",
          "Tanda bintang (*) berarti “setiap”. Garis miring mengatur langkah: */15 di field menit berarti setiap 15 menit. Koma mendaftar nilai (1,15), dan tanda hubung mengatur rentang (1-5 untuk Senin sampai Jumat).",
          "Baca ekspresi dari kiri ke kanan: 0 9 * * 1-5 adalah “menit 0, jam 9, setiap tanggal, setiap bulan, hari kerja 1 sampai 5” — setiap hari kerja pukul 09:00.",
        ],
      },
      {
        heading: "Contoh siap salin",
        body: [
          "Setiap hari tengah malam: 0 0 * * *",
          "Setiap hari kerja pukul 09:00: 0 9 * * 1-5",
          "Setiap 15 menit: */15 * * * *",
          "Setiap jam tepat: 0 * * * *",
          "Tanggal 1 setiap bulan pukul 03:30: 30 3 1 * *",
          "Setiap Minggu pukul 22:00: 0 22 * * 0",
          "Dua kali sehari, 08:00 dan 20:00: 0 8,20 * * *",
          "Setiap 6 jam: 0 */6 * * *",
        ],
      },
      {
        heading: "Kesalahan yang harus dihindari",
        body: [
          "Tanggal DAN hari bersamaan: di cron standar, kalau keduanya dibatasi, job berjalan saat salah satunya cocok — bukan keduanya. Biarkan salah satunya * kecuali Anda tahu perilaku implementasi cron Anda.",
          "Zona waktu: cron berjalan dalam zona waktu server, bukan zona waktu Anda. Job yang disetel pukul 09:00 di server UTC berjalan pada waktu lokal yang berbeda dari yang Anda kira — selalu konfirmasi zona waktu server, terutama dekat tengah malam dan saat pergantian daylight saving.",
          "Job terlalu sering: */1 * * * * berjalan setiap menit. Pastikan job selesai sebelum jadwal berikutnya dimulai, atau job yang tumpang tindih akan menumpuk.",
          "Lupa field tahun: cron standar tidak punya field tahun. Untuk job setahun sekali, pakai bulan dan tanggal spesifik, seperti 0 0 1 1 * untuk Tahun Baru.",
        ],
      },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
