import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const campton = localFont({
  src: [
    {
      path: "../public/fonts/campton/CamptonLight.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/campton/CamptonMedium.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/campton/CamptonMedium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/campton/CamptonSemiBold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/campton/CamptonBold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/campton/CamptonBlack.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/campton/CamptonBlack.otf",
      weight: "900",
      style: "normal",
    },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stabley - Swap, Buy, Send Stablecoins",
  description:
    "A modern platform for swapping, buying, and sending stablecoins",
  icons: {
    icon: "/stabley_icon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${campton.className} antialiased`}>{children}</body>
    </html>
  );
}
