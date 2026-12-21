"use client";

import { useState } from "react";
import Link from "next/link";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b1d33]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#c84b28] to-[#9f3618] font-display text-lg font-extrabold text-[#c6e53b] shadow-sm">
            🎾
          </span>
          <div className="leading-tight">
            <span className="block font-display text-base font-extrabold tracking-tight text-white">
              {SITE_DOMAIN}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#c6e53b]">
              Cordajes · Tensión · Tenis
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 text-xs font-semibold text-slate-200 lg:flex">
          <Link href="/calculadora/" className="transition-colors hover:text-[#c6e53b]">
            Selector Cordaje &amp; Tensión
          </Link>
          <Link href="/cordajes-poliester-y-efectos/" className="transition-colors hover:text-[#c6e53b]">
            Poliéster
          </Link>
          <Link href="/multifilamentos-hibridos-y-codo/" className="transition-colors hover:text-[#c6e53b]">
            Multifilamentos &amp; Codo
          </Link>
          <Link href="/raquetas-de-tenis/" className="transition-colors hover:text-[#c6e53b]">
            Raquetas
          </Link>
          <Link href="/guias/" className="transition-colors hover:text-[#c6e53b]">
            Todas las Guías
          </Link>
          <Link href="/sobre-nosotros/" className="transition-colors hover:text-[#c6e53b]">
            Metodología
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/calculadora/"
            className="shine hidden rounded-full bg-[#c6e53b] px-4 py-2 font-display text-xs font-extrabold text-[#0b1d33] shadow-sm transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Calcular Tensión kg/lbs →
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
            aria-label="Abrir menú de navegación"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#071424] px-4 py-4 lg:hidden">
          <div className="wrap grid gap-2 text-sm">
            <Link
              href="/calculadora/"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-[#c6e53b] px-3.5 py-2.5 font-display font-extrabold text-[#0b1d33]"
            >
              🎾 Selector de Cordaje y Tensión (kg/lbs)
            </Link>
            <Link
              href="/guias/"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 font-semibold text-white hover:bg-white/5"
            >
              Todas las Guías y Comparativas
            </Link>
            <div className="my-1 border-t border-white/10 pt-2">
              <p className="px-3 pb-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                8 Categorías de Tenis
              </p>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {CLUSTERS.map((c) => (
                  <Link
                    key={c.id}
                    href={`/${c.id}/`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-1.5 text-xs text-slate-200 hover:bg-white/5 hover:text-[#c6e53b]"
                  >
                    {c.icon} {c.shortName}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/sobre-nosotros/"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-xs text-slate-300 hover:bg-white/5"
            >
              Sobre Nosotros y Metodología
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
