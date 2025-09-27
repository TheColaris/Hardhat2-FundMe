const {task} = require("hardhat/config");

task('interact-fundme')
    .addParam("contractAddress", "The address of the deployed FundMe contract")
    .setActions(async (taskArgs, hre) => {
            const fundMe = await ethers.getContractAt("FundMe", taskArgs.contractAddress);
            fundMe.attach(taskArgs.contractAddress);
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
    ) 