// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {NdPrSupplyToken} from "../src/NdPrSupplyToken.sol";
import {IDeploymentProxyRegistryV1} from "rayls-protocol-sdk/interfaces/IDeploymentProxyRegistryV1.sol";

/// @title DeployNdPrSupply
/// @notice Deploys the ShadowMine NdPr supplier token to the Privacy Node.
contract DeployNdPrSupply is Script {
    function run() external {
        address registryAddr = vm.envAddress("DEPLOYMENT_PROXY_REGISTRY");
        string memory tokenName = vm.envString("TOKEN_NAME");
        string memory tokenSymbol = vm.envString("TOKEN_SYMBOL");
        uint256 deployerKey = vm.envUint("DEPLOYER_PRIVATE_KEY");

        IDeploymentProxyRegistryV1 registry = IDeploymentProxyRegistryV1(registryAddr);

        address endpoint = registry.getContract("Endpoint");
        address rnEndpoint = registry.getContract("RNEndpoint");
        address userGovernance = registry.getContract("RNUserGovernance");

        require(endpoint != address(0), "Endpoint not found in registry");
        require(rnEndpoint != address(0), "RNEndpoint not found in registry");
        require(userGovernance != address(0), "RNUserGovernance not found in registry");

        console.log("=== Infrastructure Addresses ===");
        console.log("  Endpoint:        ", endpoint);
        console.log("  RNEndpoint:      ", rnEndpoint);
        console.log("  RNUserGovernance:", userGovernance);

        vm.startBroadcast(deployerKey);

        NdPrSupplyToken token = new NdPrSupplyToken(
            tokenName,
            tokenSymbol,
            endpoint,
            rnEndpoint,
            userGovernance,
            "NdPr oxide",
            "99.5%",
            "Australia",
            "Perth warehouse"
        );

        vm.stopBroadcast();

        console.log("");
        console.log("=== Deployed ===");
        console.log("  NdPrSupplyToken:", address(token));
        console.log("");
        console.log("Next step: Set TOKEN_ADDRESS=%s in your .env", vm.toString(address(token)));
    }
}