import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: "ShopNest - Premium Shopping Experience",
  description: "Discover premium products with a modern shopping experience. Curated collections, flash deals, and seamless checkout at ShopNest.",
  keywords: "ecommerce, shopping, premium products, electronics, fashion, beauty",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
