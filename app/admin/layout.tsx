import type { Metadata } from "next";

/** The admin area is private: keep it out of search results entirely. */
export const metadata: Metadata = {
  title: "Admin | Nícolas Malachias",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
