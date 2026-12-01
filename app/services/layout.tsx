import type { Metadata } from "next";

const title = "Web Development & Digital Solutions in Bangkok";
const description =
  "Business websites, custom web applications, dashboards and integrations from Bangkok-based frontend developer Hset Paing Htoo, including a fixed-price website package for small businesses.";

/* Social tags are set again here: the root ones describe the hiring site,
   and this link is the one shared with clients. Setting them
   replaces the root objects whole, so the share card is named again. */
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", images: "/opengraph-image" },
  twitter: { card: "summary_large_image", title, description, images: "/opengraph-image" },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
