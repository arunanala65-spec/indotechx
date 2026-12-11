import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Syarat Penggunaan",
  description: "Syarat penggunaan tool online gratis IndoTechX.",
  alternates: { canonical: "/terms/" },
};

export default function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 prose-ink">
      <h1>Syarat Penggunaan</h1>
      <p><em>Terakhir diperbarui: 11 Desember 2026</em></p>
      <h2>Layanan</h2>
      <p>
        IndoTechX menyediakan utilitas gratis berbasis browser. Dengan memakai situs ini Anda menyetujui
        syarat-syarat berikut. Jika tidak setuju, mohon jangan memakai situs ini.
      </p>
      <h2>Penggunaan yang dapat diterima</h2>
      <ul>
        <li>Gunakan tool hanya untuk tujuan yang sah.</li>
        <li>Jangan mencoba mengganggu, membebani, atau mengakses situs tanpa izin.</li>
        <li>Anda bertanggung jawab atas cara Anda memakai output yang dihasilkan (misalnya hash, kode, dan file hasil konversi).</li>
      </ul>
      <h2>Tanpa garansi</h2>
      <p>
        Tool disediakan “apa adanya”, tanpa garansi apa pun. Kami berusaha menjaga keakuratan dan
        ketersediaannya, tetapi kami tidak menjamin output bebas dari kesalahan atau cocok untuk tujuan
        tertentu. Verifikasi hasil penting secara mandiri.
      </p>
      <h2>Tanggung jawab</h2>
      <p>
        Sejauh diizinkan hukum, IndoTechX tidak bertanggung jawab atas kerugian yang timbul dari
        penggunaan, atau ketidakmampuan memakai, situs ini.
      </p>
      <h2>Perubahan dan kontak</h2>
      <p>
        Kami dapat memperbarui syarat ini seiring situs berkembang. Pertanyaan:{" "}
        <a href="mailto:hello@indotechx.biz.id">hello@indotechx.biz.id</a>.
      </p>
    </div>
  );
}
