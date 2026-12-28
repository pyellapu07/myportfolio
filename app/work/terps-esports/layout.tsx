import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Terps Esports · Pradeep Yellapu",
  description:
    "Brand, game day graphics, newsletters and a green-screen Valorant intro film for the University of Maryland's esports program.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
