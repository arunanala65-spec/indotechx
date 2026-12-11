import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang",
  description: "IndoTechX adalah portal tool online gratis berbahasa Indonesia: utilitas sederhana dan cepat yang berjalan sepenuhnya di browser Anda, tanpa daftar.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 prose-ink">
      <h1>Tentang IndoTechX</h1>
      <p>
        IndoTechX adalah kumpulan tool online gratis berbahasa Indonesia untuk developer, kreator, dan
        siapa pun yang butuh utilitas cepat tanpa ribet. Encode Base64, uji regex, buat kode QR,
        konversi gambar — dalam hitungan detik, tanpa daftar dan tanpa unggah.
      </p>
      <h2>Prinsip kami</h2>
      <ul>
        <li><strong>Tool gratis.</strong> Tool inti gratis dipakai, tanpa akun.</li>
        <li><strong>Ramah privasi.</strong> Tool berjalan di browser Anda. Input Anda tidak pernah sampai ke server kami.</li>
        <li><strong>Tanpa daftar.</strong> Buka tool dan langsung pakai. Itu saja alurnya.</li>
        <li><strong>Berbasis browser.</strong> Tidak ada yang perlu diinstal, di perangkat apa pun dengan browser modern.</li>
      </ul>
      <h2>Apa saja di sini</h2>
      <p>
        Mulai dari <Link href="/tools/encoding/">tool encoding</Link>,{" "}
        <Link href="/tools/developer/">tool developer</Link>,{" "}
        <Link href="/tools/generator/">generator</Link>, <Link href="/tools/text/">tool teks</Link>, dan{" "}
        <Link href="/tools/image/">tool gambar</Link>. Tool baru ditambahkan secara berkala berdasarkan
        apa yang benar-benar dicari dan dipakai orang.
      </p>
      <p>Pertanyaan atau permintaan tool? Hubungi kami di <a href="mailto:hello@indotechx.biz.id">hello@indotechx.biz.id</a>.</p>
    </div>
  );
}
