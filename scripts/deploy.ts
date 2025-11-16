import { ethers } from "hardhat";

async function main() {
  console.log("Deploying ResearchGrants contract...");

  const ResearchGrants = await ethers.getContractFactory("ResearchGrants");
  const contract = await ResearchGrants.deploy();

  await contract.waitForDeployment();

  const address = await contract.getAddress();

  console.log(`
╔═══════════════════════════════════════════╗
║   ResearchGrants Contract Deployed        ║
╚═══════════════════════════════════════════╝

📍 Contract Address: ${address}

Next steps:
1. Update .env with CONTRACT_ADDRESS=${address}
2. Verify contract on BSCScan (optional)
3. Start backend API with npm run dev
  `);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
