import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Transurban Express Lanes · Pradeep Yellapu",
  description:
    "Usability research at Transurban's Virginia offices: 127 drivers surveyed, 8 interviews, and four ranked fixes for signage, penalty letters, the account portal and transponder setup.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
