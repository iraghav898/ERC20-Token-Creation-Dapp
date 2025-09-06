import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { useAccount, useChainId, useReadContract } from "wagmi";
import Link from "next/link";
import {
  FaArrowLeft,
  FaExternalLinkAlt,
  FaSpinner,
  FaCoins,
  FaFire,
  FaPaperPlane,
  FaInfoCircle,
  FaLock,
  FaGift,
} from "react-icons/fa";
import { ERC20TokenABI } from "../../contracts/TokenFactory";
import { formatTokenAmount, getExplorerUrl } from "../../utils/helpers";
import TokenMinter from "../../components/token/TokenMinter";
import TokenBurner from "../../components/token/TokenBurner";
import TokenTransfer from "../../components/token/TokenTransfer";
import TokenApprove from "../../components/token/TokenApprove";
import TokenAirdrop from "../../components/token/TokenAirdrop";

const TokenDetail = () => {
  const router = useRouter();
  const { address: userAddress, isConnected } = useAccount();
  const chainId = useChainId();
  const { address: tokenAddress } = router.query;
  const [activeTab, setActiveTab] = useState("info");
  const [tokenInfo, setTokenInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Token basic info
  const { data: tokenName } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "name",
    query: {
      enabled: !!tokenAddress && isConnected,
    },
  });

  const { data: tokenSymbol } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "symbol",
    query: {
      enabled: !!tokenAddress && isConnected,
    },
  });

  const { data: tokenDecimals } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "decimals",
    query: {
      enabled: !!tokenAddress && isConnected,
    },
  });

  const { data: tokenTotalSupply } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "totalSupply",
    query: {
      enabled: !!tokenAddress && isConnected,
    },
  });

  const { data: tokenOwner } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "owner",
    query: {
      enabled: !!tokenAddress && isConnected,
    },
  });

  const { data: isMintable } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "mintable",
    query: {
      enabled: !!tokenAddress && isConnected,
    },
  });

  const { data: isBurnable } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "burnable",
    query: {
      enabled: !!tokenAddress && isConnected,
    },
  });

  const { data: userBalance } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "balanceOf",
    args: [userAddress],
    query: {
      enabled: !!tokenAddress && !!userAddress && isConnected,
    },
  });

  // Debugging log for token features
  useEffect(() => {
    if (isMintable !== undefined && isBurnable !== undefined) {
      console.log("Token features:", {
        mintable: isMintable,
        burnable: isBurnable,
        tokenAddress,
        isConnected,
      });
    }
  }, [isMintable, isBurnable, tokenAddress, isConnected]);

  // Collect token info
  useEffect(() => {
    if (
      tokenName !== undefined &&
      tokenSymbol !== undefined &&
      tokenDecimals !== undefined &&
      tokenTotalSupply !== undefined &&
      tokenOwner !== undefined &&
      isMintable !== undefined &&
      isBurnable !== undefined
    ) {
      setTokenInfo({
        name: tokenName,
        symbol: tokenSymbol,
        decimals: tokenDecimals,
        totalSupply: tokenTotalSupply,
        owner: tokenOwner,
        mintable: isMintable,
        burnable: isBurnable,
        balance: userBalance || 0n,
      });
      setLoading(false);
    }
  }, [
    tokenName,
    tokenSymbol,
    tokenDecimals,
    tokenTotalSupply,
    tokenOwner,
    isMintable,
    isBurnable,
    userBalance,
  ]);

  // Handle errors
  useEffect(() => {
    if (tokenAddress && !loading && !tokenName) {
      setError("Token not found or invalid token address");
    }
  }, [tokenAddress, loading, tokenName]);

  const refreshTokenInfo = () => {
    // Force a refresh of all the token data
    router.replace(router.asPath);
  };

  // Check if user is owner
  const isOwner =
    userAddress && tokenInfo?.owner
      ? userAddress.toLowerCase() === tokenInfo.owner.toLowerCase()
      : false;

  if (!tokenAddress) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="card bg-gray-800 p-8 rounded-xl text-center">
          <p className="text-xl mb-4">Invalid token address</p>
          <Link href="/my-tokens" legacyBehavior>
            <a className="text-fuchsia-500 hover:underline">
              Go back to My Tokens
            </a>
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="w-full pt-8 mx-auto">
        <div className="card bg-gray-800 p-8 rounded-xl text-center">
          <FaSpinner className="animate-spin text-4xl mx-auto mb-4 text-fuchsia-500" />
          <p className="text-xl">Loading token information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full pt-8 mx-auto">
        <div className="card bg-gray-800 p-8 rounded-xl text-center">
          <p className="text-xl mb-4 text-red-400">{error}</p>
          <Link href="/my-tokens" legacyBehavior>
            <a className="text-fuchsia-500 hover:underline">
              Go back to My Tokens
            </a>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full pt-8 mx-auto">
      <div className="mb-6">
        <Link href="/my-tokens" legacyBehavior>
          <a className="flex items-center text-gray-400 hover:text-white transition-colors">
            <FaArrowLeft className="mr-2" />
            Back to My Tokens
          </a>
        </Link>
      </div>

      <div className="card bg-gray-800 p-8 rounded-xl mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">{tokenInfo.name}</h1>
            <p className="text-fuchsia-400 text-xl">{tokenInfo.symbol}</p>
          </div>
          <div className="mt-4 md:mt-0">
            <a
              href={getExplorerUrl(chainId, tokenAddress, "token")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient px-4 py-2 rounded-lg text-sm flex items-center"
            >
              View on Explorer
              <FaExternalLinkAlt className="ml-2" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gray-900 p-4 rounded-lg">
            <p className="text-gray-400 text-sm mb-1">Total Supply</p>
            <p className="text-lg font-semibold">
              {formatTokenAmount(tokenInfo.totalSupply, tokenInfo.decimals)}{" "}
              {tokenInfo.symbol}
            </p>
          </div>

          <div className="bg-gray-900 p-4 rounded-lg">
            <p className="text-gray-400 text-sm mb-1">Your Balance</p>
            <p className="text-lg font-semibold">
              {formatTokenAmount(tokenInfo.balance, tokenInfo.decimals)}{" "}
              {tokenInfo.symbol}
            </p>
          </div>

          <div className="bg-gray-900 p-4 rounded-lg">
            <p className="text-gray-400 text-sm mb-1">Decimals</p>
            <p className="text-lg font-semibold">
              {tokenInfo.decimals.toString()}
            </p>
          </div>

          <div className="bg-gray-900 p-4 rounded-lg">
            <p className="text-gray-400 text-sm mb-1">Features</p>
            <div className="flex flex-wrap gap-2 mt-1">
              {tokenInfo.mintable && (
                <span className="bg-green-900 text-green-300 px-2 py-1 rounded-md text-xs">
                  Mintable
                </span>
              )}
              {tokenInfo.burnable && (
                <span className="bg-red-900 text-red-300 px-2 py-1 rounded-md text-xs">
                  Burnable
                </span>
              )}
              {!tokenInfo.mintable && !tokenInfo.burnable && (
                <span className="bg-gray-700 text-gray-300 px-2 py-1 rounded-md text-xs">
                  Standard
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="bg-gray-900 p-4 rounded-lg mb-6">
          <p className="text-gray-400 text-sm mb-1">Token Contract Address</p>
          <p className="font-mono break-all">{tokenAddress}</p>
        </div>

        <div className="bg-gray-900 p-4 rounded-lg">
          <p className="text-gray-400 text-sm mb-1">Owner Address</p>
          <div className="flex items-center">
            <p className="font-mono break-all">{tokenInfo.owner}</p>
            {isOwner && (
              <span className="ml-2 bg-fuchsia-900 text-fuchsia-300 px-2 py-1 rounded-md text-xs">
                You
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mb-6 overflow-x-auto">
        <div className="flex border-b border-gray-700 min-w-max">
          {/* Transfer tab is always available */}
          <button
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === "transfer"
                ? "border-b-2 border-blue-500 text-white"
                : "text-gray-400 hover:text-white"
            }`}
            onClick={() => setActiveTab("transfer")}
          >
            <span className="flex items-center">
              <FaPaperPlane className="mr-2" />
              Transfer
            </span>
          </button>

          {/* Approve tab is always available */}
          <button
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === "approve"
                ? "border-b-2 border-yellow-500 text-white"
                : "text-gray-400 hover:text-white"
            }`}
            onClick={() => setActiveTab("approve")}
          >
            <span className="flex items-center">
              <FaLock className="mr-2" />
              Approve
            </span>
          </button>

          {/* Airdrop tab is only for owners */}
          {isOwner && (
            <button
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap ${
                activeTab === "airdrop"
                  ? "border-b-2 border-purple-500 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
              onClick={() => setActiveTab("airdrop")}
            >
              <span className="flex items-center">
                <FaGift className="mr-2" />
                Airdrop
              </span>
            </button>
          )}

          {tokenInfo.mintable && isOwner && (
            <button
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap ${
                activeTab === "mint"
                  ? "border-b-2 border-fuchsia-500 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
              onClick={() => setActiveTab("mint")}
            >
              <span className="flex items-center">
                <FaCoins className="mr-2" />
                Mint
              </span>
            </button>
          )}

          {tokenInfo.burnable && (
            <button
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap ${
                activeTab === "burn"
                  ? "border-b-2 border-red-500 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
              onClick={() => setActiveTab("burn")}
            >
              <span className="flex items-center">
                <FaFire className="mr-2" />
                Burn
              </span>
            </button>
          )}

          <button
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === "info"
                ? "border-b-2 border-gray-500 text-white"
                : "text-gray-400 hover:text-white"
            }`}
            onClick={() => setActiveTab("info")}
          >
            <span className="flex items-center">
              <FaInfoCircle className="mr-2" />
              Info
            </span>
          </button>
        </div>
      </div>

      {activeTab === "transfer" && (
        <TokenTransfer
          tokenAddress={tokenAddress}
          tokenSymbol={tokenInfo.symbol}
          tokenDecimals={tokenInfo.decimals}
          onSuccess={refreshTokenInfo}
        />
      )}

      {activeTab === "approve" && (
        <TokenApprove
          tokenAddress={tokenAddress}
          tokenSymbol={tokenInfo.symbol}
          tokenDecimals={tokenInfo.decimals}
          onSuccess={refreshTokenInfo}
        />
      )}

      {activeTab === "airdrop" && isOwner && (
        <TokenAirdrop
          tokenAddress={tokenAddress}
          tokenSymbol={tokenInfo.symbol}
          tokenDecimals={tokenInfo.decimals}
          onSuccess={refreshTokenInfo}
        />
      )}

      {activeTab === "mint" && tokenInfo.mintable && isOwner && (
        <TokenMinter
          tokenAddress={tokenAddress}
          tokenSymbol={tokenInfo.symbol}
          tokenDecimals={tokenInfo.decimals}
          onSuccess={refreshTokenInfo}
        />
      )}

      {activeTab === "burn" && tokenInfo.burnable && (
        <TokenBurner
          tokenAddress={tokenAddress}
          tokenSymbol={tokenInfo.symbol}
          tokenDecimals={tokenInfo.decimals}
          onSuccess={refreshTokenInfo}
        />
      )}

      {activeTab === "info" && (
        <div className="card bg-gray-800 p-8 rounded-xl">
          <h2 className="text-xl font-semibold mb-4">Token Details</h2>
          <p className="text-gray-300 mb-4">
            This token was created using the ERC20 Token Creator. It follows the
            standard ERC20 interface allowing it to be traded, transferred, and
            used in DeFi applications.
          </p>

          <h3 className="text-lg font-semibold mb-2 mt-6">Features</h3>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>
              <strong>Transfer tokens</strong> - Send tokens to any Ethereum
              address
            </li>
            <li>
              <strong>Approve spending</strong> - Allow other addresses to spend
              your tokens
            </li>
            {tokenInfo.mintable && (
              <li>
                <strong>Mintable</strong> - The token owner can create
                additional tokens
              </li>
            )}
            {tokenInfo.burnable && (
              <li>
                <strong>Burnable</strong> - Token holders can destroy their
                tokens to reduce supply
              </li>
            )}
          </ul>

          <h3 className="text-lg font-semibold mb-2 mt-6">Using Your Token</h3>
          <p className="text-gray-300 mb-2">
            To add this token to your wallet, use the following information:
          </p>
          <div className="bg-gray-900 p-4 rounded-lg mb-4">
            <p className="mb-2">
              <strong>Contract Address:</strong> {tokenAddress}
            </p>
            <p className="mb-2">
              <strong>Token Symbol:</strong> {tokenInfo.symbol}
            </p>
            <p>
              <strong>Decimals:</strong> {tokenInfo.decimals.toString()}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TokenDetail;
