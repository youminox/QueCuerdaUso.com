import AmazonButton from "@/components/AmazonButton";
import type { AmazonProductRecommendation } from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  articleSlug,
  cluster,
}: {
  product: AmazonProductRecommendation;
  articleSlug?: string;
  cluster?: string;
}) {
  return (
    <aside className="my-7 overflow-hidden rounded-2xl border border-[#e2dfd6] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0b1d33] px-5 py-2.5 text-white">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c6e53b]">
          {product.badge}
        </span>
        <span className="font-mono text-[10px] text-slate-300">
          Recomendación real en Amazon (ES / USA-LatAm)
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="font-display text-lg font-extrabold text-[#0f1722] sm:text-xl">
          {product.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{product.subtitle}</p>
        <ul className="mt-4 grid gap-1.5 text-xs text-slate-700 sm:text-sm">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <span className="mt-0.5 font-bold text-[#c84b28]">✓</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <AmazonButton
            queryES={product.queryES}
            queryUS={product.queryUS}
            asinES={product.asinES}
            asinUS={product.asinUS}
            label={product.ctaLabel}
            articleSlug={articleSlug}
            productTitle={product.title}
            cluster={cluster}
          />
          <span className="font-mono text-[10px] text-slate-500">
            Enlace de afiliado · Sin coste extra
          </span>
        </div>
      </div>
    </aside>
  );
}
