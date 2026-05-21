import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kala Hit Party",
  description: "Professional civic-tech satire for the Kala Hit Party."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
