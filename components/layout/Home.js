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

  const tokenFeatures = {
    standard: {
      title: "Standard ERC20",
      description: "A basic token with transfer and approve functions",
      icon: <FaCoins className="w-12 h-12 text-purple-500" />,
      features: [
        "Standard transfer functionality",
        "Token approvals and allowances",
        "Balance tracking",
        "Compatible with all ERC20 wallets",
        "Full EIP-20 compliance",
      ],
      recommended: "Perfect for simple utility tokens or governance tokens",
    },
    mintable: {
      title: "Mintable",
      description: "Token with minting capability for future supply expansion",
      icon: <FaPlus className="w-12 h-12 text-purple-500" />,
      features: [
        "All Standard ERC20 features",
        "Owner-controlled token minting",
        "Supply can be increased after deployment",
        "Role-based minting permissions",
        "Mint events tracking",
      ],
      recommended: "Ideal for growing projects, rewards systems, or ICOs",
    },
    burnable: {
      title: "Burnable",
      description: "Token that allows burning to reduce total supply",
      icon: <FaFire className="w-12 h-12 text-purple-500" />,
      features: [
        "All Standard ERC20 features",
        "Token burning capability",
        "Reduce circulating supply",
        "Deflationary mechanisms",
        "Token holder burn rights",
      ],
      recommended: "Great for deflationary tokens or supply control mechanisms",
    },
    fullFeatured: {
      title: "Full Featured",
      description: "Complete token with minting and burning capabilities",
      icon: <FaGem className="w-12 h-12 text-purple-500" />,
      features: [
        "All Standard ERC20 features",
        "Token minting and burning",
        "Pausable transfers (emergency stop)",
        "Role-based permission system",
        "Token recovery mechanism",
      ],
      recommended:
        "Perfect for advanced tokenomics, stablecoins, or complex DeFi tokens",
    },
  };

  const testimonials = [
    {
      name: "Michael Rodriguez",
      role: "CEO at DeFi Innovations",
      image: "/testimonial1.jpg",
      quote:
        "We deployed our governance token in just 15 minutes with no technical skills required. The full-featured token had everything we needed right out of the box.",
    },
    {
      name: "Sarah Kim",
      role: "Founder, MetaverseDAO",
      image: "/testimonial2.jpg",
      quote:
        "The ability to mint additional tokens as our community grows has been essential. Our token launch was smooth and secure - couldn't be happier!",
    },
    {
      name: "David Chen",
      role: "CTO, BlockchainVentures",
      image: "/testimonial3.jpg",
      quote:
        "Creating a burnable token for our deflationary model was seamless. The user interface is intuitive even for those with limited blockchain experience.",
    },
  ];

  const networks = [
    { name: "Ethereum", logo: "/ethereum.svg" },
    { name: "Polygon", logo: "/polygon.svg" },
    { name: "Binance Smart Chain", logo: "/bsc.svg" },
    { name: "Avalanche", logo: "/avalanche.svg" },
    { name: "Arbitrum", logo: "/arbitrum.svg" },
    { name: "Optimism", logo: "/optimism.svg" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="relative bg-gray-900/20 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center py-4 md:space-x-10">
            <div className="flex justify-start items-center">
              <a href="/" className="flex items-center">
                {/* <FaCoins className="h-8 w-8 text-purple-500 mr-3" /> */}
                <img
                  src="/logo.png"
                  className="h-8 w-8 mr-3"
                  alt=""
                  srcset=""
                />
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 text-transparent bg-clip-text">
                  Crypto King
                </span>
              </a>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Features
              </a>
              <a
                href="#tokens"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Token Types
              </a>
              <a
                href="#pricing"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Pricing
              </a>
              <a
                href="#networks"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Networks
              </a>
            </div>

            <div className="hidden md:flex">
              <ConnectButton
                chainStatus={isMobile ? "none" : "icon"}
                showBalance={false}
                accountStatus={isMobile ? "avatar" : "address"}
                className="connect-button-wrapper"
              />
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-400 hover:text-white focus:outline-none"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={
                      mobileMenuOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`${
            mobileMenuOpen ? "block" : "hidden"
          } md:hidden absolute w-full bg-gray-900 border-b border-gray-800`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a
              href="#features"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </a>

            <a
              href="#tokens"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              Token Types
            </a>

            <a
              href="#pricing"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </a>

            <a
              href="#networks"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              Networks
            </a>

            <ConnectButton
              chainStatus={isMobile ? "none" : "icon"}
              showBalance={false}
              accountStatus={isMobile ? "avatar" : "address"}
              className="connect-button-wrapper"
            />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main>
        <div className="relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 w-1/3 h-96 bg-purple-900/20 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 left-0 w-1/3 h-96 bg-fuchsia-900/20 rounded-full blur-3xl -z-10"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 lg:pt-32 lg:pb-28">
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
                    href="#tokens"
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
                    <FaEthereum className="w-8 h-8 text-gray-400" />
                  </div>
                  <span className="font-medium">{network.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 text-transparent bg-clip-text">
                  Powerful Features
                </span>{" "}
                for Your Token
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
                Everything you need to create and manage your custom
                cryptocurrency token with ease.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 hover:border-purple-500/30 transition-colors">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-900/30 text-purple-400 mb-5">
                  <FaCode className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">No Coding Required</h3>
                <p className="text-gray-400">
                  Create complex ERC20 tokens with our simple interface. No
                  technical knowledge needed to deploy secure, audited
                  contracts.
                </p>
              </div>

              <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 hover:border-purple-500/30 transition-colors">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-900/30 text-purple-400 mb-5">
                  <FaShieldAlt className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Security Audited</h3>
                <p className="text-gray-400">
                  All our token contracts are audited by leading security firms
                  to ensure the highest level of safety for your project.
                </p>
              </div>

              <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 hover:border-purple-500/30 transition-colors">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-900/30 text-purple-400 mb-5">
                  <FaRocket className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Instant Deployment</h3>
                <p className="text-gray-400">
                  Deploy your token to the blockchain in minutes. No waiting for
                  developers or complex setup processes.
                </p>
              </div>

              <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 hover:border-purple-500/30 transition-colors">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-900/30 text-purple-400 mb-5">
                  <FaGlobe className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">
                  Multi-Network Support
                </h3>
                <p className="text-gray-400">
                  Deploy your token on Ethereum, Polygon, BSC, Avalanche, and
                  other EVM-compatible networks with a single click.
                </p>
              </div>

              <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 hover:border-purple-500/30 transition-colors">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-900/30 text-purple-400 mb-5">
                  <FaUserShield className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Role-Based Access</h3>
                <p className="text-gray-400">
                  Assign different roles and permissions to team members for
                  secure token management and administration.
                </p>
              </div>

              <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 hover:border-purple-500/30 transition-colors">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-900/30 text-purple-400 mb-5">
                  <FaUsers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Community Support</h3>
                <p className="text-gray-400">
                  Get help from our community and team of experts. Join our
                  Discord for direct support and guidance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Token Types Section */}
        <section id="tokens" className="py-20 bg-gray-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Choose Your Perfect{" "}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 text-transparent bg-clip-text">
                  Token Type
                </span>
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
                Select from multiple token templates designed for different use
                cases and requirements.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-4">
              {Object.keys(tokenFeatures).map((type) => (
                <button
                  key={type}
                  className={`px-6 py-3 rounded-lg text-base font-medium transition-colors ${
                    activeTab === type
                      ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white"
                      : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                  }`}
                  onClick={() => setActiveTab(type)}
                >
                  {tokenFeatures[type].title}
                </button>
              ))}
            </div>

            <div className="mt-10">
              <div className="bg-gray-800/40 border border-gray-700 rounded-2xl overflow-hidden transition-all duration-500 shadow-xl">
                <div className="p-8 md:p-10 grid md:grid-cols-2 gap-10 items-start">
                  <div>
                    <div className="flex items-center mb-6">
                      {tokenFeatures[activeTab].icon}
                      <h3 className="text-2xl md:text-3xl font-bold ml-4">
                        {tokenFeatures[activeTab].title}
                      </h3>
                    </div>

                    <p className="text-lg text-gray-300 mb-8">
                      {tokenFeatures[activeTab].description}
                    </p>

                    <div className="bg-gray-900/60 rounded-xl p-5 border border-gray-700 mb-8">
                      <div className="flex items-start">
                        <FaStar className="text-yellow-500 mt-1 mr-3 flex-shrink-0" />
                        <p className="text-gray-300">
                          <span className="font-semibold">
                            Recommended for:
                          </span>{" "}
                          {tokenFeatures[activeTab].recommended}
                        </p>
                      </div>
                    </div>

                    <Link href="/create-token">
                      <span className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold text-lg shadow-lg shadow-purple-900/30 hover:shadow-purple-600/40 transition-shadow">
                        Create {tokenFeatures[activeTab].title} Token
                      </span>
                    </Link>
                  </div>

                  <div className="bg-gray-900/60 rounded-xl p-6 border border-gray-700">
                    <h4 className="text-xl font-semibold mb-5 flex items-center">
                      <FaCheckCircle className="text-purple-500 mr-2" />
                      Key Features
                    </h4>

                    <ul className="space-y-4">
                      {tokenFeatures[activeTab].features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-900/30 flex items-center justify-center mt-0.5 mr-3">
                            <FaCheckCircle className="w-4 h-4 text-purple-400" />
                          </div>
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                How It{" "}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 text-transparent bg-clip-text">
                  Works
                </span>
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
                Creating your own token is simple and straightforward with our
                platform.
              </p>
            </div>

            <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              <div className="relative">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-purple-600 text-white font-bold text-xl mb-6">
                  1
                </div>
                <h3 className="text-xl font-bold mb-3">Choose Token Type</h3>
                <p className="text-gray-400">
                  Select from Standard, Mintable, Burnable, or Full-Featured
                  token templates based on your project needs.
                </p>

                {/* Connector line */}
                <div className="hidden lg:block absolute top-8 left-16 w-full h-0.5 bg-gradient-to-r from-purple-600 to-transparent"></div>
              </div>

              <div className="relative">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-purple-600 text-white font-bold text-xl mb-6">
                  2
                </div>
                <h3 className="text-xl font-bold mb-3">Customize Parameters</h3>
                <p className="text-gray-400">
                  Set your token name, symbol, initial supply, decimals, and
                  other configurable options.
                </p>

                {/* Connector line */}
                <div className="hidden lg:block absolute top-8 left-16 w-full h-0.5 bg-gradient-to-r from-purple-600 to-transparent"></div>
              </div>

              <div className="relative">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-purple-600 text-white font-bold text-xl mb-6">
                  3
                </div>
                <h3 className="text-xl font-bold mb-3">Select Network</h3>
                <p className="text-gray-400">
                  Choose which blockchain network you want to deploy your token
                  on (Ethereum, Polygon, BSC, etc).
                </p>

                {/* Connector line */}
                <div className="hidden lg:block absolute top-8 left-16 w-full h-0.5 bg-gradient-to-r from-purple-600 to-transparent"></div>
              </div>

              <div>
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-purple-600 text-white font-bold text-xl mb-6">
                  4
                </div>
                <h3 className="text-xl font-bold mb-3">Deploy & Manage</h3>
                <p className="text-gray-400">
                  Deploy your token with one click and manage it through our
                  intuitive dashboard.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-gray-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                What Our{" "}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 text-transparent bg-clip-text">
                  Users Say
                </span>
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {testimonials.map((testimonial, idx) => (
                <div
                  key={idx}
                  className="bg-gray-800/60 border border-gray-700 rounded-2xl p-8 hover:border-purple-500/30 transition-colors"
                >
                  <div className="flex items-center mb-6">
                    <div className="h-12 w-12 rounded-full bg-gray-700 overflow-hidden">
                      <div className="w-12 h-12 rounded-full bg-purple-900/60 flex items-center justify-center text-white">
                        {testimonial.name.charAt(0)}
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-bold">{testimonial.name}</h4>
                      <p className="text-sm text-gray-400">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-300 italic">"{testimonial.quote}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Simple,
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 text-transparent bg-clip-text">
                  Transparent Pricing
                </span>
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
                Choose the plan that works best for your project needs
              </p>
            </div>

            <div className="mt-16 grid gap-8 lg:grid-cols-3">
              {/* Basic Plan */}
              <div className="bg-gray-900/60 border border-gray-700 rounded-2xl overflow-hidden transition-all duration-300 hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-900/20">
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-2">Basic</h3>
                  <p className="text-gray-400 mb-6">
                    Perfect for beginners and small projects
                  </p>

                  <div className="flex items-baseline mb-8">
                    <span className="text-4xl font-bold">0.00025 Native</span>
                    <span className="ml-2 text-gray-400">one-time</span>
                  </div>

                  <ul className="space-y-4 mb-10">
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        Standard ERC20 Token
                      </span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        1 Network Deployment
                      </span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        Basic Management Dashboard
                      </span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">Community Support</span>
                    </li>
                    <li className="flex items-start opacity-50">
                      <FaCheckCircle className="w-5 h-5 text-gray-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-400">Advanced Features</span>
                    </li>
                    <li className="flex items-start opacity-50">
                      <FaCheckCircle className="w-5 h-5 text-gray-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-400">Priority Support</span>
                    </li>
                  </ul>

                  <Link href="/create-token?plan=basic">
                    <span className="block w-full px-6 py-3 rounded-xl border border-purple-500 text-purple-500 text-center font-semibold hover:bg-purple-500 hover:text-white transition-colors">
                      Get Started
                    </span>
                  </Link>
                </div>
              </div>

              {/* Pro Plan */}
              <div className="bg-gray-900/60 border-2 border-purple-500 rounded-2xl overflow-hidden transition-all duration-300 transform hover:scale-105 shadow-xl shadow-purple-900/20">
                <div className="bg-gradient-to-r from-purple-600 to-fuchsia-600 py-3 px-8">
                  <span className="text-white font-medium">Most Popular</span>
                </div>

                <div className="p-8">
                  <h3 className="text-xl font-bold mb-2">Pro</h3>
                  <p className="text-gray-400 mb-6">
                    For growing projects with additional needs
                  </p>

                  <div className="flex items-baseline mb-8">
                    <span className="text-4xl font-bold">0.0025 Native</span>
                    <span className="ml-2 text-gray-400">one-time</span>
                  </div>

                  <ul className="space-y-4 mb-10">
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        Any Token Type (Mintable/Burnable)
                      </span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        3 Network Deployments
                      </span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        Advanced Management Dashboard
                      </span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">Email Support</span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        Role-Based Access Control
                      </span>
                    </li>
                    <li className="flex items-start opacity-50">
                      <FaCheckCircle className="w-5 h-5 text-gray-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-400">
                        White-Label Solutions
                      </span>
                    </li>
                  </ul>

                  <Link href="/create-token?plan=pro">
                    <span className="block w-full px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white text-center font-semibold hover:shadow-lg hover:shadow-purple-600/30 transition-shadow">
                      Get Started
                    </span>
                  </Link>
                </div>
              </div>

              {/* Enterprise Plan */}
              <div className="bg-gray-900/60 border border-gray-700 rounded-2xl overflow-hidden transition-all duration-300 hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-900/20">
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-2">Enterprise</h3>
                  <p className="text-gray-400 mb-6">
                    For established projects with custom needs
                  </p>

                  <div className="flex items-baseline mb-8">
                    <span className="text-4xl font-bold">0.25 Native</span>
                    <span className="ml-2 text-gray-400">one-time</span>
                  </div>

                  <ul className="space-y-4 mb-10">
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        Full-Featured Custom Tokens
                      </span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        Unlimited Network Deployments
                      </span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        Enterprise Management Suite
                      </span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        Priority Support (24/7)
                      </span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        Custom Token Features
                      </span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">
                        White-Label Solutions
                      </span>
                    </li>
                  </ul>

                  <Link href="/create-token?plan=enterprise">
                    <span className="block w-full px-6 py-3 rounded-xl border border-purple-500 text-purple-500 text-center font-semibold hover:bg-purple-500 hover:text-white transition-colors">
                      Contact Sales
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-12 bg-gray-800/40 border border-gray-700 rounded-xl p-6 text-center">
              <p className="text-lg text-gray-300 flex flex-col md:flex-row items-center justify-center">
                <FaInfoCircle className="w-5 h-5 text-purple-400 mr-2 mb-2 md:mb-0" />
                All plans require gas fees for blockchain deployment, paid
                separately at time of token creation
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-900/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Frequently Asked{" "}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 text-transparent bg-clip-text">
                  Questions
                </span>
              </h2>
            </div>

            <div className="mt-12 space-y-6">
              <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 hover:border-purple-500/30 transition-colors">
                <h3 className="text-xl font-bold mb-3">
                  What is an ERC20 token?
                </h3>
                <p className="text-gray-300">
                  ERC20 is a standard for fungible tokens on the Ethereum
                  blockchain. It defines a common set of rules for tokens to
                  follow, allowing developers to create tokens that work
                  consistently with wallets, exchanges, and smart contracts.
                </p>
              </div>

              <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 hover:border-purple-500/30 transition-colors">
                <h3 className="text-xl font-bold mb-3">
                  Do I need to know how to code?
                </h3>
                <p className="text-gray-300">
                  No coding knowledge is required! Our platform allows you to
                  create and deploy ERC20 tokens through a simple and intuitive
                  interface. All the complex smart contract development is
                  handled for you.
                </p>
              </div>

              <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 hover:border-purple-500/30 transition-colors">
                <h3 className="text-xl font-bold mb-3">
                  What's the difference between token types?
                </h3>
                <p className="text-gray-300">
                  Standard ERC20 tokens have basic transfer functionality.
                  Mintable tokens allow creating more tokens after deployment.
                  Burnable tokens can be destroyed to reduce supply.
                  Full-Featured tokens combine all capabilities with additional
                  advanced features.
                </p>
              </div>

              <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 hover:border-purple-500/30 transition-colors">
                <h3 className="text-xl font-bold mb-3">
                  How much will it cost to deploy my token?
                </h3>
                <p className="text-gray-300">
                  Our platform fees are listed in the pricing section above.
                  Beyond that, you'll need to pay network gas fees when
                  deploying your token. Gas fees vary by network and current
                  network congestion. Ethereum typically has higher fees while
                  Polygon, BSC, and other networks offer lower-cost
                  alternatives.
                </p>
              </div>

              <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 hover:border-purple-500/30 transition-colors">
                <h3 className="text-xl font-bold mb-3">
                  Are the token contracts secure?
                </h3>
                <p className="text-gray-300">
                  Yes, all our token contracts are audited by leading security
                  firms in the blockchain space. We use battle-tested
                  OpenZeppelin contract templates that are the industry standard
                  for secure token implementation.
                </p>
              </div>

              <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 hover:border-purple-500/30 transition-colors">
                <h3 className="text-xl font-bold mb-3">
                  Can I customize my token beyond the templates?
                </h3>
                <p className="text-gray-300">
                  Yes, our Pro and Enterprise plans offer additional
                  customization options. For fully custom tokens with unique
                  functionality, please contact our sales team to discuss your
                  specific requirements.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl">
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-fuchsia-900/80 to-pink-900/80"></div>

              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-fuchsia-500/20 rounded-full blur-3xl"></div>

              <div className="relative px-8 py-16 md:py-20 text-center">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                  Ready to Launch Your Token?
                </h2>
                <p className="text-xl text-purple-100 mb-10 max-w-2xl mx-auto">
                  Join thousands of successful projects powered by our token
                  creation platform. Get started in minutes with no coding
                  required.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/create-token">
                    <span className="px-8 py-4 rounded-xl bg-white text-purple-600 font-bold text-lg hover:shadow-lg hover:shadow-white/20 transition-shadow">
                      Create Your Token
                    </span>
                  </Link>
                  <a
                    href="#tokens"
                    className="px-8 py-4 rounded-xl border border-white text-white font-bold text-lg hover:bg-white/10 transition-colors"
                  >
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center mb-6">
                <FaCoins className="h-8 w-8 text-purple-500 mr-3" />
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 text-transparent bg-clip-text">
                  TokenForge
                </span>
              </div>
              <p className="text-gray-400 mb-6">
                The simplest way to create your own cryptocurrency token without
                coding.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://twitter.com/tokenforge"
                  className="text-gray-400 hover:text-purple-500 transition-colors"
                >
                  <span className="sr-only">Twitter</span>
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                  </svg>
                </a>
                <a
                  href="https://discord.gg/tokenforge"
                  className="text-gray-400 hover:text-purple-500 transition-colors"
                >
                  <span className="sr-only">Discord</span>
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3847-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"></path>
                  </svg>
                </a>
                <a
                  href="https://github.com/tokenforge"
                  className="text-gray-400 hover:text-purple-500 transition-colors"
                >
                  <span className="sr-only">GitHub</span>
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-6">Product</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="#features"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#tokens"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Token Types
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#networks"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Networks
                  </a>
                </li>
                <li>
                  <a
                    href="/documentation"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Documentation
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-6">Company</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="/about"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="/blog"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="/careers"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="/security"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Security
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-6">
                Resources
              </h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="/learn"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Learn
                  </a>
                </li>
                <li>
                  <a
                    href="/faq"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="/support"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Support
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-800 text-center">
            <p className="text-gray-400">
              &copy; {new Date().getFullYear()} TokenForge. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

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
