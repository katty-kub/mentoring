import type { ReactNode } from "react";

import { MenuHeader } from "../_parts/MenuHeader";

const Layout = ({ children }: { children: ReactNode }) => (
  <div>
    <MenuHeader />
    {children}
  </div>
);

export default Layout;