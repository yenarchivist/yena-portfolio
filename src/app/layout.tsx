import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Yena Kim",
  description:
    "Curious non-developer building with AI. People & Culture, AX culture, and internal communications.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${newsreader.variable} antialiased`}>
      <body className="bg-background font-sans text-foreground">{children}</body>
    </html>
  );
}
