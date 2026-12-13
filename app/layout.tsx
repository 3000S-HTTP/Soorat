import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FACE WITNESS - COMPOSITE STUDIO",
  description:
    "Rebuild a face from memory. Assemble a police-sketch style facial composite from hundreds of independent facial features.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
