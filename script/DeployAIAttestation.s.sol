// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {AIAttestation} from "../src/AIAttestation.sol";

/// @title DeployAIAttestation
/// @notice Deploys the buyer-side AIAttestation contract to the Privacy Node.
contract DeployAIAttestation is Script {
    function run() external {
        uint256 deployerKey = vm.envUint("DEPLOYER_PRIVATE_KEY");

        vm.startBroadcast(deployerKey);

        AIAttestation aiAttestation = new AIAttestation();

        vm.stopBroadcast();

        console.log("");
        console.log("=== Deployed ===");
        console.log("  AIAttestation:", address(aiAttestation));
    }
}