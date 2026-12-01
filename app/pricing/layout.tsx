import type { Metadata } from "next";

const title = "Website Pricing for Small Businesses";
const description =
  "Explore website pricing, package inclusions, optional maintenance, and the process for building a professional website for your business.";

/* Setting openGraph and twitter replaces the root objects whole, so the
   share card and card type are named again. */
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { title, description, url: "/pricing", images: "/opengraph-image" },
  twitter: { card: "summary_large_image", title, description, images: "/opengraph-image" },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
