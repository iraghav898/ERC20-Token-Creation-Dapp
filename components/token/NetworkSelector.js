import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { useNetworks } from "../../hooks/useNetworks";

const NetworkSelector = () => {
  const {
    currentNetwork,
    networks,
    showTestnets,
    toggleTestnets,
    switchNetwork,
    isSwitchingNetwork,
  } = useNetworks();

  return (
    <div>
      <div className="mb-4 flex justify-between items-center">
        <p className="text-sm text-gray-400">Select a blockchain network</p>
        <label className="inline-flex items-center cursor-pointer">
          <span className="mr-2 text-sm text-gray-400">Show Testnets</span>
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only"
              checked={showTestnets}
              onChange={toggleTestnets}
            />
            <div
              className={`block w-10 h-6 rounded-full ${
                showTestnets ? "bg-fuchsia-500" : "bg-gray-600"
              }`}
            ></div>
            <div
              className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                showTestnets ? "transform translate-x-4" : ""
              }`}
            ></div>
          </div>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {networks.map(([chainId, network]) => (
          <button
            key={chainId}
            onClick={() => switchNetwork(chainId)}
            disabled={isSwitchingNetwork}
            className={`
              py-3 px-4 rounded-lg border-2 transition-all duration-200 flex items-center justify-between
              ${
                currentNetwork?.name === network.name
                  ? "border-fuchsia-500 bg-gray-700"
                  : "border-gray-700 hover:border-gray-500"
              }
              ${network.isTestnet ? "border-dashed" : ""}
            `}
          >
            <div className="flex items-center">
              <div className="mr-3">
                <div
                  className={`w-3 h-3 rounded-full ${
                    network.isTestnet ? "bg-yellow-400" : "bg-green-400"
                  }`}
                ></div>
              </div>
              <div>
                <p className="font-medium">{network.name}</p>
                <p className="text-xs text-gray-400">
                  {network.isTestnet ? "Testnet" : "Mainnet"}
                </p>
              </div>
            </div>
            {currentNetwork?.name === network.name && (
              <span className="text-xs bg-fuchsia-500 bg-opacity-20 text-fuchsia-300 py-1 px-2 rounded">
                Connected
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default NetworkSelector;
