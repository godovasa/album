import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy CollectiblesPlatform
  console.log("\nDeploying CollectiblesPlatform...");
  const CollectiblesPlatform = await ethers.getContractFactory("CollectiblesPlatform");
  const collectiblesPlatform = await CollectiblesPlatform.deploy();
  await collectiblesPlatform.waitForDeployment();
  const collectiblesPlatformAddress = await collectiblesPlatform.getAddress();
  console.log("CollectiblesPlatform deployed to:", collectiblesPlatformAddress);

  // Deploy CollectionManager
  console.log("\nDeploying CollectionManager...");
  const CollectionManager = await ethers.getContractFactory("CollectionManager");
  const collectionManager = await CollectionManager.deploy();
  await collectionManager.waitForDeployment();
  const collectionManagerAddress = await collectionManager.getAddress();
  console.log("CollectionManager deployed to:", collectionManagerAddress);

  // Deploy TradeManager
  console.log("\nDeploying TradeManager...");
  const TradeManager = await ethers.getContractFactory("TradeManager");
  const tradeManager = await TradeManager.deploy();
  await tradeManager.waitForDeployment();
  const tradeManagerAddress = await tradeManager.getAddress();
  console.log("TradeManager deployed to:", tradeManagerAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("COLLECTIBLES_PLATFORM:", collectiblesPlatformAddress);
  console.log("COLLECTION_MANAGER:", collectionManagerAddress);
  console.log("TRADE_MANAGER:", tradeManagerAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`COLLECTIBLES_PLATFORM_ADDRESS=${collectiblesPlatformAddress}`);
  console.log(`COLLECTION_MANAGER_ADDRESS=${collectionManagerAddress}`);
  console.log(`TRADE_MANAGER_ADDRESS=${tradeManagerAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });