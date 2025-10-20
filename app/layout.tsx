import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Demo Web App",
  description: "A demo web application built with Next.js and DaisyUI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
