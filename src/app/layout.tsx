import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "Worktop Configurator | Granite Installation",
  description:
    "Configure your worktop specification and request a personalised quotation from Granite Installation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className="h-full antialiased">
      <body
        className={`${instrument.variable} min-h-full flex flex-col bg-white text-black`}
      >
        {children}
      </body>
    </html>
  );
}
