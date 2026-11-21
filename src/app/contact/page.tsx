import type { Metadata } from "next";
import HelpCenterPage from "@/app/help/page";

export const metadata: Metadata = {
  title: "Contact support",
  description: "Send Avenor a question about connecting tools, billing, privacy, or security.",
};

export default function ContactPage() {
  return <HelpCenterPage />;
}
