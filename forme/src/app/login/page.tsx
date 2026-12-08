import type { Metadata } from "next";
import { AuthShell } from "@/components/pages/AuthShell";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function LoginPage() {
  return <AuthShell mode="login" />;
}
