import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SalesContact from "@/components/SalesContact";
import SaleStrip from "@/components/SaleStrip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://madcompany.in"),
  title: { default: "MAD Company", template: "%s | MAD Company" },
  description: "MAD Company builds AI agents, software, data and automation systems for businesses.",
};

export const viewport = { themeColor: "#000000", colorScheme: "light dark" };

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><SaleStrip />{children}<SalesContact /></body>
    </html>
  );
}
