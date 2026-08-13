import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MarketingShell from "@/components/MarketingShell";
import ProductDetailPage, { PRODUCTS_MAP } from "@/components/ProductDetailPage";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return [
    { slug: "rich-mocha" },
    { slug: "roasted-hazelnut" },
  ];
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS_MAP[slug];

  if (!product) {
    return {
      title: "Product Not Found | MYNE Superfoods",
    };
  }

  return {
    title: `${product.name} | MYNE Superfoods`,
    description: `${product.tagline}. ${product.description}`,
    keywords: [
      product.name,
      "mushroom coffee",
      "lion's mane",
      "turkey tail extract",
      "cordyceps",
      "arabica instant coffee",
      "no bloat coffee",
    ],
  };
}

export default async function Page({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = PRODUCTS_MAP[slug];

  if (!product) {
    notFound();
  }

  return (
    <MarketingShell>
      <main className="overflow-x-hidden">
        <ProductDetailPage productSlug={slug} />
      </main>
    </MarketingShell>
  );
}
