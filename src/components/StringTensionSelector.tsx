"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import { openChat, PREFILL_CALC_EVENT } from "@/lib/chat-constants";

interface RacketPreset {
  id: string;
  label: string;
  headSqIn: number;
  pattern: "16x19" | "18x20" | "16x20";
  ra: number; // stiffness
  basePolyKg: number;
  baseMultiKg: number;
  notes: string;
}

const RACKET_PRESETS: RacketPreset[] = [
  {
    id: "pure-aero-100",
    label: "Babolat Pure Aero 100 (100\" · 16x19 · RA 69)",
    headSqIn: 100,
    pattern: "16x19",
    ra: 69,
    basePolyKg: 23.0,
    baseMultiKg: 24.5,
    notes: "Marco rígido orientado a topspin; conviene evitar tensiones extremas con poliéster duro.",
  },
  {
    id: "pure-drive-100",
    label: "Babolat Pure Drive 100 (100\" · 16x19 · RA 71)",
    headSqIn: 100,
    pattern: "16x19",
    ra: 71,
    basePolyKg: 23.5,
    baseMultiKg: 25.0,
    notes: "Alta potencia gratuita y rigidez elevada (RA 71); excelente con poliéster blando o híbrido.",
  },
  {
    id: "wilson-clash-100",
    label: "Wilson Clash 100 (100\" · 16x19 · RA 56)",
    headSqIn: 100,
    pattern: "16x19",
    ra: 56,
    basePolyKg: 22.5,
    baseMultiKg: 24.0,
    notes: "Marco muy flexible ideal para brazo sensible; admite 0,5 kg extra de control sin dañar el codo.",
  },
  {
    id: "wilson-blade-98-16x19",
    label: "Wilson Blade 98 / Pro Staff 97 (98\" · 16x19 · RA 62)",
    headSqIn: 98,
    pattern: "16x19",
    ra: 62,
    basePolyKg: 22.0,
    baseMultiKg: 23.5,
    notes: "Aro compacto de precisión: bajar 1 kg respecto a un aro 100 amplía el punto dulce.",
  },
  {
    id: "blade-98-18x20",
    label: "Raqueta Control 98\" Patrón Cerrado (98\" · 18x20 · RA 62)",
    headSqIn: 98,
    pattern: "18x20",
    ra: 62,
    basePolyKg: 21.0,
    baseMultiKg: 23.0,
    notes: "El patrón denso 18x20 ya aporta máximo control y rigidez de tamiz; agradece calibres finos (1.20–1.25) y menor tensión.",
  },
  {
    id: "head-speed-mp",
    label: "Head Speed MP / Gravity MP (100\" · 16x19 · RA 60)",
    headSqIn: 100,
    pattern: "16x19",
    ra: 60,
    basePolyKg: 22.5,
    baseMultiKg: 24.0,
    notes: "Equilibrio sobresaliente entre control, sensación y confort en toda la pista.",
  },
  {
    id: "head-radical-mp",
    label: "Head Radical MP / Tecnifibre T-Fight (98\" · 16x19 · RA 65)",
    headSqIn: 98,
    pattern: "16x19",
    ra: 65,
    basePolyKg: 22.0,
    baseMultiKg: 23.5,
    notes: "Respuesta directa y precisa; brilla con co-poliésteres de tacto medio o híbridos.",
  },
  {
    id: "yonex-ezone-100",
    label: "Yonex EZONE 100 / VCORE 100 (100\" · 16x19 · RA 66)",
    headSqIn: 100,
    pattern: "16x19",
    ra: 66,
    basePolyKg: 22.5,
    baseMultiKg: 24.5,
    notes: "Cabeza isométrica con punto dulce generoso; pareja natural con poliésteres suaves como PolyTour Pro.",
  },
  {
    id: "oversize-105",
    label: "Raqueta Ligera / Oversize (104–115\" · Head Ti.S6 · Iniciación)",
    headSqIn: 107,
    pattern: "16x19",
    ra: 70,
    basePolyKg: 24.0,
    baseMultiKg: 25.0,
    notes: "Aro amplio y peso ligero (<270 g): evitar monofilamentos rígidos; multifilamento o tripa sintética protegen el brazo.",
  },
];

type Level = "principiante" | "intermedio" | "avanzado";
type Style = "topspin" | "plano" | "todoterreno" | "confort";
type Priority = "equilibrio" | "control-spin" | "potencia-confort" | "codo" | "durabilidad";
type CourtEnv = "dura" | "tierra" | "frio";

interface RecProduct {
  name: string;
  role: string;
  queryES: string;
  queryUS: string;
}

const kgToLbs = (kg: number) => Math.round(kg * 2.20462);
const roundHalf = (n: number) => Math.round(n * 2) / 2;

export default function StringTensionSelector() {
  const [racketId, setRacketId] = useState<string>("pure-aero-100");
  const [level, setLevel] = useState<Level>("intermedio");
  const [style, setStyle] = useState<Style>("topspin");
  const [priority, setPriority] = useState<Priority>("equilibrio");
  const [courtEnv, setCourtEnv] = useState<CourtEnv>("dura");

  useEffect(() => {
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ racketId?: string; level?: Level; priority?: Priority }>).detail;
      if (detail?.racketId) setRacketId(detail.racketId);
      if (detail?.level) setLevel(detail.level);
      if (detail?.priority) setPriority(detail.priority);
    };
    window.addEventListener(PREFILL_CALC_EVENT, handler);
    return () => window.removeEventListener(PREFILL_CALC_EVENT, handler);
  }, []);

  const result = useMemo(() => {
    const racket = RACKET_PRESETS.find((r) => r.id === racketId) || RACKET_PRESETS[0];

    // Decide string architecture
    let stringFamily = "Co-Poliéster Blando (Soft Poly)";
    let isPoly = true;
    let isHybrid = false;
    let gauge = "1.25 mm (Gauge 17)";
    let restringInterval = "Cada 18–25 horas de pista (o 2–3 meses)";
    let products: RecProduct[] = [];

    if (priority === "codo") {
      stringFamily = "Multifilamento de Poliuretano (Máxima Protección Articular)";
      isPoly = false;
      gauge = racket.pattern === "18x20" ? "1.25 mm (Gauge 17)" : "1.30 mm (Gauge 16)";
      restringInterval = "Hasta rotura o cada 35–45 horas (mantiene elasticidad)";
      products = [
        {
          name: "Tecnifibre X-One Biphase 1.24 / 1.30 mm",
          role: "Referencia absoluta en confort",
          queryES: "Tecnifibre X-One Biphase cordaje tenis",
          queryUS: "Tecnifibre X-One Biphase tennis string",
        },
        {
          name: "Head Velocity MLT 1.25 / 1.30 mm",
          role: "Mejor relación calidad-precio para el codo",
          queryES: "Head Velocity MLT cordaje tenis",
          queryUS: "Head Velocity MLT tennis string",
        },
        {
          name: "Wilson NXT Comfort 16 / 17",
          role: "Tacto suave tipo tripa natural",
          queryES: "Wilson NXT cordaje tenis multifilamento",
          queryUS: "Wilson NXT tennis string",
        },
      ];
    } else if (level === "principiante" || racket.headSqIn >= 104) {
      if (priority === "potencia-confort" || style === "confort") {
        stringFamily = "Multifilamento Elástico (Potencia Fácil y Confort)";
        isPoly = false;
        gauge = "1.30 mm (Gauge 16)";
        restringInterval = "Cada 3–6 meses o al deshilacharse";
        products = [
          {
            name: "Head Velocity MLT 1.30 mm",
            role: "Suave, controlable y económico",
            queryES: "Head Velocity MLT 1.30 cordaje tenis",
            queryUS: "Head Velocity MLT 16 tennis string",
          },
          {
            name: "Babolat Xcel 1.30 mm",
            role: "Gran elasticidad y punto dulce amplio",
            queryES: "Babolat Xcel 1.30 cordaje tenis",
            queryUS: "Babolat Xcel 16 tennis string",
          },
        ];
      } else {
        stringFamily = "Tripa Sintética (Synthetic Gut) de Núcleo Sólido";
        isPoly = false;
        gauge = "1.30 mm (Gauge 16)";
        restringInterval = "Cada 3–5 meses (o al perder salida)";
        products = [
          {
            name: "Prince Synthetic Gut Duraflex 16 (1.30 mm)",
            role: "El estándar más vendido en iniciación",
            queryES: "Prince Synthetic Gut Duraflex cordaje tenis",
            queryUS: "Prince Synthetic Gut Duraflex 16 tennis string",
          },
          {
            name: "Wilson Synthetic Gut Power 16",
            role: "Salida limpia y gran durabilidad inicial",
            queryES: "Wilson Synthetic Gut Power cordaje tenis",
            queryUS: "Wilson Synthetic Gut Power 16 tennis string",
          },
        ];
      }
    } else if (priority === "potencia-confort") {
      stringFamily = "Encordado Híbrido (Poliéster Blando + Multifilamento)";
      isPoly = false;
      isHybrid = true;
      gauge = "1.25 mm (Verticales) / 1.30 mm (Horizontales)";
      restringInterval = "Cada 20–30 horas de pista";
      products = [
        {
          name: "Yonex PolyTour Pro 1.25 + Head Velocity MLT 1.30",
          role: "Híbrido equilibrado de control y suavidad",
          queryES: "Yonex PolyTour Pro 1.25 cordaje tenis",
          queryUS: "Yonex PolyTour Pro 125 tennis string",
        },
        {
          name: "Tecnifibre Triax 1.28 mm (Co-Poly Multi)",
          role: "Sensación híbrida en una sola cuerda",
          queryES: "Tecnifibre Triax cordaje tenis",
          queryUS: "Tecnifibre Triax tennis string",
        },
      ];
    } else if (level === "avanzado" && (priority === "control-spin" || style === "topspin")) {
      stringFamily = "Monofilamento Co-Poliéster Perfilado (Máximo Spin y Control)";
      isPoly = true;
      gauge = racket.pattern === "18x20" ? "1.20 mm (Gauge 17L)" : "1.25 mm (Gauge 17)";
      restringInterval = "Cada 12–18 horas de pista (antes de perder snapback)";
      products = [
        {
          name: "Babolat RPM Blast 1.25 mm (Octogonal)",
          role: "Mordida de bola y control en swings rápidos",
          queryES: "Babolat RPM Blast 1.25 cordaje tenis",
          queryUS: "Babolat RPM Blast 17 tennis string",
        },
        {
          name: "Solinco Hyper-G 1.25 mm (Cuadrado)",
          role: "Spin extremo y gran relación calidad-precio",
          queryES: "Solinco Hyper-G 1.25 cordaje tenis",
          queryUS: "Solinco Hyper-G 17 tennis string",
        },
        {
          name: "Luxilon ALU Power 1.25 mm",
          role: "Respuesta explosiva y control de circuito ATP",
          queryES: "Luxilon ALU Power 1.25 cordaje tenis",
          queryUS: "Luxilon ALU Power 125 tennis string",
        },
      ];
    } else if (priority === "durabilidad") {
      stringFamily = "Monofilamento Co-Poliéster de Calibre Grueso (Alta Durabilidad)";
      isPoly = true;
      gauge = "1.30 mm (Gauge 16)";
      restringInterval = "Cada 20–25 horas de pista (no exceder 3 meses)";
      products = [
        {
          name: "Luxilon 4G 1.30 mm",
          role: "Mejor retención de tensión del mercado",
          queryES: "Luxilon 4G 1.30 cordaje tenis",
          queryUS: "Luxilon 4G 16 1.30mm tennis string",
        },
        {
          name: "Head Lynx Tour 1.30 mm",
          role: "Control firme y alta resistencia al desgaste",
          queryES: "Head Lynx Tour 1.30 cordaje tenis",
          queryUS: "Head Lynx Tour 16 tennis string",
        },
        {
          name: "Signum Pro Poly Plasma 1.28 mm (Bobina 200 m)",
          role: "Opción ahorro imbatible para rompedores",
          queryES: "Signum Pro Poly Plasma cordaje tenis",
          queryUS: "Signum Pro Poly Plasma tennis string",
        },
      ];
    } else {
      stringFamily = "Co-Poliéster Blando (Soft Poly) para Intermedios";
      isPoly = true;
      gauge = racket.pattern === "18x20" ? "1.20 mm (Gauge 17L)" : "1.25 mm (Gauge 17)";
      restringInterval = "Cada 18–25 horas de pista (o cada 2–3 meses)";
      products = [
        {
          name: "Yonex PolyTour Pro 1.25 mm",
          role: "El poliéster más cómodo y polivalente",
          queryES: "Yonex PolyTour Pro 1.25 cordaje tenis",
          queryUS: "Yonex PolyTour Pro 125 tennis string",
        },
        {
          name: "Luxilon Element 1.25 mm",
          role: "Tacto suave tipo multi-mono para transiciones",
          queryES: "Luxilon Element 1.25 cordaje tenis",
          queryUS: "Luxilon Element 125 tennis string",
        },
        {
          name: "Wilson Revolve 1.25 mm",
          role: "Gran deslizamiento snapback y confort medio",
          queryES: "Wilson Revolve 1.25 cordaje tenis",
          queryUS: "Wilson Revolve 17 tennis string",
        },
      ];
    }

    // Calculate tension in kg
    let baseKg = isPoly ? racket.basePolyKg : racket.baseMultiKg;
    if (isHybrid) baseKg = (racket.basePolyKg + racket.baseMultiKg) / 2;

    if (style === "plano") baseKg += 0.5;
    if (style === "topspin") baseKg -= 0.5;
    if (style === "confort") baseKg -= 1.0;

    if (priority === "control-spin") baseKg += 0.5;
    if (priority === "codo") baseKg -= 1.0;
    if (priority === "potencia-confort") baseKg -= 0.5;

    if (level === "avanzado") baseKg += 0.5;
    if (level === "principiante") baseKg -= 0.5;

    if (courtEnv === "tierra") baseKg -= 0.5;
    if (courtEnv === "frio") baseKg -= 1.0;
    if (courtEnv === "dura") baseKg += 0.5;

    // Protect stiff rackets (RA >= 69) with poly
    if (isPoly && racket.ra >= 69 && baseKg > 23.5) {
      baseKg = 23.5;
    }

    const minKg = Math.max(19, roundHalf(baseKg - 0.5));
    const maxKg = Math.min(27, roundHalf(baseKg + 0.5));
    const mainsKg = roundHalf(baseKg);
    const crossesKg = isHybrid
      ? roundHalf(baseKg + 1.0)
      : isPoly
      ? roundHalf(baseKg - 1.0)
      : roundHalf(baseKg);

    const summaryPrompt = `Uso ${racket.label}, nivel ${level}, estilo ${style}, prioridad ${priority} en ${courtEnv}. El selector me dio ${stringFamily} ${gauge} a ${minKg}–${maxKg} kg (${kgToLbs(minKg)}–${kgToLbs(maxKg)} lbs). ¿Qué ajuste fino me recomiendas?`;

    return {
      racket,
      stringFamily,
      gauge,
      minKg,
      maxKg,
      minLbs: kgToLbs(minKg),
      maxLbs: kgToLbs(maxKg),
      mainsKg,
      crossesKg,
      mainsLbs: kgToLbs(mainsKg),
      crossesLbs: kgToLbs(crossesKg),
      isHybrid,
      isPoly,
      restringInterval,
      products,
      summaryPrompt,
    };
  }, [racketId, level, style, priority, courtEnv]);

  return (
    <div
      id="calculadora"
      className="overflow-hidden rounded-3xl border border-[#e2dfd6] bg-white shadow-xl shadow-[#0b1d33]/5"
    >
      <div className="bg-[#0b1d33] px-6 py-5 text-white sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex rounded-full bg-[#c6e53b]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#c6e53b]">
              Herramienta Interactiva Gratuita · kg &amp; lbs
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Selector Inteligente de Cordaje y Calculadora de Tensión
            </h2>
          </div>
          <p className="max-w-sm text-xs text-slate-300">
            Ajusta tu modelo de raqueta, nivel, estilo y estado del brazo para obtener material,
            calibre y rango de tensión orientativo al instante.
          </p>
        </div>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 lg:col-span-6">
          <div>
            <label
              htmlFor="racket-preset"
              className="block font-mono text-xs font-bold uppercase tracking-wider text-[#0b1d33]"
            >
              1. Modelo o perfil de tu raqueta
            </label>
            <select
              id="racket-preset"
              value={racketId}
              onChange={(e) => setRacketId(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-[#f7f6f2] px-3.5 py-3 text-sm font-semibold text-[#0f1722] focus:border-[#c84b28] focus:bg-white focus:outline-none"
            >
              {RACKET_PRESETS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-slate-600">{result.racket.notes}</p>
          </div>

          <div>
            <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#0b1d33]">
              2. Nivel de experiencia
            </span>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(
                [
                  ["principiante", "Principiante"],
                  ["intermedio", "Intermedio"],
                  ["avanzado", "Avanzado"],
                ] as const
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setLevel(val)}
                  className={`cursor-pointer rounded-xl border px-3 py-2.5 font-display text-xs font-bold transition-all ${
                    level === val
                      ? "border-[#0b1d33] bg-[#0b1d33] text-[#c6e53b]"
                      : "border-slate-200 bg-[#f7f6f2] text-slate-700 hover:border-[#c84b28]"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#0b1d33]">
              3. Estilo de golpeo
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(
                [
                  ["topspin", "Liftador / Topspin"],
                  ["plano", "Golpeo Plano / Control"],
                  ["todoterreno", "Todoterreno / Red"],
                  ["confort", "Swing Corto / Confort"],
                ] as const
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setStyle(val)}
                  className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left font-display text-xs font-bold transition-all ${
                    style === val
                      ? "border-[#c84b28] bg-[#c84b28] text-white"
                      : "border-slate-200 bg-[#f7f6f2] text-slate-700 hover:border-[#c84b28]"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="priority-select"
              className="block font-mono text-xs font-bold uppercase tracking-wider text-[#0b1d33]"
            >
              4. Prioridad principal y salud articular
            </label>
            <select
              id="priority-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-[#f7f6f2] px-3.5 py-3 text-sm font-semibold text-[#0f1722] focus:border-[#c84b28] focus:bg-white focus:outline-none"
            >
              <option value="equilibrio">Equilibrio Potencia + Control + Confort</option>
              <option value="control-spin">Máximo Control y Efecto (Topspin)</option>
              <option value="potencia-confort">Más Potencia Fácil y Sensación Suave</option>
              <option value="codo">🛡️ Tengo Codo de Tenista / Dolor de Brazo o Muñeca</option>
              <option value="durabilidad">Máxima Durabilidad (Rompo cuerdas seguido)</option>
            </select>
          </div>

          <div>
            <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#0b1d33]">
              5. Superficie y temperatura habitual
            </span>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(
                [
                  ["dura", "Pista Dura"],
                  ["tierra", "Tierra Batida"],
                  ["frio", "Clima Frío (<15°C)"],
                ] as const
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setCourtEnv(val)}
                  className={`cursor-pointer rounded-xl border px-3 py-2.5 font-display text-xs font-bold transition-all ${
                    courtEnv === val
                      ? "border-[#0b1d33] bg-[#0b1d33] text-white"
                      : "border-slate-200 bg-[#f7f6f2] text-slate-700 hover:border-[#c84b28]"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Output */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e2dfd6] bg-[#f7f6f2] p-5 sm:p-6 lg:col-span-6">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#c84b28]">
              Configuración Recomendada Orientativa
            </span>
            <h3 className="mt-1 font-display text-xl font-extrabold text-[#0b1d33] sm:text-2xl">
              {result.stringFamily}
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#0b1d33] p-4 text-white">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#c6e53b]">
                  Tensión Ideal (kg / lbs)
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold">
                  {result.minKg} – {result.maxKg} kg
                </p>
                <p className="font-mono text-xs text-slate-300">
                  {result.minLbs} – {result.maxLbs} lbs
                </p>
              </div>
              <div className="rounded-2xl border border-[#e2dfd6] bg-white p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Calibre y Patrón
                </p>
                <p className="mt-1 font-display text-lg font-extrabold text-[#0b1d33]">
                  {result.gauge}
                </p>
                <p className="font-mono text-xs text-[#c84b28]">
                  Aro {result.racket.headSqIn}&quot; · {result.racket.pattern}
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-[#e2dfd6] bg-white p-3.5 text-xs text-slate-700">
              <p>
                <strong className="text-[#0b1d33]">Ajuste Verticales / Horizontales:</strong>{" "}
                {result.mainsKg} kg ({result.mainsLbs} lbs) en verticales · {result.crossesKg} kg (
                {result.crossesLbs} lbs) en horizontales
                {result.isPoly
                  ? " (−1 kg en cruzadas mejora el deslizamiento snapback y amplía el punto dulce)."
                  : result.isHybrid
                  ? " (+1 kg en multifilamento cruzado equilibra la mayor elasticidad)."
                  : " (misma tensión equilibrada para máximo confort)."}
              </p>
              <p className="mt-1.5">
                <strong className="text-[#0b1d33]">Frecuencia de reencordado:</strong>{" "}
                {result.restringInterval}.
              </p>
            </div>

            <div className="mt-4 space-y-2.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Cordajes reales recomendados en Amazon para este perfil:
              </p>
              {result.products.map((prod) => (
                <div
                  key={prod.name}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-[#e2dfd6] bg-white p-3 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-display text-sm font-extrabold text-[#0f1722]">
                      {prod.name}
                    </p>
                    <p className="text-[11px] text-slate-600">{prod.role}</p>
                  </div>
                  <AmazonButton
                    queryES={prod.queryES}
                    queryUS={prod.queryUS}
                    label="Ver en Amazon"
                    productTitle={prod.name}
                    cluster="calculadora"
                    compact
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => openChat(result.summaryPrompt)}
              className="cursor-pointer font-display text-xs font-bold text-[#0b1d33] underline decoration-[#c84b28] underline-offset-4 hover:text-[#c84b28]"
            >
              ¿Quieres afinar este setup? Preguntar al Asesor IA →
            </button>
            <span className="font-mono text-[10px] text-slate-500">
              Rango orientativo · Respeta el límite del marco
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
