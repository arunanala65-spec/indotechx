"use client";

import { useMemo, useState } from "react";
import { tools } from "@/lib/tools";
import ToolCard from "./ToolCard";

export default function HomeSearch() {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return tools;
    return tools.filter(
      (t) =>
        t.name.toLowerCase().includes(needle) ||
        t.short.toLowerCase().includes(needle) ||
        t.keywords.toLowerCase().includes(needle),
    );
  }, [q]);

  return (
    <div>
      <label className="sr-only" htmlFor="tool-search">Cari tool</label>
      <input
        id="tool-search"
        className="field !py-3.5 !text-base shadow-sm"
        placeholder="Cari tool… (coba “base64” atau “qr”)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        type="search"
      />
      <h2 className="mt-10 text-2xl font-extrabold tracking-tight">
        {q.trim() ? `${results.length} tool ditemukan` : `Semua ${tools.length} Tool`}
      </h2>
      {results.length === 0 ? (
        <p className="mt-4 text-[#55534c]">Belum ada tool yang cocok dengan “{q}” — tool lain segera hadir.</p>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((t) => (
            <ToolCard key={t.slug} tool={t} />
          ))}
        </div>
      )}
    </div>
  );
}
