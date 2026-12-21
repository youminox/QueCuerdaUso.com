import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description:
    "Política de privacidad, tratamiento de datos, cookies, Google AdSense, chat online y enlaces de afiliados en QueCuerdaUso.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PoliticaPrivacidadPage() {
  return (
    <div className="wrap max-w-4xl py-12">
      <h1 className="font-display text-3xl font-extrabold text-[#0b1d33] sm:text-4xl">
        Política de Privacidad
      </h1>
      <div className="mt-6 space-y-5 rounded-3xl border border-[#e2dfd6] bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-8 sm:text-base">
        <p>
          La presente Política de Privacidad describe cómo <strong>{SITE_DOMAIN}</strong>, operado
          por <strong>{LEGAL_OWNER.name}</strong>, domiciliado en{" "}
          <strong>{LEGAL_OWNER.address}</strong> y con correo electrónico{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c84b28] underline">
            {LEGAL_OWNER.email}
          </a>
          , recopila, utiliza y protege la información de los visitantes.
        </p>

        <h2 className="font-display text-xl font-extrabold text-[#0b1d33]">
          1. Datos recopilados y finalidad
        </h2>
        <p>
          Navegar por {SITE_DOMAIN} y utilizar nuestro Selector de Cordaje y Tensión no requiere
          registro previo ni facilita datos personales identificables. Únicamente recopilamos datos
          técnicos anónimos (como zona horaria e idioma del navegador para mostrar el enlace
          adecuado a Amazon España o Amazon USA/LatAm), los mensajes que el usuario envíe de forma
          voluntaria mediante el chat asistente online y los correos enviados directamente a{" "}
          {LEGAL_OWNER.email}.
        </p>

        <h2 className="font-display text-xl font-extrabold text-[#0b1d33]">
          2. Publicidad (Google AdSense) y Cookies de terceros
        </h2>
        <p>
          Este sitio utiliza Google AdSense para mostrar anuncios relevantes. Proveedores de
          terceros, incluido Google, utilizan cookies para publicar anuncios basados en las visitas
          anteriores de un usuario a este u otros sitios web. Puedes inhabilitar la publicidad
          personalizada desde la configuración de anuncios de Google o consultar las políticas de
          privacidad de Amazon al visitar enlaces salientes de afiliado.
        </p>

        <h2 className="font-display text-xl font-extrabold text-[#0b1d33]">
          3. Chat online asistente
        </h2>
        <p>
          Las consultas enviadas a través del chat de {SITE_DOMAIN} se registran junto con un
          identificador anónimo de sesión para responder preguntas sobre cordajes y equipamiento de
          tenis y mejorar la calidad de las recomendaciones. No introduzcas información financiera,
          contraseñas ni datos médicos sensibles en el chat.
        </p>

        <h2 className="font-display text-xl font-extrabold text-[#0b1d33]">
          4. Derechos del usuario
        </h2>
        <p>
          Puedes solicitar en cualquier momento acceso, rectificación o eliminación de cualquier
          dato que nos hayas proporcionado escribiendo a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c84b28] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
