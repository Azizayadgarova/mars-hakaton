import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import HeroSection from "../components/HeroSection";

export default function RootLayout() {
  return (
    <div className="bg-gray-100 ">
      <Navbar />
     

      <main className="mt-[150px] bg-gray-50 min-h-screen">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
