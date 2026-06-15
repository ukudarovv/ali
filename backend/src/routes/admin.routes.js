const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const newsController = require('../controllers/news.controller');
const adController = require('../controllers/ad.controller');
const { protect } = require('../middleware/auth.middleware');
const { adminOnly } = require('../middleware/role.middleware');
const { uploadNewsCover, uploadAdImage } = require('../middleware/upload.middleware');

router.use(protect, adminOnly);

router.get('/stats', adminController.getStats);
router.get('/users', adminController.getUsers);
router.put('/users/:id/block', adminController.blockUser);
router.put('/users/:id/unblock', adminController.unblockUser);
router.delete('/users/:id', adminController.deleteUser);
router.get('/projects', adminController.getProjects);

router.get('/news', newsController.getAllNewsAdmin);
router.post('/news', uploadNewsCover, newsController.createNews);
router.put('/news/:id', uploadNewsCover, newsController.updateNews);
router.delete('/news/:id', newsController.deleteNews);

router.get('/ads', adController.getAllAdsAdmin);
router.post('/ads', uploadAdImage, adController.createAd);
router.put('/ads/:id', uploadAdImage, adController.updateAd);
router.delete('/ads/:id', adController.deleteAd);

module.exports = router;
