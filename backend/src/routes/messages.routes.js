const express = require('express');
const router = express.Router();
const messageController = require('../controllers/message.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/', protect, messageController.sendMessage);

module.exports = router;
