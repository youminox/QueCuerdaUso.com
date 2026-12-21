import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import {
  slugifyHeading,
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";

function DataTable({ table }: { table: ArticleTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-[#e2dfd6] bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        {table.caption && (
          <caption className="border-b border-slate-100 bg-[#f7f6f2] px-4 py-2.5 text-left font-mono text-xs font-semibold text-slate-600">
            {table.caption}
          </caption>
        )}
        <thead className="bg-[#0b1d33] text-xs uppercase tracking-wider text-[#c6e53b]">
          <tr>
            {table.headers.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {table.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 1 ? "bg-[#faf9f5]" : "bg-white"}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-3 text-slate-700 ${
                    ci === 0 ? "font-semibold text-[#0b1d33]" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
}) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto =
    article.type === "transactional" && article.requiresImage && Boolean(article.image);
  const fallbackAmazon =
    FEATURED_AMAZON_CATALOG[article.cluster] ||
    FEATURED_AMAZON_CATALOG["cordajes-poliester-y-efectos"];

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.type === "transactional" && article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.type === "informational"
          ? "Equipamiento recomendado en Amazon"
          : article.transactionalSubtype === "single-product"
          ? "Análisis del modelo y alternativas"
          : article.transactionalSubtype === "vs-comparison"
          ? "Comparativa cara a cara de los modelos"
          : "Análisis de los modelos recomendados",
    });
  }
  for (const s of article.sections || []) {
    if ((s.level || 2) === 2) {
      tocItems.push({ id: s.id || slugifyHeading(s.heading), label: s.heading });
    }
  }
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      ...(cluster
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: cluster.shortName,
              item: `${SITE_URL}/${cluster.id}/`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: cluster ? 3 : 2,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  const articleJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    inLanguage: "es",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    mainEntityOfPage: canonicalUrl,
    author: {
      "@type": "Organization",
      name: `Equipo Editorial de ${SITE_DOMAIN}`,
      url: `${SITE_URL}/sobre-nosotros/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
  };
  if (hasPhoto && article.image) {
    articleJsonLd.image = [`${SITE_URL}${article.image}`];
  }

  const itemListJsonLd =
    article.type === "transactional" && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <div className="pb-16">
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {itemListJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      )}

      {/* Dual Variant Header: Photo (20 Flagship Transactional) vs Typographic Technical (Rest) */}
      <header className="court-stage py-10 sm:py-14">
        <div className="court-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav
            className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400"
            aria-label="Migas de pan"
          >
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            {cluster && (
              <>
                <Link href={`/${cluster.id}/`} className="hover:text-white">
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="truncate text-[#c6e53b]">{article.title}</span>
          </nav>

          <div
            className={`mt-6 grid gap-8 ${
              hasPhoto ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"
            }`}
          >
            <div className={hasPhoto ? "lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#c6e53b]/50 bg-[#c6e53b]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c6e53b]">
                  {article.type === "transactional" && article.transactionalSubtype
                    ? SUBTYPE_LABELS[article.transactionalSubtype]
                    : "Guía Técnica de Tenis"}
                </span>
                {cluster && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200">
                    {cluster.icon} {cluster.shortName}
                  </span>
                )}
                <span className="font-mono text-xs text-slate-300">{article.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-200">
                {article.metaDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 font-mono text-xs text-slate-300">
                <span>Por Equipo Editorial de {SITE_DOMAIN}</span>
                <span>·</span>
                <time dateTime={article.publishedAt}>
                  Actualizado: {article.updatedAt || article.publishedAt}
                </time>
                <span>·</span>
                <span>{article.wordCount} palabras</span>
              </div>

              {article.tennisSpecBadge && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.tennisSpecBadge.materialOrCategory && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Categoría:{" "}
                      <strong className="text-[#c6e53b]">
                        {article.tennisSpecBadge.materialOrCategory}
                      </strong>
                    </span>
                  )}
                  {article.tennisSpecBadge.recommendedTension && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Tensión:{" "}
                      <strong className="text-sky-300">
                        {article.tennisSpecBadge.recommendedTension}
                      </strong>
                    </span>
                  )}
                  {article.tennisSpecBadge.gaugeOrWeight && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Calibre/Peso: <strong>{article.tennisSpecBadge.gaugeOrWeight}</strong>
                    </span>
                  )}
                  {article.tennisSpecBadge.playerLevel && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Nivel: <strong>{article.tennisSpecBadge.playerLevel}</strong>
                    </span>
                  )}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="lg:col-span-5">
                <figure className="overflow-hidden rounded-3xl border border-white/15 bg-[#071424] shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </figure>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content + Sidebar */}
      <div className="wrap mt-8 grid gap-10 lg:grid-cols-12">
        <article className="min-w-0 lg:col-span-8">
          {/* Affiliate Transparency Notice */}
          <div className="mb-6 rounded-2xl border border-[#e2dfd6] bg-white px-4 py-3 text-xs leading-relaxed text-slate-600">
            <strong className="text-[#0b1d33]">Transparencia de Afiliado:</strong> En{" "}
            {SITE_DOMAIN} analizamos equipamiento real de tenis con criterios técnicos
            independientes. Como Afiliado de Amazon (España y USA/LatAm), podemos recibir una
            comisión si compras a través de nuestros enlaces, sin coste adicional para ti.{" "}
            <Link href="/aviso-de-afiliados/" className="font-semibold text-[#c84b28] underline">
              Más información
            </Link>
            .
          </div>

          {/* Direct Answer / Quick Verdict Box */}
          <section className="rounded-2xl border-l-4 border-[#c84b28] bg-white p-5 shadow-sm sm:p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c84b28]">
              {article.type === "transactional" ? "Veredicto Rápido" : "Respuesta Directa"}
            </p>
            <p className="mt-2 text-base font-medium leading-relaxed text-[#0f1722]">
              {article.directAnswer}
            </p>
          </section>

          {/* Table of Contents (Jump Links) */}
          {tocItems.length > 0 && (
            <nav
              aria-label="Tabla de contenidos"
              className="mt-6 rounded-2xl border border-[#e2dfd6] bg-white p-5"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0b1d33]">
                Índice de Contenidos
              </p>
              <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
                {tocItems.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-start gap-2 text-slate-700 hover:text-[#c84b28]"
                    >
                      <span className="font-mono text-xs font-bold text-[#c84b28]">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Above-the-fold Comparison Table on Transactional Pages */}
          {article.type === "transactional" && article.comparisonTable && (
            <section id="tabla-comparativa" className="mt-8 scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-[#0b1d33]">
                Tabla comparativa rápida de modelos en Amazon
              </h2>
              <DataTable table={article.comparisonTable} />
            </section>
          )}

          {/* Product Reviews / Recommendations */}
          {article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="mt-8 scroll-mt-24 space-y-5">
              <h2 className="font-display text-2xl font-extrabold text-[#0b1d33]">
                {article.type === "informational"
                  ? "Equipamiento recomendado en Amazon para esta guía"
                  : article.transactionalSubtype === "single-product"
                  ? "Análisis detallado del modelo y alternativas directas"
                  : article.transactionalSubtype === "vs-comparison"
                  ? "Análisis individual de los modelos enfrentados"
                  : "Análisis en profundidad de los mejores modelos en Amazon"}
              </h2>

              {article.products.map((prod, idx) => (
                <div
                  key={`${prod.name}-${idx}`}
                  className="overflow-hidden rounded-2xl border border-[#e2dfd6] bg-white shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-[#0b1d33] px-5 py-3 text-white">
                    <div className="flex items-center gap-2">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-[#c6e53b] font-mono text-xs font-extrabold text-[#0b1d33]">
                        {idx + 1}
                      </span>
                      <h3 className="font-display text-base font-extrabold text-white sm:text-lg">
                        {prod.name}
                      </h3>
                    </div>
                    {prod.badge && (
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c6e53b]">
                        {prod.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#c84b28]">
                      Ideal para: <span className="normal-case text-[#0f1722]">{prod.bestFor}</span>
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px]">
                      {prod.stringOrGearType && (
                        <span className="rounded-lg bg-[#f7f6f2] px-2.5 py-1 text-slate-700">
                          Tipo: <strong>{prod.stringOrGearType}</strong>
                        </span>
                      )}
                      {prod.gaugeOrWeight && (
                        <span className="rounded-lg bg-[#f7f6f2] px-2.5 py-1 text-slate-700">
                          Calibre/Peso: <strong>{prod.gaugeOrWeight}</strong>
                        </span>
                      )}
                      {prod.tensionOrSpec && (
                        <span className="rounded-lg bg-[#f7f6f2] px-2.5 py-1 text-slate-700">
                          Dato clave: <strong>{prod.tensionOrSpec}</strong>
                        </span>
                      )}
                      {prod.priceRange && (
                        <span className="rounded-lg bg-[#f7f6f2] px-2.5 py-1 text-slate-700">
                          Gama: <strong>{prod.priceRange}</strong>
                        </span>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                      {prod.analysis}
                    </p>

                    {prod.keySpecs && prod.keySpecs.length > 0 && (
                      <ul className="mt-4 grid gap-1.5 rounded-xl bg-[#f7f6f2] p-3.5 text-xs text-slate-700 sm:grid-cols-2">
                        {prod.keySpecs.map((spec) => (
                          <li key={spec} className="flex items-start gap-2">
                            <span className="font-bold text-[#0b1d33]">•</span>
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/50 p-3.5">
                        <p className="font-mono text-[11px] font-bold uppercase text-emerald-900">
                          Puntos Fuertes
                        </p>
                        <ul className="mt-1.5 space-y-1 text-xs text-emerald-950">
                          {(prod.pros || []).map((pro) => (
                            <li key={pro}>✓ {pro}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-xl border border-rose-200/70 bg-rose-50/50 p-3.5">
                        <p className="font-mono text-[11px] font-bold uppercase text-rose-900">
                          A Mejorar
                        </p>
                        <ul className="mt-1.5 space-y-1 text-xs text-rose-950">
                          {(prod.cons || []).map((con) => (
                            <li key={con}>✕ {con}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <AmazonButton
                        queryES={prod.queryES}
                        queryUS={prod.queryUS}
                        asinES={prod.asinES}
                        asinUS={prod.asinUS}
                        label={`Ver ${prod.name.split("—")[0].trim()} en Amazon`}
                        articleSlug={article.slug}
                        productTitle={prod.name}
                        cluster={article.cluster}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Editorial & Technical Sections */}
          <div className="mt-8 space-y-8">
            {(article.sections || []).map((sec, sIdx) => {
              const secId = sec.id || slugifyHeading(sec.heading);
              const isH3 = sec.level === 3;
              return (
                <section key={`${secId}-${sIdx}`} id={secId} className="scroll-mt-24">
                  {isH3 ? (
                    <h3 className="font-display text-xl font-extrabold text-[#0b1d33]">
                      {sec.heading}
                    </h3>
                  ) : (
                    <h2 className="font-display text-2xl font-extrabold text-[#0b1d33]">
                      {sec.heading}
                    </h2>
                  )}

                  {(sec.paragraphs || []).map((p, pi) => (
                    <p
                      key={pi}
                      className="mt-3 text-[15px] leading-relaxed text-slate-700 sm:text-base"
                    >
                      {p}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 rounded-2xl border border-[#e2dfd6] bg-white p-5 text-sm text-slate-700">
                      {sec.bullets.map((b, bi) => (
                        <li key={bi} className="flex items-start gap-2.5">
                          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#c84b28]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="mt-4 rounded-2xl border border-[#c84b28]/30 bg-[#f9ebe6] p-4 text-sm text-[#0f1722]">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#9f3618]">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1 leading-relaxed">{sec.callout.text}</p>
                    </div>
                  )}

                  {sec.table && <DataTable table={sec.table} />}
                </section>
              );
            })}
          </div>

          {/* Buyer's Guide (Transactional) */}
          {article.buyersGuide && (
            <section
              id="guia-de-compra"
              className="mt-10 scroll-mt-24 rounded-3xl border border-[#e2dfd6] bg-white p-6 shadow-sm sm:p-7"
            >
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c84b28]">
                Criterios de Compra
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0b1d33]">
                {article.buyersGuide.heading}
              </h2>
              {(article.buyersGuide.paragraphs || []).map((p, i) => (
                <p key={i} className="mt-3 text-[15px] leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
            </section>
          )}

          {/* Guaranteed Amazon Recommendation Card on 100% of Articles */}
          {(!article.products || article.products.length === 0) && (
            <AmazonProductCard
              product={fallbackAmazon}
              articleSlug={article.slug}
              cluster={article.cluster}
            />
          )}

          {/* FAQs */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="mt-10 scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-[#0b1d33]">
                Preguntas frecuentes
              </h2>
              <div className="mt-4 space-y-3">
                {article.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-[#e2dfd6] bg-white p-4"
                  >
                    <summary className="cursor-pointer list-none font-display text-base font-bold text-[#0b1d33]">
                      <span className="flex items-center justify-between gap-3">
                        <span>{faq.question}</span>
                        <span className="font-mono text-lg text-[#c84b28] transition-transform group-open:rotate-45">
                          +
                        </span>
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Editorial Authority & Methodology Box */}
          <section className="mt-10 rounded-2xl border border-[#e2dfd6] bg-white p-5 sm:p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0b1d33]">
              Cómo Investigamos y Evaluamos en {SITE_DOMAIN}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Cada análisis de cordajes, raquetas y equipamiento de tenis cruza hojas técnicas de
              fabricantes (calibre real, rigidez RA, patrón de encordado, peso sin encordar y
              retención de tensión), criterios de prevención de lesiones de codo y disponibilidad
              verificada en Amazon España y Amazon USA/LatAm. Propiedad de {LEGAL_OWNER.name} (
              {LEGAL_OWNER.address}).{" "}
              <Link href="/sobre-nosotros/" className="font-bold text-[#c84b28] underline">
                Leer nuestra metodología editorial →
              </Link>
            </p>
          </section>
        </article>

        {/* Right Sidebar: Calculator CTA + Related Published Guides */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-3xl bg-[#0b1d33] p-6 text-white shadow-lg">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#c6e53b]">
              Herramienta Interactiva
            </span>
            <h3 className="mt-2 font-display text-xl font-extrabold">
              Calcula tu cordaje y tensión exacta (kg / lbs)
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Introduce tu raqueta, nivel y salud del brazo para obtener el calibre ideal y el
              rango orientativo en kilos y libras en menos de 15 segundos.
            </p>
            <Link
              href="/calculadora/"
              className="shine mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#c6e53b] px-4 py-3 font-display text-xs font-extrabold text-[#0b1d33]"
            >
              Abrir Selector de Cordaje →
            </Link>
          </div>

          {related.length > 0 && (
            <div className="rounded-3xl border border-[#e2dfd6] bg-white p-5 shadow-sm">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c84b28]">
                Guías y Comparativas Relacionadas
              </p>
              <div className="mt-4 space-y-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/${r.slug}/`}
                    className="block rounded-xl border border-slate-100 bg-[#f7f6f2] p-3.5 transition-colors hover:border-[#c84b28]"
                  >
                    <span className="font-mono text-[10px] font-bold uppercase text-[#c84b28]">
                      {r.type === "transactional" && r.transactionalSubtype
                        ? SUBTYPE_LABELS[r.transactionalSubtype]
                        : "Guía Técnica"}
                    </span>
                    <p className="mt-1 font-display text-sm font-extrabold leading-snug text-[#0b1d33]">
                      {r.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">{r.metaDescription}</p>
                  </Link>
                ))}
              </div>
              {cluster && (
                <Link
                  href={`/${cluster.id}/`}
                  className="mt-4 inline-block font-mono text-xs font-bold text-[#0b1d33] hover:text-[#c84b28]"
                >
                  Ver todo en {cluster.shortName} →
                </Link>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
