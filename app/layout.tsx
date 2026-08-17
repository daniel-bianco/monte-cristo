import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Monte Cristo Restaurant Palazzo",
  description:
    "Русская, грузинская и кавказская кухня в ресторане Monte Cristo в Offenbach am Main.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
