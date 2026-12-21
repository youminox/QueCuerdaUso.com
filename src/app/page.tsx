import type { Metadata } from "next";
import Link from "next/link";
import CourtTensionHero from "@/components/CourtTensionHero";
import StringTensionSelector from "@/components/StringTensionSelector";
import StringMaterialMatrix from "@/components/StringMaterialMatrix";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Selector de Cordaje, Tensión (kg/lbs) y Guías de Tenis`,
  description:
    "Elige tu cordaje ideal y calcula la tensión exacta en kilos y libras según tu raqueta, nivel y salud del brazo. Comparativas reales de cordajes, raquetas, pelotas, grips y zapatillas en Amazon.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: { index: true, follow: true },
};

const TICKER_ROW_1 = [
  "Poliéster 1.25 mm (17): 21–24 kg · 46–53 lbs orientativos",
  "Multifilamento para codo de tenista: 23–25 kg · 51–55 lbs",
  "Patrón 18x20: baja 1 kg respecto a 16x19 para igualar salida",
  "Tierra batida / Polvo de ladrillo: −0,5 a −1 kg para ganar profundidad",
  "Regla de reencordado: cambia el poliéster cada 18–25 horas aunque no rompa",
  "Verticales / Horizontales: −1 kg en cruzadas mejora el snapback",
];

const TICKER_ROW_2 = [
  "Babolat RPM Blast · Luxilon ALU Power · Solinco Hyper-G · Yonex PolyTour Pro",
  "Tecnifibre X-One Biphase · Wilson NXT · Head Velocity MLT · Babolat Touch VS",
  "Wilson Clash 100 · Babolat Pure Aero · Head Speed MP · Yonex EZONE 100",
  "Head Tour · Wilson US Open · Dunlop Fort · Pascal Box 3B",
  "Wilson Pro Overgrip · Tourna Grip · Asics Gel-Resolution 9 · Slinger Bag",
  "Amazon.es (España) y Amazon.com (USA / Latinoamérica)",
];

const COMMON_MISTAKES = [
  {
    mistake: "Poner monofilamento de poliéster a 25–26 kg en una raqueta rígida (RA > 69)",
    impact: "Riesgo alto de epicondilitis (codo de tenista)",
    fix: "En marcos potentes como Pure Drive o Pure Aero mantén el poliéster entre 21 y 23,5 kg, o pásate a híbrido / multifilamento.",
  },
  {
    mistake: "Mantener el mismo poliéster 6 meses o 1 año porque «todavía no se ha roto»",
    impact: "Cuerda muerta sin elasticidad ni retorno de energía",
    fix: "El poliéster pierde su capacidad de deslizamiento tras 15–25 horas de pista; corta y reencuerda antes de notar sobrecarga en el antebrazo.",
  },
  {
    mistake: "Elegir el mismo cordaje profesional (1.30 mm rígido) siendo principiante",
    impact: "Bola corta, golpes forzados y pérdida de punto dulce",
    fix: "Empieza con tripa sintética (Prince Duraflex) o multifilamento (Head Velocity MLT / Wilson NXT) a 23–24,5 kg.",
  },
  {
    mistake: "Dejar la raqueta todo el verano en el maletero del coche sin raquetero térmico",
    impact: "Pérdida inmediata de 1,5 a 2,5 kg de tensión",
    fix: "Transporta tus raquetas en compartimento isotérmico (Thermoguard / CCT+) y guárdalas siempre a temperatura ambiente.",
  },
  {
    mistake: "Jugar al tenis con zapatillas de running o con pelotas sin presión de bote",
    impact: "Esguinces laterales de tobillo y golpeo pesado en muñeca",
    fix: "Usa calzado con estabilizador lateral adaptado a tu pista (espiga Clay o All Court) y conserva tus pelotas en un presurizador.",
  },
];

const HOME_FAQS = [
  {
    q: "¿Qué tensión de cordaje debo poner en mi raqueta de tenis (en kg y libras)?",
    a: "Como referencia general en un aro de 100 pulgadas cuadradas (16x19): un monofilamento de poliéster rinde óptimo entre 21 y 24 kg (46–53 lbs), mientras que un multifilamento o tripa sintética suele encordarse entre 23 y 25,5 kg (51–56 lbs). Usa nuestro Selector Interactivo arriba para ajustarlo a tu raqueta exacta.",
  },
  {
    q: "¿Qué cordaje es mejor si tengo dolor de codo o epicondilitis?",
    a: "Evita los monofilamentos de poliéster rígidos y opta por un multifilamento de poliuretano de alta absorción (como Tecnifibre X-One Biphase, Wilson NXT o Head Velocity MLT) o tripa natural en calibre 1.30 mm a tensión media-baja (22,5–24 kg).",
  },
  {
    q: "¿Cada cuánto tiempo hay que cambiar el cordaje aunque no se rompa?",
    a: "La regla clásica de club dice: tantas veces al año como días juegas por semana. Si utilizas poliéster, sus propiedades elásticas decaen tras 15–25 horas de pista; si juegas con multifilamento o tripa sintética, puedes apurarlo hasta que se deshilache o notes pérdida de control.",
  },
  {
    q: "¿Por qué los botones de compra abren Amazon.es o Amazon.com automáticamente?",
    a: "Detectamos tu zona horaria e idioma para enviarte a la tienda más cómoda en envío y divisa: España y Europa abren Amazon.es, mientras que Latinoamérica y Estados Unidos abren Amazon.com. Además, cada botón te permite cambiar de tienda en un solo clic.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  // STRICT RULE: ONLY currently published transactional articles with verified local <100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    inLanguage: "es",
    description:
      "Selector interactivo de cordajes y tensión de tenis (kg/lbs), guías técnicas de equipamiento y comparativas reales en Amazon.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. HERO CON SIMULADOR PISTA DURA ↔ TIERRA BATIDA (motor visual prunex1.com) */}
      <CourtTensionHero publishedCount={published.length} />

      {/* 2. DOBLE CINTA BIDIRECCIONAL A 60FPS */}
      <div className="border-y border-[#e2dfd6] bg-white py-4">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-sm font-bold text-[#0b1d33]"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[1px] bg-[#c84b28]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9f3618]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. SELECTOR INTERACTIVO DE CORDAJE Y TENSIÓN (KG / LBS) */}
      <section className="wrap py-12 sm:py-16" data-reveal>
        <StringTensionSelector />
      </section>

      {/* 4. GALERÍA VISUAL OBLIGATORIA DE COMPARATIVAS CON FOTOGRAFÍA REAL (SOLO 20 requiresImage: true) */}
      {photoComparisons.length > 0 && (
        <section className="border-y border-[#e2dfd6] bg-white py-14 sm:py-20" data-reveal>
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-[#0b1d33] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c6e53b]">
                  Rankings y Análisis Destacados
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0b1d33] sm:text-4xl">
                  Comparativas principales de equipamiento con fotografía editorial
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                  Selección de nuestras 20 guías comerciales estrella en Amazon: cordajes de
                  poliéster y multifilamento, raquetas, pelotas, presurizadores, overgrips,
                  zapatillas, raqueteros térmicos y máquinas lanzapelotas.
                </p>
              </div>
              <Link
                href="/guias/"
                className="rounded-xl border border-slate-300 bg-[#f7f6f2] px-4 py-2.5 font-display text-xs font-bold text-[#0b1d33] hover:border-[#c84b28]"
              >
                Ver catálogo completo →
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {photoComparisons.map((art) => (
                <article key={art.slug} className="tennis-card flex flex-col overflow-hidden">
                  <Link href={`/${art.slug}/`} className="block overflow-hidden bg-[#0b1d33]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={art.image!}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#c84b28]">
                      {art.transactionalSubtype ? SUBTYPE_LABELS[art.transactionalSubtype] : "Comparativa"}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-[#0b1d33]">
                      <Link href={`/${art.slug}/`} className="hover:text-[#c84b28]">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                      {art.metaDescription}
                    </p>
                    <Link
                      href={`/${art.slug}/`}
                      className="mt-3 inline-flex items-center font-mono text-[11px] font-bold text-[#0b1d33] hover:text-[#c84b28]"
                    >
                      Ver análisis →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. BENTO DE LOS 8 CLUSTERS TEMÁTICOS DE TENIS */}
      <section className="wrap py-14 sm:py-20" data-reveal>
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full bg-[#f9ebe6] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#9f3618]">
            8 Categorías Especializadas
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0b1d33] sm:text-4xl">
            Explora por tipo de cordaje, raqueta o equipamiento de pista
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c) => {
            const count = clusterCounts.get(c.id) || 0;
            return (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                className="tennis-card group flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl" aria-hidden="true">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-[#f7f6f2] px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                      {count} guías
                    </span>
                  </div>
                  <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-wider text-[#c84b28]">
                    {c.badge}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-extrabold text-[#0b1d33] group-hover:text-[#c84b28]">
                    {c.shortName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                    {c.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex font-display text-xs font-bold text-[#0b1d33]">
                  Entrar al hub →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. COMPARADOR DE MATERIALES + 5 ERRORES COSTOSOS + RECOMENDACIÓN AMAZON */}
      <section className="wrap pb-14 space-y-8" data-reveal>
        <StringMaterialMatrix />

        <div className="rounded-3xl border border-[#e2dfd6] bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-[#0b1d33] sm:text-3xl">
            5 errores habituales que arruinan tu encordado y sobrecargan tu codo
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Resumen técnico de los fallos más frecuentes al elegir cordaje, tensión o equipamiento
            en jugadores de club.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#0b1d33] font-mono text-xs uppercase text-[#c6e53b]">
                <tr>
                  <th className="rounded-tl-xl px-4 py-3">Error habitual</th>
                  <th className="px-4 py-3">Consecuencia</th>
                  <th className="rounded-tr-xl px-4 py-3">Solución técnica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMMON_MISTAKES.map((row) => (
                  <tr key={row.mistake}>
                    <td className="px-4 py-3 font-semibold text-[#0b1d33]">{row.mistake}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded-md bg-rose-100 px-2.5 py-0.5 font-mono text-xs font-bold text-rose-900">
                        {row.impact}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{row.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <AmazonProductCard product={FEATURED_AMAZON_CATALOG["cordajes-poliester-y-efectos"]} />
      </section>

      {/* 7. GUÍAS TÉCNICAS DESTACADAS + PREGUNTAS FRECUENTES */}
      <section className="wrap pb-10 grid gap-10 lg:grid-cols-12" data-reveal>
        <div className="lg:col-span-6">
          <h2 className="font-display text-2xl font-extrabold text-[#0b1d33]">
            Guías técnicas sobre tensión, mantenimiento y materiales
          </h2>
          <div className="mt-5 space-y-3">
            {featuredInfo.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="tennis-card block p-4"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#c84b28]">
                  Guía Técnica · {art.readTime}
                </span>
                <h3 className="mt-1 font-display text-base font-extrabold text-[#0b1d33] hover:text-[#c84b28]">
                  {art.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">{art.metaDescription}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="font-display text-2xl font-extrabold text-[#0b1d33]">
            Preguntas frecuentes sobre cordajes y equipamiento
          </h2>
          <div className="mt-5 space-y-3">
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-[#e2dfd6] bg-white p-4"
              >
                <summary className="cursor-pointer list-none font-display text-sm font-bold text-[#0b1d33]">
                  <span className="flex items-center justify-between gap-3">
                    <span>{faq.q}</span>
                    <span className="font-mono text-lg text-[#c84b28] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
