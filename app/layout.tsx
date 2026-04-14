import Navbar from "./components/Navbar";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "E‑Shop",
  description: "Modern e‑commerce built with Next.js",
};

const navigationLinks = [
  { name: "Home", href: "/" , current: true},
  { name: "user", href: "/user" , current: false },
  { name: "Products", href: "/user/products" , current: false },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
     
      <body>
         <Navbar navigation={navigationLinks} />
        {children}
        </body>
    </html>
  );
}
