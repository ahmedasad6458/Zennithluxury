import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zennith | Haute Horlogerie",
  description:
    "Independent timepieces shaped by precision, patience, and enduring design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
