const express = require('express');
const router = express.Router();
const adController = require('../controllers/ad.controller');

router.get('/', adController.getAds);

module.exports = router;
