import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;
export const dynamicParams = true;
const PAGE_SIZE = 24;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page);
  return {
    title: `Guías de Tenis — Página ${pageNum} | ${SITE_DOMAIN}`,
    description: `Página ${pageNum} del archivo de guías técnicas y comparativas de equipamiento de tenis en español.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${pageNum}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 1) notFound();

  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.slug.localeCompare(b.slug);
  });
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE));
  if (pageNum > totalPages) notFound();

  const slice = published.slice((pageNum - 1) * PAGE_SIZE, pageNum * PAGE_SIZE);

  return (
    <div className="pb-16">
      <header className="court-stage py-10">
        <div className="court-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <h1 className="font-display text-3xl font-extrabold text-white">
            Catálogo de Guías de Tenis — Página {pageNum} de {totalPages}
          </h1>
        </div>
      </header>

      <div className="wrap mt-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {slice.map((art) => (
            <article key={art.slug} className="tennis-card flex flex-col p-5">
              <span className="font-mono text-[10px] font-bold uppercase text-[#c84b28]">
                {art.type === "transactional" && art.transactionalSubtype
                  ? SUBTYPE_LABELS[art.transactionalSubtype]
                  : "Guía Técnica"}
              </span>
              <h2 className="mt-1.5 font-display text-lg font-extrabold text-[#0b1d33]">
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
            </article>
          ))}
        </div>

        <nav className="mt-10 flex flex-wrap justify-center gap-2" aria-label="Paginación">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={p === 1 ? "/guias/" : `/guias/pagina/${p}/`}
              className={`rounded-xl px-4 py-2 font-mono text-xs font-bold ${
                p === pageNum
                  ? "bg-[#0b1d33] text-[#c6e53b]"
                  : "border border-[#e2dfd6] bg-white text-slate-700 hover:border-[#c84b28]"
              }`}
            >
              {p}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
