# IndoTechX

Tools Gratis. Tanpa Ribet. — https://indotechx.biz.id

Portal tool online gratis berbahasa Indonesia: sederhana, cepat, untuk developer,
kreator, dan semua orang. Versi Indonesia dari InkServers (inkservers.xyz) dengan
struktur, slug, dan fungsionalitas yang sama — semua teks diterjemahkan ke Bahasa
Indonesia. Target: traffic organik Google Indonesia; monetisasi nanti via AdSense,
afiliate, dan fitur premium.

## Stack

- Next.js 15 (App Router, static export) + Tailwind CSS 4
- Semua tool berjalan client-side di browser — tanpa unggah, tanpa database
- Target hosting: Vercel (static `out/`)

## Isi

- Homepage dengan pencarian tool live, navigasi kategori
  (`/tools/encoding/`, `/tools/developer/`, `/tools/generator/`,
  `/tools/text/`, `/tools/image/`)
- 30 tool, satu halaman SEO per tool: Base64, URL encoder, UUID, Hash
  (MD5/SHA-1/256/384/512), Regex tester, QR generator, Markdown editor,
  Image converter, Word Counter, Text Case Converter, HTML Entity Encoder,
  HTML Formatter, CSS Minifier, JavaScript Minifier, JSON Formatter,
  JSON to CSV, Unix Timestamp Converter, Color Picker, Password Generator,
  JWT Decoder, MX Record Check, DNS Lookup, IP Lookup, Lorem Ipsum Generator,
  Slug Generator, Diff Checker, Cron Expression Generator, Percentage
  Calculator, Age Calculator, Base64 Image
- Per tool: intro, cara pakai, contoh, FAQ, tool terkait, JSON-LD
  (WebApplication + FAQPage), canonical URL
- 3 panduan (`/guides/`): cara decode JWT, cara cek MX record, contoh ekspresi cron
- Tentang, Kebijakan Privasi, Syarat, `sitemap.xml` (43 URL), `robots.txt`

## Develop

```bash
npm install
npm run dev     # local dev
npm run build   # static export ke out/
```

## Deploy notes (BELUM dilakukan — 11 Des 2026)

- Belum ada proyek Vercel, repo GitHub, atau DNS web untuk indotechx.biz.id.
- Domain indotechx.biz.id terdaftar di Nex (bukan Hostingo); SendGrid dan Mailjet
  sudah terverifikasi di domain ini — **jangan utak-atik** record DNS email yang
  ada saat menambah record web.
- Setelah proyek Vercel dibuat: tambah domain di dashboard hosting dan buat
  record A/CNAME yang diinstruksikan untuk `@` dan `www`, plus SSL.
- Setelah live: submit `https://indotechx.biz.id/sitemap.xml` di Google Search
  Console dan Bing Webmaster Tools, lalu ajukan AdSense setelah halaman terindeks.

## Roadmap

- Seksi promo/kupon afiliasi (rencana fase berikutnya — belum dibangun)
- Tool baru sesuai pencarian populer Indonesia
- AdSense setelah traffic ada
