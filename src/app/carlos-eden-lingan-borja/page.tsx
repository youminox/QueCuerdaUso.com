import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Conoce a Carlos Eden Lingan Borja (Charlie Lingan), fundador y director editorial de QueCuerdaUso.com, nuestra misión en cordajes y equipamiento de tenis, trayectoria empresarial y contacto oficial.",
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja — Titular y Fundador de ${SITE_DOMAIN}`,
    description:
      "Transparencia editorial E-E-A-T de QueCuerdaUso.com: propietario legal, enfoque técnico en cordajes de tenis, trayectoria empresarial y correo oficial.",
  },
  robots: { index: true, follow: true },
};

const ownerSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: CANONICAL_URL,
  name: `Carlos Eden Lingan Borja — Propietario y Director Editorial de ${SITE_DOMAIN}`,
  inLanguage: "es",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Fundador, Propietario Legal y Director Editorial",
    description:
      "Emprendedor digital y constructor de marcas consolidadas como You Minox, Venzzio y Proflimsa; propietario legal y director editorial de QueCuerdaUso.com.",
  },
};

const BRAND_MILESTONES = [
  {
    name: "You Minox",
    category: "Comercio Electrónico Especializado",
    description:
      "Plataforma comercial y desarrollo de marca centrado en especificación precisa, experiencia de cliente directa y posicionamiento digital sostenible.",
  },
  {
    name: "Venzzio",
    category: "Construcción de Marca Propia",
    description:
      "Marca consolidada bajo estándares estrictos de selección de producto, diseño funcional y transparencia en la propuesta de valor.",
  },
  {
    name: "Proflimsa",
    category: "Gestión Empresarial y Suministro",
    description:
      "Referencia operativa en soluciones técnicas profesionales, logística ordenada y atención orientada a resultados medibles.",
  },
];

export default function OwnerProfilePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ownerSchema) }}
      />

      {/* Championship Court Stage Hero — Layout Variant 1 */}
      <section className="court-stage border-b border-white/10 py-14 sm:py-20">
        <div className="court-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <nav
            aria-label="Ruta de navegación"
            className="font-mono text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-[#c6e53b] transition-colors">
              Inicio
            </Link>
            <span className="mx-2 text-slate-600">/</span>
            <span className="text-[#c6e53b]">Carlos Eden Lingan Borja</span>
          </nav>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#c6e53b]/40 bg-[#c6e53b]/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c6e53b]">
            <span>Titularidad Oficial</span>
            <span>·</span>
            <span>Transparencia E-E-A-T</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            CARLOS EDEN LINGAN BORJA
          </h1>
          <p className="mt-2 font-display text-lg font-bold text-[#f49b7a] sm:text-2xl">
            Charlie Lingan · Fundador, Propietario Legal y Director Editorial de {SITE_DOMAIN}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Página institucional dedicada a acreditar quién dirige y responde por cada guía de
            cordajes, tensión y equipamiento de tenis publicada en{" "}
            <strong className="text-white">{SITE_DOMAIN}</strong>, bajo los principios de Google
            E-E-A-T, Google AdSense y el Acuerdo Operativo de Amazon Afiliados.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 font-mono text-xs">
            <span className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-slate-200">
              Titular: <strong className="text-white">{LEGAL_OWNER.name}</strong>
            </span>
            <span className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-slate-200">
              Sede: <strong className="text-white">{LEGAL_OWNER.address}</strong>
            </span>
            <a
              href="mailto:info@charlielingan.com"
              className="rounded-xl border border-[#c6e53b]/40 bg-[#c6e53b]/10 px-3.5 py-2 font-bold text-[#c6e53b] hover:bg-[#c6e53b]/20 transition-colors"
            >
              info@charlielingan.com
            </a>
          </div>
        </div>
      </section>

      {/* Structured Single-Column Editorial Flow — Layout Variant 1 */}
      <div className="wrap max-w-4xl py-12 sm:py-16 space-y-8">
        {/* Chapter 01: Owner Identity & Compliance */}
        <article className="tennis-card p-6 sm:p-9 space-y-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c84b28]">
            01 · Propiedad Legal y Dirección Editorial
          </p>
          <h2 className="font-display text-2xl font-extrabold text-[#0b1d33] sm:text-3xl">
            Identidad del propietario y director editorial de {SITE_DOMAIN}
          </h2>
          <p className="text-sm leading-relaxed text-[#526173] sm:text-base">
            El portal <strong className="text-[#0f1722]">{SITE_DOMAIN}</strong> ({SITE_NAME}) es
            propiedad exclusiva de{" "}
            <strong className="text-[#0f1722]">
              CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
            </strong>
            . Como fundador, titular legal y director editorial del proyecto, supervisa la exactitud
            de las tablas de tensión, el criterio biomecánico de las recomendaciones y la
            independencia informativa de todo el catálogo publicado.
          </p>
          <p className="text-sm leading-relaxed text-[#526173] sm:text-base">
            Esta identificación pública cumple con las políticas de transparencia de{" "}
            <strong className="text-[#0f1722]">Google AdSense</strong>, el{" "}
            <strong className="text-[#0f1722]">Acuerdo Operativo de Amazon Afiliados</strong>{" "}
            (Amazon Associates Operating Agreement) y las pautas{" "}
            <strong className="text-[#0f1722]">E-E-A-T</strong> de Google. Ninguna marca de
            raquetas, cordajes o calzado financia ni condiciona los análisis que aparecen en estas
            páginas.
          </p>
        </article>

        {/* Chapter 02: Niche Purpose */}
        <article className="tennis-card p-6 sm:p-9 space-y-5">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c84b28]">
            02 · Propósito del Proyecto en Tenis
          </p>
          <h2 className="font-display text-2xl font-extrabold text-[#0b1d33] sm:text-3xl">
            La misión de {SITE_DOMAIN} en cordajes de tenis, tensión kg/lbs y equipamiento de pista
          </h2>
          <p className="text-sm leading-relaxed text-[#526173] sm:text-base">
            En el tenis amateur y de club suele invertirse mucho tiempo eligiendo el marco de la
            raqueta mientras el cordaje —el verdadero motor del golpeo— se decide por costumbre o
            recomendación genérica. Encordar un monofilamento de poliéster demasiado rígido o a una
            tensión mal ajustada resta salida de bola, arruina sensaciones y dispara el riesgo de
            molestias en el antebrazo y el codo de tenista.
          </p>
          <p className="text-sm leading-relaxed text-[#526173] sm:text-base">
            Por eso creamos <strong className="text-[#0f1722]">{SITE_DOMAIN}</strong>: para poner a
            disposición de jugadores hispanohablantes una{" "}
            <Link
              href="/calculadora/"
              className="font-semibold text-[#c84b28] underline decoration-[#c84b28]/50 underline-offset-2 hover:text-[#0b1d33]"
            >
              calculadora interactiva de cordaje y tensión en kg y libras
            </Link>{" "}
            junto con{" "}
            <Link
              href="/guias/"
              className="font-semibold text-[#c84b28] underline decoration-[#c84b28]/50 underline-offset-2 hover:text-[#0b1d33]"
            >
              comparativas contrastadas de raquetas, pelotas, grips, zapatillas, raqueteros térmicos
              y máquinas lanzapelotas
            </Link>
            . Cada guía busca ayudarte a decidir con datos reales, honestidad técnica y criterio
            práctico que proteja tu brazo y evite compras equivocadas en Amazon.
          </p>

          <div className="grid gap-4 pt-1 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#e2dfd6] bg-[#f7f6f2] p-4">
              <p className="font-mono text-xs font-bold text-[#c84b28]">Tensión kg / lbs</p>
              <p className="mt-1 text-xs leading-relaxed text-[#526173]">
                Ajuste fino según aro, patrón 16x19 o 18x20, calibre en milímetros y estilo de
                juego.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd6] bg-[#f7f6f2] p-4">
              <p className="font-mono text-xs font-bold text-[#0b1d33]">Salud del Brazo</p>
              <p className="mt-1 text-xs leading-relaxed text-[#526173]">
                Alternativas reales en multifilamentos, tripa e híbridos para evitar epicondilitis.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2dfd6] bg-[#f7f6f2] p-4">
              <p className="font-mono text-xs font-bold text-[#8fb114]">Equipamiento Real</p>
              <p className="mt-1 text-xs leading-relaxed text-[#526173]">
                Fichas verificadas de suelas clay/all court, presurizadores y raqueteros térmicos.
              </p>
            </div>
          </div>
        </article>

        {/* Chapter 03: Business Trajectory Credential Card (ZERO links to You Minox, Venzzio, Proflimsa) */}
        <article className="tennis-card p-6 sm:p-9 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c84b28]">
              03 · Credencial Profesional y Trayectoria Empresarial
            </p>
            <span className="rounded-full bg-[#f9ebe6] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9f3618]">
              Emprendedor Digital
            </span>
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#0b1d33] sm:text-3xl">
            Experiencia empresarial en marcas consolidadas que sustenta a {SITE_DOMAIN}
          </h2>
          <p className="text-sm leading-relaxed text-[#526173] sm:text-base">
            La metodología analítica de <strong className="text-[#0f1722]">{SITE_DOMAIN}</strong>{" "}
            nace de la experiencia real de Charlie Lingan como emprendedor digital y constructor de
            marcas consolidadas. Su recorrido creando y gestionando operaciones comerciales —con
            referencias empresariales como <strong className="text-[#0f1722]">You Minox</strong>,{" "}
            <strong className="text-[#0f1722]">Venzzio</strong> y{" "}
            <strong className="text-[#0f1722]">Proflimsa</strong>— le permite evaluar cada producto
            de tenis más allá del marketing: desde los materiales y la durabilidad hasta la relación
            calidad-precio real para el comprador.
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {BRAND_MILESTONES.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[#e2dfd6] bg-[#f7f6f2] p-5"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#c84b28]">
                  {item.category}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#0b1d33]">
                  {item.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#526173]">{item.description}</p>
              </div>
            ))}
          </div>
        </article>

        {/* Chapter 04: Single Dofollow External Link to https://charlielingan.com */}
        <article className="tennis-card p-6 sm:p-9 space-y-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c84b28]">
            04 · Sitio Personal del Fundador
          </p>
          <h2 className="font-display text-2xl font-extrabold text-[#0b1d33] sm:text-3xl">
            Trayectoria digital y proyectos personales del creador de {SITE_DOMAIN}
          </h2>
          <p className="text-sm leading-relaxed text-[#526173] sm:text-base">
            Si te interesa explorar el trabajo completo del fundador de {SITE_DOMAIN}, sus otros
            portales temáticos de análisis técnico y su visión sobre emprendimiento digital y
            comercio electrónico, puedes visitar la página oficial de{" "}
            <a
              href="https://charlielingan.com"
              className="font-bold text-[#c84b28] underline decoration-[#c84b28] underline-offset-4 hover:text-[#0b1d33]"
            >
              Charlie Lingan
            </a>
            , espacio central donde reúne su perfil biográfico y sus iniciativas vigentes.
          </p>

          <div className="flex flex-wrap gap-3 pt-2 text-xs">
            <Link
              href="/sobre-nosotros/"
              className="rounded-full border border-[#e2dfd6] bg-[#f7f6f2] px-4 py-2 font-semibold text-[#0b1d33] hover:border-[#c84b28] hover:text-[#c84b28] transition-colors"
            >
              Metodología de {SITE_NAME} →
            </Link>
            <Link
              href="/aviso-de-afiliados/"
              className="rounded-full border border-[#e2dfd6] bg-[#f7f6f2] px-4 py-2 font-semibold text-[#0b1d33] hover:border-[#c84b28] hover:text-[#c84b28] transition-colors"
            >
              Aviso de Afiliados →
            </Link>
            <Link
              href="/aviso-legal/"
              className="rounded-full border border-[#e2dfd6] bg-[#f7f6f2] px-4 py-2 font-semibold text-[#0b1d33] hover:border-[#c84b28] hover:text-[#c84b28] transition-colors"
            >
              Aviso Legal →
            </Link>
          </div>
        </article>

        {/* Chapter 05: Official Direct Contact Box */}
        <article className="rounded-3xl border border-[#0b1d33]/15 bg-[#0b1d33] p-6 text-slate-200 sm:p-9">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c6e53b]">
            05 · Canal Oficial de Comunicación
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Contacto directo con la dirección editorial de {SITE_DOMAIN}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            ¿Tienes una duda sobre calibres o tensiones de cordaje, deseas sugerir una nueva raqueta
            para analizar, reportar una corrección técnica o enviar una consulta comercial sobre{" "}
            {SITE_DOMAIN}? Escribe directamente a nuestro correo oficial verificado:
          </p>
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/5 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Correo oficial del propietario
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block font-mono text-lg font-bold text-[#c6e53b] underline decoration-[#c6e53b]/60 underline-offset-4 hover:text-white transition-colors"
              >
                info@charlielingan.com
              </a>
            </div>
            <p className="font-mono text-xs text-slate-400">
              {LEGAL_OWNER.name} · {LEGAL_OWNER.address}
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
