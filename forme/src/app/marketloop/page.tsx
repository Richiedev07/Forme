import type { Metadata } from "next";
import { ProductPage } from "@/components/pages/ProductPage";
import { CommercePreview } from "@/components/previews/CommercePreview";
import { getProduct } from "@/lib/site-config";

const product = getProduct("marketloop");

export const metadata: Metadata = {
  title: product.name,
  description: `${product.tagline} ${product.summary}`,
};

export default function Page() {
  return <ProductPage product={product} Preview={CommercePreview} />;
}
