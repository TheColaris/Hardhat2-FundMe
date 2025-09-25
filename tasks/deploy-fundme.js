const { task } = require("hardhat/config");

task('deploy-fundme').setActions(async (taskArgs, hre) => {
  // create factor
  const fundMeFactory = await hre.ethers.getContractFactory("FundMe");
  console.log("Deploying FundMe...");

  const fundMe = await fundMeFactory.deploy(10);
  await fundMe.waitForDeployment();
  console.log("FundMe deployed to:", fundMe.target);

  console.log("waiting for 5 confirmations");
  
  await fundMe.waitForDeployment(5)
  await hre.run("verify:verify", {
    address: fundMe.target,
    constructorArguments: [10],
  })
})
