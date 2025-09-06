import { useState } from "react";
import { useAccount } from "wagmi";
import { FaEthereum, FaCheckCircle, FaSpinner } from "react-icons/fa";
import { useTokenCreation } from "../../hooks/useTokenCreation";
import { useNetworks } from "../../hooks/useNetworks";
import { getExplorerUrl } from "../../utils/helpers";
import { COMMISSION_FEE } from "../../utils/constants";
import NetworkSelector from "./NetworkSelector";

const TokenCreator = () => {
  const { isConnected } = useAccount();
  const {
    tokenParams,
    updateTokenParam,
    createToken,
    isCreating,
    isSuccess,
    createdTokenAddress,
    hasFactoryForCurrentChain,
    error,
  } = useTokenCreation();
  const { currentNetwork } = useNetworks();
  const [templateIndex, setTemplateIndex] = useState(0);

  const tokenTemplates = [
    {
      name: "Standard ERC20",
      description: "A basic token with transfer and approve functions",
      config: { mintable: false, burnable: false },
    },
    {
      name: "Mintable",
      description: "Token with minting capability for future supply expansion",
      config: { mintable: true, burnable: false },
    },
    {
      name: "Burnable",
      description: "Token that allows burning to reduce total supply",
      config: { mintable: false, burnable: true },
    },
    {
      name: "Full Featured",
      description: "Complete token with minting and burning capabilities",
      config: { mintable: true, burnable: true },
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    createToken();
  };

  const selectTemplate = (index) => {
    setTemplateIndex(index);
    const template = tokenTemplates[index];
    updateTokenParam("mintable", template.config.mintable);
    updateTokenParam("burnable", template.config.burnable);
  };

  return (
    <div className="w-full mx-auto  pt-8">
      <h1 className="text-3xl font-bold mb-6">Create Your ERC20 Token</h1>

      {!isConnected ? (
        <div className="card bg-gray-800 p-8 rounded-xl mb-6 text-center">
          <p className="text-xl mb-4">
            Please connect your wallet to create a token
          </p>
          <p className="text-gray-400">
            You need to connect your wallet to interact with the blockchain.
          </p>
        </div>
      ) : !hasFactoryForCurrentChain ? (
        <div className="card bg-gray-800 p-8 rounded-xl mb-6">
          <h2 className="text-xl font-semibold mb-4">Unsupported Network</h2>
          <p className="text-gray-400 mb-4">
            Token creation is not supported on the current network. Please
            switch to a supported network.
          </p>
          <NetworkSelector />
        </div>
      ) : isSuccess && createdTokenAddress ? (
        <div className="card bg-gray-800 p-8 rounded-xl mb-6">
          <div className="flex items-center justify-center mb-6">
            <FaCheckCircle className="text-green-500 text-4xl mr-4" />
            <h2 className="text-2xl font-semibold">
              Token Created Successfully!
            </h2>
          </div>

          <div className="bg-gray-900 p-4 rounded-lg mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-sm">Token Name</p>
                <p className="font-semibold">{tokenParams.name}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Token Symbol</p>
                <p className="font-semibold">{tokenParams.symbol}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Initial Supply</p>
                <p className="font-semibold">{tokenParams.initialSupply}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Decimals</p>
                <p className="font-semibold">{tokenParams.decimals}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-gray-400 text-sm mb-2">Token Contract Address</p>
            <a
              href={getExplorerUrl(
                currentNetwork?.id,
                createdTokenAddress,
                "address"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gray-900 p-3 rounded-lg text-blue-400 hover:underline break-all"
            >
              {createdTokenAddress}
            </a>
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-lg border border-gray-600 text-gray-200 hover:bg-gray-700 transition-colors"
            >
              Create Another Token
            </button>
            <a
              href={getExplorerUrl(
                currentNetwork?.id,
                createdTokenAddress,
                "token"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg btn-gradient text-center"
            >
              View on Block Explorer
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="card bg-gray-800 p-8 rounded-xl mb-6">
            <h2 className="text-xl font-semibold mb-4">Network Selection</h2>
            <NetworkSelector />
          </div>

          <div className="card bg-gray-800 p-8 rounded-xl mb-6">
            <h2 className="text-xl font-semibold mb-4">Token Template</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {tokenTemplates.map((template, index) => (
                <div
                  key={index}
                  onClick={() => selectTemplate(index)}
                  className={`
                    border-2 rounded-lg p-4 cursor-pointer transition-all duration-200
                    ${
                      templateIndex === index
                        ? "border-fuchsia-500 bg-gray-700"
                        : "border-gray-700 hover:border-gray-500"
                    }
                  `}
                >
                  <h3 className="font-semibold mb-2">{template.name}</h3>
                  <p className="text-sm text-gray-400">
                    {template.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="card bg-gray-800 p-8 rounded-xl mb-6">
            <h2 className="text-xl font-semibold mb-4">Token Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-400 mb-2"
                >
                  Token Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="e.g. My Custom Token"
                  value={tokenParams.name}
                  onChange={(e) => updateTokenParam("name", e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="symbol"
                  className="block text-sm font-medium text-gray-400 mb-2"
                >
                  Token Symbol
                </label>
                <input
                  id="symbol"
                  type="text"
                  placeholder="e.g. MCT"
                  value={tokenParams.symbol}
                  onChange={(e) =>
                    updateTokenParam("symbol", e.target.value.toUpperCase())
                  }
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                  maxLength={10}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="initialSupply"
                  className="block text-sm font-medium text-gray-400 mb-2"
                >
                  Initial Supply
                </label>
                <input
                  id="initialSupply"
                  type="text"
                  placeholder="e.g. 1000000"
                  value={tokenParams.initialSupply}
                  onChange={(e) => {
                    // Only allow numbers and decimals
                    const value = e.target.value.replace(/[^0-9.]/g, "");
                    updateTokenParam("initialSupply", value);
                  }}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="decimals"
                  className="block text-sm font-medium text-gray-400 mb-2"
                >
                  Decimals
                </label>
                <select
                  id="decimals"
                  value={tokenParams.decimals}
                  onChange={(e) =>
                    updateTokenParam("decimals", parseInt(e.target.value))
                  }
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                >
                  {[0, 6, 8, 18].map((decimal) => (
                    <option key={decimal} value={decimal}>
                      {decimal}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center">
                <input
                  id="mintable"
                  type="checkbox"
                  checked={tokenParams.mintable}
                  onChange={(e) =>
                    updateTokenParam("mintable", e.target.checked)
                  }
                  className="h-5 w-5 text-fuchsia-500 focus:ring-fuchsia-500 border-gray-700 rounded"
                />
                <label
                  htmlFor="mintable"
                  className="ml-2 block text-sm text-gray-300"
                >
                  Mintable (allows creating more tokens later)
                </label>
              </div>

              <div className="flex items-center">
                <input
                  id="burnable"
                  type="checkbox"
                  checked={tokenParams.burnable}
                  onChange={(e) =>
                    updateTokenParam("burnable", e.target.checked)
                  }
                  className="h-5 w-5 text-fuchsia-500 focus:ring-fuchsia-500 border-gray-700 rounded"
                />
                <label
                  htmlFor="burnable"
                  className="ml-2 block text-sm text-gray-300"
                >
                  Burnable (allows destroying tokens)
                </label>
              </div>
            </div>
          </div>

          <div className="card bg-gray-800 p-8 rounded-xl mb-6">
            <h2 className="text-xl font-semibold mb-4">Fee Information</h2>
            <div className="flex items-center bg-gray-900 p-4 rounded-lg">
              <FaEthereum className="text-2xl mr-3 text-gray-400" />
              <div>
                <p className="font-semibold">
                  {COMMISSION_FEE} {currentNetwork?.currency || "ETH"}
                </p>
                <p className="text-sm text-gray-400">
                  One-time fee for token creation
                </p>
              </div>
            </div>
          </div>

          {error && (
            <div className="card bg-red-900 bg-opacity-20 p-4 rounded-xl mb-6">
              <p className="text-red-400">
                {error.message ||
                  "There was an error preparing the transaction. Please check your inputs and try again."}
              </p>
            </div>
          )}

          <div className="flex  justify-center">
            <button
              type="submit"
              disabled={isCreating}
              className="btn-gradient w-full px-8 py-4 rounded-lg text-lg font-semibold flex items-center justify-center min-w-[200px]"
            >
              {isCreating ? (
                <>
                  <FaSpinner className="animate-spin mr-2" />
                  Creating...
                </>
              ) : (
                "Create Token"
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default TokenCreator;
