import { useState } from "react";
import {
  useAccount,
  useChainId,
  useSimulateContract,
  useWriteContract,
  useWaitForTransactionReceipt,
  useReadContract,
} from "wagmi";
import { FaSpinner, FaCheckCircle, FaFire } from "react-icons/fa";
import { parseUnits } from "viem";
import { toast } from "react-hot-toast";
import { ERC20TokenABI } from "../../contracts/TokenFactory";
import { getExplorerUrl, formatTokenAmount } from "../../utils/helpers";

const TokenBurner = ({
  tokenAddress,
  tokenSymbol,
  tokenDecimals,
  onSuccess,
}) => {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const [amount, setAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Log component render for debugging
  console.log("TokenBurner rendering with:", {
    tokenAddress,
    tokenSymbol,
    tokenDecimals,
  });

  // Check if the token is burnable
  const { data: isBurnable, isLoading: isBurnableLoading } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "burnable",
    query: {
      enabled: !!tokenAddress && isConnected,
    },
  });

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

  // Simulate the burn function call
  const { data: simulateData, error: simulateError } = useSimulateContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "burn",
    args: [amount ? parseUnits(amount, tokenDecimals) : 0n],
    query: {
      enabled: isConnected && !!tokenAddress && !!amount && isBurnable,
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
        toast.success(`Successfully burned ${amount} ${tokenSymbol} tokens`);
        setIsProcessing(false);
        setAmount("");
        if (onSuccess) onSuccess();
      },
      onError(error) {
        toast.error("Failed to burn tokens");
        setIsProcessing(false);
        console.error("Transaction error:", error);
      },
    },
  });

  const handleBurn = async (e) => {
    e.preventDefault();

    if (!isConnected) {
      toast.error("Please connect your wallet first");
      return;
    }

    if (!isBurnable) {
      toast.error("This token is not burnable");
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast.error("Please enter a valid amount to burn");
      return;
    }

    // Check if user has enough tokens
    if (userBalance && parseUnits(amount, tokenDecimals) > userBalance) {
      toast.error(
        `You don't have enough tokens. Your balance: ${formattedBalance} ${tokenSymbol}`
      );
      return;
    }

    setIsProcessing(true);

    try {
      if (simulateData?.request) {
        writeContract(simulateData.request);
      } else {
        toast.error("Failed to prepare burn transaction");
        setIsProcessing(false);
      }
    } catch (error) {
      console.error("Error burning tokens:", error);
      toast.error("Failed to burn tokens");
      setIsProcessing(false);
    }
  };

  const handleMaxAmount = () => {
    if (userBalance) {
      setAmount(formattedBalance);
    }
  };

  if (isBurnableLoading || isBalanceLoading) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl text-center">
        <FaSpinner className="animate-spin text-3xl mx-auto mb-4 text-fuchsia-500" />
        <p>Checking token capabilities...</p>
      </div>
    );
  }

  if (!isBurnable) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl text-center">
        <p className="text-xl mb-4">This token is not burnable</p>
        <p className="text-gray-400">
          The token contract does not support burning tokens.
        </p>
      </div>
    );
  }

  return (
    <div className="card bg-gray-800 p-8 rounded-xl">
      <div className="flex items-center mb-6">
        <FaFire className="text-red-500 text-2xl mr-3" />
        <h2 className="text-xl font-semibold">Burn Tokens</h2>
      </div>

      {isSuccess ? (
        <div className="text-center mb-6">
          <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
          <p className="text-xl font-semibold mb-2">
            Tokens Burned Successfully!
          </p>
          <p className="text-gray-400 mb-4">
            {amount} {tokenSymbol} tokens have been permanently removed from
            circulation.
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
              }}
              className="btn-gradient px-6 py-3 rounded-lg"
            >
              Burn More Tokens
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleBurn}>
          <div className="mb-2 p-4 bg-red-900 bg-opacity-20 rounded-lg text-gray-300">
            <p className="text-sm">
              <strong>Warning:</strong> Burning tokens permanently destroys
              them. This action cannot be reversed.
            </p>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="burnAmount"
                className="block text-sm font-medium text-gray-400"
              >
                Amount to Burn*
              </label>
              <div className="text-sm text-gray-400">
                Balance: {formattedBalance} {tokenSymbol}
              </div>
            </div>

            <div className="relative">
              <input
                id="burnAmount"
                type="text"
                placeholder={`e.g. 100 ${tokenSymbol}`}
                value={amount}
                onChange={(e) => {
                  // Only allow numbers and decimals
                  const value = e.target.value.replace(/[^0-9.]/g, "");
                  setAmount(value);
                }}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
              <button
                type="button"
                onClick={handleMaxAmount}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-sm bg-gray-700 text-white px-2 py-1 rounded hover:bg-gray-600"
              >
                MAX
              </button>
            </div>
          </div>

          {(simulateError || writeError) && (
            <div className="bg-red-900 bg-opacity-20 text-red-400 p-4 rounded-lg mb-6">
              {simulateError?.message ||
                writeError?.message ||
                "There was an error with your burn request"}
            </div>
          )}

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full px-6 py-3 rounded-lg flex items-center justify-center bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white"
          >
            {isProcessing ? (
              <>
                <FaSpinner className="animate-spin mr-2" />
                Burning...
              </>
            ) : (
              "Burn Tokens"
            )}
          </button>
        </form>
      )}
    </div>
  );
};

export default TokenBurner;
