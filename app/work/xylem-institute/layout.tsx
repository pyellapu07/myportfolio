import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Xylem AutoPilot · Pradeep Yellapu",
  description:
    "The pipeline that turns satellite crop forecasts into food security bulletins for six African countries. A country bulletin went from 2 to 3 analyst days to under 30 minutes.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
