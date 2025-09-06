import { useState } from "react";
import { useChainId, useChains, useSwitchChain } from "wagmi";
import { SUPPORTED_NETWORKS } from "../utils/constants";

export const useNetworks = () => {
  const chainId = useChainId();
  const chains = useChains();
  const { switchChain, isPending: isSwitchingNetwork } = useSwitchChain();

  const [showTestnets, setShowTestnets] = useState(false);

  const filteredNetworks = Object.entries(SUPPORTED_NETWORKS).filter(
    ([, network]) => {
      return showTestnets ? true : !network.isTestnet;
    }
  );

  const currentNetwork = SUPPORTED_NETWORKS[chainId];

  const handleNetworkChange = (chainIdToSwitch) => {
    switchChain?.({ chainId: parseInt(chainIdToSwitch) });
  };

  const toggleTestnets = () => {
    setShowTestnets(!showTestnets);
  };

  return {
    currentNetwork,
    networks: filteredNetworks,
    showTestnets,
    toggleTestnets,
    switchNetwork: handleNetworkChange,
    isSwitchingNetwork,
  };
};
