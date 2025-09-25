const { ethers } = require("hardhat")

async function main() {
  const fundMeFactory = await ethers.getContractFactory("FundMe");
  console.log("Deploying FundMe...");
  const fundMe = await fundMeFactory.deploy(100);
  await fundMe.waitForDeployment();
  console.log("FundMe deployed to:", fundMe.target);

  // verify contract
  if (hre.network.config.chainId === 11155111 && process.env.ETHERSCAN_API_KEY) {
    console.log("waiting for 5 block");
    await fundMe.deploymentTransaction().wait(5);
    await verifyFundMe(fundMe.target, [100]);
  } else {
    console.log("not sepolia network, not verify");
  }
}

async function verifyFundMe(address, args) {
  await hre.run("verify:verify", {
    address,
    constructorArguments: args,
  })
}

main().then().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});