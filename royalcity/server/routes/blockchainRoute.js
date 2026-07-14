const express = require('express');
const { getBlockchainInfo } = require('../controllers/blockchainController');

const router = express.Router();

router.route('/blockchain/info').get(getBlockchainInfo);

module.exports = router;
