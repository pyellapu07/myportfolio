import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "MarketCrunch AI · Pradeep Yellapu",
  description:
    "Product design for an AI stock research startup: a Hit Rate that shows how often the model is right, a working ticker bar and mobile navigation.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
