import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Toaster } from "sonner";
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${odasans.variable} ${bricolage.variable} ${instrument.variable} antialiased`}
      >
        {children}
        <Toaster position="top-right" expand={true} closeButton />
      </body>
    </html>
  );
}
