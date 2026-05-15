import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pop Art Experience",
  description: "Mergulhe no universo colorido e vibrante do Pop Art!",
  openGraph: {
    title: "Pop Art Experience",
    description: "Mergulhe no universo colorido e vibrante do Pop Art!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
