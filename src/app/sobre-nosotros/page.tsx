import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description:
    "Conoce cómo investigamos, evaluamos y comparamos cordajes, raquetas, pelotas, grips, zapatillas y máquinas de tenis en QueCuerdaUso.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <div className="wrap max-w-4xl py-12">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c84b28]">
        Transparencia y Metodología E-E-A-T
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0b1d33] sm:text-5xl">
        Sobre {SITE_DOMAIN} y cómo evaluamos cada cordaje y raqueta
      </h1>

      <div className="mt-8 space-y-6 rounded-3xl border border-[#e2dfd6] bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-8 sm:text-base">
        <p>
          <strong>{SITE_DOMAIN}</strong> es una guía independiente en español dedicada al
          equipamiento de tenis para jugadores principiantes, intermedios de club y competidores
          avanzados en España y Latinoamérica. Nacimos para resolver la duda técnica más descuidada
          en el tenis amateur: cómo emparejar correctamente el marco, el material del cordaje, el
          calibre y la tensión en kilos o libras para jugar mejor sin lesionar el codo.
        </p>

        <h2 className="font-display text-2xl font-extrabold text-[#0b1d33]">
          Cómo investigamos y evaluamos los productos
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Verificación de fichas técnicas reales:</strong> contrastamos calibres reales en
            milímetros (Gauge 15L a 18), rigidez estática de cordajes y marcos (índice RA),
            patrones de encordado (16x19, 16x20, 18x20), pesos sin encordar, balances y compuestos
            de suela publicados por Wilson, Babolat, Head, Yonex, Tecnifibre, Luxilon, Solinco,
            Dunlop y Asics.
          </li>
          <li>
            <strong>Enfoque biomecánico y salud del brazo:</strong> nunca recomendamos
            monofilamentos rígidos a tensiones altas para jugadores en iniciación, juniors o
            personas con molestias de epicondilitis. Nuestros cálculos priorizan la elasticidad
            real del conjunto marco-cuerda.
          </li>
          <li>
            <strong>Disponibilidad verificada en Amazon España y Amazon USA/LatAm:</strong>{" "}
            seleccionamos únicamente modelos con catálogo real, reseñas contrastables y opciones
            coherentes calidad-precio. No inventamos puntuaciones de estrellas ni testimonios
            falsos.
          </li>
          <li>
            <strong>Independencia editorial:</strong> nuestra monetización procede del Programa de
            Afiliados de Amazon y de publicidad gestionada por Google AdSense. Ninguna marca paga
            por aparecer en nuestros rankings o alterar los pros y contras de un análisis.
          </li>
        </ul>

        <h2 className="font-display text-2xl font-extrabold text-[#0b1d33]">
          Titularidad y contacto
        </h2>
        <p>
          El sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
          <strong>{LEGAL_OWNER.name}</strong>, con domicilio en{" "}
          <strong>{LEGAL_OWNER.address}</strong>. Para consultas editoriales, correcciones técnicas
          o colaboraciones, escríbenos a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c84b28] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>

        <div className="pt-2">
          <Link
            href="/calculadora/"
            className="inline-flex rounded-full bg-[#0b1d33] px-5 py-2.5 font-display text-xs font-extrabold text-[#c6e53b]"
          >
            Probar el Selector de Cordaje y Tensión →
          </Link>
        </div>
      </div>
    </div>
  );
}
