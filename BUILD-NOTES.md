# IndoTechX — Build Notes (11 Des 2026)

Versi Indonesia dari InkServers (inkservers.xyz), disalin dari
`~/workspace/inkservers` (rsync, mengecualikan node_modules, out, .next,
`.vercel`, promo). Source inkservers TIDAK diubah. Slug/URL semua tool
persis sama; hanya teks yang diterjemahkan. Fungsionalitas tool tidak
diubah sama sekali.

## Yang diterjemahkan

- **Branding:** IndoTechX, tagline "Tools Gratis. Tanpa Ribet.", domain
  `https://indotechx.biz.id` (konstanta SITE, metadata, sitemap, robots,
  JSON-LD, footer, OG image, favicon `IS` → `IT`, package name
  `inkservers` → `indotechx`).
- **Homepage:** hero, badge, "Jelajahi berdasarkan Kategori", "Kenapa
  IndoTechX?", placeholder pencarian ("Cari tool…"), "Semua 30 Tool".
- **Kategori:** Tool Encoding, Tool Developer, Tool Generator, Tool Teks,
  Tool Gambar (+ blurb masing-masing).
- **30 tool** (`lib/tools.ts`): nama, deskripsi singkat, intro, cara pakai,
  contoh, FAQ, dan keywords — semuanya Bahasa Indonesia. Istilah teknis
  yang memang dicari orang Indonesia dipertahankan (Base64, JWT, JSON,
  UUID, regex, cron, MX, DNS, SPF, DMARC, HEX, RGB, HSL).
- **3 panduan** (`lib/guides.ts`): "Cara Decode JWT", "Cara Cek MX Record
  (dan Memperbaiki Email yang Tidak Masuk)", "Contoh Ekspresi Cron".
- **Widget UI** (`ToolWidget*.tsx`): semua label tombol/placeholder/pesan
  error — Salin, Hapus, Hasil, Enkode/Dekode, "Buat baru", "Periksa MX
  Record", "Deteksi IP Saya", "Kekuatan: Kuat · sekitar 100 bit entropi",
  dll. Label mode Encode/Decode ditampilkan sebagai "Enkode"/"Dekode"
  (nilai kode tetap `encode`/`decode` agar logika tidak berubah).
- **Halaman:** Tentang, Kebijakan Privasi, Syarat (ditulis ulang penuh,
  tanggal 11 Des 2026), halaman tool ("Cara menggunakan", "Contoh",
  "Pertanyaan yang sering ditanyakan", "Tool terkait"), halaman kategori,
  halaman panduan ("Baca panduan →", "Panduan lainnya"), `lang="id"`.
- **README** ditulis ulang untuk IndoTechX.

## Contoh yang disesuaikan

- Base64: "Halo, IndoTechX!" → `SGFsbywgSW5kb1RlY2hYIQ==` (dihitung ulang, terverifikasi).
- Word Counter: "Tool gratis. Tanpa ribet." → 4 kata · 25 karakter (dihitung ulang).
- Slug: "10 Tool Gratis yang Kamu Butuhkan di 2026!" → `10-tool-gratis-yang-kamu-butuhkan-di-2026`.
- Persentase: contoh diskon memakai Rp (Rp90.000 ÷ 0,75 = Rp120.000).
- Regex default: email contoh `hello@indotechx.biz.id`.
- File unduhan: `indotechx-qr.png`, `indotechx-dokumen.md`.

## Hal yang kurang yakin / keputusan terjemahan

- Nama tool memakai campuran Indonesia + istilah teknis, mis. "Encoder /
  Decoder Base64", "Formatter & Validator JSON", "Pemeriksa MX Record",
  "Cek DNS", "Pembanding Teks". Ini disengaja untuk SEO: orang Indonesia
  mengetik "base64 encoder", "cek mx record", "formatter json".
- "Sentence case" / "Title Case" di pengubah format huruf dibiarkan
  berbahasa Inggris karena itu nama format standar.
- "Waktu baca" memakai satuan "mnt" (bukan "min") di widget penghitung kata.
- Tabel MX/DNS (Prioritas, Server mail) hanya ter-render setelah pengguna
  menekan tombol cek, jadi tidak muncul di HTML statis — tapi string-nya
  sudah diterjemahkan di kode.
- Judul halaman panduan sempat dobel "| IndoTechX | IndoTechX" karena
  template metadata; sudah diperbaiki (title metadata = judul panduan saja).

## Hasil build

- `npm install` + `npm run build`: **berhasil** (Compiled successfully,
  50 halaman statis).
- `out/sitemap.xml`: **43 URL**, semuanya `https://indotechx.biz.id/...`,
  nol referensi ke inkservers.
- Halaman terverifikasi ada di `out/`: homepage, 30 halaman tool (sampel:
  base64-encoder, jwt-decoder, mx-record-check), 5 kategori, 3 panduan +
  indeks, about, privacy-policy, terms.
- Grep HTML hasil build: nol string "InkServers", "inkservers.xyz",
  "Free Tools. No Hassle", "No registration", "Privacy friendly".
  Homepage mengandung "Toolkit Harian Anda", "Tools Gratis. Tanpa Ribet",
  "Semua 30 Tool", "Cari tool".

## Yang tersisa (untuk main agent — JANGAN dilakukan subagent ini)

1. Buat proyek Vercel baru `indotechx` (jangan pakai proyek `inkservers`).
2. Buat repo GitHub baru (atau hubungkan repo ini) dan sambungkan ke Vercel
   agar push ke main auto-deploy.
3. Atur DNS di Nex (registrar indotechx.biz.id): record A/CNAME sesuai
   instruksi Vercel untuk `@` dan `www` + SSL. **Jangan utak-atik record
   DNS email yang ada** (SendGrid/Mailjet sudah terverifikasi di domain ini).
4. Setelah live: verifikasi halaman + sitemap, daftarkan ke Google Search
   Console + Bing Webmaster Tools, submit sitemap, minta indexing.
5. Seksi promo/kupon afiliasi BELUM dibangun (rencana fase berikutnya).
