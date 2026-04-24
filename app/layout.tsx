

import "./globals.css";
import type { Metadata } from "next";
import { ReduxProvider } from "./ReduxProvider";
import NavbarWrapper from "./components/NavbarWrapper";

export const metadata: Metadata = {
  title: "E‑Shop",
  description: "Modern e‑commerce built with Next.js",
};

// const navigationLinks = [
//   { name: "Home", href: "/" , current: true},
//   { name: "Products", href: "/user/products" , current: false },
// ];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"> 
      <body>             
         <ReduxProvider>
          <NavbarWrapper />
            {children}
         </ReduxProvider>
      </body>
    </html>
  );
}
