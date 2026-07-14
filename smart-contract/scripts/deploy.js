const hre = require('hardhat');

async function main() {
  console.log('Deploying DemoStorage...');

  const DemoStorage = await hre.ethers.getContractFactory('DemoStorage');

  const contract = await DemoStorage.deploy();

  await contract.waitForDeployment();

  console.log('DemoStorage deployed!');
  console.log('Contract Address:');
  console.log(await contract.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
