import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/LegalPage";
import { termsSections } from "@/lib/legal";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="The terms for using the FORME website and platform. This is a draft and is not yet in force."
      sections={termsSections}
    />
  );
}
