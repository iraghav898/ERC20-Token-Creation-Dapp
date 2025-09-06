import { useState, useEffect } from "react";
import { useAccount } from "wagmi";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Home from "./Home";

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const { isConnected } = useAccount();

  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 768;
      const tablet = window.innerWidth >= 768 && window.innerWidth < 1024;

      setIsMobile(mobile);
      setIsTablet(tablet);

      if (!isInitialized) {
        if (mobile) {
          setSidebarOpen(false);
        } else if (tablet) {
          setSidebarOpen(false);
        } else {
          setSidebarOpen(true);
        }
        setIsInitialized(true);
      }
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, [isInitialized]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {isConnected ? (
        <>
          <Header
            isOpen={sidebarOpen}
            toggleSidebar={toggleSidebar}
            isMobile={isMobile}
          />

          <div className="flex pt-14">
            <Sidebar
              isOpen={sidebarOpen}
              isMobile={isMobile}
              setIsMobile={setIsMobile}
              toggleSidebar={toggleSidebar}
              setIsExpanded={setIsExpanded}
              isExpanded={isExpanded}
            />

            <main
              className={`
            flex-1 transition-all duration-300 
            pb-12 relative
            ${isMobile ? "pt-6 px-4" : "pt-8 px-6"}
            ${!isMobile && (sidebarOpen ? "md:ml-64" : "md:ml-20")}
          `}
            >
              {/* Optional decorative element */}
              <div className="absolute top-0 right-0 w-1/3 h-96 bg-gradient-to-bl from-purple-900/20 to-transparent rounded-full blur-3xl -z-10"></div>

              {/* Content container with improved styling */}
              <div className="relative z-10 max-w-7xl mx-auto">{children}</div>
            </main>
          </div>
        </>
      ) : (
        <Home isMobile={isMobile} />
      )}
    </div>
  );
};

export default Layout;
