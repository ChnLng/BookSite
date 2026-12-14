import { notFound } from "next/navigation";
import ResourceDetailPage from "./resource-detail-client";
import { getPlayTestingApp, getPriceSyncedPlayApp, getPublicPlayStoreUrl } from "@/lib/play-testing";
import { getPreviewAndroidApp, newlyPublishedAndroidResources } from "@/lib/public-android-resources";
import { loadPublicResourcesForSeo } from "@/lib/resources-public-server";
import type { DisplayResource } from "@/lib/resources-service";

export default async function ResourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (getPlayTestingApp(id)) notFound();

  const resources = await loadPublicResourcesForSeo();
  const entry = resources.find((item) => item.id === id || item.slug === id);
  const preview = getPreviewAndroidApp(id);
  const publishedFallback = newlyPublishedAndroidResources.find((item) => item.id === id || item.slug === id);
  const initialResource: DisplayResource | null = entry ? {
    id: entry.id,
    slug: entry.slug,
    titleFr: entry.titleFr,
    homepageSummaryFr: entry.summaryFr,
    summaryFr: entry.summaryFr,
    coverImageUrl: entry.coverImageUrl,
    qrImageUrl: entry.coverImageUrl,
    externalUrl: preview?.externalUrl || getPublicPlayStoreUrl(entry.id) || getPublicPlayStoreUrl(entry.slug) || "",
    visible: true,
    sortOrder: 0,
    priceEur: entry.priceEur ?? 0,
    downloads: [],
    galleryImages: preview ? [...preview.galleryImages] : publishedFallback ? [...publishedFallback.galleryImages] : [],
  } : null;

  const syncedPlayPrice = resources.find((item) => getPriceSyncedPlayApp(item.slug))?.priceEur ?? null;
  return <ResourceDetailPage initialResource={initialResource} syncedPlayPrice={syncedPlayPrice} />;
}


export async function generateMetadata({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params;
  const item = (await loadPublicResourcesForSeo()).find(row => row.id === id || row.slug === id);
  if (!item) return { robots: { index: false } };
  const title = item.titleFr;
  const description = item.summaryFr.slice(0, 180);
  const url = "/outils/" + encodeURIComponent(item.slug);
  const images = [item.coverImageUrl];
  return {title, description, alternates: { canonical: url }, openGraph: {title, description, url, images},
    twitter: {card: "summary_large_image" as const, title, description, images}};
}
