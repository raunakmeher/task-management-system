import { useState } from "react";
import Sidebar, { MobileTopBar } from "../components/Sidebar";

function MainLayout({ children }) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#E1D4C2" }}>
      <Sidebar isOpen={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} />
      <div className="lg:pl-[260px]">
        <MobileTopBar onMenuOpen={() => setIsMobileNavOpen(true)} />
        <main className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}

export default MainLayout;
