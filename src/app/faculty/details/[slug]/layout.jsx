import { facultySeo } from "@/data/facultySeo";

const SITE_URL = "https://ssim.ac.in";

// page.jsx is a client component, so per-faculty metadata lives here.
// Without it, every profile inherited the /faculty/areas title and canonical.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const seo = facultySeo[slug];
  if (!seo) return {};

  const url = `${SITE_URL}/faculty/details/${slug}`;
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: "Siva Sivani Institute of Management",
      images: [{ url: "/logo-transparent-35-years.png", width: 400, height: 89, alt: seo.title }],
      locale: "en_US",
      type: "profile",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: ["/logo-transparent-35-years.png"],
    },
  };
}

export default function FacultyDetailLayout({ children }) {
  return children;
}
