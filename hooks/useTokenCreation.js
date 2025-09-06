import { useState } from "react";
import {
  useAccount,
  useChainId,
  useSimulateContract,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { parseUnits, parseEther } from "viem";
import { toast } from "react-hot-toast";
import { TokenFactoryABI } from "../contracts/TokenFactory";
import { COMMISSION_FEE, RECIPIENT_ADDRESS } from "../utils/constants";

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

export const useTokenCreation = () => {
  const { address: userAddress, isConnected } = useAccount();
  const chainId = useChainId();

  const [tokenParams, setTokenParams] = useState({
    name: "",
    symbol: "",
    decimals: 18,
    initialSupply: "",
    mintable: false,
    burnable: false,
  });

  const [isCreating, setIsCreating] = useState(false);
  const [createdTokenAddress, setCreatedTokenAddress] = useState(null);

  const factoryAddress = TOKEN_FACTORY_ADDRESSES[chainId];
  const hasFactoryForCurrentChain = !!factoryAddress;

  // Validate form
  const validateForm = () => {
    if (!tokenParams.name || tokenParams.name.trim() === "") {
      toast.error("Token name is required");
      return false;
    }
    if (!tokenParams.symbol || tokenParams.symbol.trim() === "") {
      toast.error("Token symbol is required");
      return false;
    }
    if (
      !tokenParams.initialSupply ||
      parseFloat(tokenParams.initialSupply) <= 0
    ) {
      toast.error("Initial supply must be greater than 0");
      return false;
    }
    if (!isConnected) {
      toast.error("Please connect your wallet");
      return false;
    }
    if (!hasFactoryForCurrentChain) {
      toast.error("Token creation is not supported on this network");
      return false;
    }
    return true;
  };

  // Simulate contract call (formerly usePrepareContractWrite)
  const { data: simulateData, error: simulateError } = useSimulateContract({
    address: factoryAddress,
    abi: TokenFactoryABI,
    functionName: "createToken",
    args: [
      tokenParams.name,
      tokenParams.symbol,
      tokenParams.decimals,
      tokenParams.initialSupply
        ? parseUnits(tokenParams.initialSupply, tokenParams.decimals)
        : 0n,
      tokenParams.mintable,
      tokenParams.burnable,
    ],
    value: parseEther(COMMISSION_FEE),
    query: {
      enabled:
        isConnected &&
        hasFactoryForCurrentChain &&
        !!tokenParams.name &&
        !!tokenParams.symbol &&
        !!tokenParams.initialSupply,
    },
  });

  // Write contract (formerly useContractWrite)
  const {
    data: writeData,
    writeContract,
    error: writeError,
    isPending: isWritePending,
  } = useWriteContract();

  // Wait for transaction receipt (formerly useWaitForTransaction)
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash: writeData,
    query: {
      enabled: !!writeData,
      onSuccess(data) {
        // Extract the created token address from the transaction receipt
        const events = data.logs;
        if (events && events.length > 0) {
          // Find the TokenCreated event
          const tokenCreatedEvent = events.find(
            (log) =>
              log.topics[0] ===
              "0x0d0b9391970d9a25552f37d436d2aae2925e2bfe1b2a923754bada030c498cb3" // TokenCreated event topic
          );

          if (tokenCreatedEvent) {
            const tokenAddress = `0x${tokenCreatedEvent.topics[1].substring(
              26
            )}`;
            setCreatedTokenAddress(tokenAddress);
            toast.success(`Token created successfully at ${tokenAddress}`);
          }
        }
        setIsCreating(false);
      },
      onError() {
        toast.error("Token creation failed");
        setIsCreating(false);
      },
    },
  });

  const createToken = () => {
    if (!validateForm()) return;

    setIsCreating(true);
    try {
      if (simulateData?.request) {
        writeContract(simulateData.request);
        setIsCreating(false);
      } else {
        toast.error("Failed to prepare token creation transaction");
        setIsCreating(false);
      }
    } catch (error) {
      console.error("Error creating token:", error);
      toast.error("Failed to create token");
      setIsCreating(false);
    }
  };

  const updateTokenParam = (key, value) => {
    setTokenParams((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return {
    tokenParams,
    updateTokenParam,
    createToken,
    isCreating: isCreating || isWritePending || isConfirming,
    isSuccess,
    createdTokenAddress,
    hasFactoryForCurrentChain,
    error: simulateError || writeError,
  };
};
