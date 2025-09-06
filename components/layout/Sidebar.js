import { useRouter } from "next/router";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FaPlus,
  FaList,
  FaCog,
  FaHome,
  FaCoins,
  FaTimes,
  FaBars,
  FaChevronRight,
} from "react-icons/fa";

const NavLink = ({ href, icon, text, isActive, onClick, isExpanded }) => {
  const activeGradient = "bg-gradient-to-r from-purple-600 to-fuchsia-500";

  return (
    <Link href={href} legacyBehavior>
      <a
        className={`
          flex items-center rounded-xl p-3 my-1 transition-all duration-200 relative group
          ${
            isActive
              ? `${activeGradient} text-white shadow-md shadow-fuchsia-500/20`
              : "text-gray-400 hover:bg-gray-800 hover:text-white"
          }
        `}
        onClick={onClick}
      >
        <div className="flex items-center justify-center w-8 h-8">{icon}</div>

        {isExpanded ? (
          <span className="ml-3 font-medium transition-all duration-200">
            {text}
          </span>
        ) : (
          <div className="absolute left-full ml-2 pl-2 hidden group-hover:block z-50">
            <div className="bg-gray-800 text-white px-3 py-2 rounded-md shadow-lg whitespace-nowrap">
              {text}
            </div>
          </div>
        )}

        {isActive && !isExpanded && (
          <span className="absolute right-0 w-1 h-8 rounded-full bg-fuchsia-500"></span>
        )}
      </a>
    </Link>
  );
};

const Sidebar = ({
  isOpen,
  toggleSidebar,
  isMobile,
  setIsMobile,
  isExpanded,
  setIsExpanded,
}) => {
  const router = useRouter();

  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      if (window.innerWidth < 1024 && window.innerWidth >= 768) {
        setIsExpanded(false);
      } else if (window.innerWidth >= 1024) {
        setIsExpanded(true);
      }
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const navItems = [
    { href: "/", text: "Dashboard", icon: <FaHome size={18} /> },
    {
      href: "/create-token",
      text: "Create Token",
      icon: <FaPlus size={18} />,
      highlight: true,
    },
    { href: "/my-tokens", text: "My Tokens", icon: <FaList size={18} /> },
    { href: "/settings", text: "Settings", icon: <FaCog size={18} /> },
  ];

  // Mobile sidebar
  if (isMobile) {
    return (
      <>
        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-40"
            onClick={toggleSidebar}
          />
        )}

        <aside
          className={`
            fixed left-0  top-0 h-full bg-gray-900 z-40
            w-72 transform transition-transform duration-300 ease-in-out
            ${isOpen ? "translate-x-0" : "-translate-x-full"}
            shadow-2xl shadow-black/50 rounded-r-2xl mt-14 pt-2
          `}
        >
          <nav className="px-4 py-6">
            <div className="space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  icon={item.icon}
                  text={item.text}
                  isActive={router.pathname === item.href}
                  onClick={toggleSidebar}
                  isExpanded={true}
                />
              ))}
            </div>

            <div className="mt-12 pt-4 border-t border-gray-800">
              <div className="flex items-center px-4 py-2 text-sm text-gray-500">
                <FaCoins className="mr-2 text-gray-500" />
                <span>Token Creator v0.1.0</span>
              </div>
            </div>
          </nav>
        </aside>
      </>
    );
  }

  // Desktop sidebar
  return (
    <aside
      className={`
        fixed left-0 pt-8 top-0 h-full bg-gray-900 border-r border-gray-800 
        transition-all duration-300 ease-in-out z-30 py-5 mt-14 pt-2
        ${isExpanded ? "w-64" : "w-20"}
      `}
    >
      <nav
        className={`px-4 flex flex-col ${
          isExpanded ? "space-y-1" : "space-y-3"
        }`}
      >
        {navItems.map((item) => {
          const isActive = router.pathname === item.href;
          const specialHighlight = !isExpanded && item.highlight && !isActive;

          return (
            <div
              key={item.href}
              className={`
              ${specialHighlight ? "relative" : ""}
            `}
            >
              {specialHighlight && (
                <div className="absolute left-0 right-0 top-0 bottom-0 rounded-xl bg-purple-600/20 animate-pulse"></div>
              )}
              <NavLink
                href={item.href}
                icon={item.icon}
                text={item.text}
                isActive={isActive}
                isExpanded={isExpanded}
              />
            </div>
          );
        })}
      </nav>

      {isExpanded && (
        <div className="absolute bottom-0 left-0 right-0 px-5 py-4 border-t border-gray-800">
          <div className="flex items-center text-sm text-gray-500">
            <FaCoins className="mr-2 text-gray-500" />
            <span>Token Creator v0.1.0</span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
