import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOORAT — PORTRAIT STUDIO",
  description:
    "Build a 3:4 portrait from hundreds of independent features, add a body and outfit, then turn it into your own fictional collectible ID card.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
