import type { Metadata } from "next";
import HomeLanding from "@/components/HomeLanding";

export const metadata: Metadata = {
  title: "Meowly — Find your next favourite story",
  description: "A calm corner for exploring films and series by the feeling you’re after. Discover your next favourite story with Meowly.",
  alternates: { canonical: "https://meowly.qzz.io" },
};

export default function HomePage() {
  return <HomeLanding />;
}
