#!/usr/bin/env bash
set -euo pipefail

echo "========================================"
echo " ShadowMine Demo Summary"
echo "========================================"
echo

echo "[1] Supplier public mirror"
echo "Private token : $SUPPLIER_PRIVATE_TOKEN"
echo "Public mirror : $SUPPLIER_PUBLIC_MIRROR"
echo "Public holder : $SUPPLIER_PUBLIC_ADDRESS"

PUB_BAL_RAW=$(cast call "$SUPPLIER_PUBLIC_MIRROR" \
  "balanceOf(address)(uint256)" \
  "$SUPPLIER_PUBLIC_ADDRESS" \
  --rpc-url "$PUBLIC_CHAIN_RPC_URL")

echo "Public balance raw : $PUB_BAL_RAW"
echo

echo "[2] Buyer demand intent #0"
INTENT_RAW=$(cast call "$DEMAND_INTENT_ADDRESS" \
  "getIntent(uint256)((uint256,string,uint256,string,string,string,bool,uint256))" \
  0 \
  --rpc-url "$BUYER_RPC_URL")

echo "Intent #0:"
echo "$INTENT_RAW"
echo

echo "[3] Public AI attestation #0"
ATTEST_RAW=$(cast call "$AI_ATTESTATION_ADDRESS" \
  "getAttestation(uint256)((address,bytes32,uint8,uint8,bool,uint256))" \
  0 \
  --rpc-url "$PUBLIC_CHAIN_RPC_URL")

echo "Attestation #0:"
echo "$ATTEST_RAW"
echo

echo "========================================"
echo " Summary"
echo "========================================"
echo "- supplier token is mirrored publicly"
echo "- buyer demand exists on node B"
echo "- public AI attestation exists on chain 7295799"