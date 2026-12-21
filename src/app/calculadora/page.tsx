import type { Metadata } from "next";
import Link from "next/link";
import StringTensionSelector from "@/components/StringTensionSelector";
import StringMaterialMatrix from "@/components/StringMaterialMatrix";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Selector de Cordaje y Calculadora de Tensión de Tenis (kg y lbs)",
  description:
    "Calcula qué cordaje, calibre y rango de tensión orientativo en kilos y libras necesita tu raqueta según tu nivel, estilo de juego, superficie y salud del codo.",
  alternates: { canonical: `${SITE_URL}/calculadora/` },
  robots: { index: true, follow: true },
};

const TENSION_CONVERSION = [
  ["19 kg", "42 lbs", "Poliéster suave en 18x20 o máxima salida en frío"],
  ["20 kg", "44 lbs", "Poliéster de control para spin moderno y confort"],
  ["21 kg", "46 lbs", "Poliéster en aro 98 o raqueta rígida (RA > 69)"],
  ["22 kg", "48,5 lbs", "Punto dulce universal para co-poliéster en aro 100"],
  ["23 kg", "51 lbs", "Equilibrio control-potencia en poliéster / híbrido"],
  ["24 kg", "53 lbs", "Multifilamento o tripa sintética equilibrada"],
  ["25 kg", "55 lbs", "Multifilamento orientado a control o aro oversize"],
  ["26 kg", "57 lbs", "Tripa natural o multifilamento para golpes potentes"],
  ["27 kg", "59,5 lbs", "Control máximo en tripa natural / multifilamento"],
];

export default function CalculadoraPage() {
  return (
    <div className="pb-16">
      <header className="court-stage py-10 sm:py-14">
        <div className="court-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <nav className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#c6e53b]">Selector de Cordaje y Tensión</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Selector de Cordaje y Calculadora de Tensión (kg / lbs)
          </h1>
          <p className="mt-3 text-base text-slate-200">
            Herramienta interactiva de {SITE_DOMAIN} para elegir material de cuerda, calibre y
            tensión orientativa según tu raqueta, experiencia y protección articular.
          </p>
        </div>
      </header>

      <div className="wrap mt-8 space-y-10">
        <StringTensionSelector />
        <StringMaterialMatrix />

        <section className="rounded-3xl border border-[#e2dfd6] bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-[#0b1d33]">
            Tabla rápida de equivalencia entre kilos (kg) y libras (lbs) en tenis
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            En España y Europa se encuerda habitualmente en kilogramos (kg), mientras que en Estados
            Unidos y gran parte de Latinoamérica se utilizan libras (lbs). Usa esta tabla de
            conversión directa (1 kg = 2,2046 lbs):
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#0b1d33] font-mono text-xs uppercase text-[#c6e53b]">
                <tr>
                  <th className="rounded-tl-xl px-4 py-3">Kilogramos (ES / EU)</th>
                  <th className="px-4 py-3">Libras (USA / LatAm)</th>
                  <th className="rounded-tr-xl px-4 py-3">Aplicación más frecuente</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {TENSION_CONVERSION.map(([kg, lbs, use]) => (
                  <tr key={kg}>
                    <td className="px-4 py-3 font-mono font-bold text-[#0b1d33]">{kg}</td>
                    <td className="px-4 py-3 font-mono font-semibold text-[#c84b28]">{lbs}</td>
                    <td className="px-4 py-3 text-slate-600">{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
