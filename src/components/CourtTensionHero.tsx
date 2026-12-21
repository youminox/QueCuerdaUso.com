"use client";

import { useState } from "react";
import Link from "next/link";
import { openChat, scrollToCalculator } from "@/lib/chat-constants";

type SurfaceMode = "hard" | "clay";

export default function CourtTensionHero({ publishedCount }: { publishedCount: number }) {
  const [surface, setSurface] = useState<SurfaceMode>("hard");

  return (
    <section
      className={`court-stage transition-colors duration-700 ${
        surface === "clay" ? "court-stage-clay" : ""
      } py-14 sm:py-20`}
    >
      <div className="court-aurora" aria-hidden="true" />
      <div className="court-grid" aria-hidden="true" />

      <div className="wrap relative z-10 grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#c6e53b]/40 bg-[#c6e53b]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c6e53b]">
              🎾 Guía Técnica de Cordajes y Tenis
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200">
              {publishedCount > 0 ? `${publishedCount} guías activas` : "Catálogo verificado"} · ES &amp; LatAm
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-6xl">
            ¿Qué cuerda y{" "}
            <span className="hw">tensión exacta</span> necesita tu raqueta?
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Calcula tu cordaje ideal, calibre en milímetros y rango orientativo en{" "}
            <strong className="text-white">kilos (kg) y libras (lbs)</strong> según tu modelo de
            raqueta, nivel, estilo de juego y salud del codo. Compara cordajes, raquetas, pelotas,
            grips, zapatillas y máquinas reales en Amazon.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToCalculator()}
              className="shine cursor-pointer rounded-full bg-[#c6e53b] px-6 py-3.5 font-display text-sm font-extrabold text-[#0b1d33] shadow-lg shadow-black/25 transition-transform hover:-translate-y-0.5"
            >
              Usar Selector de Cordaje y Tensión ↓
            </button>
            <button
              type="button"
              onClick={() =>
                openChat(
                  "Quiero recomendación de cordaje y tensión en kg/lbs para mi raqueta de tenis."
                )
              }
              className="cursor-pointer rounded-full border border-white/25 bg-white/10 px-5 py-3.5 font-display text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              Preguntar al Encordador IA
            </button>
            <Link
              href="/guias/"
              className="rounded-full border border-white/15 px-5 py-3.5 font-display text-xs font-semibold text-slate-200 hover:border-[#c6e53b] hover:text-[#c6e53b]"
            >
              Explorar comparativas →
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-md sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c6e53b]">
                Simulador Rápido de Superficie
              </span>
              <div className="inline-flex rounded-full border border-white/15 bg-black/25 p-1 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => setSurface("hard")}
                  className={`cursor-pointer rounded-full px-3 py-1 font-bold transition-colors ${
                    surface === "hard"
                      ? "bg-[#c6e53b] text-[#0b1d33]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Pista Dura
                </button>
                <button
                  type="button"
                  onClick={() => setSurface("clay")}
                  className={`cursor-pointer rounded-full px-3 py-1 font-bold transition-colors ${
                    surface === "clay"
                      ? "bg-[#c84b28] text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Tierra Batida
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="font-mono text-[10px] uppercase text-slate-400">
                  Ajuste de tensión
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-white">
                  {surface === "hard" ? "+0,5 a +1 kg" : "−0,5 a −1 kg"}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {surface === "hard"
                    ? "Más control ante bote rápido y plano (+1 a +2 lbs)."
                    : "Más profundidad y efecto en polvo de ladrillo (−1 a −2 lbs)."}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="font-mono text-[10px] uppercase text-slate-400">
                  Calibre sugerido
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#c6e53b]">
                  {surface === "hard" ? "1.25–1.30 mm" : "1.20–1.25 mm"}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {surface === "hard"
                    ? "Gauge 17/16 para resistir impacto seco y rápido."
                    : "Gauge 17L/17 para maximizar mordida y topspin."}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4 text-xs leading-relaxed text-slate-200">
              <strong className="text-[#c6e53b]">Nota técnica de pista:</strong>{" "}
              {surface === "hard"
                ? "En cancha rápida conviene usar pelotas Extra Duty / All Court y zapatillas con suela reforzada AHAR/Michelin para frenadas secas."
                : "En tierra batida o arcilla la pelota absorbe polvo y pesa más: bajar 1 kg protege el codo, exige suela espiga (Clay) y perfil octogonal para liftar."}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
