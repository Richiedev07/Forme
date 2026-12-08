import type { Metadata } from "next";
import { AuthShell } from "@/components/pages/AuthShell";

export const metadata: Metadata = { title: "Create account", robots: { index: false } };

export default function RegisterPage() {
  return <AuthShell mode="register" />;
}
