import "./globals.css";
const url = process.env.NEXT_PUBLIC_SITE_URL || "https://femrise-club.vercel.app";
export const metadata = {
  metadataBase: new URL(url),
  title: { default: "FemRise Club · Women's Sports Club in Hyderabad", template: "%s · FemRise Club" },
  description: "FemRise is a women's sports community in Hyderabad. Beginner-friendly sessions in swimming, horse riding, badminton, shooting, pickleball, cricket and martial arts.",
  openGraph: { siteName: "FemRise Club", type: "website", locale: "en_IN", images: ["/logo.png"] },
};
// The brand palette has no dark theme; "only light" stops browsers' auto-dark from inverting it.
export const viewport = { themeColor: "#7D1111", colorScheme: "only light" };
export default function RootLayout({ children }) {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&family=Inter:wght@400;500;600&family=Archivo:wdth,wght@125,500..700&display=swap" rel="stylesheet" />
        {ga && <><script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} /><script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');` }} /></>}
      </head>
      <body><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />{children}</body>
    </html>
  );
}
