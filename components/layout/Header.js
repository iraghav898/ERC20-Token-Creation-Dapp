import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaBars, FaCoins } from "react-icons/fa";
import Link from "next/link";
import { useState, useEffect } from "react";

const Header = ({ toggleSidebar }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleScroll();
    checkScreenSize();

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 
        bg-gray-900/95 backdrop-blur-sm
        flex items-center justify-between 
        px-4 md:px-6 py-3
        z-50 transition-all duration-300
        ${scrolled ? "shadow-lg shadow-black/30 border-b border-gray-800" : ""}
      `}
    >
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="
            mr-4 text-gray-400 hover:text-white 
            focus:outline-none p-2 rounded-lg 
            hover:bg-gray-800 transition-colors
          "
          aria-label="Toggle sidebar"
        >
          <FaBars size={20} />
        </button>

        <Link href="/" legacyBehavior>
          <a className="flex items-center">
            <img src="/logo.png" className="h-8 w-8 mr-3" alt="" srcset="" />
            <div>
              <span className="text-xl font-bold hidden sm:block bg-gradient-to-r from-purple-400 to-fuchsia-500 text-transparent bg-clip-text">
                Crypto King
              </span>
              <span className="text-xl font-bold sm:hidden bg-gradient-to-r from-purple-400 to-fuchsia-500 text-transparent bg-clip-text">
                Crypto King
              </span>
            </div>
          </a>
        </Link>
      </div>

      <div className="flex items-center">
        <ConnectButton
          chainStatus={isMobile ? "none" : "icon"}
          showBalance={false}
          accountStatus={isMobile ? "avatar" : "address"}
          className="connect-button-wrapper"
        />
      </div>
    </header>
  );
};

export default Header;
