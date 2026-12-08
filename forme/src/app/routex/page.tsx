import type { Metadata } from "next";
import { ProductPage } from "@/components/pages/ProductPage";
import { RoutePreview } from "@/components/previews/RoutePreview";
import { getProduct } from "@/lib/site-config";

const product = getProduct("routex");

export const metadata: Metadata = {
  title: product.name,
  description: `${product.tagline} ${product.summary}`,
};

export default function Page() {
  return <ProductPage product={product} Preview={RoutePreview} />;
}
