import type { Metadata } from "next";
import { Instrument_Serif, DM_Sans } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { SmoothScroll } from "@/components/SmoothScroll";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hansroy Nemdharry | UI/UX Designer",
  description:
    "UI/UX Designer specializing in design systems, product design, and user experience. Based in Mauritius.",
  openGraph: {
    title: "Hansroy Nemdharry | UI/UX Designer",
    description:
      "UI/UX Designer specializing in design systems, product design, and user experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${dmSans.variable}`} style={{ background: '#000000', colorScheme: 'dark' }}>
      <body className="antialiased" style={{ background: '#000000', color: '#FAFAF9' }}>
        <SmoothScroll>
          <Nav />
          <main>{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
