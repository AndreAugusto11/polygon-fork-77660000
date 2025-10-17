# polygon-fork

Purpose
- Minimal repo to run a local Hardhat fork of Polygon at block 77660000 for testing/debugging.

Repository layout
- README.md
- cache/
- hardhat.config.js
- node_modules/
- package-lock.json
- package.json

Prerequisites
- Node v18.19.0
- A Polygon RPC provider URL (Alchemy / Infura / QuickNode). Set as POLYGON_RPC_URL.

Setup
1. Install dependencies:
    ```
    npm ci
    ```
2. Create a `.env` (or export) with:
    ```
    POLYGON_RPC_URL="https://polygon-mainnet.g.alchemy.com/v2/your-key"
    ```

Hardhat config (example)
- Ensure hardhat.config.js contains a forking entry (or add this snippet):
```js
module.exports = {
  solidity: "0.8.17",
  networks: {
     hardhat: {
        forking: {
          url: process.env.POLYGON_RPC_URL || "",
          blockNumber: 77660000
        }
     }
  }
};
```

Start the fork
- Using the config above:
  ```
  npx hardhat node
  ```
- Or one-liner (no config change required):
  ```
  npx hardhat node --fork $POLYGON_RPC_URL --fork-block-number 77660000
  ```

Useful commands
- Run tests against the forked network:
  ```
  npx hardhat test
  ```
- Interact with the node (console):
  ```
  npx hardhat console --network hardhat
  ```

Notes
- Forked node is ephemeral; restart to reset state.
- Ensure your RPC provider plan supports the required requests for heavy testing.
