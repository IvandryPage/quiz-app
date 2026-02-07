import type { Metadata } from "next";
import "./globals.css";
import { Nunito, Inter_Tight } from "next/font/google"

const nunito = Nunito({
  variable: '--font-nunito',
  subsets: ['latin'],
  display: 'swap'
})

const inter = Inter_Tight({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap'
})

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
        className={`${nunito.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
