import { ethers } from "hardhat";

async function main() {
  console.log("🚀 Starting deployment process...\n");

  const [deployer] = await ethers.getSigners();
  console.log("📍 Deploying from address:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", ethers.formatEther(balance), "BNB\n");

  if (balance < ethers.parseEther("0.05")) {
    console.warn("⚠️  Warning: Balance might be low for deployment\n");
  }

  // Deploy contract
  console.log("📦 Deploying ResearchGrants contract...");
  const ResearchGrants = await ethers.getContractFactory("ResearchGrants");
  const contract = await ResearchGrants.deploy();

  console.log("⏳ Waiting for deployment transaction...");
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  const deployTx = contract.deploymentTransaction();

  console.log("\n✅ Contract deployed successfully!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("📍 Contract Address:", address);
  console.log("🔗 Deployment TX:", deployTx?.hash);
  console.log("🌐 BscScan:", `https://bscscan.com/address/${address}`);
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  // Wait for confirmations
  console.log("⏳ Waiting for 3 confirmations...");
  await deployTx?.wait(3);
  console.log("✅ Confirmations complete!\n");

  // Now perform 3 interactions
  console.log("🎯 Starting 3 test interactions...\n");

  // Interaction 1: Contribute to treasury
  console.log("💰 Interaction 1: Contributing to treasury...");
  const tx1 = await contract.contribute({ value: ethers.parseEther("0.01") });
  await tx1.wait();
  console.log("✅ Contribution successful!");
  console.log("   TX Hash:", tx1.hash);
  console.log("   View:", `https://bscscan.com/tx/${tx1.hash}\n`);

  // Interaction 2: Apply for a grant
  console.log("📝 Interaction 2: Applying for grant...");
  const tx2 = await contract.applyForGrant(
    deployer.address, // researcher
    ethers.parseEther("0.5"), // total amount
    ["Research Phase 1", "Research Phase 2"], // milestones
    [ethers.parseEther("0.25"), ethers.parseEther("0.25")] // amounts
  );
  await tx2.wait();
  console.log("✅ Grant application successful!");
  console.log("   TX Hash:", tx2.hash);
  console.log("   View:", `https://bscscan.com/tx/${tx2.hash}\n`);

  // Interaction 3: Get treasury balance
  console.log("💵 Interaction 3: Checking treasury balance...");
  const treasuryBalance = await contract.getTreasuryBalance();
  console.log("✅ Treasury balance retrieved!");
  console.log("   Balance:", ethers.formatEther(treasuryBalance), "BNB\n");

  // Final summary
  console.log("\n🎉 DEPLOYMENT & INTERACTIONS COMPLETE!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("📊 Summary:");
  console.log("   Contract Address:", address);
  console.log("   Deployment TX:", deployTx?.hash);
  console.log("   Interaction 1:", tx1.hash);
  console.log("   Interaction 2:", tx2.hash);
  console.log("   Treasury Balance:", ethers.formatEther(treasuryBalance), "BNB");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  console.log("📝 Next steps:");
  console.log("   1. Update .env with: CONTRACT_ADDRESS=" + address);
  console.log("   2. View all transactions on BscScan");
  console.log("   3. Update frontend/backend with contract address\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ Error:", error);
    process.exit(1);
  });
