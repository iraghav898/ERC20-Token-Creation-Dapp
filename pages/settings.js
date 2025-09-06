import { useState } from "react";
import { useAccount } from "wagmi";
import { FaCog, FaGlobe, FaPalette, FaInfoCircle } from "react-icons/fa";

const Settings = () => {
  const { address, isConnected } = useAccount();
  const [darkMode, setDarkMode] = useState(true);
  const [language, setLanguage] = useState("en");

  // These settings are for demonstration only - they don't affect the app in this version
  return (
    <div className="w-full mx-auto pt-8">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      {!isConnected ? (
        <div className="card bg-gray-800 p-8 rounded-xl mb-6 text-center">
          <p className="text-xl mb-4">Please connect your wallet</p>
          <p className="text-gray-400">
            You need to connect your wallet to access settings.
          </p>
        </div>
      ) : (
        <>
          <div className="card bg-gray-800 p-8 rounded-xl mb-6">
            <div className="flex items-center mb-6">
              <FaPalette className="text-2xl mr-4 text-fuchsia-500" />
              <h2 className="text-xl font-semibold">Appearance</h2>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-400 mb-2">Theme</p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setDarkMode(true)}
                  className={`px-4 py-2 rounded-lg ${
                    darkMode ? "bg-fuchsia-500" : "bg-gray-700"
                  }`}
                >
                  Dark
                </button>
                <button
                  onClick={() => setDarkMode(false)}
                  className={`px-4 py-2 rounded-lg ${
                    !darkMode ? "bg-fuchsia-500" : "bg-gray-700"
                  }`}
                >
                  Light
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Note: Light mode is not fully implemented in this version
              </p>
            </div>
          </div>

          <div className="card bg-gray-800 p-8 rounded-xl mb-6">
            <div className="flex items-center mb-6">
              <FaGlobe className="text-2xl mr-4 text-fuchsia-500" />
              <h2 className="text-xl font-semibold">Language & Region</h2>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-400 mb-2">Language</p>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 w-full md:w-64"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="zh">中文</option>
              </select>
              <p className="text-xs text-gray-500 mt-2">
                Note: Multiple languages are not fully implemented in this
                version
              </p>
            </div>
          </div>

          <div className="card bg-gray-800 p-8 rounded-xl mb-6">
            <div className="flex items-center mb-6">
              <FaInfoCircle className="text-2xl mr-4 text-fuchsia-500" />
              <h2 className="text-xl font-semibold">About</h2>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-400 mb-2">Version</p>
              <p>0.1.0</p>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-400 mb-2">Developer</p>
              <p>ERC20 Token Creator Team</p>
            </div>

            <div>
              <p className="text-sm text-gray-400 mb-2">Contact</p>
              <p>support@example.com</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Settings;
