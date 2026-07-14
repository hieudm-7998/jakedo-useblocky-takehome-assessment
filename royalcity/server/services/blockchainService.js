const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../config/config.env.example') });

const { ethers } = require('ethers');
const abi = require('../config/blockchainAbi');

const getContract = () => {
    const rpcUrl = process.env.RPC_URL;
    const contractAddress = process.env.CONTRACT_ADDRESS;

    if (!rpcUrl || !contractAddress) {
        throw new Error('RPC_URL and CONTRACT_ADDRESS must be set in environment variables');
    }

    const provider = new ethers.providers.JsonRpcProvider(rpcUrl);
    return new ethers.Contract(contractAddress, abi, provider);
};

const getContractInfo = async () => {
    const contract = getContract();

    const [projectName, version, owner] = await Promise.all([
        contract.projectName(),
        contract.version(),
        contract.owner()
    ]);

    return {
        projectName,
        version: version.toString(),
        owner
    };
};

module.exports = {
    getContractInfo
};
