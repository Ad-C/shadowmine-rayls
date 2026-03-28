// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {RaylsErc20Handler} from "rayls-protocol-sdk/tokens/RaylsErc20Handler.sol";

/// @title NdPrSupplyToken
/// @notice ShadowMine supplier-side bridgeable ERC20 for NdPr supply on a Rayls Privacy Node.
/// @dev Minimal fork of HackathonToken.sol with lightweight NdPr metadata.
///      Keeps the working Rayls bridge pattern unchanged.
contract NdPrSupplyToken is RaylsErc20Handler {
    string public material;
    string public purity;
    string public origin;
    string public warehouse;

    constructor(
        string memory _name,
        string memory _symbol,
        address _endpoint,
        address _raylsNodeEndpoint,
        address _userGovernance,
        string memory _material,
        string memory _purity,
        string memory _origin,
        string memory _warehouse
    )
        RaylsErc20Handler(
            _name,
            _symbol,
            _endpoint,
            _raylsNodeEndpoint,
            _userGovernance,
            msg.sender,
            false
        )
    {
        material = _material;
        purity = _purity;
        origin = _origin;
        warehouse = _warehouse;

        // Same safe pattern as the starter:
        // initial mint via _mint to avoid cross-chain notification before resourceId exists.
        _mint(msg.sender, 1_000_000 * 10 ** 18);
    }

    function getMetadata()
        external
        view
        returns (
            string memory _material,
            string memory _purity,
            string memory _origin,
            string memory _warehouse
        )
    {
        return (material, purity, origin, warehouse);
    }
}