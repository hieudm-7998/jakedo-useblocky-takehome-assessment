const blockchainService = require('../services/blockchainService');

exports.getBlockchainInfo = async (req, res) => {
    try {
        const data = await blockchainService.getContractInfo();

        res.status(200).json({
            success: true,
            data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to fetch blockchain data'
        });
    }
};
