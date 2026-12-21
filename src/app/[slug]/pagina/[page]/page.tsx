import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView, { CLUSTER_PAGE_SIZE } from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;
export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}): Promise<Metadata> {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  if (!cluster) return { title: "No encontrado", robots: { index: false, follow: false } };
  return {
    title: `${cluster.shortName} — Página ${page}`,
    description: cluster.seoDescription,
    alternates: { canonical: `${SITE_URL}/${cluster.id}/pagina/${page}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 1) notFound();

  const published = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(published.length / CLUSTER_PAGE_SIZE));
  if (pageNum > totalPages) notFound();

  return <ClusterHubView cluster={cluster} articles={published} page={pageNum} />;
}
