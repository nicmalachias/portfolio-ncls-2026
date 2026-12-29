import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import { getLocale } from "next-intl/server";
import { Toaster } from "sonner";
import { htmlLang } from "./lib/seo";
import "./globals.css";

const odasans = localFont({
  src: "./fonts/Odasans/Odasans-Semibold.ttf",
  variable: "--font-Odasans",
});

// títulos de destaque
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
});

// todo o restante do texto
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Resolved on the server so the HTML Google receives already carries the
  // right language; a client-side fix would come too late for a crawler.
  const locale = await getLocale();

  return (
    <html lang={htmlLang(locale)} suppressHydrationWarning>
      <body
        className={`${odasans.variable} ${bricolage.variable} ${instrument.variable} antialiased`}
      >
        {/* Runs before first paint, so returning visitors never see the preloader flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("intro-seen"))document.documentElement.dataset.introSeen=""}catch{}`,
          }}
        />
        {children}
        <Toaster position="top-right" expand={true} closeButton />
      </body>
    </html>
  );
}
