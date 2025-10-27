import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crosslinks NSUT — Home",
  description: "Student-led tech community at NSUT",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
