import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CV — Andri Vogt",
  description:
    "Curriculum vitae of Andri Vogt — UX and product designer based in Vaduz and Rapperswil.",
};

export default function CVLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
