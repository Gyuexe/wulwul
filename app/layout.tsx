import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hydrangea — A Little Story For You",
  description: "An interactive love letter experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="theme-color" content="#FDFBFF" />
      </head>
      <body className="min-h-dvh flex flex-col">{children}</body>
    </html>
  );
}
