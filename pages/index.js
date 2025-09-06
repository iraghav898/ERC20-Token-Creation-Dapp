import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import {
  FaRocket,
  FaCoins,
  FaFire,
  FaPlus,
  FaShieldAlt,
  FaCode,
  FaCheckCircle,
  FaEthereum,
  FaUserShield,
  FaGlobe,
  FaLock,
  FaCreditCard,
  FaUsers,
  FaGem,
  FaStar,
  FaArrowRight,
  FaInfoCircle,
} from "react-icons/fa";

export default function Home({ isMobile }) {
  const [activeTab, setActiveTab] = useState("standard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const networks = [
    { name: "Ethereum", logo: "/eth.svg" },
    { name: "Polygon", logo: "/ploygon.svg" },
    { name: "Binance", logo: "/bsc.svg" },
    { name: "Base", logo: "/eth.svg" },
    { name: "Holesky", logo: "/eth.svg" },
    { name: "Sepolia", logo: "/eth.svg" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <main>
        <div className="relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 w-1/3 h-96 bg-purple-900/20 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 left-0 w-1/3 h-96 bg-fuchsia-900/20 rounded-full blur-3xl -z-10"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-16 lg:pt-5 lg:pb-28">
            <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Create Your{" "}
                  <span className="bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 text-transparent bg-clip-text">
                    ERC20 Token
                  </span>{" "}
                  in Minutes
                </h1>
                <p className="mt-6 text-xl text-gray-300 max-w-2xl">
                  Launch your custom cryptocurrency token without writing code.
                  Choose from multiple token types, customize features, and
                  deploy instantly to the blockchain.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                  <Link href="/create-token">
                    <span className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 text-white font-bold text-lg shadow-lg shadow-purple-900/30 hover:shadow-purple-600/40 transition-shadow flex items-center justify-center cursor-pointer">
                      Create Token Now
                      <FaArrowRight className="ml-2" />
                    </span>
                  </Link>
                  <a
                    href="my-tokens"
                    className="px-8 py-4 rounded-xl border border-gray-700 text-white font-medium text-lg hover:bg-gray-800 transition-colors flex items-center justify-center"
                  >
                    Explore Token Types
                  </a>
                </div>

                <div className="mt-10 flex items-center space-x-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full bg-gray-800 border-2 border-gray-900 flex items-center justify-center text-sm font-medium"
                      >
                        {i}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-gray-400">
                    <span className="font-semibold text-white">5,000+</span>{" "}
                    tokens created by our users
                  </div>
                </div>
              </div>

              <div className="mt-12 lg:mt-0 relative">
                <div className="relative mx-auto w-full rounded-lg shadow-xl overflow-hidden">
                  <div className="bg-gray-900 rounded-lg border border-gray-700">
                    {/* Dashboard Mockup using DIVs and React Icons instead of SVG */}
                    <div className="p-4">
                      {/* Header */}
                      <div className="bg-gray-800 rounded-lg p-4 mb-4 flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 flex items-center justify-center">
                            <FaCoins className="text-white" />
                          </div>
                          <span className="ml-3 font-bold">TokenForge</span>
                        </div>
                        <div className="px-3 py-1 bg-gray-700 rounded-full text-xs font-medium">
                          Connected: 0x6e...79db
                        </div>
                      </div>

                      {/* Main content */}
                      <div>
                        <h2 className="text-2xl font-bold mb-6">
                          Create Your ERC20 Token
                        </h2>

                        {/* Token Types Grid */}
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          {/* Standard Token */}
                          <div className="bg-gray-800 p-4 rounded-lg border border-purple-500">
                            <div className="flex items-center mb-3">
                              <div className="w-8 h-8 rounded-full bg-purple-600/20 flex items-center justify-center">
                                <FaCoins className="text-purple-500" />
                              </div>
                              <span className="ml-2 font-semibold">
                                Standard ERC20
                              </span>
                            </div>
                            <p className="text-xs text-gray-400">
                              A basic token with transfer and approve functions
                            </p>
                          </div>

                          {/* Mintable Token */}
                          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-fuchsia-500/50 transition-colors">
                            <div className="flex items-center mb-3">
                              <div className="w-8 h-8 rounded-full bg-fuchsia-600/20 flex items-center justify-center">
                                <FaPlus className="text-fuchsia-500" />
                              </div>
                              <span className="ml-2 font-semibold">
                                Mintable
                              </span>
                            </div>
                            <p className="text-xs text-gray-400">
                              Token with minting capability for future supply
                              expansion
                            </p>
                          </div>

                          {/* Burnable Token */}
                          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-pink-500/50 transition-colors">
                            <div className="flex items-center mb-3">
                              <div className="w-8 h-8 rounded-full bg-pink-600/20 flex items-center justify-center">
                                <FaFire className="text-pink-500" />
                              </div>
                              <span className="ml-2 font-semibold">
                                Burnable
                              </span>
                            </div>
                            <p className="text-xs text-gray-400">
                              Token that allows burning to reduce total supply
                            </p>
                          </div>

                          {/* Full Featured Token */}
                          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-purple-500/50 transition-colors">
                            <div className="flex items-center mb-3">
                              <div className="w-8 h-8 rounded-full bg-purple-600/20 flex items-center justify-center">
                                <FaGem className="text-purple-500" />
                              </div>
                              <span className="ml-2 font-semibold">
                                Full Featured
                              </span>
                            </div>
                            <p className="text-xs text-gray-400">
                              Complete token with minting and burning
                              capabilities
                            </p>
                          </div>
                        </div>

                        {/* Token Details Section */}
                        <div className="bg-gray-800 p-4 rounded-lg mb-4">
                          <div className="flex justify-between mb-4">
                            <div className="w-1/2 pr-2">
                              <div className="bg-gray-700 h-4 w-20 rounded mb-2"></div>
                              <div className="bg-gray-900 h-8 rounded w-full"></div>
                            </div>
                            <div className="w-1/2 pl-2">
                              <div className="bg-gray-700 h-4 w-20 rounded mb-2"></div>
                              <div className="bg-gray-900 h-8 rounded w-full"></div>
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <div className="w-1/2 pr-2">
                              <div className="bg-gray-700 h-4 w-20 rounded mb-2"></div>
                              <div className="bg-gray-900 h-8 rounded w-full"></div>
                            </div>
                            <div className="w-1/2 pl-2">
                              <div className="bg-gray-700 h-4 w-20 rounded mb-2"></div>
                              <div className="bg-gray-900 h-8 rounded w-full"></div>
                            </div>
                          </div>
                        </div>

                        {/* Create Button */}
                        <div className="flex justify-end">
                          <button className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 flex items-center">
                            <span className="font-medium">Create Token</span>
                            <FaArrowRight className="ml-2" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badges/cards */}
                <div className="absolute -top-4 -left-4 bg-gray-800 px-4 py-3 rounded-lg border border-gray-700 shadow-xl">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Live on Mainnet</span>
                  </div>
                </div>

                <div className="absolute -bottom-4 -right-4 bg-gray-800 px-4 py-3 rounded-lg border border-gray-700 shadow-xl">
                  <div className="flex items-center space-x-2">
                    <FaEthereum className="w-5 h-5 text-purple-500" />
                    <span className="text-sm font-medium">Gas Optimized</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Supported Networks */}
        <section id="networks" className="py-12 bg-gray-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-lg font-semibold text-purple-400">
                Supported Networks
              </h2>
              <p className="text-gray-400 mt-2">
                Create and deploy your token on any of these blockchain networks
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {networks.map((network, index) => (
                <div
                  key={index}
                  className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 flex flex-col items-center hover:border-purple-500/50 transition-colors"
                >
                  <div className="w-12 h-12 mb-3 flex items-center justify-center">
                    {/* <FaEthereum className="w-8 h-8 text-gray-400" /> */}
                    <img
                      className="w-8 h-8"
                      src={`/logo/${network.logo}`}
                      alt=""
                      srcset=""
                    />
                  </div>
                  <span className="font-medium">{network.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* CSS Styles */}
      <style jsx>{`
        .gradient-button {
          background: linear-gradient(to right, #9333ea, #c026d3, #db2777);
          transition: all 0.3s ease;
        }

        .gradient-button:hover {
          box-shadow: 0 10px 20px rgba(157, 78, 221, 0.3);
        }

        .aspect-w-16 {
          position: relative;
          padding-bottom: 56.25%;
        }

        .aspect-h-9 {
          position: absolute;
          height: 100%;
          width: 100%;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }
      `}</style>
    </div>
  );
}
