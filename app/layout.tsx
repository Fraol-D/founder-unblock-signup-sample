import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Signup Sample",
  description: "Minimal Next.js App Router signup flow demo",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
