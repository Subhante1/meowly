import type { Metadata } from "next";
import AboutLanding from "@/components/AboutLanding";

export const metadata: Metadata = {
  title: "About Meowly",
  description: "Learn about Meowly, a straightforward entertainment discovery experience without ads, video embeds, or third-party tracking scripts.",
  alternates: { canonical: "https://meowly.qzz.io/about" },
};

export default function AboutPage() {
  return <AboutLanding />;
}
