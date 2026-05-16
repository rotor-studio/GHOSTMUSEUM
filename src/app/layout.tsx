import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Ghost Museum",
  description: "A distributed museum for works that survive through voluntary care and hosting.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
