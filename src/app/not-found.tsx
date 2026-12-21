import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c84b28]">
        Error 404
      </p>
      <h1 className="mt-2 font-display text-4xl font-extrabold text-[#0b1d33]">
        Página fuera de pista
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">
        La guía o comparativa que buscas no existe o fue movida. Puedes volver al inicio o calcular
        tu cordaje y tensión al instante.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#0b1d33] px-5 py-2.5 font-display text-xs font-bold text-[#c6e53b]"
        >
          Volver al inicio
        </Link>
        <Link
          href="/calculadora/"
          className="rounded-full border border-slate-300 bg-white px-5 py-2.5 font-display text-xs font-bold text-[#0b1d33]"
        >
          Ir al Selector de Cordaje
        </Link>
      </div>
    </div>
  );
}
