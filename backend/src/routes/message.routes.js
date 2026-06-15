const express = require('express');
const router = express.Router();
const messageController = require('../controllers/message.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/', protect, messageController.getDialogs);
router.get('/:id/messages', protect, messageController.getMessages);
router.put('/:id/read', protect, messageController.markAsRead);

module.exports = router;
