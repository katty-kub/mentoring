import type { Metadata } from "next"; // NOVÉ
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Menu · Kavárna U Kocoura" }; // NOVÉ

const Layout = ({ children }: { children: ReactNode }) => (
  <section>
    <h2>Menu</h2>
    {children}
  </section>
);

export default Layout;