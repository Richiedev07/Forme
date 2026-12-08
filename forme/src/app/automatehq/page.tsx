import type { Metadata } from "next";
import { ProductPage } from "@/components/pages/ProductPage";
import { WorkflowPreview } from "@/components/previews/WorkflowPreview";
import { getProduct } from "@/lib/site-config";

const product = getProduct("automatehq");

export const metadata: Metadata = {
  title: product.name,
  description: `${product.tagline} ${product.summary}`,
};

export default function Page() {
  return <ProductPage product={product} Preview={WorkflowPreview} />;
}
