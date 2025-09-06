import { useState, useEffect } from "react";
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
  FaGift,
  FaTrash,
  FaPlus,
  FaUpload,
} from "react-icons/fa";
import { parseUnits } from "viem";
import { toast } from "react-hot-toast";
import { ERC20TokenABI } from "../../contracts/TokenFactory";
import { getExplorerUrl, formatTokenAmount } from "../../utils/helpers";

const TokenAirdrop = ({
  tokenAddress,
  tokenSymbol,
  tokenDecimals,
  onSuccess,
}) => {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const [recipients, setRecipients] = useState([{ address: "", amount: "" }]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(1); // 1: Setup, 2: Review, 3: Success
  const [csvFile, setCsvFile] = useState(null);
  const [totalAmount, setTotalAmount] = useState("0");
  const [currentRecipientIndex, setCurrentRecipientIndex] = useState(0);
  const [transactionHash, setTransactionHash] = useState(null);
  const [waitingForConfirmation, setWaitingForConfirmation] = useState(false);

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

  // Get owner
  const { data: tokenOwner } = useReadContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "owner",
    query: {
      enabled: !!tokenAddress && isConnected,
    },
  });

  // Check if user is owner
  const isOwner =
    address && tokenOwner
      ? address.toLowerCase() === tokenOwner.toLowerCase()
      : false;

  // Currently selected recipient for transfer
  const currentRecipient =
    recipients.length > currentRecipientIndex
      ? recipients[currentRecipientIndex]
      : null;

  // Simulate the transfer function for the current recipient
  const { data: simulateData, error: simulateError } = useSimulateContract({
    address: tokenAddress,
    abi: ERC20TokenABI,
    functionName: "transfer",
    args: currentRecipient
      ? [
          currentRecipient.address,
          currentRecipient.amount
            ? parseUnits(currentRecipient.amount, tokenDecimals)
            : 0n,
        ]
      : undefined,
    query: {
      enabled:
        isConnected &&
        !!tokenAddress &&
        currentRecipient &&
        !!currentRecipient.address &&
        !!currentRecipient.amount &&
        currentStep === 2 && // Only enable when in review step
        isProcessing &&
        !waitingForConfirmation, // Don't simulate while waiting for confirmation
      onSuccess(data) {
        console.log(
          `Simulation successful for recipient ${currentRecipientIndex + 1}: ${
            currentRecipient?.address
          }`
        );
      },
      onError(error) {
        console.error(
          `Simulation error for recipient ${currentRecipientIndex + 1}:`,
          error
        );
        toast.error(
          `Error preparing transaction for ${currentRecipient?.address}: ${error.message}`
        );
      },
    },
  });

  // Write contract function
  const {
    data: writeData,
    writeContract,
    error: writeError,
    isPending: isWritePending,
    isSuccess: isWriteSuccess,
  } = useWriteContract();

  // Update transaction hash when write is successful
  useEffect(() => {
    if (writeData) {
      console.log(`Transaction submitted with hash: ${writeData}`);
      setTransactionHash(writeData);
      setWaitingForConfirmation(true);
    }
  }, [writeData]);

  // Debug effect to log state changes
  useEffect(() => {
    console.log(`Current state: 
      isProcessing: ${isProcessing}
      currentRecipientIndex: ${currentRecipientIndex}/${recipients.length}
      waitingForConfirmation: ${waitingForConfirmation}
      transactionHash: ${
        transactionHash ? transactionHash.substring(0, 10) + "..." : "null"
      }
    `);
  }, [
    isProcessing,
    currentRecipientIndex,
    waitingForConfirmation,
    transactionHash,
    recipients.length,
  ]);

  // Wait for transaction receipt
  const {
    isLoading: isConfirming,
    isSuccess: isConfirmationSuccess,
    error: confirmationError,
  } = useWaitForTransactionReceipt({
    hash: transactionHash,
    query: {
      enabled: !!transactionHash && waitingForConfirmation,
      onSuccess(data) {
        console.log(
          `Transaction confirmed for recipient ${currentRecipientIndex + 1}/${
            recipients.length
          }`
        );

        // Transaction confirmed successfully
        toast.success(
          `Successfully sent ${currentRecipient?.amount} ${tokenSymbol} to ${currentRecipient?.address}`
        );

        // If there are more recipients to process
        if (currentRecipientIndex < recipients.length - 1) {
          // Immediately move to next recipient
          const nextIndex = currentRecipientIndex + 1;
          console.log(
            `Moving to next recipient: ${nextIndex + 1}/${recipients.length}`
          );

          // Reset transaction state for next recipient
          setWaitingForConfirmation(false);
          setTransactionHash(null);
          setCurrentRecipientIndex(nextIndex);
        } else {
          // All recipients processed
          console.log("All recipients processed successfully");
          toast.success(`Airdrop completed successfully`);
          setIsProcessing(false);
          setCurrentStep(3); // Move to success step
          if (onSuccess) onSuccess();
        }
      },
      onError(error) {
        toast.error(`Failed to send tokens to ${currentRecipient?.address}`);
        setIsProcessing(false);
        setWaitingForConfirmation(false);
        setTransactionHash(null);
        console.error("Transaction error:", error);
      },
    },
  });

  // Effect to handle the airdrop process
  useEffect(() => {
    // Only execute if we're processing AND have simulation data AND not waiting for confirmation
    if (
      isProcessing &&
      simulateData?.request &&
      currentStep === 2 &&
      !waitingForConfirmation
    ) {
      console.log(
        `Preparing to send transaction for recipient ${
          currentRecipientIndex + 1
        }/${recipients.length}`
      );

      const executeTransfer = async () => {
        try {
          console.log(`Executing transfer to ${currentRecipient.address}`);
          await writeContract(simulateData.request);

          // Transaction has been submitted - the rest is handled by the useWaitForTransactionReceipt hook
          toast.success(
            `Sending ${currentRecipient.amount} ${tokenSymbol} to ${currentRecipient.address}...`
          );
        } catch (error) {
          console.error("Error sending tokens:", error);
          toast.error(`Failed to send tokens to ${currentRecipient.address}`);
          setIsProcessing(false);
          setWaitingForConfirmation(false);
          setTransactionHash(null);
        }
      };

      executeTransfer();
    }
  }, [
    isProcessing,
    simulateData,
    writeContract,
    currentRecipient,
    tokenSymbol,
    currentStep,
    waitingForConfirmation,
    currentRecipientIndex,
    recipients.length,
  ]);

  const handleAddRecipient = () => {
    setRecipients([...recipients, { address: "", amount: "" }]);
  };

  const handleRemoveRecipient = (index) => {
    if (recipients.length === 1) {
      // Don't remove the last recipient, just clear it
      setRecipients([{ address: "", amount: "" }]);
      return;
    }

    const newRecipients = [...recipients];
    newRecipients.splice(index, 1);
    setRecipients(newRecipients);
    updateTotalAmount(newRecipients);
  };

  const handleRecipientChange = (index, field, value) => {
    const newRecipients = [...recipients];

    if (field === "amount") {
      // Only allow numbers and decimals
      value = value.replace(/[^0-9.]/g, "");
    }

    newRecipients[index] = {
      ...newRecipients[index],
      [field]: value,
    };

    setRecipients(newRecipients);

    if (field === "amount") {
      updateTotalAmount(newRecipients);
    }
  };

  const updateTotalAmount = (recipientsList) => {
    const total = recipientsList.reduce((sum, recipient) => {
      const amount = parseFloat(recipient.amount) || 0;
      return sum + amount;
    }, 0);

    setTotalAmount(total.toString());
  };

  const handleCsvUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setCsvFile(file);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const csvData = event.target.result;
        const lines = csvData.split("\n");

        // Skip header if it exists
        const startIndex = lines[0].toLowerCase().includes("address") ? 1 : 0;

        const parsedRecipients = [];

        for (let i = startIndex; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue;

          const parts = line.split(",");
          if (parts.length >= 2) {
            const address = parts[0].trim();
            const amount = parts[1].trim();

            if (address && amount && address.startsWith("0x")) {
              parsedRecipients.push({ address, amount });
            }
          }
        }

        if (parsedRecipients.length > 0) {
          setRecipients(parsedRecipients);
          updateTotalAmount(parsedRecipients);
          toast.success(
            `Loaded ${parsedRecipients.length} recipients from CSV`
          );
        } else {
          toast.error("No valid recipients found in CSV file");
        }
      } catch (error) {
        console.error("Error parsing CSV:", error);
        toast.error("Failed to parse CSV file");
      }
    };

    reader.readAsText(file);
  };

  const validateEthereumAddress = (address) => {
    return address && /^0x[a-fA-F0-9]{40}$/.test(address);
  };

  const validateRecipients = () => {
    for (const recipient of recipients) {
      if (!validateEthereumAddress(recipient.address)) {
        toast.error("One or more recipient addresses are invalid");
        return false;
      }

      if (!recipient.amount || parseFloat(recipient.amount) <= 0) {
        toast.error("One or more recipient amounts are invalid");
        return false;
      }
    }

    // Check if user has enough balance
    if (userBalance && parseUnits(totalAmount, tokenDecimals) > userBalance) {
      toast.error(
        `You don't have enough tokens. Your balance: ${formattedBalance} ${tokenSymbol}`
      );
      return false;
    }

    return true;
  };

  const handleReview = () => {
    if (!validateRecipients()) return;
    setCurrentStep(2);
  };

  const handleBackToSetup = () => {
    setCurrentStep(1);
  };

  const handleAirdrop = () => {
    if (!isConnected) {
      toast.error("Please connect your wallet first");
      return;
    }

    if (!validateRecipients()) return;

    // Reset to first recipient and start processing
    setCurrentRecipientIndex(0);
    setWaitingForConfirmation(false);
    setTransactionHash(null);
    setIsProcessing(true);
  };

  if (isBalanceLoading) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl text-center">
        <FaSpinner className="animate-spin text-3xl mx-auto mb-4 text-fuchsia-500" />
        <p>Loading token information...</p>
      </div>
    );
  }

  if (!isOwner) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl text-center">
        <FaGift className="text-4xl mx-auto mb-4 text-purple-500" />
        <p className="text-xl mb-3">
          Only the token owner can perform airdrops
        </p>
        <p className="text-gray-400">
          The airdrop feature allows the token owner to distribute tokens to
          multiple recipients in one operation.
        </p>
      </div>
    );
  }

  if (
    currentStep === 3 ||
    (isConfirmationSuccess && currentRecipientIndex === recipients.length - 1)
  ) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl">
        <div className="text-center mb-6">
          <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
          <p className="text-xl font-semibold mb-2">
            Airdrop Completed Successfully!
          </p>
          <p className="text-gray-400 mb-4">
            You've sent tokens to {recipients.length} recipients.
          </p>

          {transactionHash && (
            <a
              href={getExplorerUrl(chainId, transactionHash, "tx")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              View latest transaction on block explorer
            </a>
          )}

          <div className="mt-6">
            <button
              onClick={() => {
                setRecipients([{ address: "", amount: "" }]);
                setCurrentStep(1);
                setTotalAmount("0");
                setCurrentRecipientIndex(0);
                setWaitingForConfirmation(false);
                setTransactionHash(null);
              }}
              className="bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 px-6 py-3 rounded-lg"
            >
              Create Another Airdrop
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 2) {
    return (
      <div className="card bg-gray-800 p-8 rounded-xl">
        <div className="flex items-center mb-6">
          <FaGift className="text-purple-500 text-2xl mr-3" />
          <h2 className="text-xl font-semibold">Review Airdrop</h2>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-gray-700">
            <p className="font-medium">Summary</p>
            <p className="text-sm text-gray-400">
              Total: {totalAmount} {tokenSymbol}
            </p>
          </div>

          <div className="max-h-60 overflow-y-auto">
            {recipients.map((recipient, index) => (
              <div
                key={index}
                className="py-2 border-b border-gray-700 last:border-0"
              >
                <div className="flex justify-between items-center">
                  <div className="truncate w-3/4">
                    <p className="text-sm truncate">{recipient.address}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">
                      {recipient.amount} {tokenSymbol}
                    </p>
                    {isProcessing && index === currentRecipientIndex && (
                      <span className="text-xs text-yellow-400">
                        Processing...
                      </span>
                    )}
                    {isProcessing && index < currentRecipientIndex && (
                      <span className="text-xs text-green-400">Completed</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 bg-yellow-900 bg-opacity-20 rounded-lg mb-6">
          <p className="text-sm text-yellow-300 mb-2">
            <strong>Important:</strong> This operation will process{" "}
            {recipients.length} separate transfers.
          </p>
          <p className="text-sm text-gray-300">
            Each transfer will require a separate transaction confirmation in
            your wallet.
          </p>
        </div>

        <div className="flex space-x-4">
          <button
            type="button"
            onClick={handleBackToSetup}
            disabled={isProcessing}
            className="flex-1 px-6 py-3 rounded-lg border border-gray-600 text-white disabled:opacity-50"
          >
            Back to Edit
          </button>

          <button
            type="button"
            onClick={handleAirdrop}
            disabled={isProcessing}
            className="flex-1 px-6 py-3 rounded-lg flex items-center justify-center bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <FaSpinner className="animate-spin mr-2" />
                Processing {currentRecipientIndex + 1}/{recipients.length}...
                {waitingForConfirmation && " (Confirming...)"}
              </>
            ) : (
              "Start Airdrop"
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card bg-gray-800 p-8 rounded-xl">
      <div className="flex items-center mb-6">
        <FaGift className="text-purple-500 text-2xl mr-3" />
        <h2 className="text-xl font-semibold">Token Airdrop</h2>
      </div>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-medium">Recipients</h3>
          <div className="text-sm text-gray-400">
            Your Balance: {formattedBalance} {tokenSymbol}
          </div>
        </div>

        <div className="mb-4 flex flex-col space-y-4">
          {recipients.map((recipient, index) => (
            <div key={index} className="flex space-x-2">
              <div className="flex-grow">
                <input
                  type="text"
                  placeholder="Recipient Address (0x...)"
                  value={recipient.address}
                  onChange={(e) =>
                    handleRecipientChange(index, "address", e.target.value)
                  }
                  className={`w-full bg-gray-900 border ${
                    recipient.address &&
                    !validateEthereumAddress(recipient.address)
                      ? "border-red-500"
                      : "border-gray-700"
                  } rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500`}
                />
              </div>
              <div className="w-24">
                <input
                  type="text"
                  placeholder="Amount"
                  value={recipient.amount}
                  onChange={(e) =>
                    handleRecipientChange(index, "amount", e.target.value)
                  }
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={handleReview}
        disabled={
          recipients.length === 0 ||
          recipients.every((r) => !r.address || !r.amount)
        }
        className="w-full px-6 py-3 rounded-lg flex items-center justify-center bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Review Airdrop
      </button>
    </div>
  );
};

export default TokenAirdrop;
