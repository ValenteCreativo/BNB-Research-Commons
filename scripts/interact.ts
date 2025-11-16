import { ethers } from "hardhat";

async function main() {
  // Contract address from deployment
  const CONTRACT_ADDRESS = "0x1D787d0BA25B7b1d7696db1Ceeb5C872DFC83F44";

  console.log("🎯 Starting interactions with deployed contract...\n");

  const [deployer] = await ethers.getSigners();
  console.log("📍 Interacting from address:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", ethers.formatEther(balance), "BNB\n");

  // Attach to deployed contract
  const ResearchGrants = await ethers.getContractFactory("ResearchGrants");
  const contract = ResearchGrants.attach(CONTRACT_ADDRESS);

  console.log("🔗 Connected to contract:", CONTRACT_ADDRESS, "\n");

  // Interaction 1: Contribute to treasury
  console.log("💰 Interaction 1: Contributing to treasury...");
  const tx1 = await contract.contribute({ value: ethers.parseEther("0.001") });
  await tx1.wait();
  console.log("✅ Contribution successful!");
  console.log("   TX Hash:", tx1.hash);
  console.log("   View:", `https://bscscan.com/tx/${tx1.hash}\n`);

  // Interaction 2: Apply for a grant
  console.log("📝 Interaction 2: Applying for grant...");
  const tx2 = await contract.applyForGrant(
    deployer.address, // researcher
    ethers.parseEther("0.5"), // total amount
    ["Coffee Supply Chain Research", "Blockchain Implementation"], // milestones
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
  console.log("\n🎉 ALL INTERACTIONS COMPLETE!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("📊 Transaction Hashes:");
  console.log("   1. Contribution:", tx1.hash);
  console.log("   2. Grant Application:", tx2.hash);
  console.log("   Treasury Balance:", ethers.formatEther(treasuryBalance), "BNB");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  console.log("🌐 View all on BscScan:");
  console.log("   Contract:", `https://bscscan.com/address/${CONTRACT_ADDRESS}`);
  console.log("   TX 1:", `https://bscscan.com/tx/${tx1.hash}`);
  console.log("   TX 2:", `https://bscscan.com/tx/${tx2.hash}\n`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ Error:", error);
    process.exit(1);
  });
