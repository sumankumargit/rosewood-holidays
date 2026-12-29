import type { Metadata } from "next";
import Shell from "@/components/admin/Shell";
import "./admin.css";

export const metadata: Metadata = { title: "Operations console", robots: { index: false, follow: false } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}
