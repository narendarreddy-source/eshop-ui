// app/NavbarWrapper.tsx (SERVER COMPONENT)

import Navbar from "./Navbar";

export default function NavbarWrapper() {
  const navigationLinks = [
    { name: "Home", href: "/", current: true },
    { name: "Products", href: "/user/products", current: false },
  ];

  return <Navbar navigation={navigationLinks} />;
}
