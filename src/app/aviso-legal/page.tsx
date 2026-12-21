import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto | ${SITE_DOMAIN}`,
  description:
    "Datos del titular, aviso legal y canales oficiales de contacto de QueCuerdaUso.com.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap max-w-4xl py-12">
      <h1 className="font-display text-3xl font-extrabold text-[#0b1d33] sm:text-4xl">
        Aviso Legal y Contacto
      </h1>
      <div className="mt-6 space-y-5 rounded-3xl border border-[#e2dfd6] bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-8 sm:text-base">
        <p>
          En cumplimiento del deber de transparencia informativa, se hacen constar los datos
          identificativos del titular del sitio web <strong>{SITE_DOMAIN}</strong>:
        </p>

        <ul className="space-y-2 rounded-2xl bg-[#f7f6f2] p-5 font-mono text-xs sm:text-sm">
          <li>
            <strong>Dominio:</strong> {SITE_DOMAIN} ({SITE_URL})
          </li>
          <li>
            <strong>Titular:</strong> {LEGAL_OWNER.name}
          </li>
          <li>
            <strong>Domicilio:</strong> {LEGAL_OWNER.address}
          </li>
          <li>
            <strong>Correo electrónico de contacto:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c84b28] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
        </ul>

        <h2 className="font-display text-xl font-extrabold text-[#0b1d33]">
          Canales de contacto
        </h2>
        <p>
          Si detectas una especificación desactualizada en algún modelo de cordaje o raqueta,
          deseas proponer una comparativa nueva o ejercer tus derechos legales sobre datos
          personales, escribe directamente a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c84b28] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          indicando en el asunto <em>{SITE_DOMAIN}</em>.
        </p>
      </div>
    </div>
  );
}
