import { useState } from "react";
import {
  useAccount,
  useChainId,
  useSimulateContract,
  useWriteContract,
  useWaitForTransactionReceipt,
  useReadContract,
} from "wagmi";
import {
  FaSpinner,
  FaCheckCircle,
  FaLock,
  FaUnlock,
  FaExclamationTriangle,
} from "react-icons/fa";
import { parseUnits } from "viem";
import { toast } from "react-hot-toast";
import { ERC20TokenABI } from "../../contracts/TokenFactory";
import { getExplorerUrl, formatTokenAmount } from "../../utils/helpers";

const TokenApprove = ({
  tokenAddress,
  tokenSymbol,
  tokenDecimals,
  onSuccess,
}) => {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const [amount, setAmount] = useState("");
  const [spender, setSpender] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  // Get user balance
  const { data: userBalance, isLoading: isBalanceLoading } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "balanceOf",
    args: [address],
    query: {
      enabled: !!tokenAddress && !!address && isConnected,
    },
  });

  // Format user balance for display
  const formattedBalance = userBalance
    ? formatTokenAmount(userBalance, tokenDecimals)
    : "0";

  // Get current allowance if spender is set
  const { data: currentAllowance, isLoading: isAllowanceLoading } =
    useReadContract({
      address: tokenAddress,
      abi: ERC20TokenABI,
      functionName: "allowance",
      args: [address, spender],
      query: {
        enabled: !!tokenAddress && !!address && !!spender && isConnected,
      },
    });

  // Format current allowance for display
  const formattedAllowance = currentAllowance
    ? formatTokenAmount(currentAllowance, tokenDecimals)
    : "0";

  // Simulate the approve function call
  const { data: simulateData, error: simulateError } = useSimulateContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "approve",
    args: [spender, amount ? parseUnits(amount, tokenDecimals) : 0n],
    query: {
      enabled: isConnected && !!tokenAddress && !!amount && !!spender,
    },
  });

  // Write contract function
  const {
    data: writeData,
    writeContract,
    error: writeError,
    isPending: isWritePending,
  } = useWriteContract();

  // Wait for transaction receipt
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash: writeData,
    query: {
      enabled: !!writeData,
      onSuccess(data) {
        toast.success(
          `Successfully approved ${amount} ${tokenSymbol} tokens for ${spender}`
        );
        setIsProcessing(false);
        if (onSuccess) onSuccess();
      },
      onError(error) {
        toast.error("Failed to approve tokens");
        setIsProcessing(false);
        console.error("Transaction error:", error);
      },
    },
  });

  const handleApprove = async (e) => {
    e.preventDefault();

    if (!isConnected) {
      toast.error("Please connect your wallet first");
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast.error("Please enter a valid amount to approve");
      return;
    }

    if (!spender || !spender.startsWith("0x")) {
      toast.error("Please enter a valid spender address");
      return;
    }

    setIsProcessing(true);

    try {
      if (simulateData?.request) {
        writeContract(simulateData.request);
      } else {
        toast.error("Failed to prepare approval transaction");
        setIsProcessing(false);
      }
    } catch (error) {
      console.error("Error approving tokens:", error);
      toast.error("Failed to approve tokens");
      setIsProcessing(false);
    }
  };

  const handleMaxAmount = () => {
    if (userBalance) {
      setAmount(formattedBalance);
    }
  };

  const handleUnlimitedAmount = () => {
    setAmount("999999999999999999999999999");
  };

  const validateEthereumAddress = (address) => {
    return address && /^0x[a-fA-F0-9]{40}$/.test(address);
  };

  if (isBalanceLoading) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl text-center">
        <FaSpinner className="animate-spin text-3xl mx-auto mb-4 text-fuchsia-500" />
        <p>Loading token information...</p>
      </div>
    );
  }

  return (
    <div className="card bg-gray-800 p-8 rounded-xl">
      <div className="flex items-center mb-6">
        <FaLock className="text-yellow-500 text-2xl mr-3" />
        <h2 className="text-xl font-semibold">Approve Token Spending</h2>
      </div>

      {isSuccess ? (
        <div className="text-center mb-6">
          <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
          <p className="text-xl font-semibold mb-2">Approval Successful!</p>
          <p className="text-gray-400 mb-4">
            You've approved {spender} to spend up to {amount} {tokenSymbol}{" "}
            tokens on your behalf.
          </p>
          <a
            href={getExplorerUrl(chainId, writeData, "tx")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            View transaction on block explorer
          </a>
          <div className="mt-6">
            <button
              onClick={() => {
                setAmount("");
                setSpender("");
              }}
              className="bg-gradient-to-r from-yellow-500 to-yellow-700 hover:from-yellow-600 hover:to-yellow-800 px-6 py-3 rounded-lg"
            >
              Create Another Approval
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleApprove}>
          <div className="mb-2 p-4 bg-yellow-900 bg-opacity-20 rounded-lg text-gray-300">
            <div className="flex items-start">
              <FaExclamationTriangle className="text-yellow-500 mt-1 mr-2 flex-shrink-0" />
              <div>
                <p className="text-sm mb-2">
                  <strong>Security Warning:</strong> Token approvals grant
                  permission for other addresses to spend your tokens.
                </p>
                <p className="text-sm">
                  Only approve trusted contracts or addresses, and consider
                  revoking approvals when no longer needed.
                </p>
                <button
                  type="button"
                  className="text-xs text-yellow-500 hover:text-yellow-400 mt-2 underline"
                  onClick={() => setShowHelp(!showHelp)}
                >
                  {showHelp ? "Hide" : "Show"} more info
                </button>
                {showHelp && (
                  <div className="mt-3 text-sm border-t border-yellow-800 pt-3">
                    <p className="mb-2">Approvals are commonly used for:</p>
                    <ul className="list-disc list-inside space-y-1 text-xs">
                      <li>Decentralized exchanges (to swap tokens)</li>
                      <li>DeFi protocols (to deposit tokens)</li>
                      <li>NFT marketplaces (to pay with tokens)</li>
                      <li>Gaming platforms (to use tokens in-game)</li>
                    </ul>
                    <p className="mt-2">
                      Setting an unlimited approval is convenient but carries
                      higher risk.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="spenderAddress"
                className="block text-sm font-medium text-gray-400"
              >
                Spender Address*
              </label>
            </div>

            <input
              id="spenderAddress"
              type="text"
              placeholder="0x... (contract or wallet that will spend your tokens)"
              value={spender}
              onChange={(e) => setSpender(e.target.value)}
              className={`w-full bg-gray-900 border ${
                spender && !validateEthereumAddress(spender)
                  ? "border-red-500"
                  : "border-gray-700"
              } rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500`}
              required
            />
            {spender && !validateEthereumAddress(spender) && (
              <p className="mt-1 text-sm text-red-500">
                Please enter a valid Ethereum address
              </p>
            )}
            {spender &&
              validateEthereumAddress(spender) &&
              !isAllowanceLoading && (
                <p className="mt-1 text-sm text-gray-400">
                  Current allowance: {formattedAllowance} {tokenSymbol}
                </p>
              )}
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="approveAmount"
                className="block text-sm font-medium text-gray-400"
              >
                Amount to Approve*
              </label>
              <div className="text-sm text-gray-400">
                Balance: {formattedBalance} {tokenSymbol}
              </div>
            </div>

            <div className="relative">
              <input
                id="approveAmount"
                type="text"
                placeholder={`e.g. 100 ${tokenSymbol}`}
                value={amount}
                onChange={(e) => {
                  // Only allow numbers and decimals
                  const value = e.target.value.replace(/[^0-9.]/g, "");
                  setAmount(value);
                }}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
                <button
                  type="button"
                  onClick={handleMaxAmount}
                  className="text-sm bg-gray-700 text-white px-2 py-1 rounded hover:bg-gray-600"
                >
                  MAX
                </button>
                <button
                  type="button"
                  onClick={handleUnlimitedAmount}
                  className="text-sm bg-yellow-700 text-white px-2 py-1 rounded hover:bg-yellow-600 flex items-center"
                >
                  <FaUnlock className="mr-1" size={10} />
                  UNLIMITED
                </button>
              </div>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Setting unlimited approval allows the spender to use all your
              current and future tokens.
            </p>
          </div>

          {(simulateError || writeError) && (
            <div className="bg-red-900 bg-opacity-20 text-red-400 p-4 rounded-lg mb-6">
              {simulateError?.message ||
                writeError?.message ||
                "There was an error with your approval request"}
            </div>
          )}

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full px-6 py-3 rounded-lg flex items-center justify-center bg-gradient-to-r from-yellow-500 to-yellow-700 hover:from-yellow-600 hover:to-yellow-800 text-white"
          >
            {isProcessing ? (
              <>
                <FaSpinner className="animate-spin mr-2" />
                Processing...
              </>
            ) : (
              "Approve Tokens"
            )}
          </button>
        </form>
      )}
    </div>
  );
};

export default TokenApprove;
