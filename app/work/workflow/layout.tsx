import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Workflow, faculty workload research · Pradeep Yellapu",
  description:
    "UX research at the UMD iSchool: 8 faculty interviews, 5 co-design sessions and a dashboard concept that keeps promotion evidence current.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
