import { Geist, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { HomepageSchema } from "@/components/Schema";
import DynamicSchema from "@/components/DynamicSchema";
import ConditionalLayout from "@/components/ConditionalLayout";
import HeadingStyleManager from "@/components/HeadingStyleManager";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  // Geist is the body font – preload it so text renders on first paint
  preload: true,
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  // Keep this secondary heading font out of the initial critical request chain.
  preload: false,
});

export const metadata = {
  title: "Top PGDM B-School in Hyderabad | SSIM Hyderabad",
  description:
    "SSIM Hyderabad offers AICTE-approved PGDM programs, strong placements, industry tie-ups, and modern infrastructure among top private B schools in Hyderabad. Apply Now!",
  canonical: "https://ssim.ac.in",
  alternates: {
    canonical: "https://ssim.ac.in",
  },
  openGraph: {
    title: "Top PGDM B-School in Hyderabad | SSIM Hyderabad",
    description:
      "SSIM Hyderabad offers AICTE-approved PGDM programs, strong placements, industry tie-ups, and modern infrastructure among top private B schools in Hyderabad. Apply Now!",
    url: "https://ssim.ac.in",
    siteName: "SSIM Hyderabad",
    images: ["/logo-transparent-35-years.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Top PGDM B-School in Hyderabad | SSIM Hyderabad",
    description:
      "SSIM Hyderabad offers AICTE-approved PGDM programs, strong placements, industry tie-ups, and modern infrastructure among top private B schools in Hyderabad. Apply Now!",
    images: ["/logo-transparent-35-years.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/ssim-favicon.png", type: "image/png", sizes: "28x28" }],
    shortcut: "/ssim-favicon.png",
    apple: "/ssim-favicon.png",
  },
  manifest: "/manifest.json",
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://ssim.ac.in"),
  category: "education",
  keywords: ["SSIM Hyderabad", "MBA", "PGDM", "B-School", "Hyderabad"],
  authors: [{ name: "SSIM Hyderabad" }],
  creator: "SSIM Hyderabad",
  publisher: "SSIM Hyderabad",
  applicationName: "SSIM Hyderabad",
  generator: "Next.js",
  referrer: "origin",
  formatDetection: {
    email: false,
    address: false,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Homepage @graph Schema — Organization + WebSite */}
        <HomepageSchema />
        {/* Dynamic Schema (Breadcrumbs, etc.) */}
        <DynamicSchema />
      </head>
      <body
        className={`${geistSans.variable} ${playfairDisplay.variable} antialiased`}
      >
        {/* Google Tag Manager noscript fallback for no-JS environments */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5LJR499N"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        {/* Marketing tags are intentionally interaction-gated. Loading GTM on a
            timer caused Google Ads, Meta Pixel, Hotjar and Clarity to execute
            during the Core Web Vitals window even when a visitor had not
            interacted with the page. */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d){
              var loaded=false;
              var scheduled=false;
              var events=['pointerdown','keydown','scroll'];
              function boot(){
                if(loaded)return;
                loaded=true;
                events.forEach(function(name){w.removeEventListener(name,onInteraction)});
                w.dataLayer=w.dataLayer||[];
                w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
                var first=d.getElementsByTagName('script')[0];
                var script=d.createElement('script');
                script.async=true;
                script.src='https://www.googletagmanager.com/gtm.js?id=GTM-5LJR499N';
                first.parentNode.insertBefore(script,first);

                w.npf_d='https://apply.ssim.ac.in';
                w.npf_c='277';
                w.npf_m='1';
                var npf=d.createElement('script');
                npf.async=true;
                npf.src='https://track.nopaperforms.com/js/track.js';
                d.head.appendChild(npf);
              }
              function onInteraction(){
                if(loaded||scheduled)return;
                scheduled=true;
                events.forEach(function(name){w.removeEventListener(name,onInteraction)});
                var schedule=function(){w.setTimeout(boot,2500)};
                if('requestIdleCallback' in w){w.requestIdleCallback(schedule,{timeout:5000})}
                else{schedule()}
              }
              events.forEach(function(name){
                w.addEventListener(name,onInteraction,{once:true,passive:true});
              });
            })(window,document);
          `}
        </Script>

        <HeadingStyleManager />
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  );
}
