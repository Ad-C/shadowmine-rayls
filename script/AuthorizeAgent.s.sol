// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {AIAttestation} from "../src/AIAttestation.sol";

/// @title AuthorizeAgent
/// @notice Authorizes an agent address on the public AIAttestation contract.
contract AuthorizeAgent is Script {
    function run() external {
        uint256 deployerKey = vm.envUint("DEPLOYER_PRIVATE_KEY");
        address attestationAddr = vm.envAddress("ATTESTATION_ADDRESS");
        address agent = vm.addr(deployerKey);

        AIAttestation attestation = AIAttestation(attestationAddr);

        vm.startBroadcast(deployerKey);
        attestation.authorizeAgent(agent);
        vm.stopBroadcast();

        console.log("");
        console.log("=== Agent Authorized ===");
        console.log("  Contract:", attestationAddr);
        console.log("  Agent:   ", agent);
    }
}