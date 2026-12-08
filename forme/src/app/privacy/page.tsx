import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/LegalPage";
import { privacySections } from "@/lib/legal";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="How FORME handles personal information. This is a draft and is not yet in force."
      sections={privacySections}
    />
  );
}
