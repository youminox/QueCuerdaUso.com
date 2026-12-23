import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#0b1d33] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-extrabold text-white">{SITE_DOMAIN}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Guía independiente en español especializada en cordajes, tensiones orientativas en
              kg/lbs, raquetas, pelotas, grips, zapatillas, raqueteros y máquinas lanzapelotas para
              jugadores principiantes, intermedios y avanzados.
            </p>
            <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-slate-300">
              En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que
              cumplen los requisitos aplicables en Amazon.es y Amazon.com, sin coste adicional para
              ti.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#c6e53b]">
              Cordajes y Raquetas
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/calculadora/" className="hover:text-white">
                  Selector Interactivo de Cordaje y Tensión
                </Link>
              </li>
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}/`} className="hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#c6e53b]">
              Equipamiento de Pista
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}/`} className="hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guias/" className="hover:text-white">
                  Índice de Guías Publicadas
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#c6e53b]">
              Confianza y Legal
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-white">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/aviso-de-afiliados/" className="hover:text-white">
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-white">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-white">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-white">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#c6e53b] underline decoration-[#c6e53b]/50 underline-offset-2 hover:text-white transition-colors"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . ({LEGAL_OWNER.address})
          </p>
          <p>
            Contacto:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-slate-200 underline">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
