const { ethers } = require("hardhat")

async function main() {
  const fundMeFactory = await ethers.getContractFactory("FundMe");
  console.log("Deploying FundMe...");
  const fundMe = await fundMeFactory.deploy(10);
  await fundMe.waitForDeployment();
  console.log("FundMe deployed to:", fundMe.target);
}

main().then().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});