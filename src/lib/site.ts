export const SITE_DOMAIN = "QueCuerdaUso.com";
export const SITE_NAME = "QueCuerdaUso";
export const SITE_URL = "https://quecuerdauso.com";
export const SITE_TAGLINE =
  "Selector de Cordaje, Calculadora de Tensión (kg/lbs) y Guías de Equipamiento de Tenis";
export const LAUNCH_DATE_ISO = "2026-12-21";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterConfig {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  icon: string;
  description: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterConfig[] = [
  {
    id: "cordajes-poliester-y-efectos",
    name: "Cordajes de Poliéster, Tensión y Efectos",
    shortName: "Cordajes Poliéster y Spin",
    badge: "Monofilamento · Spin · Control",
    icon: "🎾",
    description:
      "Análisis técnico de monofilamentos de poliéster y co-poliéster, calibres, tensión en kg y libras, efecto snapback y bobinas de 200 m en Amazon.",
    intro:
      "Los cordajes monofilamento de poliéster y co-poliéster dominan el tenis moderno por su control milimétrico, durabilidad y capacidad de generar topspin gracias al deslizamiento y retorno rápido (snapback). En este hub comparamos modelos reales como Babolat RPM Blast, Luxilon ALU Power, Solinco Hyper-G, Yonex PolyTour Pro y Head Lynx Tour junto con guías prácticas sobre tensión, calibres y mantenimiento.",
    seoTitle: "Cordajes de Poliéster, Spin y Tensión en Tenis | QueCuerdaUso.com",
    seoDescription:
      "Comparativas y análisis de cordajes monofilamento de poliéster en Amazon (Babolat, Luxilon, Solinco, Yonex, Head) y guías técnicas de tensión kg/lbs.",
  },
  {
    id: "multifilamentos-hibridos-y-codo",
    name: "Multifilamentos, Tripa, Híbridos y Codo de Tenista",
    shortName: "Multifilamentos y Codo",
    badge: "Confort · Híbridos · Epicondilitis",
    icon: "🛡️",
    description:
      "Guías y comparativas de multifilamentos, tripa sintética, tripa natural y encordados híbridos pensados para potenciar la salida de bola y proteger el codo.",
    intro:
      "Si buscas tacto elástico, potencia fácil o necesitas cuidar tu antebrazo frente a la epicondilitis (codo de tenista), el material del cordaje y su tensión son tan decisivos como el marco. Aquí reunimos análisis de Tecnifibre X-One Biphase, Wilson NXT, Head Velocity MLT, Babolat Touch VS y configuraciones híbridas reales.",
    seoTitle: "Cordajes Multifilamento, Híbridos y Codo de Tenista | QueCuerdaUso.com",
    seoDescription:
      "Descubre los mejores cordajes multifilamento, tripa sintética, tripa natural e híbridos en Amazon para ganar potencia y evitar dolor de codo.",
  },
  {
    id: "raquetas-de-tenis",
    name: "Raquetas de Tenis por Nivel y Estilo",
    shortName: "Raquetas de Tenis",
    badge: "Aro · Peso · Patrón 16x19 / 18x20",
    icon: "⚡",
    description:
      "Comparativas de raquetas Wilson, Babolat, Head, Yonex y Tecnifibre para principiantes, intermedios, avanzados y junior, más física de peso, balance y rigidez RA.",
    intro:
      "Elegir la raqueta adecuada según tu nivel, estatura, velocidad de swing y salud articular multiplica tu rendimiento y prolonga la vida de tu encordado. Evaluamos las sagas líderes en Amazon —Pure Aero, Pure Drive, Clash, Blade, Speed, Radical, EZONE, VCORE y T-Fight— y explicamos cómo influye cada patrón de cuerdas y rigidez RA.",
    seoTitle: "Raquetas de Tenis: Comparativas y Guías por Nivel | QueCuerdaUso.com",
    seoDescription:
      "Análisis y rankings de raquetas de tenis Wilson, Babolat, Head, Yonex y Tecnifibre en Amazon para principiantes, intermedios, avanzados y niños.",
  },
  {
    id: "pelotas-y-presurizadores",
    name: "Pelotas de Tenis y Presurizadores",
    shortName: "Pelotas y Presurizadores",
    badge: "All Court · Clay · PSI",
    icon: "🟡",
    description:
      "Rankings de botes y cajones de pelotas homologadas ITF (Head, Wilson, Dunlop, Babolat), pelotas sin presión y presurizadores como Pascal Box y Ball Rescuer.",
    intro:
      "Un bote abierto pierde presión interna en cuestión de días y jugar con pelotas pesadas o sin bote sobrecarga el brazo y acelera el desgaste del cordaje. Comparamos las pelotas más consistentes en tierra batida y pista dura, y analizamos los presurizadores con manómetro más eficaces de Amazon.",
    seoTitle: "Pelotas de Tenis y Presurizadores en Amazon | QueCuerdaUso.com",
    seoDescription:
      "Mejores pelotas de tenis para tierra batida y pista dura (Head Tour, Wilson US Open, Dunlop Fort) y comparativa de presurizadores Pascal Box y Ball Rescuer.",
  },
  {
    id: "grips-overgrips-y-accesorios",
    name: "Grips, Overgrips y Personalización",
    shortName: "Grips y Overgrips",
    badge: "Talla L1–L4 · Sudor · Plomo",
    icon: "🧤",
    description:
      "Comparativas de overgrips adherentes y secos (Wilson Pro, Tourna Grip, Yonex Super Grap), grips base de reemplazo, antivibradores y cintas de plomo.",
    intro:
      "El punto de contacto entre tu mano y la raqueta define la firmeza del impacto y la prevención de ampollas o sobrecargas de muñeca. Analizamos overgrips tacky y secos para sudor intenso, cómo medir tu talla de puño L0–L4 y cómo personalizar peso y balance con cinta de plomo o cuero.",
    seoTitle: "Grips, Overgrips y Accesorios de Raqueta de Tenis | QueCuerdaUso.com",
    seoDescription:
      "Guía de compra de overgrips Wilson Pro, Tourna Grip y Yonex Super Grap, grips base de reemplazo, antivibradores y personalización de raqueta.",
  },
  {
    id: "zapatillas-de-tenis",
    name: "Zapatillas de Tenis Tierra Batida y Pista Dura",
    shortName: "Zapatillas de Tenis",
    badge: "Suela Espiga Clay · All Court",
    icon: "👟",
    description:
      "Análisis de calzado específico de tenis Asics, Babolat, Wilson y Head diferenciando suela espiga para tierra batida y suela todoterreno para pista dura.",
    intro:
      "Los apoyos laterales explosivos del tenis exigen chasis estables, refuerzos en puntera y dibujo de suela adaptado a cada superficie. Revisamos modelos top en Amazon como Asics Gel-Resolution 9, Court FF 3, Babolat Jet Mach 3 y Wilson Rush Pro 4.0 para elegir estabilidad o ligereza sin riesgo de torcedura.",
    seoTitle: "Zapatillas de Tenis Clay y Pista Dura en Amazon | QueCuerdaUso.com",
    seoDescription:
      "Comparativa de zapatillas de tenis Asics, Babolat, Wilson y Head para tierra batida (espiga) y pista dura (All Court), guías de talla y cuidado.",
  },
  {
    id: "raqueteros-y-mochilas",
    name: "Raqueteros Térmicos y Mochilas de Tenis",
    shortName: "Raqueteros y Mochilas",
    badge: "Thermoguard · CCT+ · 3 a 12 Raquetas",
    icon: "🎒",
    description:
      "Guías de raqueteros con compartimento isotérmico para proteger la tensión del cordaje y mochilas prácticas de 1–2 raquetas de Babolat, Wilson, Head y Yonex.",
    intro:
      "Los cambios bruscos de temperatura en el maletero del coche pueden hacer perder entre 1 y 2 kg de tensión a tu cordaje antes de pisar la pista. Aquí comparamos los mejores raqueteros térmicos (Thermoguard / CCT+) de 6, 9 y 12 raquetas y mochilas compactas para entrenar o viajar.",
    seoTitle: "Raqueteros Térmicos y Mochilas de Tenis | QueCuerdaUso.com",
    seoDescription:
      "Mejores raqueteros térmicos y mochilas de tenis Babolat, Wilson, Head y Yonex en Amazon para proteger tus raquetas y la tensión del cordaje.",
  },
  {
    id: "maquinas-y-entrenamiento",
    name: "Máquinas Lanzapelotas, Encordadoras y Entrenamiento",
    shortName: "Lanzapelotas y Encordado",
    badge: "Slinger · Spinshot · Gamma · Técnica",
    icon: "⚙️",
    description:
      "Comparativas de máquinas lanzapelotas portátiles (Slinger Bag, Spinshot, Lobster), máquinas de encordar caseras (Gamma, Tourna), cestos y guías de encordado.",
    intro:
      "Tanto si quieres multiplicar tus repeticiones entrenando en solitario con una máquina lanzapelotas portátil como si deseas amortizar tu gasto anual encordando tus propias raquetas en casa con bobinas de 200 m, en esta sección analizamos los equipos mejor valorados en Amazon y técnicas de encordado paso a paso.",
    seoTitle: "Máquinas Lanzapelotas y Encordadoras de Tenis | QueCuerdaUso.com",
    seoDescription:
      "Análisis de máquinas lanzapelotas (Slinger Bag, Spinshot, Lobster), encordadoras manuales Gamma y Tourna, cestos y guías para encordar en casa.",
  },
];

export function getClusterById(id: string): ClusterConfig | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
