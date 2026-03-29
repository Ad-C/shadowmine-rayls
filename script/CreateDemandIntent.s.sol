// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {DemandIntent} from "../src/DemandIntent.sol";

/// @title CreateDemandIntent
/// @notice Creates a first buyer-side demand intent on the Privacy Node.
contract CreateDemandIntent is Script {
    function run() external {
        uint256 deployerKey = vm.envUint("DEPLOYER_PRIVATE_KEY");
        address demandIntentAddr = vm.envAddress("TOKEN_ADDRESS");

        DemandIntent demandIntent = DemandIntent(demandIntentAddr);

        vm.startBroadcast(deployerKey);

        uint256 intentId = demandIntent.createIntent(
            "NdPr oxide",
            200,
            "99%",
            "H2-2026",
            "Europe"
        );

        vm.stopBroadcast();

        console.log("");
        console.log("=== Demand Intent Created ===");
        console.log("  Contract: ", demandIntentAddr);
        console.log("  Intent ID:", intentId);
    }
}