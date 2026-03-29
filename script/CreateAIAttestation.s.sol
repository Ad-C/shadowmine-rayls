// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {AIAttestation} from "../src/AIAttestation.sol";

/// @title CreateAIAttestation
/// @notice Creates a first public attestation for ShadowMine.
contract CreateAIAttestation is Script {
    function run() external {
        uint256 deployerKey = vm.envUint("DEPLOYER_PRIVATE_KEY");
        address attestationAddr = vm.envAddress("ATTESTATION_ADDRESS");

        AIAttestation attestation = AIAttestation(attestationAddr);

        bytes32 reportHash = keccak256(
            abi.encodePacked(
                "shadowmine-demo",
                "NdPr oxide",
                "supplier-match",
                "2026-03-28"
            )
        );

        vm.startBroadcast(deployerKey);

        uint256 attestationId = attestation.attest(
            reportHash,
            85,   // complianceScore
            92,   // matchScore
            true  // approved
        );

        vm.stopBroadcast();

        console.log("");
        console.log("=== AI Attestation Created ===");
        console.log("  Contract:      ", attestationAddr);
        console.log("  Attestation ID:", attestationId);
        console.logBytes32(reportHash);
    }
}