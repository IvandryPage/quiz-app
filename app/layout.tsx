import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DOT Challenge",
  description: "Website ini dibuat untuk memenuhi challenge pendaftaran magang DOT.id yaitu Quiz App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
