import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Bagaimana IndoTechX menangani data Anda: tool berjalan di browser Anda dan input Anda tidak pernah diunggah.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 prose-ink">
      <h1>Kebijakan Privasi</h1>
      <p><em>Terakhir diperbarui: 11 Desember 2026</em></p>
      <h2>Input tool Anda tetap di perangkat Anda</h2>
      <p>
        Setiap tool IndoTechX berjalan sepenuhnya di browser Anda menggunakan JavaScript. Teks yang Anda
        ketik, file yang Anda konversi, dan nilai yang Anda buat diproses secara lokal dan tidak pernah
        dikirim ke, disimpan di, atau bisa diakses oleh server kami.
      </p>
      <h2>Informasi yang kami kumpulkan</h2>
      <p>
        Kami tidak mewajibkan akun dan tidak mengumpulkan nama, alamat email, atau password untuk memakai
        tool. Seperti kebanyakan situs, penyedia hosting kami mungkin mencatat log server standar (alamat
        IP, jenis browser, halaman yang dikunjungi) untuk keamanan dan keandalan.
      </p>
      <h2>Cookie, analitik, dan iklan</h2>
      <p>
        Kami mungkin memakai analitik yang menghormati privasi untuk memahami tool mana yang populer, dan
        kami mungkin menampilkan iklan (misalnya Google AdSense) agar tool tetap gratis. Mitra iklan
        mungkin memakai cookie untuk menayangkan dan mengukur iklan, sesuai kebijakan privasi mereka
        sendiri. Anda bisa mengontrol cookie di pengaturan browser dan memilih keluar dari iklan yang
        dipersonalisasi lewat pengaturan akun Google Anda.
      </p>
      <h2>Link pihak ketiga</h2>
      <p>
        Beberapa halaman mungkin menautkan ke situs pihak ketiga atau penawaran afiliasi. Kami tidak
        bertanggung jawab atas praktik privasi situs-situs tersebut.
      </p>
      <h2>Perubahan dan kontak</h2>
      <p>
        Kami dapat memperbarui kebijakan ini seiring situs berkembang; tanggal di atas akan berubah saat
        kami melakukannya. Pertanyaan: <a href="mailto:hello@indotechx.biz.id">hello@indotechx.biz.id</a>.
      </p>
    </div>
  );
}
