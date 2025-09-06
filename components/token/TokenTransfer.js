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
  FaPaperPlane,
  FaExclamationTriangle,
} from "react-icons/fa";
import { parseUnits } from "viem";
import { toast } from "react-hot-toast";
import { ERC20TokenABI } from "../../contracts/TokenFactory";
import { getExplorerUrl, formatTokenAmount } from "../../utils/helpers";

const TokenTransfer = ({
  tokenAddress,
  tokenSymbol,
  tokenDecimals,
  onSuccess,
}) => {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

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

  // Simulate the transfer function call
  const { data: simulateData, error: simulateError } = useSimulateContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "transfer",
    args: [recipient, amount ? parseUnits(amount, tokenDecimals) : 0n],
    query: {
      enabled: isConnected && !!tokenAddress && !!amount && !!recipient,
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
          `Successfully transferred ${amount} ${tokenSymbol} tokens`
        );
        setIsProcessing(false);
        setAmount("");
        setRecipient("");
        if (onSuccess) onSuccess();
      },
      onError(error) {
        toast.error("Failed to transfer tokens");
        setIsProcessing(false);
        console.error("Transaction error:", error);
      },
    },
  });

  const handleTransfer = async (e) => {
    e.preventDefault();

    if (!isConnected) {
      toast.error("Please connect your wallet first");
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast.error("Please enter a valid amount to transfer");
      return;
    }

    if (!recipient || !recipient.startsWith("0x")) {
      toast.error("Please enter a valid recipient address");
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
        toast.error("Failed to prepare transfer transaction");
        setIsProcessing(false);
      }
    } catch (error) {
      console.error("Error transferring tokens:", error);
      toast.error("Failed to transfer tokens");
      setIsProcessing(false);
    }
  };

  const handleMaxAmount = () => {
    if (userBalance) {
      setAmount(formattedBalance);
    }
  };

  const validateEthereumAddress = (address) => {
    return address && /^0x[a-fA-F0-9]{40}$/.test(address);
  };

  if (isBalanceLoading) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl text-center">
        <FaSpinner className="animate-spin text-3xl mx-auto mb-4 text-fuchsia-500" />
        <p>Checking token balance...</p>
      </div>
    );
  }

  return (
    <div className="card bg-gray-800 p-8 rounded-xl">
      <div className="flex items-center mb-6">
        <FaPaperPlane className="text-blue-500 text-2xl mr-3" />
        <h2 className="text-xl font-semibold">Transfer Tokens</h2>
      </div>

      {isSuccess ? (
        <div className="text-center mb-6">
          <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
          <p className="text-xl font-semibold mb-2">
            Tokens Transferred Successfully!
          </p>
          <p className="text-gray-400 mb-4">
            {amount} {tokenSymbol} tokens have been sent to {recipient}.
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
                setRecipient("");
              }}
              className="btn-gradient px-6 py-3 rounded-lg"
            >
              Make Another Transfer
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleTransfer}>
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="recipientAddress"
                className="block text-sm font-medium text-gray-400"
              >
                Recipient Address*
              </label>
            </div>

            <input
              id="recipientAddress"
              type="text"
              placeholder="0x..."
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className={`w-full bg-gray-900 border ${
                recipient && !validateEthereumAddress(recipient)
                  ? "border-red-500"
                  : "border-gray-700"
              } rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500`}
              required
            />
            {recipient && !validateEthereumAddress(recipient) && (
              <p className="mt-1 text-sm text-red-500">
                Please enter a valid Ethereum address
              </p>
            )}
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="transferAmount"
                className="block text-sm font-medium text-gray-400"
              >
                Amount to Transfer*
              </label>
              <div className="text-sm text-gray-400">
                Balance: {formattedBalance} {tokenSymbol}
              </div>
            </div>

            <div className="relative">
              <input
                id="transferAmount"
                type="text"
                placeholder={`e.g. 100 ${tokenSymbol}`}
                value={amount}
                onChange={(e) => {
                  // Only allow numbers and decimals
                  const value = e.target.value.replace(/[^0-9.]/g, "");
                  setAmount(value);
                }}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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

          <div className="mb-6">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-sm text-gray-400 hover:text-white flex items-center"
            >
              {showAdvanced ? "- Hide" : "+ Show"} Advanced Options
            </button>

            {showAdvanced && (
              <div className="mt-4 p-4 bg-gray-900 rounded-lg">
                <div className="mb-2 text-sm text-yellow-500 flex items-center">
                  <FaExclamationTriangle className="mr-2" />
                  <span>Advanced features coming soon</span>
                </div>
                <p className="text-gray-400 text-sm">
                  Future updates will include gas customization, scheduled
                  transfers, and batch transfers.
                </p>
              </div>
            )}
          </div>

          {(simulateError || writeError) && (
            <div className="bg-red-900 bg-opacity-20 text-red-400 p-4 rounded-lg mb-6">
              {simulateError?.message ||
                writeError?.message ||
                "There was an error with your transfer request"}
            </div>
          )}

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full px-6 py-3 rounded-lg flex items-center justify-center bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white"
          >
            {isProcessing ? (
              <>
                <FaSpinner className="animate-spin mr-2" />
                Processing...
              </>
            ) : (
              "Transfer Tokens"
            )}
          </button>
        </form>
      )}
    </div>
  );
};

export default TokenTransfer;
