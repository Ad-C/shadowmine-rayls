# Starter kit notes

## Dossiers utiles
- src: contrats Solidity principaux du starter
- script: scripts Foundry d'exécution/déploiement
- agent: composant agent séparé, probablement utile plus tard
- docs: documentation propre au starter kit
- lib: dépendances Solidity (ex: forge-std)

## Fichiers de config
- .env.example: présent
- package.json: présent
- foundry.toml: présent
- remappings.txt: présent
- README.md: présent

## package.json
- type de repo: starter minimal, orienté Solidity / Foundry
- scripts disponibles: aucun script npm défini
- dépendances visibles:
  - @rayls/contracts = 2.6.3-nightly.2
  - @openzeppelin/contracts = 5.4.0
  - @openzeppelin/contracts-upgradeable = 5.4.0
- remarque:
  - le repo ne semble pas piloté via `npm run ...`
  - il faudra probablement utiliser surtout Foundry (`forge`, `cast`, scripts `.s.sol`)
  - la présence de `@rayls/contracts` confirme que le starter expose bien les briques Rayls à réutiliser

## Variables d'env repérées

### Réseau Privacy Node
- PRIVACY_NODE_RPC_URL
- DEPLOYMENT_PROXY_REGISTRY

### Clés privées
- DEPLOYER_PRIVATE_KEY
- REGISTERED_PRIVATE_KEY

### Déploiement token
- TOKEN_NAME
- TOKEN_SYMBOL
- TOKEN_ADDRESS

### Mint
- MINT_RECIPIENT
- MINT_AMOUNT

### Transfert / Public Chain
- TRANSFER_TO
- TRANSFER_AMOUNT
- PUBLIC_CHAIN_ID
- PUBLIC_CHAIN_RPC_URL

### Public chain contracts
- ATTESTATION_ADDRESS
- MARKETPLACE_ADDRESS

### Backend API
- BACKEND_URL
- USER_AUTH_KEY
- OPERATOR_AUTH_KEY

### NFT / ERC1155 optionnels
- NFT_TOKEN_URI
- NFT_NAME
- NFT_SYMBOL
- NFT_ADDRESS
- NFT_MINT_TOKEN_ID
- NFT_TRANSFER_TOKEN_ID
- MULTI_TOKEN_URI
- MULTI_TOKEN_NAME
- MULTI_TOKEN_ADDRESS
- MULTI_TOKEN_MINT_ID
- MULTI_TOKEN_MINT_AMOUNT
- MULTI_TOKEN_TRANSFER_ID
- MULTI_TOKEN_TRANSFER_AMOUNT

## Lecture rapide du starter
- le starter est centré sur un flow token simple
- il attend un Privacy Node + un backend + des auth keys
- il prévoit explicitement un passage vers la Public Chain
- le flow important pour ShadowMine semble être :
  1. deploy token
  2. renseigner TOKEN_ADDRESS
  3. mint sur adresse privée
  4. transfer / teleport vers adresse publique
  5. éventuellement utiliser des contrats publics type attestation / marketplace

## Première conclusion
- le starter est surtout orienté Foundry
- le starter semble surtout couvrir le flow supplier
- le starter prévoit déjà l'intégration Rayls réelle: Privacy Node, backend, auth keys, public chain
- bon fit pour ShadowMine phase 1 = valider supplier flow d'abord

## Foundry / remappings
- foundry.toml:
  - src = `src`
  - out = `out`
  - libs = `lib`, `node_modules`
  - solc_version = `0.8.24`
  - evm_version = `paris`
  - rpc endpoint défini:
    - `privacy_ledger = ${PRIVACY_NODE_RPC_URL}`
- remappings importants:
  - `rayls-protocol-sdk/=node_modules/@rayls/contracts/src/rayls-protocol-sdk/`
  - `rayls-node/=node_modules/@rayls/contracts/src/rayls-node/`
  - `@openzeppelin/contracts/=node_modules/@openzeppelin/contracts/`
  - `@openzeppelin/contracts-upgradeable/=node_modules/@openzeppelin/contracts-upgradeable/`
  - `forge-std/=lib/forge-std/src/`

## Ce que j'en retiens
- le starter est clairement piloté par Foundry
- les contrats vivent dans `src/`
- les dépendances Solidity sont résolues depuis `lib/` et `node_modules/`
- le Privacy Node RPC est déjà branché dans Foundry via `PRIVACY_NODE_RPC_URL`
- le starter utilise bien le package `@rayls/contracts`
- les remappings Rayls ne sont pas génériques, mais ciblés sur deux sous-espaces:
  - `rayls-protocol-sdk/...`
  - `rayls-node/...`
- les futurs imports Solidity Rayls devront probablement passer par ces deux préfixes
- attention: le starter compile en Solidity `0.8.24`

## src
- `src/Attestation.sol`
- `src/HackathonMultiToken.sol`
- `src/HackathonNFT.sol`
- `src/HackathonToken.sol`
- `src/Marketplace.sol`

## script
- `script/CheckBalance.s.sol`
- `script/Deploy.s.sol`
- `script/DeployMarketplace.s.sol`
- `script/DeployMultiToken.s.sol`
- `script/DeployNFT.s.sol`
- `script/DeployPublic.s.sol`
- `script/Mint.s.sol`
- `script/MintMultiToken.s.sol`
- `script/MintNFT.s.sol`
- `script/Transfer.s.sol`
- `script/TransferMultiToken.s.sol`
- `script/TransferNFT.s.sol`

## Lecture rapide du flow disponible
- flow ERC20 principal probablement centré sur:
  - `Deploy.s.sol`
  - `Mint.s.sol`
  - `Transfer.s.sol`
- `CheckBalance.s.sol` semble utile pour vérification
- `DeployPublic.s.sol` semble utile pour la partie Public Chain
- `Attestation.sol` est potentiellement réutilisable plus tard pour ShadowMine
- `Marketplace.sol` existe déjà mais n'est pas prioritaire pour le sprint 1

## Ce que j'en retiens
- le starter est structuré par type d'actif: ERC20, NFT, MultiToken
- pour ShadowMine, le point d'entrée le plus logique est `HackathonToken.sol`
- les scripts supplier-like semblent déjà exister dans `script/`
- priorité immédiate: lire `HackathonToken.sol`, `Deploy.s.sol`, `Mint.s.sol`, `Transfer.s.sol`