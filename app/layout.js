import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import TrackClicks from "@/components/TrackClicks";
import { Bodoni_Moda, Inter, Archivo } from "next/font/google";
const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-bodoni", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
import { siteUrl as url } from "@/lib/site";
export const metadata = {
  metadataBase: new URL(url),
  title: { default: "FemRise Club · Women's Sports Club in Hyderabad", template: "%s · FemRise Club" },
  description: "FemRise is a women's sports community in Hyderabad. Beginner-friendly sessions in swimming, horse riding, badminton, shooting, pickleball, cricket and martial arts.",
  alternates: { canonical: "./" },
  twitter: { card: "summary_large_image" },
  openGraph: { siteName: "FemRise Club", type: "website", locale: "en_IN", images: ["/logo.png"] },
};
// The brand palette has no dark theme; "only light" stops browsers' auto-dark from inverting it.
export const viewport = { themeColor: "#7D1111", colorScheme: "only light" };
export default function RootLayout({ children }) {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en-IN" className={`${bodoni.variable} ${inter.variable} ${archivo.variable}`} suppressHydrationWarning>
      <head>
        {ga && <><script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} /><script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');` }} /></>}
      </head>
      <body><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />{children}<Analytics /><TrackClicks /></body>
    </html>
  );
}
