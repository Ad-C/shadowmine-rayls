// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

/// @title AIAttestation
/// @notice Minimal buyer-side registry for AI compliance/matching attestations.
contract AIAttestation {
    address public owner;

    struct Attestation {
        address agent;
        bytes32 reportHash;
        uint8 complianceScore;
        uint8 matchScore;
        bool approved;
        uint256 timestamp;
    }

    uint256 public nextAttestationId;
    mapping(uint256 => Attestation) public attestations;
    mapping(address => bool) public authorizedAgents;

    event AgentAuthorized(address indexed agent);
    event AttestationCreated(
        uint256 indexed attestationId,
        address indexed agent,
        bytes32 reportHash,
        uint8 complianceScore,
        uint8 matchScore,
        bool approved
    );

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier onlyAgent() {
        require(authorizedAgents[msg.sender], "Not authorized agent");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function authorizeAgent(address agent) external onlyOwner {
        authorizedAgents[agent] = true;
        emit AgentAuthorized(agent);
    }

    function attest(
        bytes32 reportHash,
        uint8 complianceScore,
        uint8 matchScore,
        bool approved
    ) external onlyAgent returns (uint256) {
        uint256 attestationId = nextAttestationId;

        attestations[attestationId] = Attestation({
            agent: msg.sender,
            reportHash: reportHash,
            complianceScore: complianceScore,
            matchScore: matchScore,
            approved: approved,
            timestamp: block.timestamp
        });

        nextAttestationId++;

        emit AttestationCreated(
            attestationId,
            msg.sender,
            reportHash,
            complianceScore,
            matchScore,
            approved
        );

        return attestationId;
    }

    function getAttestation(uint256 attestationId) external view returns (Attestation memory) {
        return attestations[attestationId];
    }
}