import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;
const PAGE_SIZE = 24;

export const metadata: Metadata = {
  title: `Catálogo de Guías y Comparativas de Tenis | ${SITE_DOMAIN}`,
  description:
    "Explora todas las comparativas activas de cordajes, raquetas, pelotas, grips, zapatillas, raqueteros y guías técnicas de tenis en español.",
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

export default function GuiasIndexPage() {
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.slug.localeCompare(b.slug);
  });
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE));
  const slice = published.slice(0, PAGE_SIZE);

  return (
    <div className="pb-16">
      <header className="court-stage py-12">
        <div className="court-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
            Catálogo completo de guías y comparativas de tenis
          </h1>
          <p className="mt-3 text-base text-slate-200">
            {published.length} artículos publicados actualmente entre rankings, análisis de modelos
            reales en Amazon y guías técnicas de encordado y mantenimiento.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-200 hover:border-[#c6e53b] hover:text-[#c6e53b]"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <div className="wrap mt-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {slice.map((art) => (
            <article key={art.slug} className="tennis-card flex flex-col overflow-hidden">
              {art.type === "transactional" && art.requiresImage && art.image && (
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-[#0b1d33]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#c84b28]">
                  {art.type === "transactional" && art.transactionalSubtype
                    ? SUBTYPE_LABELS[art.transactionalSubtype]
                    : "Guía Técnica"}
                </span>
                <h2 className="mt-1.5 font-display text-lg font-extrabold leading-snug text-[#0b1d33]">
                  <Link href={`/${art.slug}/`} className="hover:text-[#c84b28]">
                    {art.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-xs text-slate-600 line-clamp-3">
                  {art.metaDescription}
                </p>
                <Link
                  href={`/${art.slug}/`}
                  className="mt-4 font-mono text-xs font-bold text-[#0b1d33] hover:text-[#c84b28]"
                >
                  Leer artículo →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <nav className="mt-10 flex flex-wrap justify-center gap-2" aria-label="Paginación">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? "/guias/" : `/guias/pagina/${p}/`}
                className={`rounded-xl px-4 py-2 font-mono text-xs font-bold ${
                  p === 1
                    ? "bg-[#0b1d33] text-[#c6e53b]"
                    : "border border-[#e2dfd6] bg-white text-slate-700 hover:border-[#c84b28]"
                }`}
              >
                {p}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
