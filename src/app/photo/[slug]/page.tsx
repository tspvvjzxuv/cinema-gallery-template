import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalog, photoBySlug } from "@/config/photos";
import { site } from "@/config/site";
import { PhotoView } from "./view";

export function generateStaticParams() {
  return catalog.map((photo) => ({ slug: photo.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const photo = photoBySlug(slug);
  if (!photo) return { title: site.name };
  return {
    title: photo.title,
    description: photo.description,
  };
}

export default async function PhotoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const photo = photoBySlug(slug);
  if (!photo) notFound();
  return <PhotoView slug={photo.slug} />;
}
