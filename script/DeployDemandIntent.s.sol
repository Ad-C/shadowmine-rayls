// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {DemandIntent} from "../src/DemandIntent.sol";

/// @title DeployDemandIntent
/// @notice Deploys the buyer-side DemandIntent contract to the Privacy Node.
contract DeployDemandIntent is Script {
    function run() external {
        uint256 deployerKey = vm.envUint("DEPLOYER_PRIVATE_KEY");

        vm.startBroadcast(deployerKey);

        DemandIntent demandIntent = new DemandIntent();

        vm.stopBroadcast();

        console.log("");
        console.log("=== Deployed ===");
        console.log("  DemandIntent:", address(demandIntent));
    }
}