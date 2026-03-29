// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

/// @title DemandIntent
/// @notice Minimal buyer-side private demand registry for ShadowMine.
/// @dev Stores confidential NdPr demand intents on the buyer Privacy Node.
contract DemandIntent {
    address public owner;
    uint256 public nextIntentId;

    struct Intent {
        uint256 intentId;
        string material;
        uint256 minQuantity;
        string minPurity;
        string deliveryWindow;
        string deliveryRegion;
        bool active;
        uint256 createdAt;
    }

    mapping(uint256 => Intent) public intents;

    event IntentCreated(
        uint256 indexed intentId,
        string material,
        uint256 minQuantity,
        string minPurity,
        string deliveryWindow,
        string deliveryRegion
    );

    event IntentDeactivated(uint256 indexed intentId);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function createIntent(
        string memory material,
        uint256 minQuantity,
        string memory minPurity,
        string memory deliveryWindow,
        string memory deliveryRegion
    ) external onlyOwner returns (uint256) {
        uint256 intentId = nextIntentId;

        intents[intentId] = Intent({
            intentId: intentId,
            material: material,
            minQuantity: minQuantity,
            minPurity: minPurity,
            deliveryWindow: deliveryWindow,
            deliveryRegion: deliveryRegion,
            active: true,
            createdAt: block.timestamp
        });

        nextIntentId++;

        emit IntentCreated(
            intentId,
            material,
            minQuantity,
            minPurity,
            deliveryWindow,
            deliveryRegion
        );

        return intentId;
    }

    function getIntent(uint256 intentId) external view returns (Intent memory) {
        return intents[intentId];
    }

    function deactivateIntent(uint256 intentId) external onlyOwner {
        require(intents[intentId].active, "Intent not active");
        intents[intentId].active = false;

        emit IntentDeactivated(intentId);
    }
}