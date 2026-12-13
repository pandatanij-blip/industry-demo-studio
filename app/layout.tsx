import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Industry Demo Studio | Interactive Business Website Concepts",
  description: "Explore customisable website and application concepts for businesses across industries."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}