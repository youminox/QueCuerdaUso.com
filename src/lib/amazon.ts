export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate URL with automatic region support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA & Latin America (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinES" | "asinUS" | "queryES" | "queryUS">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the visitor is in Spain/Europe or Americas/Latam
 * based on browser timezone and locale.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export const FEATURED_AMAZON_CATALOG: Record<string, AmazonProductRecommendation> = {
  "cordajes-poliester-y-efectos": {
    id: "babolat-rpm-blast-125",
    badge: "🏆 Referencia en Topspin y Control",
    title: "Babolat RPM Blast 1.25 mm (17) — Monofilamento Co-Poliéster Octogonal",
    subtitle:
      "Perfil octogonal de alta densidad con recubrimiento de silicona reticulada para maximizar el snapback, la mordida de bola y el control en swings rápidos.",
    features: [
      "Sección octogonal pensada para liftadores agresivos de fondo de pista",
      "Disponible en set individual de 12 m y bobina ahorro de 200 m (~16 encordados)",
      "Tensión recomendada orientativa: 21–24 kg (46–53 lbs) en aro 100",
    ],
    queryES: "Babolat RPM Blast 1.25 cordaje tenis",
    queryUS: "Babolat RPM Blast 17 1.25mm tennis string",
    ctaLabel: "Ver precio en Amazon",
  },
  "multifilamentos-hibridos-y-codo": {
    id: "tecnifibre-x-one-biphase",
    badge: "🛡️ Multifilamento #1 para Codo de Tenista",
    title: "Tecnifibre X-One Biphase 1.24 / 1.30 mm — Multifilamento de Máximo Confort",
    subtitle:
      "Fibras Elastyl y H2C impregnadas al 40% en poliuretano con proceso térmico Biphasic: la elasticidad y protección articular más cercana a la tripa natural.",
    features: [
      "Absorción sobresaliente de vibraciones para prevenir o aliviar la epicondilitis",
      "Excelente mantenimiento de tensión y potencia fácil en swings medios o cortos",
      "Ideal en encordado completo o como cruzadas suaves en un montaje híbrido",
    ],
    queryES: "Tecnifibre X-One Biphase cordaje tenis",
    queryUS: "Tecnifibre X-One Biphase tennis string",
    ctaLabel: "Ver oferta en Amazon",
  },
  "raquetas-de-tenis": {
    id: "wilson-clash-100-v2",
    badge: "⚡ Máxima Flexibilidad y Protección Articular",
    title: "Wilson Clash 100 (295 g · 16x19) — Raqueta Polivalente Amigable con el Brazo",
    subtitle:
      "Tecnología FORTYFIVE° que combina una rigidez ultraligera (~55–57 RA) con gran estabilidad torsional y punto dulce ampliado para jugadores intermedios y de club.",
    features: [
      "Peso sin encordar de 295 g con balance al puño (310 mm) muy maniobrable",
      "Aro de 100 sq in y patrón abierto 16x19 fácil de liftar sin fatigar el codo",
      "Admite tanto multifilamento cómodo (24–25 kg) como co-poliéster blando (21–23 kg)",
    ],
    queryES: "Wilson Clash 100 raqueta tenis",
    queryUS: "Wilson Clash 100 v2 tennis racket",
    ctaLabel: "Ver disponibilidad en Amazon",
  },
  "pelotas-y-presurizadores": {
    id: "pascal-box-3b-head-tour",
    badge: "🟡 Triplica la Vida de tus Pelotas",
    title: "Pascal Box 3B con Manómetro + Pelotas Head Tour",
    subtitle:
      "Sistema presurizador con bomba y manómetro de precisión en PSI que mantiene y recupera el bote reglamentario ITF entre partidos en tierra batida o pista dura.",
    features: [
      "Permite ajustar la presión exacta según la guía de colores (tenis, pádel, frontenis)",
      "Evita jugar con pelotas blandas o muertas que sobrecargan codo y muñeca",
      "Se amortiza en pocos meses jugando 2 o más partidos por semana",
    ],
    queryES: "Pascal Box 3B presurizador pelotas tenis",
    queryUS: "tennis ball pressurizer saver pump gauge",
    ctaLabel: "Ver precio en Amazon",
  },
  "grips-overgrips-y-accesorios": {
    id: "wilson-pro-overgrip-pack",
    badge: "🧤 El Overgrip Más Usado en el Circuito",
    title: "Wilson Pro Overgrip (Pack 12 / Cubo 30 uds) — Tacto Suave y Adherente",
    subtitle:
      "Fieltro ultrafino de gran elasticidad (0,6 mm) con equilibrio impecable entre agarre tacky, absorción del sudor y tacto preciso de los biseles del puño.",
    features: [
      "Ajuste limpio y sin arrugas en tallas L1 a L4 con cinta de remate incluida",
      "Disponible en paquetes ahorro de 12, 30 y 60 unidades (blanco clásico y colores)",
      "Fácil de cambiar cada 3–5 partidos para evitar giros de raqueta y ampollas",
    ],
    queryES: "Wilson Pro Overgrip tenis pack 12 30",
    queryUS: "Wilson Pro Overgrip tennis 12 pack 30 pack",
    ctaLabel: "Ver packs en Amazon",
  },
  "zapatillas-de-tenis": {
    id: "asics-gel-resolution-9",
    badge: "👟 Referencia en Estabilidad Lateral y Durabilidad",
    title: "Asics Gel-Resolution 9 (Clay Espiga / All Court) — Zapatillas de Fondo de Pista",
    subtitle:
      "Chasis DYNAWALL ampliado y refuerzo lateral DYNAWRAP para frenadas agresivas desde la línea de fondo con suela AHARPLUS de altísima resistencia a la abrasión.",
    features: [
      "Versiones específicas con suela espiga Clay (tierra batida) y All Court (pista dura)",
      "Puntera PGUARD reforzada contra el arrastre en el saque y desplazamientos",
      "Amortiguación GEL en talón y antepié para reducir impacto en rodillas",
    ],
    queryES: "Asics Gel Resolution 9 zapatillas tenis",
    queryUS: "ASICS Gel-Resolution 9 tennis shoes",
    ctaLabel: "Ver tallas en Amazon",
  },
  "raqueteros-y-mochilas": {
    id: "wilson-super-tour-9-pack",
    badge: "🎒 Protección Térmica para tu Cordaje",
    title: "Wilson Super Tour 9 Pack / Babolat Pure Aero RH6 — Raqueteros Isotérmicos",
    subtitle:
      "Compartimento forrado Thermoguard / isotérmico diseñado para aislar las raquetas del calor extremo y evitar pérdidas prematuras de tensión en el encordado.",
    features: [
      "Forro térmico interior que protege cuerdas de poliéster y tripa frente al calor",
      "Bolsillo ventilado independiente para zapatillas y ropa húmeda de partido",
      "Correas acolchadas tipo mochila y carcasa semirrígida que protege los marcos",
    ],
    queryES: "Wilson Super Tour 9 raquetero termico tenis",
    queryUS: "Wilson Super Tour 9 pack tennis bag thermoguard",
    ctaLabel: "Ver modelos en Amazon",
  },
  "maquinas-y-entrenamiento": {
    id: "gamma-x2-slinger-bag",
    badge: "⚙️ Entrena Más y Encuerda en Casa",
    title: "Gamma X-2 / Progression II — Encordadora Manual Drop-Weight de Precisión",
    subtitle:
      "Mecanismo de contrapeso con embrague de tensión constante (9 a 90 lbs) ideal para encordar tus propias raquetas en casa y amortizar bobinas de 200 metros.",
    features: [
      "Sistema drop-weight sin electrónica que nunca se descalibra con el paso del tiempo",
      "Incluye pinzas volantes compuestas, punzón, alicate y base de aluminio estable",
      "Ahorro real superior a 150–250 €/$ al año si encuerdas cada 3–4 semanas",
    ],
    queryES: "Gamma X-2 maquina encordar raquetas tenis",
    queryUS: "Gamma X-2 tennis stringing machine",
    ctaLabel: "Ver en Amazon",
  },
};
