import { Link, Outlet } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FaShoppingCart } from "react-icons/fa";
import { useState, useEffect } from "react";
import ScrollToTop from "./ScrollToTop";
import logo from "../assets/images/logo.png"
const Layout = () => {
  const { getCartItemsCount } = useCart();
  const count = getCartItemsCount();

  const [scrolled, setScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) setScrolled(true);
      else setScrolled(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (  
    <>
    <ScrollToTop /> 
    <div className="min-h-screen bg-linear-to-b from-red-50 to-blue-50">
      {/* Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300
                    ${scrolled ? "bg-white/90 shadow-lg backdrop-blur-md" : "bg-white/10 backdrop-blur-lg"}`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                src={logo}      
                alt="مؤسسة البيان"
                className="h-13 w-auto rounded-2xl" 
              />
            </Link>

            {/* Links */}
            <div className="flex items-center gap-8">
              <Link
                to="/"
                className="text-gray-700 font-medium hover:text-blue-600 transition"
              >
                الرئيسية
              </Link>
              <Link
                to="/offers"
                className="text-gray-700 font-medium hover:text-blue-600 transition"
              >
                العروض
              </Link>

              {/* Cart Icon */}
              <Link to="/cart" className="relative group">
                <FaShoppingCart
                  className="text-2xl text-gray-700 group-hover:text-orange-700 transition"
                />

                {count > 0 && (
                  <span
                    className="absolute -top-2 -right-3
                               min-w-[20px] h-5 px-1
                               bg-orange-500 text-white text-xs
                               rounded-full flex items-center justify-center
                               font-bold shadow-md"
                  >
                    {count}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>


      {/* Content */}
      <main>
        <Outlet />
      </main>
    </div>
    </>
  );
};

export default Layout;
