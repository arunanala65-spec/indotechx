import type { Metadata } from "next";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { categories, SITE } from "@/lib/tools";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "IndoTechX — Tools Gratis. Tanpa Ribet.", template: "%s | IndoTechX" },
  description:
    "Tool online sederhana, cepat, dan gratis untuk developer, kreator, dan semua orang. Tanpa daftar, ramah privasi, semuanya berjalan di browser Anda.",
  openGraph: {
    siteName: "IndoTechX",
    type: "website",
    title: "IndoTechX — Tools Gratis. Tanpa Ribet.",
    description: "Tool online sederhana, cepat, dan gratis untuk developer, kreator, dan semua orang.",
  },
  twitter: {
    card: "summary_large_image",
    title: "IndoTechX — Tools Gratis. Tanpa Ribet.",
    description: "Tool online sederhana, cepat, dan gratis untuk developer, kreator, dan semua orang.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-[#e3ddcd] bg-[#faf8f3]/95 sticky top-0 z-10">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-6 flex-wrap">
            <Link href="/" className="font-black tracking-tight text-xl">
              INDO<span className="text-[#1d4ed8]">TECHX</span>
            </Link>
            <nav className="flex gap-4 text-sm font-medium flex-wrap" aria-label="Tool categories">
              {categories.map((c) => (
                <Link key={c.slug} href={`/tools/${c.slug}/`} className="hover:text-[#1d4ed8]">
                  {c.name.replace("Tool ", "")}
                </Link>
              ))}
              <Link href="/guides/" className="hover:text-[#1d4ed8]">Panduan</Link>
              <Link href="/about/" className="hover:text-[#1d4ed8]">Tentang</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 w-full">{children}</main>
        <footer className="border-t border-[#e3ddcd] mt-16">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-[#55534c] flex flex-wrap gap-x-8 gap-y-3 items-center justify-between">
            <p><strong className="text-[#14161a]">IndoTechX</strong> — Tools gratis. Tanpa ribet. Cepat · Gratis · Tanpa daftar.</p>
            <nav className="flex gap-5" aria-label="Footer">
              <Link href="/about/" className="hover:text-[#1d4ed8]">Tentang</Link>
              <Link href="/privacy-policy/" className="hover:text-[#1d4ed8]">Kebijakan Privasi</Link>
              <Link href="/terms/" className="hover:text-[#1d4ed8]">Syarat</Link>
            </nav>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
