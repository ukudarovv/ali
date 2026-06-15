const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profile.controller');
const { protect } = require('../middleware/auth.middleware');
const { uploadAvatar, uploadBanner, uploadResume, uploadCertificate } = require('../middleware/upload.middleware');

router.get('/', profileController.getProfiles);
router.get('/me', protect, profileController.getMyProfile);
router.put('/me', protect, profileController.updateMyProfile);
router.post('/avatar', protect, uploadAvatar, profileController.uploadAvatar);
router.post('/banner', protect, uploadBanner, profileController.uploadBanner);
router.post('/resume', protect, uploadResume, profileController.uploadResume);
router.get('/:profileId/skills', profileController.getSkills);
router.get('/:username', profileController.getProfileByUsername);

module.exports = router;
