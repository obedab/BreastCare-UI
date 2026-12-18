import { useState } from "react";
import { Outlet } from "react-router";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

/** The frame around every page. The current page appears in <Outlet />. */
export function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-dvh lg:pl-[238px]">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <TopBar menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
