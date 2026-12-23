import { sans } from "./fonts";
import "./globals.css";
import "@/components/Site/site.css";

export const metadata = {
  metadataBase: new URL("https://www.madcompany.in"),
  title: { default: "MAD Company", template: "%s | MAD Company" },
  description: "MAD Company builds AI agents, automation, software and film for businesses.",
};

export const viewport = { themeColor: "#f7f9ff", colorScheme: "light" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
