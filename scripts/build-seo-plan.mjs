#!/usr/bin/env node
/**
 * Builds data/seo-plan.json (320 articles: 160 transactional + 160 informational)
 * for QueCuerdaUso.com with:
 * - Day-1 active wave (20% = 64 articles: 8 per cluster = 4 trans + 4 info, including all 20 requiresImage=true)
 * - Vault drip schedule (80% = 256 articles across 120 consecutive days: 2026-12-22 .. 2027-04-20)
 * - Round-Robin anti-cannibalization daily scheduler (0 same cluster+type collisions)
 * - Chronological interlinking (target.releaseAt <= source.releaseAt, 0 future links, 0 orphans)
 */
import fs from "node:fs";
import path from "node:path";
import { TRANSACTIONAL_ITEMS } from "./seo-data-transactional.mjs";
import { INFORMATIONAL_ITEMS } from "./seo-data-informational.mjs";

const ROOT = process.cwd();
const LAUNCH_DATE = "2026-12-21";
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
fs.mkdirSync(path.dirname(PLAN_PATH), { recursive: true });

function addDays(isoDate, days) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

function buildSecondaryKeywords(primary, cluster, type) {
  const base = primary.toLowerCase();
  const clusterTerms = {
    "cordajes-poliester-y-efectos": ["cordaje poliéster tenis", "tensión kg lbs", "calibre 1.25 mm", "topspin snapback"],
    "multifilamentos-hibridos-y-codo": ["cordaje multifilamento", "epicondilitis codo tenista", "confort brazo", "encordado híbrido"],
    "raquetas-de-tenis": ["raqueta tenis grafito", "peso 300g", "patrón 16x19", "rigidez ra"],
    "pelotas-y-presurizadores": ["bote pelotas tenis", "presión psi itf", "tierra batida pista dura", "presurizador pelotas"],
    "grips-overgrips-y-accesorios": ["overgrip tenis", "talla puño l2 l3", "agarre sudor", "antivibrador raqueta"],
    "zapatillas-de-tenis": ["zapatillas tenis clay espiga", "suela all court", "estabilidad lateral", "calzado pista dura"],
    "raqueteros-y-mochilas": ["raquetero térmico tenis", "thermoguard cct+", "mochila raquetas", "protección cordaje"],
    "maquinas-y-entrenamiento": ["máquina lanzapelotas tenis", "encordadora raquetas casa", "bobina 200m", "entrenar tenis solo"],
  };
  const extras = clusterTerms[cluster] || ["equipamiento tenis amazon", "guía tenis español"];
  const commercialTag = type === "transactional" ? "comprar amazon opiniones" : "guía técnica tenis";
  return [commercialTag, ...extras].filter((k) => k !== base).slice(0, 4);
}

// 1. Assemble raw normalized objects
const allItems = [];

for (const row of TRANSACTIONAL_ITEMS) {
  const [cluster, subtype, slug, primaryKeyword, title, metaDescription, amazonBrandsModels, visualBrief] = row;
  const requiresImage = Boolean(visualBrief);
  allItems.push({
    type: "transactional",
    transactionalSubtype: subtype,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: buildSecondaryKeywords(primaryKeyword, cluster, "transactional"),
    searchIntentSummary: `Intención comercial (${subtype}) para ${primaryKeyword} comparando modelos reales en Amazon España y USA/LatAm.`,
    title,
    metaDescription,
    relatedClusterSlugs: [],
    amazonBrandsModels,
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage,
    uniqueVisualBrief: requiresImage ? visualBrief : null,
    seoStatus: "vault",
    releaseAt: "",
    status: "pending",
  });
}

for (const row of INFORMATIONAL_ITEMS) {
  const [cluster, slug, primaryKeyword, title, metaDescription, amazonBrandsModels] = row;
  allItems.push({
    type: "informational",
    transactionalSubtype: null,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: buildSecondaryKeywords(primaryKeyword, cluster, "informational"),
    searchIntentSummary: `Intención informativa y técnica para resolver ${primaryKeyword} en español con tablas prácticas y recomendación contextual.`,
    title,
    metaDescription,
    relatedClusterSlugs: [],
    amazonBrandsModels,
    targetWords: "900-1300",
    minWords: 850,
    requiresImage: false,
    uniqueVisualBrief: null,
    seoStatus: "vault",
    releaseAt: "",
    status: "pending",
  });
}

const CLUSTERS = [
  "cordajes-poliester-y-efectos",
  "multifilamentos-hibridos-y-codo",
  "raquetas-de-tenis",
  "pelotas-y-presurizadores",
  "grips-overgrips-y-accesorios",
  "zapatillas-de-tenis",
  "raqueteros-y-mochilas",
  "maquinas-y-entrenamiento",
];

// 2. Select exact 64 Day-1 "indexed" items (8 per cluster: 4 trans + 4 info, ALL 20 requiresImage included)
const day1Set = new Set();

for (const c of CLUSTERS) {
  const cTrans = allItems.filter((x) => x.cluster === c && x.type === "transactional");
  const cInfo = allItems.filter((x) => x.cluster === c && x.type === "informational");

  // First pick all requiresImage: true in this cluster
  const pickedTrans = cTrans.filter((x) => x.requiresImage);
  // Fill remaining transactional slots up to 4 per cluster prioritizing top-ranking, then single-product, then vs/brand
  const priorityOrder = { "top-ranking": 1, "single-product": 2, "vs-comparison": 3, "product-type": 4, brand: 5 };
  const remainingTrans = cTrans
    .filter((x) => !x.requiresImage)
    .sort((a, b) => (priorityOrder[a.transactionalSubtype] || 9) - (priorityOrder[b.transactionalSubtype] || 9));

  for (const item of remainingTrans) {
    if (pickedTrans.length >= 4) break;
    pickedTrans.push(item);
  }

  // Pick first 4 foundational informational items per cluster
  const pickedInfo = cInfo.slice(0, 4);

  for (const it of [...pickedTrans, ...pickedInfo]) {
    it.seoStatus = "indexed";
    it.releaseAt = LAUNCH_DATE;
    day1Set.add(it.slug);
  }
}

// 3. Schedule remaining 256 Vault items across 120 consecutive days (2026-12-22 .. 2027-04-20)
// 104 days with 2 items + 16 evenly spaced days with 3 items = 256 items (64/month = 20%/month)
const extraDayIndices = new Set([6, 14, 21, 29, 36, 44, 51, 59, 66, 74, 81, 89, 96, 104, 111, 119]);
const vaultTransPool = [];
const vaultInfoPool = [];

// Build round-robin pools across clusters so consecutive picks come from different clusters
const maxPerClusterTrans = Math.max(
  ...CLUSTERS.map((c) => allItems.filter((x) => x.cluster === c && x.type === "transactional" && !day1Set.has(x.slug)).length)
);
const transByCluster = Object.fromEntries(
  CLUSTERS.map((c) => [
    c,
    allItems.filter((x) => x.cluster === c && x.type === "transactional" && !day1Set.has(x.slug)),
  ])
);
for (let i = 0; i < maxPerClusterTrans; i++) {
  for (const c of CLUSTERS) {
    if (transByCluster[c][i]) vaultTransPool.push(transByCluster[c][i]);
  }
}

const maxPerClusterInfo = Math.max(
  ...CLUSTERS.map((c) => allItems.filter((x) => x.cluster === c && x.type === "informational" && !day1Set.has(x.slug)).length)
);
const infoByCluster = Object.fromEntries(
  CLUSTERS.map((c) => [
    c,
    allItems.filter((x) => x.cluster === c && x.type === "informational" && !day1Set.has(x.slug)),
  ])
);
for (let i = 0; i < maxPerClusterInfo; i++) {
  // Offset cluster order for info so trans & info on same day naturally come from different clusters
  for (let ci = 0; ci < CLUSTERS.length; ci++) {
    const c = CLUSTERS[(ci + 3) % CLUSTERS.length];
    if (infoByCluster[c][i]) vaultInfoPool.push(infoByCluster[c][i]);
  }
}

function takeNonColliding(pool, usedClusters, usedClusterTypes) {
  // Count remaining per cluster in pool so largest clusters get scheduled first -> mathematically 0 collisions!
  const counts = new Map();
  for (const it of pool) counts.set(it.cluster, (counts.get(it.cluster) || 0) + 1);

  let bestIdx = -1;
  let bestScore = -1;
  for (let i = 0; i < pool.length; i++) {
    const it = pool[i];
    if (!usedClusters.has(it.cluster)) {
      const sc = counts.get(it.cluster) || 0;
      if (sc > bestScore) {
        bestScore = sc;
        bestIdx = i;
      }
    }
  }
  if (bestIdx === -1) {
    for (let i = 0; i < pool.length; i++) {
      const it = pool[i];
      if (!usedClusterTypes.has(`${it.cluster}:${it.type}`)) {
        const sc = counts.get(it.cluster) || 0;
        if (sc > bestScore) {
          bestScore = sc;
          bestIdx = i;
        }
      }
    }
  }
  if (bestIdx === -1) bestIdx = 0;
  return pool.splice(bestIdx, 1)[0];
}

for (let dayIdx = 0; dayIdx < 120; dayIdx++) {
  const dateIso = addDays(LAUNCH_DATE, dayIdx + 1); // 2026-12-22 .. 2027-04-20
  const slotsToday = extraDayIndices.has(dayIdx) ? 3 : 2;
  const usedClusters = new Set();
  const usedClusterTypes = new Set();

  // Always pick 1 transactional + 1 informational first
  const pick1 = takeNonColliding(vaultTransPool, usedClusters, usedClusterTypes);
  if (pick1) {
    pick1.seoStatus = "vault";
    pick1.releaseAt = dateIso;
    usedClusters.add(pick1.cluster);
    usedClusterTypes.add(`${pick1.cluster}:${pick1.type}`);
  }

  const pick2 = takeNonColliding(vaultInfoPool, usedClusters, usedClusterTypes);
  if (pick2) {
    pick2.seoStatus = "vault";
    pick2.releaseAt = dateIso;
    usedClusters.add(pick2.cluster);
    usedClusterTypes.add(`${pick2.cluster}:${pick2.type}`);
  }

  if (slotsToday === 3) {
    // Alternate extra slot between remaining transactional and informational pools
    const primaryPool = vaultTransPool.length >= vaultInfoPool.length ? vaultTransPool : vaultInfoPool;
    const secondaryPool = primaryPool === vaultTransPool ? vaultInfoPool : vaultTransPool;
    const pick3 =
      primaryPool.length > 0
        ? takeNonColliding(primaryPool, usedClusters, usedClusterTypes)
        : takeNonColliding(secondaryPool, usedClusters, usedClusterTypes);
    if (pick3) {
      pick3.seoStatus = "vault";
      pick3.releaseAt = dateIso;
      usedClusters.add(pick3.cluster);
      usedClusterTypes.add(`${pick3.cluster}:${pick3.type}`);
    }
  }
}

// 4. Sort items cleanly: Day-1 with images first, then rest of Day-1, then Vault chronologically
allItems.sort((a, b) => {
  if (a.seoStatus !== b.seoStatus) return a.seoStatus === "indexed" ? -1 : 1;
  if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
  if (a.releaseAt !== b.releaseAt) return a.releaseAt.localeCompare(b.releaseAt);
  if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
  return a.cluster.localeCompare(b.cluster) || a.slug.localeCompare(b.slug);
});

// Assign sequential IDs 1..320
allItems.forEach((item, idx) => {
  item.id = idx + 1;
});

// 5. Assign chronological relatedClusterSlugs (4 links per article, strictly target.releaseAt <= own.releaseAt)
for (const item of allItems) {
  const eligibleSameCluster = allItems.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster === item.cluster &&
      other.releaseAt <= item.releaseAt
  );
  // Prioritize opposite type + Day-1 pillars first for strong funnel interlinking
  eligibleSameCluster.sort((a, b) => {
    const aOpp = a.type !== item.type ? 0 : 1;
    const bOpp = b.type !== item.type ? 0 : 1;
    if (aOpp !== bOpp) return aOpp - bOpp;
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id;
  });

  const picked = [];
  // Take up to 4 varied links (rotating slightly by item.id so links distribute evenly)
  if (eligibleSameCluster.length > 0) {
    // Always include top pillar (index 0) + rotated siblings
    picked.push(eligibleSameCluster[0].slug);
    const rest = eligibleSameCluster.slice(1);
    const offset = item.id % Math.max(1, rest.length);
    for (let i = 0; i < rest.length && picked.length < 4; i++) {
      const cand = rest[(offset + i) % rest.length].slug;
      if (!picked.includes(cand)) picked.push(cand);
    }
  }
  item.relatedClusterSlugs = picked;
}

// 6. Write compact 1-line-per-object JSON array to data/seo-plan.json
const lines = [
  "[",
  ...allItems.map((it, idx) => `  ${JSON.stringify(it)}${idx < allItems.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");

console.log(`Built data/seo-plan.json with ${allItems.length} items.`);
