"use client";

import { useState } from "react";
import Link from "next/link";

const MATERIALS = [
  {
    id: "poly",
    name: "Monofilamento Poliéster",
    tag: "Spin & Control",
    tension: "20 – 24 kg (44 – 53 lbs)",
    power: 62,
    control: 95,
    spin: 96,
    comfort: 55,
    durability: 92,
    idealFor:
      "Jugadores intermedios avanzados y de competición con swing completo rápido que buscan efecto liftado (snapback) y control direccional.",
    examples: "Babolat RPM Blast, Luxilon ALU Power, Solinco Hyper-G, Yonex PolyTour Pro",
    href: "/cordajes-poliester-y-efectos/",
  },
  {
    id: "multi",
    name: "Multifilamento",
    tag: "Confort & Codo",
    tension: "23 – 26 kg (51 – 57 lbs)",
    power: 88,
    control: 74,
    spin: 72,
    comfort: 95,
    durability: 64,
    idealFor:
      "Jugadores principiantes, veteranos, juniors o cualquiera con molestias de epicondilitis (codo de tenista) que necesite absorción de impacto.",
    examples: "Tecnifibre X-One Biphase, Wilson NXT, Head Velocity MLT, Babolat Xcel",
    href: "/multifilamentos-hibridos-y-codo/",
  },
  {
    id: "syngut",
    name: "Tripa Sintética (Synthetic Gut)",
    tag: "Calidad-Precio",
    tension: "23 – 26 kg (51 – 57 lbs)",
    power: 80,
    control: 75,
    spin: 70,
    comfort: 82,
    durability: 74,
    idealFor:
      "Jugadores ocasionales, principiantes o cruzadas económicas en híbridos que buscan una cuerda equilibrada por menos de 10 €/$ por set.",
    examples: "Prince Synthetic Gut Duraflex, Wilson Synthetic Gut Power, Head Synthetic Gut PPS",
    href: "/multifilamentos-hibridos-y-codo/",
  },
  {
    id: "hybrid",
    name: "Encordado Híbrido",
    tag: "Equilibrio Pro",
    tension: "22 kg Poly / 23,5 kg Multi",
    power: 82,
    control: 86,
    spin: 85,
    comfort: 84,
    durability: 78,
    idealFor:
      "Jugadores intermedios y avanzados que desean combinar el efecto del poliéster con la elasticidad y suavidad articular del multifilamento o la tripa natural.",
    examples: "Babolat RPM Blast + Touch VS, Wilson Champion's Choice, PolyTour Pro + Velocity MLT",
    href: "/multifilamentos-hibridos-y-codo/",
  },
  {
    id: "gut",
    name: "Tripa Natural (Natural Gut)",
    tag: "Élite & Elasticidad",
    tension: "24 – 27 kg (53 – 60 lbs)",
    power: 98,
    control: 84,
    spin: 80,
    comfort: 99,
    durability: 60,
    idealFor:
      "Jugadores exigentes que buscan la máxima retención de tensión, toque exquisito y confort absoluto (protegiéndola siempre de la humedad).",
    examples: "Babolat Touch VS, Luxilon Natural Gut, Wilson Natural Gut",
    href: "/multifilamentos-hibridos-y-codo/",
  },
];

export default function StringMaterialMatrix() {
  const [activeId, setActiveId] = useState("poly");
  const current = MATERIALS.find((m) => m.id === activeId) || MATERIALS[0];

  return (
    <div className="rounded-3xl border border-[#e2dfd6] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c84b28]">
            Comparador de Materiales de Cordaje
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0b1d33] sm:text-3xl">
            ¿Qué cambia entre poliéster, multifilamento, híbrido y tripa?
          </h2>
        </div>
        <Link
          href={current.href}
          className="font-mono text-xs font-bold text-[#c84b28] hover:underline"
        >
          Ver guías de esta familia →
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {MATERIALS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setActiveId(m.id)}
            className={`cursor-pointer rounded-full px-4 py-2 font-display text-xs font-bold transition-all ${
              activeId === m.id
                ? "bg-[#0b1d33] text-[#c6e53b] shadow-sm"
                : "border border-[#e2dfd6] bg-[#f7f6f2] text-slate-700 hover:border-[#c84b28]"
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-6">
          {(
            [
              ["Potencia", current.power],
              ["Control direccional", current.control],
              ["Generación de Spin", current.spin],
              ["Confort articular (Codo)", current.comfort],
              ["Durabilidad", current.durability],
            ] as const
          ).map(([label, score]) => (
            <div key={label}>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>{label}</span>
                <span className="font-mono font-bold text-[#0b1d33]">{score}/100</span>
              </div>
              <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0b1d33] to-[#c84b28] transition-all duration-300"
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#f7f6f2] p-5 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#c84b28]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#c84b28]">
                {current.tag}
              </span>
              <span className="rounded-full bg-[#0b1d33] px-3 py-1 font-mono text-[10px] font-bold text-[#c6e53b]">
                Tensión típica: {current.tension}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">{current.idealFor}</p>
            <p className="mt-3 text-xs text-slate-600">
              <strong className="text-[#0b1d33]">Modelos de referencia en Amazon:</strong>{" "}
              {current.examples}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
