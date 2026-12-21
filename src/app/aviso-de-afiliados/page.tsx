import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description:
    "Información transparente sobre el Programa de Afiliados de Amazon en QueCuerdaUso.com (Amazon.es y Amazon.com).",
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
  robots: { index: true, follow: true },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="wrap max-w-4xl py-12">
      <h1 className="font-display text-3xl font-extrabold text-[#0b1d33] sm:text-4xl">
        Aviso de Afiliados de Amazon
      </h1>
      <div className="mt-6 space-y-5 rounded-3xl border border-[#e2dfd6] bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-8 sm:text-base">
        <p>
          <strong>{SITE_DOMAIN}</strong>, titularidad de <strong>{LEGAL_OWNER.name}</strong> (
          {LEGAL_OWNER.address}), participa en el Programa de Afiliados de Amazon EU (Amazon.es) y
          en Amazon Services LLC Associates Program (Amazon.com), programas de publicidad para
          afiliados diseñados para ofrecer a sitios web un modo de obtener comisiones por
          publicidad, publicitando e incluyendo enlaces a Amazon.es y Amazon.com.
        </p>
        <p>
          <strong>
            En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que
            cumplen los requisitos aplicables.
          </strong>
        </p>
        <p>
          Comprar un producto a través de nuestros enlaces hacia Amazon{" "}
          <strong>no supone ningún coste adicional</strong> para el usuario: el precio final,
          envío, garantía y política de devoluciones son exactamente los mismos que ofrece Amazon
          en su plataforma oficial. Todos los enlaces comerciales hacia Amazon están marcados
          técnicamente con los atributos <code>rel=&quot;nofollow sponsored&quot;</code>.
        </p>
        <p>
          Los precios, disponibilidad y características técnicas mostrados en nuestras comparativas
          son orientativos a la fecha de publicación y pueden variar en Amazon en cualquier
          momento. Para cualquier consulta puedes escribir a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c84b28] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
