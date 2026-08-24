import type { ReactNode } from "react";
import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { useLocation } from "react-router-dom";

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div id="site">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}