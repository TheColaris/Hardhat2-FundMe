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

    const [firstAccount, secondAccount] = await ethers.getSigners();
    console.log("firstAccount:", firstAccount.address);
    console.log("secondAccount:", secondAccount.address);

    // funde contract with firtst account
    const fundTx = await fundMe.fund({value: ethers.parseEther("0.01")})
    await fundTx.wait(1);
    //check balance of contract
    const balanceOfContract = await ethers.provider.getBalance(fundMe.target);
    console.log(`balanceOfContract is ${balanceOfContract}`);

    // fund contract with second account
    const fundTxWithSecondAccount = await fundMe.connect(secondAccount).fund({value: ethers.parseEther("0.01")})
    await fundTxWithSecondAccount.wait(1);
    //check balance of contract
    const balanceOfContractWithSecondAccount = await ethers.provider.getBalance(fundMe.target);
    console.log(`balanceOfContract is ${balanceOfContractWithSecondAccount}`);

    // check mapping fundersToAmount
    const amountFundedByFirstAccount = await fundMe.fundersToAmount(firstAccount.address);
    const amountFundedBySecondAccount = await fundMe.fundersToAmount(secondAccount.address);
    console.log(`amountFundedByFirstAccount is ${amountFundedByFirstAccount}`);
    console.log(`amountFundedBySecondAccount is ${amountFundedBySecondAccount}`);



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