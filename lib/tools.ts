export type Category = {
  slug: string;
  name: string;
  blurb: string;
};

export type Tool = {
  slug: string;
  name: string;
  short: string;
  category: string;
  keywords: string;
  intro: string;
  howTo: string[];
  example: { input: string; output: string };
  faq: { q: string; a: string }[];
};

export const SITE = "https://indotechx.biz.id";

export const categories: Category[] = [
  { slug: "encoding", name: "Tool Encoding", blurb: "Encode dan decode teks untuk URL, API, dan transfer data." },
  { slug: "developer", name: "Tool Developer", blurb: "Utilitas sehari-hari untuk membangun, menguji, dan men-debug software." },
  { slug: "generator", name: "Tool Generator", blurb: "Buat identifier, hash, dan kode dalam satu klik." },
  { slug: "text", name: "Tool Teks", blurb: "Tulis, pratinjau, dan ubah teks tanpa menginstal apa pun." },
  { slug: "image", name: "Tool Gambar", blurb: "Konversi gambar langsung di browser Anda — file tidak pernah keluar dari perangkat Anda." },
];

const privacyFaq = {
  q: "Apakah data saya diunggah ke server?",
  a: "Tidak. Tool ini berjalan sepenuhnya di browser Anda menggunakan JavaScript. Input Anda tidak pernah dikirim ke IndoTechX atau pihak ketiga mana pun.",
};

export const tools: Tool[] = [
  {
    slug: "base64-encoder",
    name: "Encoder / Decoder Base64",
    short: "Encode teks ke Base64 atau decode Base64 kembali ke teks, dengan dukungan Unicode penuh.",
    category: "encoding",
    keywords: "base64 encode, base64 decode, konverter base64 online, encode base64",
    intro:
      "Base64 mengubah data biner dan teks menjadi string ASCII yang aman untuk dikirim lewat email, JSON, URL, dan API. Encoder dan decoder Base64 gratis ini menangani Unicode dengan benar, jadi emoji dan teks non-Inggris tetap utuh setelah dikonversi bolak-balik.",
    howTo: ["Tempel atau ketik teks Anda di kotak input.", "Pilih Encode atau Decode — hasilnya langsung diperbarui.", "Salin output dengan satu klik."],
    example: { input: "Halo, IndoTechX!", output: "SGFsbywgSW5kb1RlY2hYIQ==" },
    faq: [
      { q: "Base64 dipakai untuk apa?", a: "Menyematkan gambar di HTML/CSS, mengirim data biner dalam JSON, header HTTP Basic Auth, dan menyimpan data di sistem yang hanya menerima teks." },
      { q: "Apakah Base64 itu enkripsi?", a: "Bukan. Base64 adalah encoding, bukan enkripsi — siapa pun bisa men-decode-nya. Jangan pernah menggunakannya untuk menyembunyikan rahasia." },
      privacyFaq,
    ],
  },
  {
    slug: "url-encoder",
    name: "Encoder / Decoder URL",
    short: "Encode URL dan query string dengan percent-encoding, atau decode kembali ke teks yang mudah dibaca.",
    category: "encoding",
    keywords: "url encode, url decode, percent encoding online, encode url",
    intro:
      "Spasi, ampersand, dan karakter khusus lainnya merusak URL kalau tidak di-percent-encode. Tool ini meng-encode URL lengkap atau satu komponen saja, dan men-decode string yang sudah di-percent-encode kembali ke teks biasa.",
    howTo: ["Tempel URL atau teks yang ingin Anda konversi.", "Pilih Encode atau Decode, dan mode komponen untuk nilai query.", "Salin hasilnya ke link, panggilan API, atau kode Anda."],
    example: { input: "halo dunia & teman", output: "halo%20dunia%20%26%20teman" },
    faq: [
      { q: "Kapan saya harus memakai mode komponen?", a: "Pakai mode komponen untuk satu nilai query string, di mana karakter seperti & dan = harus di-encode. Pakai mode URL lengkap saat meng-encode alamat utuh." },
      { q: "Kenapa spasi kadang tampil sebagai +?", a: "Di query string, + adalah encoding lama untuk spasi. Percent-encoding memakai %20, yang berfungsi di semua bagian URL." },
      privacyFaq,
    ],
  },
  {
    slug: "uuid-generator",
    name: "Generator UUID",
    short: "Buat UUID versi 4 acak dalam jumlah banyak, memakai sumber acak yang aman dari browser Anda.",
    category: "generator",
    keywords: "uuid generator, guid generator, uuid v4 online, buat uuid",
    intro:
      "UUID (universally unique identifier) adalah nilai 128-bit yang dipakai sebagai kunci database, ID request, atau nama file. Generator ini membuat UUID versi 4 yang acak secara kriptografis — satu per satu atau sekaligus banyak.",
    howTo: ["Pilih berapa banyak UUID yang Anda butuhkan.", "Klik Buat baru untuk batch yang baru.", "Salin satu, atau salin seluruh daftar."],
    example: { input: "Buat 1 UUID", output: "3f9c2a1e-7b4d-4e8a-9c1f-2d5a6b7e8f90" },
    faq: [
      { q: "Apakah UUID ini benar-benar unik?", a: "UUID versi 4 punya 122 bit acak, jadi kemungkinan bentrok sangat kecil secara praktis." },
      { q: "Apa bedanya UUID dan GUID?", a: "Formatnya sama. GUID adalah nama Microsoft untuk UUID." },
      privacyFaq,
    ],
  },
  {
    slug: "hash-generator",
    name: "Generator Hash",
    short: "Hitung hash MD5, SHA-1, SHA-256, SHA-384, dan SHA-512 dari teks apa pun secara instan.",
    category: "generator",
    keywords: "hash generator, sha256 online, md5 generator, sha512, buat hash",
    intro:
      "Fungsi hash mengubah input apa pun menjadi sidik jari dengan panjang tetap. Pakai tool ini untuk memverifikasi checksum file, membandingkan nilai, atau melihat bagaimana SHA-256 dan algoritma lain merepresentasikan teks Anda.",
    howTo: ["Ketik atau tempel teks Anda.", "Kelima hash diperbarui saat Anda mengetik.", "Salin hash yang Anda butuhkan."],
    example: { input: "indotechx", output: "SHA-256: dihitung instan di browser Anda" },
    faq: [
      { q: "Bisakah hash dibalik?", a: "Tidak. Hash bersifat satu arah. Satu-satunya cara kembali adalah menebak input lalu membandingkan hash-nya." },
      { q: "Apakah saya harus memakai MD5 atau SHA-1 untuk keamanan?", a: "Tidak — keduanya sudah tidak aman untuk keperluan keamanan. Pakai SHA-256 atau yang lebih kuat, dan hash password khusus seperti bcrypt atau Argon2 untuk password." },
      privacyFaq,
    ],
  },
  {
    slug: "regex-tester",
    name: "Penguji Regex",
    short: "Uji regular expression terhadap contoh teks dengan penyorotan kecocokan secara langsung.",
    category: "developer",
    keywords: "regex tester, regular expression tester online, regex checker, tes regex",
    intro:
      "Tulis regular expression, tambah flag, dan lihat setiap kecocokan tersorot di teks uji Anda saat mengetik — termasuk capture group. Cocok untuk memvalidasi email, mengekstrak angka, atau membersihkan data.",
    howTo: ["Masukkan pola dan flag Anda (g, i, m, s).", "Tempel teks yang ingin Anda uji.", "Kecocokan tersorot langsung; detail grup ditampilkan di bawah."],
    example: { input: "Pola: \\d+  ·  Teks: pesanan 1234 dikirim", output: "Cocok: 1234" },
    faq: [
      { q: "Regex flavor apa yang dipakai di sini?", a: "RegExp bawaan JavaScript — sama seperti yang dipakai di browser dan Node.js." },
      { q: "Apa arti flag-nya?", a: "g mencari semua kecocokan, i mengabaikan huruf besar-kecil, m membuat ^ dan $ cocok dengan batas baris, dan s membuat . cocok dengan baris baru." },
      privacyFaq,
    ],
  },
  {
    slug: "qr-code-generator",
    name: "Generator Kode QR",
    short: "Ubah link atau teks apa pun menjadi kode QR PNG yang bisa diunduh — tanpa watermark, tanpa daftar.",
    category: "generator",
    keywords: "qr code generator, kode qr gratis, buat qr code online, qr generator",
    intro:
      "Buat kode QR untuk situs web, detail Wi-Fi, info kontak, atau teks biasa. Pilih ukuran dan level koreksi error, lalu unduh PNG yang tajam dan siap dicetak atau dibagikan.",
    howTo: ["Masukkan URL atau teks apa pun.", "Sesuaikan ukuran dan koreksi error bila perlu.", "Unduh PNG-nya."],
    example: { input: "https://indotechx.biz.id", output: "Gambar kode QR yang bisa dipindai (PNG)" },
    faq: [
      { q: "Apakah kode QR ini kedaluwarsa?", a: "Tidak. Datanya di-encode langsung di dalam gambar, jadi kodenya berfungsi selamanya tanpa akun atau pelacakan." },
      { q: "Level koreksi error mana yang harus saya pilih?", a: "M adalah pilihan default yang bagus. Pilih Q atau H kalau kodenya akan dicetak kecil, rusak, atau sebagian tertutup logo." },
      privacyFaq,
    ],
  },
  {
    slug: "markdown-editor",
    name: "Editor Markdown",
    short: "Tulis Markdown dengan pratinjau langsung, lalu salin HTML-nya atau unduh file .md.",
    category: "text",
    keywords: "markdown editor online, markdown preview, editor md, edit markdown",
    intro:
      "Buat draf README, postingan blog, dan dokumentasi dengan pratinjau langsung berdampingan. Mendukung heading, tebal, miring, link, gambar, daftar, blok kode, blockquote, dan tabel.",
    howTo: ["Tulis Markdown di sebelah kiri.", "Lihat pratinjau hasil render di sebelah kanan.", "Salin HTML-nya atau unduh file .md."],
    example: { input: "# Halo\n\nIni **tebal**.", output: "Heading dan paragraf yang sudah di-render" },
    faq: [
      { q: "Apakah mendukung tabel dan blok kode?", a: "Ya — tabel gaya GitHub dan blok kode dengan tiga backtick didukung." },
      { q: "Apakah dokumen saya disimpan di mana pun?", a: "Tidak. Semuanya tetap di tab browser Anda. Unduh file .md untuk menyimpan pekerjaan Anda." },
      privacyFaq,
    ],
  },
  {
    slug: "image-converter",
    name: "Konverter Gambar",
    short: "Konversi gambar PNG, JPG, dan WebP di browser Anda — tanpa unggah, tanpa watermark.",
    category: "image",
    keywords: "image converter, png ke jpg, jpg ke png, konverter webp online, ubah format gambar",
    intro:
      "Konversi gambar antara PNG, JPEG, dan WebP, atur kualitas, dan ubah ukuran bila perlu — semuanya lokal dengan Canvas API. Foto Anda tidak pernah diunggah, jadi aman juga untuk gambar pribadi.",
    howTo: ["Seret gambar atau klik untuk memilih.", "Pilih format output, kualitas, dan lebar opsional.", "Unduh file hasil konversi."],
    example: { input: "foto.png (2,4 MB)", output: "foto.webp — biasanya jauh lebih kecil" },
    faq: [
      { q: "Format mana yang harus saya pilih?", a: "WebP menghasilkan file paling kecil untuk web, JPEG cocok untuk foto, dan PNG paling baik untuk grafis dengan transparansi atau tepi yang tajam." },
      { q: "Apakah gambar saya diunggah?", a: "Tidak. Konversi terjadi di perangkat Anda dengan Canvas API. Tidak ada yang keluar dari browser Anda." },
      privacyFaq,
    ],
  },
  {
    slug: "word-counter", name: "Penghitung Kata", category: "text",
    short: "Hitung kata, karakter, kalimat, dan waktu baca saat Anda mengetik.",
    keywords: "word counter, penghitung kata, hitung kata online, hitung karakter",
    intro: "Baik Anda memangkas esai ke batas kata atau memeriksa meta description, penghitung kata ini diperbarui instan: kata, karakter dengan dan tanpa spasi, kalimat, paragraf, dan estimasi waktu baca.",
    howTo: ["Tempel atau ketik teks Anda.", "Hitungan diperbarui langsung saat Anda mengedit.", "Periksa waktu baca sebelum Anda mempublikasikan."],
    example: { input: "Tool gratis. Tanpa ribet.", output: "4 kata · 25 karakter" },
    faq: [
      { q: "Bagaimana waktu baca diestimasi?", a: "Dengan kecepatan baca rata-rata orang dewasa sekitar 200 kata per menit." },
      { q: "Apakah kata berstrip dihitung satu atau dua?", a: "Kata dipisah berdasarkan spasi, jadi kata majemuk berstrip dihitung satu kata — sama seperti kebanyakan pengolah kata." },
      privacyFaq,
    ],
  },
  {
    slug: "text-case-converter", name: "Pengubah Format Huruf", category: "text",
    short: "Ubah teks ke HURUF BESAR, huruf kecil, Title Case, camelCase, snake_case, dan lainnya.",
    keywords: "case converter, huruf besar ke kecil, title case converter, camelcase, ubah huruf",
    intro: "Perbaiki kecelakaan caps-lock, format heading, atau ubah frasa menjadi nama variabel. Konversi antara huruf besar, huruf kecil, title, kalimat, camelCase, PascalCase, snake_case, kebab-case, dan CONSTANT_CASE dalam satu klik.",
    howTo: ["Tempel teks Anda.", "Semua format huruf langsung muncul.", "Salin format yang Anda butuhkan."],
    example: { input: "tool online gratis", output: "Tool Online Gratis · toolOnlineGratis · tool_online_gratis" },
    faq: [
      { q: "Format huruf mana yang harus saya pakai untuk nama variabel?", a: "camelCase di JavaScript dan Java, snake_case di Python dan database, PascalCase untuk class dan komponen, kebab-case untuk URL dan class CSS." },
      { q: "Apakah title case mengkapitalisasi kata kecil seperti 'dan'?", a: "Konverter ini mengkapitalisasi setiap kata, yang cocok untuk heading dan judul. Sesuaikan kata sandang secara manual kalau panduan gaya Anda mengharuskannya." },
      privacyFaq,
    ],
  },
  {
    slug: "html-entity-encoder", name: "Encoder / Decoder Entitas HTML", category: "encoding",
    short: "Encode karakter khusus menjadi entitas HTML atau decode entitas kembali ke teks.",
    keywords: "html entity encode, html entities decoder, escape html online, entitas html",
    intro: "Karakter seperti <, >, &, dan tanda kutip punya arti khusus di HTML. Encode mereka sebagai entitas (&lt;, &amp;, &#39;) untuk menampilkan kode dengan aman, atau decode entitas kembali ke teks yang mudah dibaca.",
    howTo: ["Tempel teks atau HTML Anda.", "Pilih Encode atau Decode.", "Salin hasil konversinya."],
    example: { input: "<p>Tom & Jerry</p>", output: "&lt;p&gt;Tom &amp; Jerry&lt;/p&gt;" },
    faq: [
      { q: "Kapan saya butuh entitas HTML?", a: "Saat menampilkan contoh kode, input pengguna, atau simbol seperti © dan — di dalam HTML tanpa browser menafsirkannya sebagai markup." },
      { q: "Entitas bernama atau numerik?", a: "Keduanya berfungsi. Entitas bernama (&copy;) mudah dibaca; entitas numerik (&#169;) mencakup semua karakter. Tool ini bisa menghasilkan keduanya." },
      privacyFaq,
    ],
  },
  {
    slug: "html-formatter", name: "Formatter HTML", category: "developer",
    short: "Rapikan HTML yang berantakan dengan indentasi yang bersih, langsung di browser Anda.",
    keywords: "html formatter, html beautifier, format html online, rapikan html",
    intro: "HTML yang di-minify atau indentasinya buruk sangat menyakitkan untuk dibaca. Tempel di sini untuk mendapatkan markup yang rapi dan terindentasi konsisten, sehingga bisa Anda debug dan edit.",
    howTo: ["Tempel HTML Anda.", "Output yang diformat langsung muncul.", "Salin kembali ke proyek Anda."],
    example: { input: "<div><p>Halo</p></div>", output: "<div>\n  <p>Halo</p>\n</div>" },
    faq: [
      { q: "Apakah formatting mengubah cara halaman saya tampil?", a: "Indentasi menambah spasi antar elemen blok, yang diabaikan browser. Elemen inline bisa mendapat celah kecil, jadi periksa layout inline yang rapat setelah formatting." },
      { q: "Apakah ini memvalidasi HTML saya?", a: "Tidak — ini hanya mengindentasi. Pakai dev tools browser atau validator untuk menemukan tag yang tidak tertutup." },
      privacyFaq,
    ],
  },
  {
    slug: "css-minifier", name: "Minifier CSS", category: "developer",
    short: "Minify CSS dengan menghapus komentar dan spasi untuk memperkecil ukuran file.",
    keywords: "css minifier, minify css online, kompres css, perkecil css",
    intro: "CSS yang lebih kecil dimuat lebih cepat. Minifier ini menghapus komentar, spasi yang tidak perlu, dan titik koma terakhir, serta menunjukkan berapa byte yang Anda hemat.",
    howTo: ["Tempel CSS Anda.", "Lihat output yang di-minify dan penghematan ukurannya.", "Salin atau unduh hasilnya."],
    example: { input: "body { color: #ffffff; }", output: "body{color:#fff}" },
    faq: [
      { q: "Apakah CSS yang di-minify aman dipakai di production?", a: "Ya — minifikasi hanya menghapus karakter yang diabaikan browser. Simpan file asli untuk diedit dan kirim yang sudah di-minify." },
      { q: "Seberapa kecil CSS saya nantinya?", a: "Biasanya 15–30% lebih kecil hanya dari spasi dan komentar, sebelum kompresi gzip mengecilkannya lebih jauh." },
      privacyFaq,
    ],
  },
  {
    slug: "javascript-minifier", name: "Minifier JavaScript", category: "developer",
    short: "Minify JavaScript dengan menghapus komentar dan spasi berlebih.",
    keywords: "javascript minifier, minify js online, kompres javascript, perkecil js",
    intro: "Hapus komentar dan spasi yang tidak perlu dari JavaScript untuk mengurangi ukuran unduhan. String literal dipertahankan persis, dan tool ini melaporkan penghematan byte Anda.",
    howTo: ["Tempel JavaScript Anda.", "Tinjau output yang di-minify.", "Uji dulu, lalu salin ke production."],
    example: { input: "// sapa\nfunction hi() { return 'halo'; }", output: "function hi(){return'halo';}" },
    faq: [
      { q: "Apakah ini mengganti nama variabel seperti Uglify atau Terser?", a: "Tidak. Ini hanya menghapus komentar dan spasi, yang lebih aman untuk pemakaian cepat tapi kurang agresif daripada minifier bundler penuh." },
      { q: "Apakah saya harus menguji kode yang di-minify sebelum deploy?", a: "Selalu. Jalankan aplikasi atau pengujian Anda sekali dengan file yang di-minify, terutama kalau kode aslinya mengandalkan penyisipan titik koma otomatis." },
      privacyFaq,
    ],
  },
  {
    slug: "json-formatter", name: "Formatter & Validator JSON", category: "developer",
    short: "Format, validasi, dan minify JSON dengan pesan error yang jelas.",
    keywords: "json formatter, json validator, pretty print json, json beautifier, format json",
    intro: "Tempel JSON mentah dari API atau file log untuk mencetaknya dengan indentasi yang rapi, memvalidasi sintaksnya, atau meng-minify-nya kembali ke satu baris. Error menunjuk Anda ke masalahnya.",
    howTo: ["Tempel JSON Anda.", "Pilih ukuran indent, atau Minify.", "Salin hasil yang diformat."],
    example: { input: "{\"name\":\"IndoTechX\",\"free\":true}", output: "{\n  \"name\": \"IndoTechX\",\n  \"free\": true\n}" },
    faq: [
      { q: "Kenapa JSON saya gagal divalidasi?", a: "Penyebab umum: koma di akhir, tanda kutip tunggal bukan ganda, kunci tanpa kutip, dan komentar — semuanya tidak diizinkan JSON." },
      { q: "Apakah JSON saya diunggah ke mana pun?", a: "Tidak. Parsing terjadi di browser Anda, jadi respons API berisi data sensitif tetap di perangkat Anda." },
      privacyFaq,
    ],
  },
  {
    slug: "json-to-csv", name: "Konverter JSON ke CSV", category: "developer",
    short: "Konversi array JSON berisi objek menjadi file CSV yang bisa diunduh.",
    keywords: "json to csv, convert json to csv online, json csv converter, json ke csv",
    intro: "Ubah respons API dan data hasil ekspor menjadi CSV yang siap dibuka di spreadsheet. Tempel array JSON berisi objek dan unduh CSV dengan header yang diambil dari semua kunci yang ditemukan.",
    howTo: ["Tempel array JSON seperti [{\"name\":\"Ana\",\"age\":30}].", "Pratinjau tabelnya.", "Unduh file .csv."],
    example: { input: "[{\"name\":\"Ana\",\"age\":30}]", output: "name,age\nAna,30" },
    faq: [
      { q: "Bagaimana kalau objek punya kunci yang berbeda?", a: "CSV mencakup gabungan semua kunci sebagai kolom; nilai yang hilang dibiarkan kosong." },
      { q: "Bagaimana objek bersarang ditangani?", a: "Objek dan array bersarang ditulis sebagai teks JSON di dalam sel, dengan tanda kutip yang benar untuk aplikasi spreadsheet." },
      privacyFaq,
    ],
  },
  {
    slug: "unix-timestamp-converter", name: "Konverter Timestamp Unix", category: "developer",
    short: "Konversi timestamp Unix ke tanggal dan tanggal kembali ke timestamp.",
    keywords: "unix timestamp converter, epoch converter, timestamp ke tanggal, konverter timestamp",
    intro: "Waktu Unix menghitung detik sejak 1 Januari 1970 UTC. Konversi timestamp apa pun ke tanggal yang mudah dibaca dalam UTC dan zona waktu lokal Anda, atau pilih tanggal untuk mendapatkan timestamp-nya — dalam detik atau milidetik.",
    howTo: ["Lihat timestamp saat ini berdetak secara live.", "Tempel timestamp untuk mengonversinya, atau pilih tanggal.", "Salin nilai yang Anda butuhkan."],
    example: { input: "1700000000", output: "2023-11-14T22:13:20.000Z" },
    faq: [
      { q: "Detik atau milidetik?", a: "Timestamp Unix secara tradisional memakai detik (10 digit saat ini). JavaScript memakai milidetik (13 digit). Tool ini mendeteksi keduanya otomatis." },
      { q: "Apa itu masalah tahun 2038?", a: "Timestamp 32-bit bertanda meluap pada Januari 2038. Sistem 64-bit modern tidak terpengaruh." },
      privacyFaq,
    ],
  },
  {
    slug: "color-picker", name: "Pemilih Warna", category: "image",
    short: "Pilih warna dan dapatkan nilai HEX, RGB, dan HSL plus nuansa yang cocok.",
    keywords: "color picker, hex ke rgb, rgb ke hex, hsl converter, pilih warna",
    intro: "Pilih warna apa pun secara visual atau ketik nilai HEX untuk mendapatkan padanan RGB dan HSL, deretan nuansa yang lebih terang dan lebih gelap, serta salinan sekali klik untuk CSS Anda.",
    howTo: ["Klik swatch atau ketik kode HEX.", "Baca nilai HEX, RGB, dan HSL.", "Klik nuansa apa pun untuk menyalinnya."],
    example: { input: "#1d4ed8", output: "rgb(29, 78, 216) · hsl(224, 76%, 48%)" },
    faq: [
      { q: "HEX, RGB, atau HSL — mana yang harus saya pakai di CSS?", a: "HEX ringkas untuk warna tetap, RGB cocok untuk transparansi dengan rgba(), dan HSL paling mudah untuk membuat skala nuansa dengan menyesuaikan lightness." },
      { q: "Apakah nuansanya dibuat dari warna saya?", a: "Ya — nuansa mempertahankan hue dan saturasi yang sama sambil menaikkan dan menurunkan lightness." },
      privacyFaq,
    ],
  },
  {
    slug: "password-generator", name: "Generator Password", category: "generator",
    short: "Buat password acak yang kuat dengan sumber acak aman dari browser Anda.",
    keywords: "password generator, password kuat, generator password acak, buat password",
    intro: "Buat password yang kuat dan unik memakai keacakan yang aman secara kriptografis dari browser Anda. Atur panjang dan set karakter, buat beberapa sekaligus, dan lihat estimasi kekuatannya dalam bit entropi.",
    howTo: ["Atur panjang dan jenis karakter.", "Buat sekumpulan password.", "Salin satu ke password manager Anda."],
    example: { input: "16 karakter, semua set", output: "Password acak seperti X7!qP2#mZ9$vL4&k" },
    faq: [
      { q: "Apakah password ini benar-benar acak?", a: "Ya — memakai crypto.getRandomValues, sumber aman yang sama dipakai browser untuk kunci, bukan Math.random." },
      { q: "Seberapa panjang seharusnya password saya?", a: "Minimal 12 karakter untuk akun penting, 16 atau lebih bila diizinkan, dan unik untuk setiap situs. Password manager membuat ini mudah." },
      privacyFaq,
    ],
  },
  {
    slug: "jwt-decoder", name: "Decoder JWT", category: "developer",
    short: "Decode header dan payload JSON Web Token dan periksa masa berlakunya.",
    keywords: "jwt decoder, decode jwt online, json web token debugger, decoder jwt",
    intro: "Tempel JSON Web Token untuk memeriksa klaim header dan payload-nya — issuer, subject, issued-at, dan expiry — yang di-decode secara lokal. Token Anda tidak pernah dikirim ke server, yang penting karena token adalah kredensial.",
    howTo: ["Tempel JWT lengkap (tiga bagian yang dipisah titik).", "Baca header dan payload yang sudah di-decode.", "Periksa status kedaluwarsa sebelum men-debug lebih lanjut."],
    example: { input: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.…", output: "{\"alg\":\"HS256\",\"typ\":\"JWT\"} + klaim payload" },
    faq: [
      { q: "Apakah decoding memverifikasi tanda tangan?", a: "Tidak. Siapa pun bisa men-decode payload JWT — verifikasi butuh secret atau public key dan terjadi di server Anda. Jangan pernah menaruh secret di payload JWT." },
      { q: "Apakah aman menempel token saya di sini?", a: "Decoder ini berjalan sepenuhnya di browser Anda dan tidak mengirim apa pun ke mana pun. Meski begitu, perlakukan token seperti password dan hindari menempel token production ke situs yang tidak Anda percaya." },
      privacyFaq,
    ],
  },
  {
    slug: "mx-record-check", name: "Pemeriksa MX Record", category: "developer",
    short: "Cari MX record, server mail, SPF, dan DMARC sebuah domain.",
    keywords: "mx record check, mx lookup, cek mx record, mail server lookup, cek spf dmarc",
    intro: "MX record memberi tahu internet server mail mana yang menerima email untuk sebuah domain. Masukkan domain apa pun untuk melihat MX record-nya yang diurutkan berdasarkan prioritas, plus record SPF dan DMARC — hal pertama yang diperiksa saat email berhenti masuk atau mendarat di spam.",
    howTo: ["Masukkan domain, contohnya gmail.com.", "Klik Periksa MX Record.", "Tinjau server mail berdasarkan prioritas, plus status SPF dan DMARC."],
    example: { input: "gmail.com", output: "5 gmail-smtp-in.l.google.com · 10 alt1.gmail-smtp-in.l.google.com · …" },
    faq: [
      { q: "Apa arti prioritas MX?", a: "Angka yang lebih rendah dicoba lebih dulu. Pengirim mengirim ke server mail prioritas terendah yang tersedia dan beralih ke angka yang lebih tinggi kalau server itu tidak bisa dijangkau." },
      { q: "Kenapa domain saya tidak menunjukkan MX record?", a: "Entah domain itu tidak bisa menerima email, atau record-nya baru saja ditambahkan dan belum terpropagasi — perubahan DNS bisa memakan waktu beberapa menit sampai beberapa jam tergantung TTL." },
      { q: "Apa itu SPF dan DMARC?", a: "SPF mendaftar server mana yang boleh mengirim email untuk domain Anda; DMARC memberi tahu penerima apa yang harus dilakukan saat pemeriksaan SPF atau DKIM gagal. Keduanya sangat memengaruhi apakah email Anda masuk inbox atau spam." },
      { q: "Apakah pencarian ini privat?", a: "Domain yang Anda masukkan dikueri lewat resolver DNS-over-HTTPS publik Cloudflare, sama seperti pencarian DNS lainnya. Tidak ada yang lain yang dikirim, dan kami tidak menyimpan apa pun." },
    ],
  },
  {
    slug: "dns-lookup", name: "Cek DNS", category: "developer",
    short: "Cari record A, AAAA, CNAME, MX, NS, dan TXT sebuah domain.",
    keywords: "dns lookup, dns checker, cek dns, cari record dns",
    intro: "Lihat persis apa yang dipublikasikan DNS untuk domain apa pun: alamat IP-nya (A/AAAA), alias (CNAME), server mail (MX), nameserver (NS), dan record teks (TXT) termasuk SPF. Tempat pertama yang dituju saat situs atau email berhenti berfungsi.",
    howTo: ["Masukkan domain, contohnya example.com.", "Klik Cari DNS.", "Tinjau setiap jenis record dan TTL-nya."],
    example: { input: "example.com", output: "A: 93.184.215.14 · AAAA: 2606:2800:220:1:248:1893:25c8:1946" },
    faq: [
      { q: "Kenapa perubahan DNS saya belum muncul?", a: "DNS di-cache di mana-mana, dan setiap record punya TTL (time to live) yang memberi tahu resolver berapa lama menyimpan nilai lama. Turunkan TTL sebelum perubahan, lalu tunggu sampai habis." },
      { q: "Apa bedanya A dan CNAME?", a: "Record A mengarahkan nama langsung ke alamat IP; CNAME mengarahkannya ke hostname lain. Record A hanya bisa berisi IP, CNAME hanya bisa berisi nama." },
      { q: "Apakah pencarian ini privat?", a: "Domain yang Anda masukkan dikueri lewat resolver DNS-over-HTTPS publik Cloudflare, sama seperti pencarian DNS lainnya. Tidak ada yang lain yang dikirim, dan kami tidak menyimpan apa pun." },
    ],
  },
  {
    slug: "ip-lookup", name: "Cek Alamat IP", category: "developer",
    short: "Cari IP publik, lokasi, ISP, dan zona waktu Anda.",
    keywords: "apa ip saya, ip lookup, cek alamat ip, ip saya berapa, my ip address",
    intro: "Temukan alamat IP publik Anda dan apa yang terungkap darinya: perkiraan kota dan negara, penyedia internet, ASN, dan zona waktu. Berguna saat men-debug geo-block, VPN, dan rate limit.",
    howTo: ["IP publik Anda terdeteksi otomatis.", "Baca detail lokasi dan jaringan.", "Pakai tombol salin untuk tiket dukungan."],
    example: { input: "—", output: "IP: 203.0.113.42 · Jakarta, Indonesia · ISP: Contoh Telekom" },
    faq: [
      { q: "Apakah ini lokasi persis saya?", a: "Tidak. Geolokasi IP hanya perkiraan — biasanya benar sampai level kota, kadang hanya sampai negara. Ini tidak pernah mengungkapkan alamat jalan Anda." },
      { q: "Kenapa IP saya berubah?", a: "Kebanyakan koneksi rumahan memakai IP dinamis yang berganti. VPN atau jaringan seluler juga menunjukkan IP yang berbeda dari Wi-Fi rumah Anda." },
      { q: "Apa itu ASN?", a: "Autonomous System Number mengidentifikasi operator jaringan yang memiliki rentang IP itu — ISP, penyedia hosting, atau layanan VPN Anda." },
    ],
  },
  {
    slug: "lorem-ipsum-generator", name: "Generator Lorem Ipsum", category: "text",
    short: "Buat teks placeholder dalam paragraf, kalimat, atau kata.",
    keywords: "lorem ipsum generator, dummy text generator, teks placeholder, lorem ipsum indonesia",
    intro: "Butuh teks pengisi untuk mockup atau layout? Buat Lorem Ipsum klasik dalam jumlah persis yang Anda butuhkan — paragraf, kalimat, atau kata — dan tempel langsung ke desain Anda.",
    howTo: ["Pilih paragraf, kalimat, atau kata dan jumlahnya.", "Buat teksnya.", "Salin atau unduh sebagai file .txt."],
    example: { input: "3 paragraf", output: "Lorem ipsum dolor sit amet, consectetur adipiscing elit…" },
    faq: [
      { q: "Apa arti Lorem Ipsum?", a: "Tidak ada artinya — ini bahasa Latin acak dari Cicero, dipakai sejak tahun 1500-an justru karena terlihat seperti teks asli tanpa mengalihkan perhatian pembaca dengan makna." },
      { q: "Kenapa tidak memakai teks asli sebagai placeholder?", a: "Kata-kata asli menarik perhatian ke konten, bukan ke layout. Teks placeholder membuat reviewer fokus pada spasi, font, dan struktur." },
      privacyFaq,
    ],
  },
  {
    slug: "slug-generator", name: "Generator Slug", category: "text",
    short: "Ubah judul apa pun menjadi slug yang bersih dan ramah URL.",
    keywords: "slug generator, url slug generator, judul ke slug, buat slug",
    intro: "Ubah judul blog atau nama halaman menjadi slug URL yang bersih: huruf kecil, kata-kata dihubungkan tanda hubung, aksen dan tanda baca dihapus. Satu klik untuk menyalin, siap ditempel ke CMS Anda.",
    howTo: ["Tempel atau ketik judul Anda.", "Pilih pemisah dan panjang maksimum.", "Salin slug-nya."],
    example: { input: "10 Tool Gratis yang Kamu Butuhkan di 2026!", output: "10-tool-gratis-yang-kamu-butuhkan-di-2026" },
    faq: [
      { q: "Apa yang membuat slug URL bagus?", a: "Pendek, deskriptif, huruf kecil, kata-kata dipisah tanda hubung, tanpa tanggal atau kata yang tidak perlu. Slug harus tetap masuk akal kalau dibaca keras-keras." },
      { q: "Apakah saya harus mengubah slug yang sudah ada?", a: "Hanya dengan redirect dari URL lama. Mengubah slug tanpa redirect merusak link dan menghilangkan peringkat pencarian." },
      privacyFaq,
    ],
  },
  {
    slug: "diff-checker", name: "Pembanding Teks", category: "text",
    short: "Bandingkan dua teks baris demi baris dan sorot apa yang berubah.",
    keywords: "diff checker, bandingkan teks, compare two texts online, cek perbedaan teks",
    intro: "Tempel dua versi teks — kode, konfigurasi, atau salinan — dan lihat persis baris mana yang ditambah, dihapus, atau tidak berubah. Tanpa unggah, semuanya dibandingkan di browser Anda.",
    howTo: ["Tempel teks asli di sebelah kiri.", "Tempel teks baru di sebelah kanan.", "Baris yang ditambah tampil hijau, yang dihapus merah."],
    example: { input: "Versi A vs versi B", output: "− baris lama · + baris baru · 3 baris tidak berubah" },
    faq: [
      { q: "Apakah diff mengabaikan spasi?", a: "Tidak — baris yang hanya berbeda spasi tetap dihitung berubah, dan memang itu yang Anda inginkan saat membandingkan kode." },
      { q: "Apakah teks saya diunggah ke mana pun?", a: "Tidak. Perbandingan berjalan sepenuhnya di browser Anda, jadi draf dan kode tetap di perangkat Anda." },
      privacyFaq,
    ],
  },
  {
    slug: "cron-expression-generator", name: "Generator Ekspresi Cron", category: "developer",
    short: "Buat jadwal cron secara visual dan lihat waktu jalan berikutnya.",
    keywords: "cron generator, cron expression builder, pembuat jadwal cron, contoh cron",
    intro: "Sintaks cron mudah salah. Pilih menit, jam, tanggal, bulan, dan hari dari dropdown biasa, lalu dapatkan ekspresi cron yang valid, deskripsi bahasa Indonesianya, dan tiga waktu jalan berikutnya.",
    howTo: ["Pilih jadwal dengan dropdown.", "Baca ekspresi cron dan ringkasan bahasa Indonesianya.", "Periksa waktu jalan berikutnya sebelum menyimpannya."],
    example: { input: "Setiap hari kerja pukul 09:00", output: "0 9 * * 1-5 — Pukul 09:00, Senin sampai Jumat" },
    faq: [
      { q: "Apa arti 0 9 * * 1-5?", a: "Menit 0, jam 9, setiap tanggal, setiap bulan, hari kerja 1–5 (Senin sampai Jumat). Di cron, hari 0 dan 7 sama-sama Minggu." },
      { q: "Apakah jadwalnya memakai zona waktu saya atau server?", a: "Cron berjalan dalam zona waktu server kecuali tool-nya menyatakan lain. Selalu konfirmasi zona waktu server untuk jadwal dekat tengah malam." },
      privacyFaq,
    ],
  },
  {
    slug: "percentage-calculator", name: "Kalkulator Persentase", category: "generator",
    short: "Hitung persentase, kenaikan, penurunan, dan tip secara instan.",
    keywords: "percentage calculator, kalkulator persen, hitung persen, kalkulator persentase kenaikan",
    intro: "Berapa 15% dari 240? Berapa kenaikan dari 80 ke 100? Tiga kalkulator cepat mencakup pertanyaan persentase sehari-hari — persen dari suatu angka, perubahan antara dua angka, dan suatu nilai sebagai persentase dari angka lain.",
    howTo: ["Pilih perhitungan yang Anda butuhkan.", "Masukkan angkanya.", "Jawaban diperbarui saat Anda mengetik."],
    example: { input: "15% dari 240", output: "36" },
    faq: [
      { q: "Bagaimana cara menghitung kenaikan persen?", a: "Kurangi nilai lama dari nilai baru, bagi dengan nilai lama, lalu kalikan 100. Dari 80 ke 100 itu (100 − 80) ÷ 80 × 100 = 25%." },
      { q: "Bagaimana cara mencari harga asli setelah diskon?", a: "Bagi harga jual dengan (1 − diskon). Barang Rp90.000 setelah diskon 25% harganya Rp90.000 ÷ 0,75 = Rp120.000." },
      privacyFaq,
    ],
  },
  {
    slug: "age-calculator", name: "Kalkulator Umur", category: "generator",
    short: "Hitung umur persis Anda dalam tahun, bulan, dan hari.",
    keywords: "age calculator, berapa umur saya, hitung umur dari tanggal lahir, kalkulator umur",
    intro: "Masukkan tanggal lahir untuk mendapatkan umur persis dalam tahun, bulan, dan hari, plus total hari hidup dan hitung mundur ke ulang tahun Anda berikutnya.",
    howTo: ["Pilih tanggal lahir Anda.", "Baca umur persis Anda.", "Lihat berapa hari lagi sampai ulang tahun berikutnya."],
    example: { input: "Lahir 15 Juni 1995", output: "30 tahun, 5 bulan, 26 hari (per 11 Des 2026)" },
    faq: [
      { q: "Apakah tahun kabisat dihitung dengan benar?", a: "Ya — perhitungan memakai tanggal kalender asli, jadi ulang tahun 29 Februari dan tahun kabisat ditangani." },
      { q: "Apakah tanggal lahir saya disimpan di mana pun?", a: "Tidak. Perhitungan berjalan di browser Anda dan tanggal tidak pernah keluar dari perangkat Anda." },
      privacyFaq,
    ],
  },
  {
    slug: "base64-image", name: "Encoder / Decoder Gambar Base64", category: "image",
    short: "Konversi gambar ke Base64 atau string Base64 kembali ke gambar.",
    keywords: "base64 image encoder, gambar ke base64, base64 ke gambar, data uri converter",
    intro: "Ubah gambar menjadi data URI Base64 yang bisa disematkan langsung di HTML atau CSS — tanpa request file terpisah — atau tempel data URI kembali untuk mempratinjau dan mengunduh gambarnya lagi.",
    howTo: ["Unggah gambar untuk meng-encode-nya, atau tempel data URI untuk men-decode-nya.", "Salin string Base64 atau unduh gambarnya.", "Perhatikan ukurannya: Base64 sekitar 33% lebih besar dari file aslinya."],
    example: { input: "logo.png (12 KB)", output: "data:image/png;base64,iVBORw0KGgo…" },
    faq: [
      { q: "Kapan saya harus menyematkan gambar sebagai Base64?", a: "Untuk ikon dan logo kecil di mana satu request HTTP lebih mahal daripada byte tambahannya. Untuk foto, tetap simpan sebagai file — Base64 membengkakkannya sepertiga." },
      { q: "Apakah gambar saya diunggah ke mana pun?", a: "Tidak. Encoding dan decoding terjadi di browser Anda dengan FileReader API; gambar tidak pernah keluar dari perangkat Anda." },
      privacyFaq,
    ],
  },
];

export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const toolsInCategory = (slug: string) => tools.filter((t) => t.category === slug);
