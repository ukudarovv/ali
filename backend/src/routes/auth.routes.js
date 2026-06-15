const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { ROLES } = require('../utils/constants');

router.post('/register', validate({
  email: { required: true, type: 'email' },
  password: { required: true, minLength: 8 },
  role: { required: true, enum: [ROLES.APPLICANT, ROLES.EMPLOYER] },
}), authController.register);

router.post('/login', validate({
  email: { required: true, type: 'email' },
  password: { required: true, minLength: 8 },
}), authController.login);

router.get('/me', protect, authController.me);
router.post('/logout', protect, authController.logout);

module.exports = router;
