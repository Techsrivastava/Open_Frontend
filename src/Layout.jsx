import { Outlet, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import TravelModal from "./modal/OneModal";
import FloatingWhatsApp from "./components/FloatingWhatsApp/FloatingWhatsApp";
import Navbar from "./components/Header/Navbar";
import MobileNav from "./components/MobileNav/MobileNav";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import QueryForm from "./components/QueryForm/QueryForm";
import SEO from "./components/SEO/SEO";

function Layout() {
  const [showModal, setShowModal] = useState(false);
  const [showQueryForm, setShowQueryForm] = useState(false);

  const location = useLocation();

  const hideFooterPaths = ["/signup", "/login", "/no-footer-page"];
  const hideMobileNavPaths = ["/PackageDetailPage", "/no-MobileNav-page"];

  // ✅ Regex to detect dynamic /packages/:id route
  const isPackagePage = /^\/packages\/[a-zA-Z0-9]{24}$/.test(location.pathname);

  const shouldHideFooter = hideFooterPaths.includes(location.pathname) || isPackagePage;
  const shouldHideMobileNav = hideMobileNavPaths.includes(location.pathname) || isPackagePage;
  const shouldHideWhatsApp = isPackagePage;

  useEffect(() => {
    const hasModalBeenShown = localStorage.getItem("modalShown");
    if (!hasModalBeenShown) {
      setShowModal(true);
      localStorage.setItem("modalShown", "true");
    }
  }, []);

  // Get the full URL for canonical
  const getCanonicalUrl = () => {
    const baseUrl = "https://opendoorexpeditions.com";
    const path = location.pathname;
    return `${baseUrl}${path}`;
  };

  // Get page title based on current route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === "/") return "Open Door Expeditions - Best Adventure & Spiritual Tours in Uttarakhand & Himachal";
    if (path === "/about") return "About Us - Open Door Expeditions";
    if (path === "/contact") return "Contact Us - Open Door Expeditions";
    if (path === "/packages") return "Tour Packages - Open Door Expeditions";
    if (path === "/destination") return "Destinations - Open Door Expeditions";
    if (path === "/treks") return "Trekking Packages - Open Door Expeditions";
    if (path === "/char-dham") return "Char Dham Yatra - Open Door Expeditions";
    if (path === "/spiritual-trips") return "Spiritual Tours - Open Door Expeditions";
    if (path === "/backpacking-trips") return "Backpacking Trips - Open Door Expeditions";
    if (path === "/blogs") return "Travel Blog - Open Door Expeditions";
    if (path === "/trippy-girls-only-trips") return "Girls Only Trips - Open Door Expeditions";
    if (path === "/corporate-trippy-space") return "Corporate Trips - Open Door Expeditions";
    return "Open Door Expeditions - Adventure & Spiritual Tours";
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title={getPageTitle()}
        canonicalUrl={getCanonicalUrl()}
        noindex={location.pathname === "/404" || location.pathname === "*"}
      />

      <ScrollToTop />
      {!hideFooterPaths.includes(location.pathname) && <Navbar />}

      <main className="flex-grow pb-20 md:pb-0">
        <Outlet />
      </main>

      {!shouldHideMobileNav && <MobileNav />}

      {!hideFooterPaths.includes(location.pathname) && (
        <button
          onClick={() => setShowQueryForm(true)}
          className="fixed z-50 -right-12 top-1/2 -translate-y-1/2 bg-[#0E2D33] text-white px-6 py-3 text-sm rounded-l-lg font-bold shadow-lg flex items-center justify-center transform rotate-90 hover:bg-[#ff7a2d] hover:-right-11 transition-all duration-300"
        >
          Send Query
        </button>
      )}

      {/* ✅ Conditionally render WhatsApp */}
      {!shouldHideWhatsApp && <FloatingWhatsApp />}

      {showModal && <TravelModal isOpen={showModal} setIsOpen={setShowModal} />}
      <QueryForm isOpen={showQueryForm} onClose={() => setShowQueryForm(false)} />
        
      {!shouldHideFooter && <Footer />}
    </div>
  );
}

export default Layout;
