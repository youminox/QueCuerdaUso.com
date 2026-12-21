import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso | ${SITE_DOMAIN}`,
  description:
    "Condiciones legales de acceso, uso del selector orientativo de cordajes y propiedad intelectual de QueCuerdaUso.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosCondicionesPage() {
  return (
    <div className="wrap max-w-4xl py-12">
      <h1 className="font-display text-3xl font-extrabold text-[#0b1d33] sm:text-4xl">
        Términos y Condiciones de Uso
      </h1>
      <div className="mt-6 space-y-5 rounded-3xl border border-[#e2dfd6] bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-8 sm:text-base">
        <p>
          El acceso y uso del portal <strong>{SITE_DOMAIN}</strong>, titularidad de{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciliado en{" "}
          <strong>{LEGAL_OWNER.address}</strong> (correo:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c84b28] underline">
            {LEGAL_OWNER.email}
          </a>
          ), implica la aceptación plena de los presentes Términos y Condiciones.
        </p>

        <h2 className="font-display text-xl font-extrabold text-[#0b1d33]">
          1. Carácter orientativo de las recomendaciones
        </h2>
        <p>
          Las tensiones en kilogramos y libras, calibres, recomendaciones de cordajes y guías sobre
          prevención de molestias articulares (como la epicondilitis o codo de tenista) publicadas
          en {SITE_DOMAIN} tienen carácter estrictamente informativo y orientativo. Respeta siempre
          el rango máximo de tensión indicado por el fabricante en el marco de tu raqueta y consulta
          a un profesional de la salud o fisioterapeuta ante cualquier lesión deportiva.
        </p>

        <h2 className="font-display text-xl font-extrabold text-[#0b1d33]">
          2. Enlaces externos y compras en Amazon
        </h2>
        <p>
          {SITE_DOMAIN} no vende directamente productos ni gestiona pagos o envíos. Todas las
          compras realizadas a través de enlaces salientes hacia Amazon.es o Amazon.com se rigen
          exclusivamente por las condiciones de venta, precios, garantías y devoluciones de Amazon
          y sus vendedores.
        </p>

        <h2 className="font-display text-xl font-extrabold text-[#0b1d33]">
          3. Propiedad intelectual
        </h2>
        <p>
          Todos los textos, tablas comparativas, diseño, código y contenido editorial de{" "}
          {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Las marcas comerciales mencionadas
          (Wilson, Babolat, Head, Yonex, Tecnifibre, Luxilon, Solinco, Dunlop, Asics, Amazon, entre
          otras) pertenecen exclusivamente a sus respectivos propietarios y se citan con fines
          informativos y comparativos.
        </p>
      </div>
    </div>
  );
}
