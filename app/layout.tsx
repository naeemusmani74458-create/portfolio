import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";


import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});



export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <title>Naeem's Portfolio</title>
      </head>
      <body
        className={`${poppins.variable} font-sans antialiased`}
      >
        {children}
      
      </body>
    </html>
  );
}
