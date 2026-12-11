import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/lib/guides";
import { SITE } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Panduan | IndoTechX",
  description: "Panduan praktis untuk tool di IndoTechX — decode JWT, cek MX record, menulis ekspresi cron, dan lainnya.",
  alternates: { canonical: `${SITE}/guides/` },
  openGraph: { title: "Panduan | IndoTechX", description: "Panduan praktis untuk tool IndoTechX.", url: `${SITE}/guides/`, images: ["/opengraph-image"] },
};

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Panduan</h1>
      <p className="mt-3 text-lg text-[#55534c] max-w-2xl">
        Panduan praktis yang menjelaskan konsep di balik tool kami — dan langsung terhubung ke tool-nya.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}/`} className="rounded-2xl border border-[#e3ddcd] bg-white p-5 hover:border-[#1d4ed8] transition-colors">
            <h2 className="font-black text-lg leading-snug">{g.title}</h2>
            <p className="mt-2 text-sm text-[#55534c] leading-relaxed">{g.short}</p>
            <p className="mt-4 text-sm font-bold text-[#1d4ed8]">Baca panduan →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
