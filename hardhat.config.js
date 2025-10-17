require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
require('dotenv').config();

const POLYGON_ALCHEMY_URL = process.env.POLYGON_ALCHEMY_URL;
if (!POLYGON_ALCHEMY_URL) throw new Error('Please set POLYGON_ALCHEMY_URL in your .env');

const CHAIN_ID = 137;
const FORK_BLOCK = 77660000;

module.exports = {
  solidity: "0.8.28",
  networks: {
    hardhat: {
      chainId: CHAIN_ID,
      forking: {
        url: POLYGON_ALCHEMY_URL,
        blockNumber: FORK_BLOCK
      },
      chains: {
        [CHAIN_ID]: {
          hardforkHistory: {
            london: FORK_BLOCK
          }
        }
      }
    }
  }
};
