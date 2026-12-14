import { siteUrl } from "@/lib/site-url";
import type { Metadata } from "next";
import { Noto_Sans_JP, Shippori_Mincho } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { FabDrawerNav } from "@/components/layout/FabDrawerNav";
import { ConciergeProvider } from "@/components/concierge/concierge-context";
import { ConciergeRoot } from "@/components/concierge/ConciergeRoot";
import { FooterConcierge } from "@/components/concierge/FooterConcierge";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const shipporiMincho = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-shippori",
  display: "swap",
  preload: false,
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-jp",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  fallback: ['system-ui', 'arial'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "./" },

  title: "ideal｜まず、触ってください。— デモファーストのDX開発",
  description:
    "説明資料より先に、動くデモを。業務の課題を「触れるデモ」で確かめてから開発する、デモファーストのWeb・DX開発。",
  openGraph: {
    url: "./",
    title: "ideal｜まず、触ってください。— デモファーストのDX開発",
    description:
      "説明資料より先に、動くデモを。業務の課題を「触れるデモ」で確かめてから開発する、デモファーストのWeb・DX開発。",
    type: "website",
    locale: "ja_JP",
  },
};

const themeInitScript = `
(function(){
  try {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
    document.documentElement.style.colorScheme = 'light';
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`light ${notoSansJP.variable} ${shipporiMincho.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`
          ${notoSansJP.className}
          antialiased
          min-h-screen
          flex
          flex-col
          bg-[var(--site-bg)]
          text-[var(--site-fg)]
        `}
      >
        <ThemeProvider>
          <ConciergeProvider>
            <FabDrawerNav />
            <main className="flex-grow">
              {children}
            </main>
            <FooterConcierge />
            <Footer />
            <ConciergeRoot />
          </ConciergeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
