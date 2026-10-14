import type { Metadata } from "next";
import CatalogBrowser from "@/components/sections/CatalogBrowser";
import CatalogHelpPanel from "@/components/sections/CatalogHelpPanel";

export const metadata: Metadata = {
  title: "Catalog",
  description:
    "Browse Science Publications titles by series and class: Class 12 practical records, the Examination Idea series and My Tutor skill books.",
  alternates: {
    canonical: "/catalog",
  },
};

export default function CatalogPage() {
  return (
    <>
      <CatalogBrowser />
      <CatalogHelpPanel />
    </>
  );
}
