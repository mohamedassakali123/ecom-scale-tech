import type { ReactNode } from "react";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";

export const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};
