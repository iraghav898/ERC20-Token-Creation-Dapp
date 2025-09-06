import { useState } from "react";
import {
  useAccount,
  useChainId,
  useSimulateContract,
  useWriteContract,
  useWaitForTransactionReceipt,
  useReadContract,
} from "wagmi";
import { FaSpinner, FaCheckCircle, FaCoins } from "react-icons/fa";
import { parseUnits } from "viem";
import { toast } from "react-hot-toast";
import { ERC20TokenABI } from "../../contracts/TokenFactory";
import { getExplorerUrl } from "../../utils/helpers";

const TokenMinter = ({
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

  // Check if the token is mintable
  const { data: isMintable, isLoading: isMintableLoading } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "mintable",
    query: {
      enabled: !!tokenAddress && isConnected,
    },
  });

  // Check if the caller is the owner
  const { data: tokenOwner, isLoading: isOwnerLoading } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "owner",
    query: {
      enabled: !!tokenAddress && isConnected,
    },
  });

  const isOwner =
    address && tokenOwner
      ? address.toLowerCase() === tokenOwner.toLowerCase()
      : false;

  // Simulate the mint function call
  const { data: simulateData, error: simulateError } = useSimulateContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "mint",
    args: [
      recipient || address,
      amount ? parseUnits(amount, tokenDecimals) : 0n,
    ],
    query: {
      enabled:
        isConnected &&
        !!tokenAddress &&
        !!amount &&
        (!!recipient || !!address) &&
        isMintable &&
        isOwner,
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
        toast.success(`Successfully minted ${amount} ${tokenSymbol} tokens`);
        setIsProcessing(false);
        setAmount("");
        setRecipient("");
        if (onSuccess) onSuccess();
      },
      onError(error) {
        toast.error("Failed to mint tokens");
        setIsProcessing(false);
        console.error("Transaction error:", error);
      },
    },
  });

  const handleMint = async (e) => {
    e.preventDefault();

    if (!isConnected) {
      toast.error("Please connect your wallet first");
      return;
    }

    if (!isMintable) {
      toast.error("This token is not mintable");
      return;
    }

    if (!isOwner) {
      toast.error("Only the token owner can mint new tokens");
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast.error("Please enter a valid amount to mint");
      return;
    }

    setIsProcessing(true);

    try {
      if (simulateData?.request) {
        writeContract(simulateData.request);
      } else {
        toast.error("Failed to prepare mint transaction");
        setIsProcessing(false);
      }
    } catch (error) {
      console.error("Error minting tokens:", error);
      toast.error("Failed to mint tokens");
      setIsProcessing(false);
    }
  };

  if (isMintableLoading || isOwnerLoading) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl text-center">
        <FaSpinner className="animate-spin text-3xl mx-auto mb-4 text-fuchsia-500" />
        <p>Checking token capabilities...</p>
      </div>
    );
  }

  if (!isMintable) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl text-center">
        <p className="text-xl mb-4">This token is not mintable</p>
        <p className="text-gray-400">
          The token contract does not support minting additional tokens.
        </p>
      </div>
    );
  }

  if (!isOwner) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl text-center">
        <p className="text-xl mb-4">Only the token owner can mint new tokens</p>
        <p className="text-gray-400">
          You are not the owner of this token contract.
        </p>
      </div>
    );
  }

  return (
    <div className="card bg-gray-800 p-8 rounded-xl">
      <div className="flex items-center mb-6">
        <FaCoins className="text-fuchsia-500 text-2xl mr-3" />
        <h2 className="text-xl font-semibold">Mint Additional Tokens</h2>
      </div>

      {isSuccess ? (
        <div className="text-center mb-6">
          <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
          <p className="text-xl font-semibold mb-2">
            Tokens Minted Successfully!
          </p>
          <p className="text-gray-400 mb-4">
            {amount} {tokenSymbol} tokens have been minted and sent to{" "}
            {recipient || "your wallet"}.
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
              Mint More Tokens
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleMint}>
          <div className="mb-4">
            <label
              htmlFor="amount"
              className="block text-sm font-medium text-gray-400 mb-2"
            >
              Amount to Mint*
            </label>
            <input
              id="amount"
              type="text"
              placeholder={`e.g. 1000 ${tokenSymbol}`}
              value={amount}
              onChange={(e) => {
                // Only allow numbers and decimals
                const value = e.target.value.replace(/[^0-9.]/g, "");
                setAmount(value);
              }}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Enter the number of tokens you want to create
            </p>
          </div>

          <div className="mb-6">
            <label
              htmlFor="recipient"
              className="block text-sm font-medium text-gray-400 mb-2"
            >
              Recipient Address (optional)
            </label>
            <input
              id="recipient"
              type="text"
              placeholder="0x..."
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Leave empty to mint tokens to your own wallet
            </p>
          </div>

          {(simulateError || writeError) && (
            <div className="bg-red-900 bg-opacity-20 text-red-400 p-4 rounded-lg mb-6">
              {simulateError?.message ||
                writeError?.message ||
                "There was an error with your mint request"}
            </div>
          )}

          <button
            type="submit"
            disabled={isProcessing}
            className="btn-gradient w-full px-6 py-3 rounded-lg flex items-center justify-center"
          >
            {isProcessing ? (
              <>
                <FaSpinner className="animate-spin mr-2" />
                Minting...
              </>
            ) : (
              "Mint Tokens"
            )}
          </button>
        </form>
      )}
    </div>
  );
};

export default TokenMinter;
