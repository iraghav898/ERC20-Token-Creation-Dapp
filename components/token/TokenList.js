import { useState, useEffect } from "react";
import {
  useAccount,
  useChainId,
  useReadContract,
  useReadContracts,
} from "wagmi";
import { ethers } from "ethers";
import { FaExternalLinkAlt, FaSpinner } from "react-icons/fa";
import { TokenFactoryABI, ERC20TokenABI } from "../../contracts/TokenFactory";
import {
  truncateAddress,
  formatTokenAmount,
  getExplorerUrl,
} from "../../utils/helpers";

// MAINNET
const ETHEREUM_CONTRACT = process.env.NEXT_PUBLIC_ETHEREUM_CONTRACT;
const BINANCE_CONTRACT = process.env.NEXT_PUBLIC_BINANCE_CONTRACT;
const POLYGON_CONTRACT = process.env.NEXT_PUBLIC_POLYGON_CONTRACT;
const BASE_CONTRACT = process.env.NEXT_PUBLIC_BASE_CONTRACT;

//TESTNET
const HOLESKY_CONTRACT = process.env.NEXT_PUBLIC_HOLESKY_CONTRACT;
const SEPOLIA_CONTRACT = process.env.NEXT_PUBLIC_SEPOLIA_CONTRACT;
const POLYGON_AMOY_CONTRACT = process.env.NEXT_PUBLIC_POLYGON_AMOY_CONTRACT;

const TOKEN_FACTORY_ADDRESSES = {
  1: ETHEREUM_CONTRACT, // Ethereum Mainnet
  56: BINANCE_CONTRACT, // Binance Smart Chain
  137: POLYGON_CONTRACT, // Polygon
  8453: BASE_CONTRACT, // Base
  17000: HOLESKY_CONTRACT, // Holesky Testnet
  80002: POLYGON_AMOY_CONTRACT, // Polygon Amoy Testnet
  11155111: SEPOLIA_CONTRACT, // Sepolia Testnet
};

const TokenList = () => {
  const { address } = useAccount();
  const chainId = useChainId();
  const [tokens, setTokens] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const factoryAddress = TOKEN_FACTORY_ADDRESSES[chainId];
  const hasFactoryForCurrentChain = !!factoryAddress;

  // Get tokens created by the user
  const { data: userTokens, isLoading: isLoadingTokens } = useReadContract({
    address: factoryAddress,
    abi: TokenFactoryABI,
    functionName: "getTokensByCreator",
    args: [address],
    query: {
      enabled: hasFactoryForCurrentChain && !!address,
    },
  });

  // Fetch token details using useReadContracts for batch requests
  useEffect(() => {
    const fetchTokens = async () => {
      if (!userTokens || userTokens.length === 0) {
        setIsLoading(false);
        return;
      }

      try {
        // Prepare batch contract read requests
        const batchReadRequests = [];

        // For each token, we need 4 pieces of information
        userTokens.forEach((tokenAddress) => {
          // Name request
          batchReadRequests.push({
            address: tokenAddress,
            abi: ERC20TokenABI,
            functionName: "name",
          });

          // Symbol request
          batchReadRequests.push({
            address: tokenAddress,
            abi: ERC20TokenABI,
            functionName: "symbol",
          });

          // Total supply request
          batchReadRequests.push({
            address: tokenAddress,
            abi: ERC20TokenABI,
            functionName: "totalSupply",
          });

          // Decimals request
          batchReadRequests.push({
            address: tokenAddress,
            abi: ERC20TokenABI,
            functionName: "decimals",
          });
        });

        // Use the multicall function to batch read from contracts
        const results = await Promise.all(
          batchReadRequests.map(async (request) => {
            try {
              // Use regular fetch instead of hooks for non-component functions
              const provider = window.ethereum
                ? new ethers.providers.Web3Provider(window.ethereum)
                : new ethers.providers.JsonRpcProvider();

              const contract = new ethers.Contract(
                request.address,
                request.abi,
                provider
              );

              return await contract[request.functionName]();
            } catch (error) {
              console.error(`Error reading contract data:`, error);
              return null;
            }
          })
        );

        // Process the results into token objects
        const tokenDetails = [];
        for (let i = 0; i < userTokens.length; i++) {
          const startIndex = i * 4; // Each token has 4 pieces of information

          tokenDetails.push({
            address: userTokens[i],
            name: results[startIndex] || "Unknown Token",
            symbol: results[startIndex + 1] || "???",
            totalSupply: results[startIndex + 2] || "0",
            decimals: results[startIndex + 3] || 18,
            error: !results[startIndex] || !results[startIndex + 1],
          });
        }

        setTokens(tokenDetails);
      } catch (error) {
        console.error("Error fetching token details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTokens();
  }, [userTokens, address]);

  if (!address) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl text-center">
        <p className="text-xl mb-4">Connect your wallet to view your tokens</p>
        <p className="text-gray-400">
          You need to connect your wallet to see the tokens you've created.
        </p>
      </div>
    );
  }

  if (!hasFactoryForCurrentChain) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Unsupported Network</h2>
        <p className="text-gray-400 mb-4">
          Token tracking is not supported on the current network. Please switch
          to a supported network.
        </p>
      </div>
    );
  }

  if (isLoading || isLoadingTokens) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl text-center">
        <FaSpinner className="animate-spin text-4xl mx-auto mb-4 text-fuchsia-500" />
        <p>Loading your tokens...</p>
      </div>
    );
  }

  if (tokens.length === 0) {
    return (
      <div className="card bg-gray-800 pt-36 rounded-xl text-center">
        <p className="text-xl mb-4">No tokens found</p>
        <p className="text-gray-400 mb-6">
          You haven't created any tokens on this network yet.
        </p>
        <a
          href="/create-token"
          className="btn-gradient px-6 py-3 rounded-lg inline-block"
        >
          Create Your First Token
        </a>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 pt-8">My Tokens</h1>

      <div className="grid grid-cols-1 gap-6">
        {tokens.map((token) => (
          <div key={token.address} className="card bg-gray-800 p-6 rounded-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold">{token.name}</h2>
                <p className="text-fuchsia-400 font-medium">{token.symbol}</p>
              </div>
              <div className="flex items-center mt-2 md:mt-0">
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm text-gray-300 mr-2">
                  {token.error
                    ? "Error loading"
                    : `Total Supply: ${formatTokenAmount(
                        token.totalSupply,
                        token.decimals
                      )}`}
                </span>
                <a
                  href={getExplorerUrl(chainId, token.address, "token")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300"
                >
                  <FaExternalLinkAlt />
                </a>
              </div>
            </div>

            <div className="bg-gray-900 p-4 rounded-lg break-all">
              <p className="text-sm text-gray-400 mb-1">Contract Address:</p>
              <p className="font-mono">{token.address}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={getExplorerUrl(chainId, token.address, "token")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-300 hover:text-white border border-gray-700 rounded-lg px-3 py-1 hover:bg-gray-700 transition-colors"
              >
                View on Explorer
              </a>
              <a
                href={`/token/${token.address}`}
                className="text-sm text-gray-300 hover:text-white border border-gray-700 rounded-lg px-3 py-1 hover:bg-gray-700 transition-colors"
              >
                View Details
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TokenList;
