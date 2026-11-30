import type { Metadata } from "next";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";

const page = {
  title: "Interior Works in Hyderabad",
  description: "Explore residential and commercial interiors, custom furniture, wall and roof finishes, and downloadable living room, bedroom and balcony design catalogues.",
  path: "/interiors",
};

export const metadata: Metadata = createPageMetadata(page);

export default function InteriorsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageStructuredData {...page} serviceName="Interiors" />
      {children}
    </>
  );
}
